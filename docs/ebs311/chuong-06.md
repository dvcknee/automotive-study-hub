# Chương 6: Analog-to-Digital Converter — ADC Peripheral (EBS311)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `1_EBS311_C6_Analog-to-Digital Converter (ADC) Peripheral in S32K144 MCU.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 6 phân tích ngoại vi **ADC** trên **NXP S32K144**: 2 giai đoạn chuyển đổi (**Sampling & Hold** + **Quantization**), công thức **Độ phân giải (LSB)** & **Định lý Nyquist-Shannon**, so sánh 3 kiến trúc **Flash / Ramp-Compare / SAR**, cấu trúc 2 module **ADC0/ADC1 (SAR 12-bit, 32 kênh)** và quy trình lập trình thanh ghi 6 bước (`PCC → CFG1/CFG2/SC3/SC2 → SC1A → R`).

---

## 2. Kiến thức cốt lõi chi tiết

### 6.1–6.3 Nguyên lý, Độ phân giải & Định lý Nyquist-Shannon
- **2 giai đoạn:** (1) **Sampling & Hold (S/H):** liên tục thời gian $\rightarrow$ rời rạc thời gian; (2) **Quantization:** liên tục biên độ $\rightarrow$ rời rạc nhị phân.
- **Độ phân giải (1 LSB):**
  $$\text{Resolution} = \frac{V_{\text{REF}}}{2^N} \qquad \left(\text{VD: } 10\text{-bit, } 5\text{ V} \Rightarrow \frac{5}{1024} = 4.88\text{ mV};\quad 12\text{-bit, } 5\text{ V} \Rightarrow \frac{5}{4096} \approx 1.22\text{ mV}\right)$$
- **Định lý Nyquist-Shannon:** $f_s \ge 2 \cdot f_{\max}$ để tránh méo dạng tín hiệu (**Aliasing**); thực tế kỹ thuật chọn $f_s = (4 - 10) \times f_{\max}$.

### 6.4 So sánh 3 Kiến trúc ADC

| Kiến trúc | Nguyên lý | Tốc độ | Đặc điểm & Ứng dụng |
| :--- | :--- | :---: | :--- |
| **Flash ADC** | $2^N - 1$ bộ so sánh song song | **1 chu kỳ** | Rất đắt, tốn điện (Oscilloscope, RF, Video) |
| **Ramp-Compare** | DAC bậc thang + bộ đếm | $2^N$ chu kỳ | Rất chậm, rẻ (đo nhiệt độ chậm) |
| **SAR ADC** | Tìm kiếm nhị phân (MSB $\rightarrow$ LSB) | **$N$ chu kỳ** | Cân bằng tốc độ/chi phí — **chuẩn trên MCU (S32K144)** |

### 6.5–6.7 Ngoại vi ADC trên S32K144 & Quy trình cấu hình
- **2 module độc lập:** `ADC0` (`0x4003_B000`) và `ADC1` (`0x4002_7000`), lõi **SAR cấu hình 8 / 10 / 12-bit**, mỗi module hỗ trợ 32 kênh qua MUX (**lấy mẫu tuần tự từng kênh** vì chỉ có 1 lõi SAR/module), có khối *Self-Calibration*.
- **Trigger & Modes:** *Software Trigger* (`SC2[ADTRG]=0` — kích hoạt ngay khi ghi `SC1A`) vs. *Hardware Trigger* (`ADTRG=1` — Timer/PWM/PDB/TRGMUX); *One-shot* (`SC3[ADCO]=0`), *Continuous* (`ADCO=1`), *Injected Conversion* (chèn đo khẩn cấp ưu tiên cao).
- *[Mentor bổ sung]* **Thứ tự ghi thanh ghi an toàn khi Software Trigger:** Luôn bật clock `PCC` và cấu hình xong `CFG1, CFG2, SC3, SC2` **TRƯỚC**, rồi mới ghi `SC1[0]` (chọn kênh `ADCH`) để khởi chạy chuyển đổi!

```c
uint16_t ADC0_ReadOnce(uint8_t ch) {
    ADC0->CFG1 = ADC_CFG1_MODE(1) | ADC_CFG1_ADICLK(0) | ADC_CFG1_ADIV(0); // 12-bit, Bus clk
    ADC0->CFG2 = ADC_CFG2_SMPLTS(12);                                      // Sample time
    ADC0->SC3  = 0x00U;                                                    // One-shot (ADCO=0)
    ADC0->SC2  = 0x00U;                                                    // Software Trigger
    ADC0->SC1[0] = ADC_SC1_ADCH(ch);                                       // Bắt đầu chuyển đổi!
    while ((ADC0->SC1[0] & ADC_SC1_COCO_MASK) == 0U) {}                    // Chờ cờ COCO = 1
    return (uint16_t)(ADC0->R[0]);                                         // Đọc R[0] tự xóa COCO
}
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Sampling & Hold (S/H)** | Lấy mẫu & Giữ mẫu | Chốt điện áp tức thời giữ ổn định trong lúc lượng tử hóa. |
| **Quantization** | Lượng tử hóa | Làm tròn điện áp lấy mẫu thành mã nhị phân $N$-bit gần nhất. |
| **Aliasing** | Hiện tượng chồng phổ/méo sóng | Xảy ra khi lấy mẫu vi phạm Nyquist ($f_s < 2 f_{\max}$). |
| **SAR ADC** | ADC xấp xỉ nối tiếp | Dùng tìm kiếm nhị phân $N$ chu kỳ (chuẩn trên S32K144). |
| **`COCO` Flag** | Cờ hoàn tất chuyển đổi | Cờ chỉ đọc trong `SC1A`, tự xóa khi đọc thanh ghi kết quả `R[n]`. |
| **Injected Conversion** | Chuyển đổi chèn ưu tiên | Tạm ngưng chuỗi quét thường để đo khẩn cấp (VD quá áp). |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quên bật clock `PCC_ADC0_INDEX`:** Gây BusFault hoặc thanh ghi không nhận cấu hình.
2. **Xóa cờ `COCO` bằng tay:** **SAI** — `COCO` là cờ **chỉ đọc (Read-only)**, tự động xóa khi đọc **`ADC0->R[n]`** hoặc ghi mới vào `SC1A`.
3. **Đọc đồng thời 32 kênh trên 1 module ADC:** **SAI** — mỗi module chỉ có **1 lõi SAR**, chuyển đổi **tuần tự** qua MUX.
4. **Điểm kích chạy Software Trigger:** Chuyển đổi bắt đầu ngay khi **ghi thanh ghi `SC1A`**, không phải khi ghi `SC2/SC3`.
5. **Công thức Resolution LSB:** Dùng $V_{\text{REF}} / 2^N$ (VD: $5\text{ V} / 1024 = 4.88\text{ mV}$ ở 10-bit).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS311

**Question 1:** What are the two essential sequential stages performed by an Analog-to-Digital Converter (ADC)?  
- A. Paging & Swapping | B. Sampling & Hold (S/H) and Quantization | C. Clock Divide & Interpolation | D. Filtering & Demodulation  
> **Đáp án:** **B** — Gồm Lấy mẫu & Giữ mẫu (S/H) và Lượng tử hóa (*Quantization*).

**Question 2:** For a 10-bit ADC with $V_{\text{REF}} = 5.0\text{ V}$, what is its voltage resolution (1 LSB)?  
- A. $9.76\text{ mV}$ | B. $4.88\text{ mV}$ | C. $1.22\text{ mV}$ | D. $0.488\text{ mV}$  
> **Đáp án:** **B** — $5.0 / 2^{10} = 5.0 / 1024 \approx 4.88\text{ mV}$.

**Question 3:** Which ADC architecture uses a binary search algorithm (MSB to LSB) in $N$ clock cycles and is used in the NXP S32K144?  
- A. Flash ADC | B. Ramp-Compare ADC | C. Successive Approximation Register (SAR) ADC | D. Dual-Slope ADC  
> **Đáp án:** **C** — S32K144 dùng 2 module **SAR ADC** 12-bit.

**Question 4:** How is the read-only Conversion Complete (`COCO`) flag in `ADC0->SC1[0]` cleared on S32K144?  
- A. Writing `0` to `COCO` | B. Writing `1` to `COCO` | C. Automatically cleared when reading result register `ADC0->R[0]` | D. Toggling `ADTRG`  
> **Đáp án:** **C** — Đọc `ADC0->R[0]` tự động xóa cờ `COCO`.

**Question 5:** According to the Nyquist-Shannon theorem, what minimum sampling rate $f_s$ is required to accurately reconstruct an analog signal containing maximum frequency $f_{\max}$?  
- A. $f_s \ge 0.5 f_{\max}$ | B. $f_s \ge f_{\max}$ | C. $f_s \ge 2 f_{\max}$ | D. $f_s \ge 10 f_{\max}$  
> **Đáp án:** **C** — Định lý Nyquist yêu cầu $f_s \ge 2 f_{\max}$ để tránh hiện tượng aliasing.
