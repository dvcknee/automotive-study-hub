# Chapter 6: Sampling and Reconstruction of Signals (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát chuỗi chuyển đổi A/D (Sampling $\rightarrow$ Quantization $\rightarrow$ Encoding), phổ lặp $X_s(\Omega)$, Định lý Nyquist & Aliasing, nội suy Sinc lý tưởng vs ZOH/FOH, Bandpass Sampling, Multirate (Interpolation vs Decimation), mô hình nhiễu định lượng ($\sigma_e^2 = \Delta^2/12$, $\text{SQNR} \approx 6.02b + 1.76\text{ dB}$), Oversampling ($+10\log_{10}N\text{ dB}$) và 3 bài tập tính toán chuẩn.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 6 kết nối miền tín hiệu tương tự liên tục với miền số rời rạc thông qua lý thuyết lấy mẫu, tái tạo tín hiệu (DAC), lấy mẫu dải thông, xử lý đa tốc độ (Multirate), nhiễu định lượng và kỹ thuật Oversampling.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Nắm chuỗi chuyển đổi A/D (`Sampling` $\rightarrow$ `Quantization` $\rightarrow$ `Encoding`) và mô hình lấy mẫu xung Dirac $X_s(\Omega) = \frac{1}{T_s}\sum_k X(\Omega - k\Omega_s)$.
- **CLO 2:** Áp dụng Định lý Nyquist ($f_N = 2B$), Folding Frequency ($f_{\text{fold}} = f_s/2$), Aliasing ($f_{\text{alias}} = |f - kf_s|$) và Anti-Aliasing Filter.
- **CLO 3:** So sánh tái tạo lý tưởng (**Sinc Interpolation**) với mạch thực tế (**ZOH**, **FOH** + Reconstruction LPF).
- **CLO 4:** Vận dụng **Bandpass Sampling** ($f_s \ge 2B$) và thứ tự đúng của **Interpolation (Up-sampling)** vs **Decimation (Down-sampling)**.
- **CLO 5:** Tính công suất nhiễu định lượng $\sigma_e^2 = \Delta^2/12$, **SQNR** theo số bit $b$ và độ lợi SNR của **Oversampling**.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Lấy mẫu Lý tưởng, Lặp phổ & Tái tạo Tín hiệu
- **Phổ sau lấy mẫu:** $X_s(\Omega) = \frac{1}{T_s}\sum_{k=-\infty}^{\infty} X(\Omega - k\Omega_s)$ (tuần hoàn với chu kỳ $\Omega_s = 2\pi f_s$).
- **Nội suy Sinc lý tưởng:** $x_r(t) = \sum_{n=-\infty}^{\infty} x(nT_s)\,\text{sinc}\!\left(\frac{t - nT_s}{T_s}\right)$ (không nhân quả, kéo dài vô hạn $\implies$ không thực thi trực tiếp).
- **Nội suy thực tế:**
  - **Zero-Order Hold (ZOH):** Giữ mẫu không đổi trong $T_s$ $\rightarrow$ dạng sóng bậc thang, sau đó làm mịn bằng Reconstruction LPF.
  - **First-Order Hold (FOH):** Nối tuyến tính các mẫu kề nhau bằng đoạn thẳng.

### 2.2. Bandpass Sampling & Multirate (Interpolation vs Decimation)
- **Bandpass Sampling:** Tín hiệu nằm trong $[f_1, f_2]$ với $B = f_2 - f_1$ có thể lấy mẫu ở $f_s \ge 2B$ (nhỏ hơn nhiều so với $2f_2$) với điều kiện không chồng lấp phổ: $\frac{2f_2}{n} \le f_s \le \frac{2f_1}{n-1}$.
- **Thứ tự bắt buộc trong Multirate:**
  - **Decimation (giảm $M$ lần):** **LPF chống aliasing TRƯỚC** $\rightarrow$ Down-sample giữ 1/M mẫu sau.
  - **Interpolation (tăng $L$ lần):** **Up-sample chèn $L-1$ số 0 TRƯỚC** $\rightarrow$ LPF làm mịn sau.

### 2.3. Nhiễu Định lượng & Oversampling
- **Bước định lượng ($b$-bit):** $\Delta = \frac{x_{\max} - x_{\min}}{2^b}$; $|e[n]| \le \frac{\Delta}{2}$; công suất nhiễu $\sigma_e^2 = \frac{\Delta^2}{12}$.
- **SQNR cơ bản:** $\text{SNR}_{\text{dB}} \approx 6.02b + 1.76\text{ dB}$ *(mỗi +1 bit tăng $+6.02\text{ dB}$)*.
- **Oversampling (hệ số $N = f_s / (2B) > 1$):** Dải đều công suất nhiễu $\sigma_e^2$ ra dải rộng gấp $N$ lần rồi dùng LPF số cắt ngoài băng thông $B$:
  $$\text{SNR}_{\text{dB}} = 6.02b + 1.76 + 10\log_{10}(N)\text{ (dB)}$$
  *(Ví dụ: $N = 64 \implies +10\log_{10}(64) \approx +18.06\text{ dB}$, tương đương tăng thêm 3 bit độ phân giải).*

### 2.4. Ví dụ Tính toán Chuẩn
1. **Aliasing:** $f = 900\text{ Hz}$ lấy mẫu ở $f_s = 1000\text{ Hz}$ ($f_{\text{fold}} = 500\text{ Hz}$):
   $f_{\text{alias}} = |900 - 1000| = \mathbf{100\text{ Hz}}$, $f_{\text{discrete}} = 0.1\text{ cycles/sample}$, $\omega = 0.2\pi\text{ rad/sample}$.
2. **SQNR 8-bit vs 12-bit:** $b = 8 \implies 49.92\text{ dB}$; $b = 12 \implies 74.00\text{ dB}$ ($\Delta\text{SNR} = 4 \times 6.02 = \mathbf{24.08\text{ dB}}$).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Sinc Interpolation** | Tái tạo lý tưởng bằng tổng các hàm $\text{sinc}((t-nT_s)/T_s)$ |
| **ZOH / FOH** | Mạch giữ mẫu bậc 0 (bậc thang) / bậc 1 (nối tuyến tính) |
| **Bandpass Sampling** | Lấy mẫu tín hiệu dải thông với $f_s \ge 2B$ nhỏ hơn $2f_{\max}$ |
| **Decimation / Interpolation** | Giảm tốc độ mẫu (LPF $\rightarrow$ $\downarrow M$) / Tăng tốc độ mẫu ($\uparrow L$ $\rightarrow$ LPF) |
| **Oversampling** | Lấy mẫu với $f_s = N \cdot 2B$ giúp giảm nhiễu trong băng $N$ lần ($+10\log_{10}N\text{ dB}$) |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Đảo thứ tự LPF trong Decimation và Interpolation:** **Decimation** phải lọc LPF **trước** khi bỏ mẫu; **Interpolation** phải chèn 0 **trước** rồi mới lọc LPF.
2. **Dùng sai công thức tăng SNR của Oversampling:** Oversampling tăng $+10\log_{10}(N)\text{ dB}$ (không phải $6.02 \times N\text{ dB}$).
3. **Chọn tùy tiện $f_s \ge 2B$ cho Bandpass Sampling:** Phải kiểm tra thêm điều kiện không chồng phổ $\frac{2f_H}{n} \le f_s \le \frac{2f_L}{n-1}$.
4. **Nhầm $f_N$ với $f_{\text{fold}}$:** Khi biết $f_s = 16\text{ kHz}$, tần số tối đa không trùm phổ là $f_{\text{fold}} = f_s/2 = 8\text{ kHz}$.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** For $x(t) = 3\cos(200\pi t) + 5\sin(600\pi t)$, what is the minimum Nyquist sampling rate?
A. `300 Hz`
B. `600 Hz`
C. `1200 Hz`
D. `600π Hz`

> **Đáp án đúng:** **B**
> **Giải thích:** $f_1 = 100\text{ Hz}, f_2 = 300\text{ Hz} \implies f_{\max} = 300\text{ Hz} \implies f_N = 2 \times 300 = 600\text{ Hz}$.

**Question 2:** A signal component at `3.5 kHz` is sampled at $f_s = 6\text{ kHz}$. What aliased frequency appears after reconstruction?
A. `1.5 kHz`
B. `2.5 kHz`
C. `3.5 kHz`
D. `0.5 kHz`

> **Đáp án đúng:** **B**
> **Giải thích:** $f_{\text{fold}} = 3\text{ kHz} < 3.5\text{ kHz} \implies f_{\text{alias}} = |3.5 - 6| = 2.5\text{ kHz}$.

**Question 3:** Increasing ADC resolution by `3 bits` improves theoretical SQNR by approximately:
A. `3 dB`
B. `6 dB`
C. `18.06 dB`
D. `24 dB`

> **Đáp án đúng:** **C**
> **Giải thích:** $\Delta\text{SQNR} = 3 \times 6.02 = 18.06\text{ dB}$.

**Question 4:** Which ideal interpolation impulse response achieves perfect reconstruction of a bandlimited signal?
A. Triangular (FOH)
B. Rectangular (ZOH)
C. Sinc function $\text{sinc}(t/T_s)$
D. Exponential decay

> **Đáp án đúng:** **C**
> **Giải thích:** LPF lý tưởng trong miền tần số tương ứng với đáp ứng xung hàm Sinc trong miền thời gian.

**Question 5:** What is the effect of an Oversampling factor $N = 64$ on in-band quantization noise power after digital LPF?
A. Increases by 64×
B. Decreases by 64× (an SNR gain of $\approx 18.06\text{ dB}$)
C. Remains unchanged
D. Drops to zero

> **Đáp án đúng:** **B**
> **Giải thích:** Công suất nhiễu trong băng giảm $N = 64$ lần, tăng SNR thêm $10\log_{10}(64) \approx 18.06\text{ dB}$.
