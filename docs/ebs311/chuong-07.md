# Chương 7: Timer & Real-Time Clock (RTC) Modules (EBS311)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.6 / 10`)  
> **Nguồn NotebookLM:** `1_EBS311_C7_Timer and Real-Time Clock (RTC) Modules in S32K144 MCU.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 7 tổng hợp toàn bộ **5 module định thời trên S32K144 (`PDB, FTM, LPIT, LPTMR, RTC`)** và đi sâu vào lập trình thanh ghi cho **FTM** (*Input Capture, Output Compare, EPWM vs. CPWM, Dead-Time, Fault Detection*), **LPIT** (*One-shot, Periodic, Chain Mode, W1C MSR*) và **RTC** (*32.768 kHz, Alarm TAR, Compensation TCR, Protection Rules*).

---

## 2. Kiến thức cốt lõi chi tiết

### 7.1 Năm Module Định thời trên S32K144
- **PDB:** Tạo trễ chính xác đồng bộ kích hoạt ADC/DAC.
- **FTM:** Timer 16-bit đa kênh (2–8 kênh) — PWM, Input Capture, Output Compare.
- **LPIT:** 4 kênh **32-bit** công suất thấp — ngắt định kỳ, RTOS tick, delay.
- **LPTMR:** Timer 16-bit siêu tiết kiệm điện — *Wake-up timer*.
- **RTC:** Đồng hồ lịch thực 32-bit chạy bằng pin dự phòng ngay khi ngủ sâu/tắt CPU.

### 7.2 FlexTimer Module (FTM) — Công thức cốt lõi
- **Input Capture:** Chốt `CNT` vào `CnV` tại sườn tín hiệu $\Rightarrow f_{\text{external}} = \dfrac{FTM\_CLK}{\Delta CnV}$.
- **Edge-Aligned PWM (EPWM — đếm lên):** $T_{\text{period}} = (\text{MOD} - \text{CNTIN} + 1) \times T_{\text{clk}}$; khi $\text{CNTIN}=0$: $\text{Duty} = \dfrac{CnV}{\text{MOD}}$.
- **Center-Aligned PWM (CPWM — đếm lên rồi xuống, giảm ripple & EMI):**
  $$T_{\text{period}} = 2 \times (\text{MOD} - \text{CNTIN}) \times T_{\text{clk}}, \qquad \text{Pulse\_Width} = 2 \times (CnV - \text{CNTIN}) \times T_{\text{clk}}$$
- **An toàn động cơ:** *Combine Mode*, *Complementary Mode* (lệch pha $180^\circ$), *Dead-Time Insertion* (chống shoot-through), *Fault Detection* (ngắt PWM tức thì khi quá dòng/quá áp).

### 7.3 Low Power Interrupt Timer (LPIT — Base `0x4003_7000`)
- Đếm lùi 32-bit từ `TVALx` về `0` (**One-shot** `TSOI=1`, **Periodic** `TSOI=0`, **Chain Mode** nối tầng vượt $2^{32}$):
  $$\text{count} = T_{\text{period}} \times f_{\text{clk}} - 1 \quad\xrightarrow{5.1\text{ ms @ }50\text{ MHz}}\quad 255{,}000 - 1 = 254{,}999$$
- **Quy tắc phần cứng bắt buộc:** Sau khi bật clock `PCC`, phải bật **`LPIT0->MCR = LPIT_MCR_M_CEN_MASK`** và **chờ 4 chu kỳ clock** trước khi cấu hình thanh ghi khác; trong ISR xóa cờ `TIF0` bằng **W1C** (`LPIT0->MSR |= LPIT_MSR_TIF0_MASK`).

### 7.4 Real-Time Clock (RTC — Base `0x4003_D000`)
- Thạch anh ngoài **$32.768\text{ kHz}$** (hoặc LPO $1\text{ kHz}$): khi **bit 14 của `RTC_TPR` chuyển từ `1 → 0`** ($\frac{32768}{2^{15}} = 1\text{ Hz}$), thanh ghi giây 32-bit **`RTC_TSR`** tự động tăng $+1\text{ s}$.
- Báo thức khi `RTC_TSR == RTC_TAR` $\rightarrow$ bật cờ `TAF` (ngắt `TAIE`); bù sai số thạch anh `0.12–3906 ppm` qua `RTC_TCR`.
- **Quy tắc bảo vệ thanh ghi RTC:**
  - Ghi ở chế độ *non-supervisor* vào thanh ghi yêu cầu *supervisor* $\rightarrow$ **sinh Bus Error phần cứng**.
  - Ghi vào thanh ghi đã khóa bởi `RTC_LR` $\rightarrow$ **KHÔNG sinh Bus Error**, lệnh ghi bị bỏ qua âm thầm (chỉ mở khóa lại bằng Power-On Reset).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **EPWM / CPWM** | PWM căn chỉnh cạnh / giữa | EPWM đếm 1 chiều; CPWM đếm lên-xuống giảm ripple & EMI. |
| **Chain Mode (LPIT)** | Chế độ nối tầng | Nối kênh $n$ với $n-1$ tạo thời gian định thời vượt $2^{32}$ chu kỳ. |
| **`M_CEN` (`LPIT_MCR`)** | Bit bật clock nội LPIT | Bắt buộc bật `=1` và chờ 4 chu kỳ trước khi ghi thanh ghi LPIT. |
| **`RTC_TSR / TPR / TAR`** | Giây / Phân tần / Báo thức | Bit 14 `TPR` từ `1→0` tăng `TSR` 1 giây; `TSR==TAR` kích báo thức. |
| **`RTC_LR`** | Thanh ghi khóa RTC | Khóa quyền ghi thanh ghi RTC, chỉ mở lại khi Power-On Reset. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quên `M_CEN = 1` và chờ 4 chu kỳ clock trong LPIT:** Ghi thẳng `TVAL0` sau `PCC` sẽ lỗi truy xuất.
2. **Quên `- 1` trong công thức `TVAL` của LPIT:** Phải dùng $\text{count} = T_{\text{period}} \times f_{\text{clk}} - 1$ (VD: `254,999` cho `5.1 ms @ 50 MHz`).
3. **Non-supervisor write vs. `RTC_LR` lock:** Non-supervisor gây **Bus Error**; ghi vào thanh ghi bị khóa `RTC_LR` **không gây Bus Error** mà bị hủy âm thầm.
4. **Xóa cờ `LPIT0->MSR`:** Cơ chế **W1C** — phải ghi bit `1` (`|= LPIT_MSR_TIF0_MASK`).
5. **Chu kỳ EPWM vs. CPWM:** CPWM nhân đôi chu kỳ $2 \times (\text{MOD} - \text{CNTIN}) \times T_{\text{clk}}$.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS311

**Question 1:** Which timer module in S32K144 is optimized as a 32-bit periodic counter for low-power operation and periodic CPU interrupts?  
- A. FTM | B. LPIT | C. RTC | D. PDB  
> **Đáp án:** **B** — LPIT có 4 kênh 32-bit tối ưu công suất thấp & ngắt định kỳ.

**Question 2:** To configure LPIT Channel 0 for a `5.1 ms` periodic interrupt at `50 MHz`, what exact count value must be loaded into `TVAL0`?  
- A. `255,000` | B. `254,999` | C. `255,001` | D. `51,000`  
> **Đáp án:** **B** — $(5.1 \times 10^{-3} \times 50 \times 10^6) - 1 = 254{,}999$.

**Question 3:** In S32K144 RTC with a `32.768 kHz` crystal, which transition increments `RTC_TSR` by 1 second?  
- A. Bit 15 of `TPR` `0→1` | B. Bit 14 of `RTC_TPR` transitions `1→0` | C. Bit 0 of `TAR` matches `TSR` | D. Writing `0x1` to `CR`  
> **Đáp án:** **B** — Bit 14 của `RTC_TPR` chuyển `1 → 0` đúng mỗi 1 giây ($1\text{ Hz}$).

**Question 4:** What happens when non-supervisor software attempts to write to a supervisor-only RTC register?  
- A. Succeeds | B. Fails silently | C. A hardware Bus Error is generated | D. `RTC_TSR` resets to 0  
> **Đáp án:** **C** — Ghi non-supervisor vào thanh ghi supervisor sinh **Bus Error**.

**Question 5:** What is the primary advantage of Center-Aligned PWM (CPWM) over Edge-Aligned PWM (EPWM) in motor control?  
- A. Doubles max FTM clock | B. Switches at midpoint of cycle, reducing ripple and EMI | C. Removes prescaler | D. Enables software trigger  
> **Đáp án:** **B** — CPWM chuyển mạch ở trung điểm chu kỳ giúp giảm gợn sóng và nhiễu EMI.
