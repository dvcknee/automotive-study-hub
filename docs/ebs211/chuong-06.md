# Chương 6: Timer and PWM for S32K144 (EBS211)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Chapter 6_Timer-and-PWM-for-the-S32K144.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 6 phân tích 2 module định thời cốt lõi của **NXP S32K144**: **FlexTimer Module (FTM — 16-bit)** cho PWM/điều khiển động cơ/đo tốc độ và **Low Power Interrupt Timer (LPIT — 32-bit)** cho ngắt định kỳ trong chế độ tiết kiệm điện `VLPR/VLPS`, kèm công thức **Prescaler, Modulo, Duty Cycle, Dead-Time** và yêu cầu an toàn **ISO 26262**.

---

## 2. Kiến thức cốt lõi chi tiết

### 6.1–6.2 FlexTimer Module (FTM — 4 Instances, 8 kênh trên FTM0, 16-bit)
- **4 chế độ hoạt động cốt lõi:**
  1. **Input Capture:** Chốt giá trị `CNT` vào `CnV` khi có sườn tín hiệu (`MSB/MSA = 00`; `ELSB/ELSA`: `01` lên, `10` xuống, `11` cả 2 sườn) $\rightarrow$ đo tốc độ trục khuỷu (RPM).
  2. **Output Compare:** Tự động `Toggle/Clear/Set` chân ra khi `CNT == CnV` (`MSB/MSA = 01`) $\rightarrow$ phát còi $1\text{ kHz}$.
  3. **PWM Mode:** *Edge-Aligned* (`MSB=1, ELSB=1`, đếm `0 → MOD`) và *Center-Aligned* (`MSB=1, ELSB=0`, đếm `0 → MOD → 0` giảm sóng hài).
  4. **Free-Running Mode:** `MOD = 0xFFFF` (65535), bật `TOIE=1` tạo timestamp & ngắt tràn ($65{,}536 \times \text{Tick}$).

### 6.3 Low Power Interrupt Timer (LPIT — 4 kênh 32-bit)
- Hoạt động ổn định ngay trong **`VLPR / VLPS`** với nguồn **`LPO_CLK (128 kHz)`**, `SIRC`, `SOSC`, `FIRC`.
- **Thanh ghi:** `MCR (M_EN=1)`, `TVALn` (chu kỳ ticks), `TCTRLn (T_EN=1, TIE=1)`, `MSR` (ghi `TIF=1` để xóa cờ ngắt).
- **Ví dụ VLPS:** `LPO_CLK = 128 kHz`, `TVAL0 = 64000 - 1` $\Rightarrow$ đánh thức CPU mỗi **$500\text{ ms}$** kiểm tra điện áp ắc quy.

### 6.4 Công thức Định thời, PWM & Dead-Time (Bắt buộc thuộc!)
- **Prescaler FTM:** $1, 2, 4, 8, 16, 32, 64, 128$ (`PS = 0..7` trong `SC`).
  $$\text{Tick} = \frac{\text{Prescaler}}{F_{\text{CLK}}}, \qquad \text{Period} = (\text{MOD} + 1) \times \text{Tick}, \qquad f_{\text{PWM}} = \frac{F_{\text{CLK}}}{\text{Prescaler} \times (\text{MOD} + 1)}$$
  $$\text{Duty (\%)} = \frac{CnV}{\text{MOD} + 1} \times 100\%, \qquad \text{Dead-Time} = \text{DEADTIME} \times \text{Tick}$$
- **Dead-Time Insertion (`FTM_DEADTIME`):** Chèn khoảng trễ giữa 2 kênh PWM bù (*complementary*) ngăn **trùng dẫn ngắn mạch (*Shoot-Through*)** trên cầu H điều khiển động cơ.
- **Ứng dụng thực tế:** Servo bướm ga ($50\text{ Hz}$, duty $5 - 10\%$), làm mờ LED cabin ($1\text{ kHz}$), động cơ DC cầu H ($10 - 20\text{ kHz}$, *Dead-Time* $20\ \mu\text{s}$), giám sát ắc quy VLPS (`LPIT` $500\text{ ms}$).

| Tiêu chí | FlexTimer (FTM) | LPIT |
| :--- | :--- | :--- |
| **Độ phân giải** | **16-bit** (`0 – 65535`) | **32-bit** (`0 – 2^32 - 1`) |
| **Chế độ VLPS** | **Bị dừng xung** | **Hoạt động bình thường (`LPO 128 kHz`)** |
| **Ứng dụng chính** | PWM, Input Capture, Output Compare | Ngắt định kỳ, lập lịch, đánh thức CPU |

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **FTM** | Bộ định thời linh hoạt | Timer 16-bit hỗ trợ PWM, Input Capture, Output Compare. |
| **LPIT** | Timer ngắt công suất thấp | Timer 32-bit (4 kênh) chạy được trong chế độ ngủ `VLPS`. |
| **Prescaler / Modulo (`MOD`)** | Bộ chia tần / Giá trị trần | Quy định thời gian 1 tick và chu kỳ bộ đếm $(\text{MOD} + 1)$. |
| **Dead-Time / Shoot-Through** | Thời gian chết / Trùng dẫn | Trễ giữa 2 xung PWM bù ngăn 2 MOSFET cầu H mở cùng lúc. |
| **Center-Aligned PWM** | PWM căn chỉnh giữa | Đếm lên rồi xuống giảm nhiễu sóng hài cho động cơ. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quên `+ 1` trong công thức Modulo:** Chu kỳ chuẩn là $(\text{MOD} + 1) \times \text{Tick}$ vì bộ đếm đếm từ `0` đến `MOD`.
2. **Dùng FTM để đánh thức từ VLPS:** **SAI** — FTM bị dừng trong VLPS; bắt buộc dùng **LPIT + `LPO_CLK` (128 kHz)**.
3. **Độ phân giải FTM vs. LPIT:** **FTM = 16-bit**; **LPIT = 32-bit** (rất hay bị đảo ngược!).
4. **Quên Dead-Time trên cầu H PWM bù:** Gây **Shoot-Through** chập thẳng $V_{DD}$ xuống GND làm cháy MOSFET.
5. **Xóa cờ ngắt `LPIT0->MSR`:** Ghi **`1`** vào bit `TIFn` (*Write-1-to-Clear*).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS211 (*[Mentor biên soạn từ nguồn Ch.6]*)

**Question 1:** What are the counter resolutions of the FlexTimer Module (FTM) and Low Power Interrupt Timer (LPIT) on the NXP S32K144?  
- A. FTM 32-bit / LPIT 16-bit | B. FTM 16-bit / LPIT 32-bit | C. Both 16-bit | D. Both 32-bit  
> **Đáp án:** **B** — FTM là bộ đếm 16-bit; LPIT là bộ đếm 32-bit (4 kênh).

**Question 2:** Which timer module and clock source should be used to periodically wake the S32K144 every 500 ms from VLPS deep-sleep mode?  
- A. FTM0 with SPLL | B. LPIT with `LPO_CLK` (128 kHz) | C. FTM2 with FIRC | D. SysTick with HSRUN  
> **Đáp án:** **B** — LPIT chạy bằng `LPO_CLK (128 kHz)` vẫn hoạt động trong VLPS để đánh thức CPU.

**Question 3:** What is the purpose of Dead-Time Insertion (`FTM_DEADTIME`) in complementary PWM channels driving an H-bridge motor?  
- A. Double PWM frequency | B. Prevent shoot-through short circuits across upper and lower bridge switches | C. Enable Input Capture | D. Reduce counter width to 8-bit  
> **Đáp án:** **B** — Chống trùng dẫn (*shoot-through*) ngắn mạch trên cầu H.

**Question 4:** Given `F_CLK = 48 MHz`, `Prescaler = 64`, and desired `f_PWM = 100 Hz`, what exact `MOD` register value is required?  
- A. `7499` | B. `750` | C. `1875` | D. `65535`  
> **Đáp án:** **A** — $\text{MOD} = \frac{48 \times 10^6}{64 \times 100} - 1 = 7{,}500 - 1 = 7{,}499$.

**Question 5:** Which FTM operating mode automatically latches the current `CNT` value into `CnV` upon detecting an external signal edge to measure engine crankshaft RPM?  
- A. Output Compare | B. Input Capture | C. Center-Aligned PWM | D. Free-Running  
> **Đáp án:** **B** — *Input Capture* chốt `CNT` vào `CnV` tại sườn tín hiệu cảm biến trục khuỷu.
