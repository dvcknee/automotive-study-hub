# Chương 4: S32K144 Clock System Architecture (EBS211)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Chapter 4_S32K144-Clock-System-Architecture-and-Optimization-for-Automotive-Applications.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 4 phân tích hạ tầng xung nhịp (**SCG**) của **NXP S32K144**: 4 nguồn xung nhịp (`FIRC, SIRC, SOSC, SPLL`), công thức tính tần số **SPLL**, bộ chia (`DIVCORE, DIVBUS, DIVSLOW`), kỹ thuật **Clock Gating (PCC)**, 4 chế độ nguồn (`HSRUN, RUN, VLPR, VLPS`), khối đánh thức **LLWU** và khối giám sát an toàn **CMU** đạt chuẩn ISO 26262.

---

## 2. Kiến thức cốt lõi chi tiết

### 4.1 Bốn nguồn xung nhịp cốt lõi (Module SCG)
1. **FIRC (*Fast Internal RC*):** $48\text{ MHz}$ (cấu hình $48 - 60\text{ MHz}$), độ chính xác $\pm 0.5 - 1\%$, khởi động siêu nhanh **$3.4 - 5\ \mu\text{s}$**, nguồn mặc định sau reset (không dùng được trong VLPR).
2. **SIRC (*Slow Internal RC*):** $8\text{ MHz}$ / $2\text{ MHz}$ ($4\text{ MHz}$ trong VLPR), độ chính xác $\pm 3\%$, tiêu thụ điện cực thấp $\rightarrow$ cấp xung cho LPIT đánh thức BCM trong VLPS.
3. **SOSC (*System Oscillator*):** Thạch anh ngoài $4 - 40\text{ MHz}$ (xung ngoài tới $50\text{ MHz}$), độ chính xác cực cao **$\pm 0.1\%$**, khởi động $1 - 10\text{ ms}$ $\rightarrow$ **bắt buộc cho CAN-FD** và làm nguồn tham chiếu cho SPLL.
4. **SPLL (*System PLL*):** Đầu ra $90 - 160\text{ MHz}$ (VCO $180 - 320\text{ MHz}$), nguồn tham chiếu $8 - 16\text{ MHz}$ từ SOSC/FIRC, thời gian khóa $100 - 1{,}125\ \mu\text{s}$:
   $$\text{VCO\_CLK\_2x} = \left(\frac{F_{\text{REF}}}{\text{PREDIV} + 1}\right) \times (\text{MULT} + 16)$$
   $$\text{VCO\_CLK} = \frac{\text{VCO\_CLK\_2x}}{2}, \qquad \text{SPLL\_CLK} = \frac{\text{VCO\_CLK}}{2}$$
   *(VD: $F_{\text{REF}} = 8\text{ MHz}, \text{PREDIV} = 0, \text{MULT} = 8 \Rightarrow \text{VCO\_CLK\_2x} = 192\text{ MHz} \Rightarrow \text{SPLL\_CLK} = 48\text{ MHz}$).*

### 4.2 Phân phối Xung nhịp, Bộ chia & Clock Gating (PCC)
- **3 bộ chia (`SCG_RCCR / HCCR / VCCR`):**
  - `DIVCORE (1–16)` $\rightarrow$ **CORE_CLK**: max **$112\text{ MHz}$** (HSRUN) / **$80\text{ MHz}$** (RUN).
  - `DIVBUS (1–16)` $\rightarrow$ **BUS_CLK**: max **$48\text{ MHz}$**.
  - `DIVSLOW (2–16)` $\rightarrow$ **FLASH_CLK / SLOW_CLK**: max **$24\text{ MHz}$**.
- **Clock Gating qua PCC:** Tắt bit `CGC` cho ngoại vi không dùng giúp **tiết kiệm tới $50\%$ công suất động** và giảm nhiễu **EMI**.

### 4.3–4.5 Chế độ nguồn, LLWU & An toàn CMU (ISO 26262)

| Chế độ | Tần số Core tối đa | Dòng tiêu thụ | Chuyển đổi trạng thái |
| :--- | :---: | :---: | :--- |
| **HSRUN** | **$112\text{ MHz}$** | $\sim 30 - 40\text{ mA}$ | `RUN ↔ HSRUN`: $< 1\ \mu\text{s}$ |
| **RUN** | **$80\text{ MHz}$** | $\sim 25 - 33\text{ mA}$ | `RUN ↔ VLPR`: $10 - 100\ \mu\text{s}$ |
| **VLPR** | **$4\text{ MHz}$** | $\sim 1.5\text{ mA}$ | `RUN/VLPR ↔ VLPS`: $100 - 500\ \mu\text{s}$ |
| **VLPS** | Hầu hết clock dừng | **$30 - 42\ \mu\text{A}$** | Đánh thức qua **LLWU** (GPIO, CAN, LPIT) |

- **Voltage Scaling:** Giảm $V_{DD}$ giúp giảm mạnh công suất theo $\text{Power} \propto V^2$.
- **CMU (*Clock Monitor Unit*):** Phát hiện mất xung/lệch tần số SOSC/SPLL $\rightarrow$ phát ngắt an toàn hoặc Reset và ghi log vào **FlexRAM** (đáp ứng ISO 26262 ASIL B).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **SCG** | Bộ tạo xung hệ thống | Quản lý 4 nguồn xung FIRC, SIRC, SOSC, SPLL và các bộ chia. |
| **FIRC / SIRC** | Xung RC nội nhanh / chậm | FIRC 48 MHz (khởi động nhanh); SIRC 8/2 MHz (siêu tiết kiệm điện). |
| **SOSC** | Bộ dao động thạch anh ngoài | Độ chính xác $\pm 0.1\%$, bắt buộc để định thời chuẩn cho CAN-FD. |
| **SPLL** | Vòng khóa pha hệ thống | Nhân tần tạo xung Core 80 MHz (RUN) hoặc 112 MHz (HSRUN). |
| **Clock Gating (PCC)** | Ngắt xung nhịp ngoại vi | Tắt clock module rảnh giúp giảm tới 50% công suất động và giảm EMI. |
| **LLWU** | Khối đánh thức dòng rò thấp | Đánh thức MCU từ VLPS bằng GPIO, CAN hoặc LPIT. |
| **CMU** | Khối giám sát xung nhịp | Giám sát lỗi mất/lệch clock để ngắt an toàn/Reset theo ISO 26262. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Giới hạn tần số BUS_CLK và FLASH_CLK:** Không được chia vượt ngưỡng — `BUS_CLK` tối đa **$48\text{ MHz}$**, `FLASH_CLK` (`DIVSLOW`) tối đa **$24\text{ MHz}$**.
2. **Nguồn clock bắt buộc cho CAN-FD:** Phải dùng **SOSC thạch anh ngoài** ($\pm 0.1\%$) hoặc SPLL lấy tham chiếu từ SOSC (không dùng RC nội SIRC sai số $\pm 3\%$).
3. **Công thức `SPLL_CLK`:** Nhớ chia **hai lần cho 2** (`VCO_CLK_2x / 2 = VCO_CLK`, rồi `VCO_CLK / 2 = SPLL_CLK`, tức tổng chia 4!).
4. **SPLL và FIRC trong chế độ VLPR:** **SPLL không hoạt động trong VLPR** (VLPR giới hạn tối đa $4\text{ MHz}$).
5. **Chế độ nguồn khi xe đỗ ngắt máy:** Đưa về **VLPS ($30 - 42\ \mu\text{A}$)** và đánh thức bằng **LLWU** qua CAN/GPIO/LPIT.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS211 (*[Mentor biên soạn từ nguồn Ch.4]*)

**Question 1:** Which S32K144 clock source provides the highest frequency accuracy ($\pm 0.1\%$) and is mandatory as the timing reference for high-speed CAN-FD communication?  
- A. FIRC | B. SIRC | C. SOSC (external crystal oscillator) | D. LPO  
> **Đáp án:** **C** — Thạch anh ngoài SOSC đạt độ chính xác $\pm 0.1\%$ bắt buộc cho CAN-FD.

**Question 2:** With `F_REF = 8 MHz`, `PREDIV = 0`, and `MULT = 8`, what is the resulting `SPLL_CLK` frequency?  
- A. 192 MHz | B. 96 MHz | C. 48 MHz | D. 24 MHz  
> **Đáp án:** **C** — `VCO_CLK_2x = (8/1)*(8+16) = 192 MHz` $\Rightarrow$ `VCO_CLK = 96 MHz` $\Rightarrow$ `SPLL_CLK = 48 MHz`.

**Question 3:** What are the maximum allowable clock frequencies for `BUS_CLK` and `FLASH_CLK (SLOW_CLK)` on the S32K144?  
- A. 112 MHz / 80 MHz | B. 80 MHz / 48 MHz | C. 48 MHz / 24 MHz | D. 24 MHz / 12 MHz  
> **Đáp án:** **C** — Giới hạn tối đa là `BUS_CLK ≤ 48 MHz` và `FLASH_CLK ≤ 24 MHz`.

**Question 4:** Which hardware module monitors SOSC/SPLL for clock loss or frequency drift to trigger a safe interrupt or reset under ISO 26262?  
- A. PCC | B. LLWU | C. CMU (Clock Monitor Unit) | D. FTM  
> **Đáp án:** **C** — Khối CMU giám sát bất thường xung nhịp theo chuẩn ISO 26262.

**Question 5:** What is the primary power-saving benefit of Peripheral Clock Gating via the PCC module?  
- A. Doubles Flash capacity | B. Reduces dynamic power of idle peripherals by up to 50% and lowers EMI | C. Increases SPLL frequency to 200 MHz | D. Eliminates the need for VLPS  
> **Đáp án:** **B** — Clock Gating giảm tới 50% công suất động của ngoại vi rảnh và giảm EMI.
