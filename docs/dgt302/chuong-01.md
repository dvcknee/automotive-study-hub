# Chapter 1: Introduction to Digital Signal Processing (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ kiến trúc hệ thống DSP (Anti-Aliasing Filter, ADC, Harvard DSP Core, DAC, Reconstruction Filter), phân loại tín hiệu 4 trục, công thức SQNR ($\text{SNR} \approx 6.02Q + 1.76\text{ dB}$), Định lý Nyquist-Shannon ($F_N = 2F_{\max}$, $F_{\text{fold}} = F_s/2$, $F_{\text{alias}} = |F - kF_s|$), 3 bài tập tính toán từng bước và 5 câu MCQ chuẩn FE.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 1 thiết lập nền tảng lý thuyết và kiến trúc hệ thống cho môn **Digital Signal Processing (`DGT302`)** theo giáo trình *Proakis & Manolakis (5th Ed.)*, giúp chuyển đổi tư duy từ xử lý tín hiệu tương tự (Analog) sang xử lý trong miền số (Digital).

### Mục tiêu học tập (CLO Mapping)
- **CLO 1 (Kiến trúc hệ thống DSP):** Hiểu chuỗi xử lý tín hiệu số: Thu nhận $\rightarrow$ Chống trùm phổ $\rightarrow$ ADC $\rightarrow$ DSP Core $\rightarrow$ DAC $\rightarrow$ Tái tạo.
- **CLO 2 (DSP vs Analog):** Phân tích ưu điểm vượt trội của DSP (ổn định, tái lập, linh hoạt phần mềm, kháng nhiễu, dễ mã hóa).
- **CLO 3 (Phân loại tín hiệu):** Phân loại tín hiệu theo 4 trục độc lập: Thời gian, Biên độ, Cấu trúc/Số chiều, và Bản chất (Định hình vs Ngẫu nhiên).
- **CLO 4 (Lấy mẫu & Nyquist):** Áp dụng định lý **Nyquist-Shannon**, phân biệt $F_N$ và $F_{\text{fold}}$, tính tần số trùm phổ $F_{\text{alias}}$ và tỉ số SQNR.
- **CLO 5 (Ứng dụng):** Liên kết với âm thanh, viễn thông, y sinh, xử lý ảnh/video và radar/ô tô.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Sơ đồ khối Hệ thống DSP
```text
Physical  ──► Sensor /   ──► Anti-Aliasing ──► ADC (Fs, Q) ──► Digital Processor ──► DAC & Reconstruction ──► y(t)
Signal        Transducer     LPF (< Fs/2)        x[n]          (Harvard, MAC)        Smooth LPF
```
- **Anti-Aliasing Filter:** Bộ lọc thông thấp tương tự đặt **trước ADC** để cắt bỏ mọi tần số $> F_s/2$, ngăn hiện tượng Aliasing.
- **ADC:** Rời rạc hóa thời gian (**Sampling**, tần số $F_s$) và rời rạc hóa biên độ (**Quantization**, độ phân giải $Q$ bits, $L = 2^Q$ mức).
- **DSP Core:** Thường dùng **kiến trúc Harvard** (tách Program Memory và Data Memory), tối ưu phép nhân–tích lũy **MAC** ($A \leftarrow A + B \times C$) và DMA.
- **DAC & Reconstruction Filter:** Chuyển $y[n]$ thành tín hiệu bậc thang rồi làm mịn bằng LPF tương tự để tái tạo $y(t)$.

### 2.2. So sánh DSP vs Analog

| Tiêu chí | Analog Processing | Digital Signal Processing (DSP) |
| :--- | :--- | :--- |
| **Phụ thuộc phần cứng** | Trôi theo nhiệt độ, lão hóa R/L/C, dung sai linh kiện | Xác định bởi hệ số toán học chính xác, bất biến theo thời gian |
| **Tính linh hoạt** | Sửa mạch phần cứng, khó nâng cấp | Nạp lại phần mềm/hệ số dễ dàng |
| **Tích lũy nhiễu** | Nhiễu & méo tích lũy qua từng tầng | Kiểm soát được qua độ dài từ (16/32/64-bit) |
| **Lưu trữ & Bảo mật** | Suy hao theo thời gian, khó mã hóa | Lưu trữ không hao hụt, dễ nén & mã hóa |

### 2.3. Phân loại Tín hiệu theo 4 Trục Độc lập
1. **Miền thời gian:** Liên tục $x(t)$ ($t \in \mathbb{R}$) vs Rời rạc $x[n] = x(nT_s)$ ($n \in \mathbb{Z}$).
2. **Miền biên độ:** Liên tục vs Định lượng (Quantized, $L = 2^Q$ mức: 8-bit = 256, 16-bit = 65,536, 24-bit = 16,777,216).
   - Sai số định lượng: $e[n] = x_q[n] - x[n]$.
   - **Công thức SQNR:**
     $$\text{SNR} \approx 6.02 \cdot Q + 1.76\text{ (dB)}$$
     *(Mỗi 1 bit tăng thêm làm SNR tăng xấp xỉ **$6.02\text{ dB}$**).*
3. **Cấu trúc & Số chiều:**
   - **Dimensionality** (số biến độc lập): 1D (tiếng nói $x(t)$), 2D (ảnh $I(x,y)$), 3D (video $V(x,y,t)$).
   - **Multichannel** (nhiều cảm biến cùng biến thời gian $t$): Stereo 2 kênh, ECG 12 chuyển đạo (**1D Multichannel**).
4. **Bản chất:** **Deterministic** (xác định bằng công thức như $\cos(\Omega t)$, $u(t)$) vs **Random / Stochastic** (nhiễu nhiệt, nhiễu Gaussian).

### 2.4. Định lý Nyquist-Shannon & Aliasing
- **Điều kiện lấy mẫu không mất thông tin:** $F_s > 2 F_{\max}$.
- **Nyquist Rate:** $F_N = 2 F_{\max}$ (tần số lấy mẫu tối thiểu).
- **Folding Frequency:** $F_{\text{fold}} = \frac{F_s}{2}$ (tần số tín hiệu cao nhất hệ thống biểu diễn được không trùm phổ).
- **Aliasing:** Nếu $F > F_s/2$, phổ bị gấp về dải $[0, F_s/2]$ theo công thức:
  $$F_{\text{alias}} = |F - k F_s|, \quad k \in \mathbb{Z}$$

### 2.5. Bài tập tính toán chuẩn từ Slide
1. **Tìm Nyquist Rate:** $x_a(t) = 3\cos(50\pi t) + 10\sin(300\pi t) - \cos(100\pi t)$.
   - $F_1 = 25\text{ Hz}$, $F_2 = 150\text{ Hz}$, $F_3 = 50\text{ Hz} \implies F_{\max} = 150\text{ Hz} \implies F_N = 2 \times 150 = \mathbf{300\text{ Hz}}$.
2. **Lấy mẫu:** $x_a(t) = 3\cos(100\pi t)$ ($F = 50\text{ Hz}$, $F_N = 100\text{ Hz}$) lấy mẫu với $F_s = 200\text{ Hz}$:
   - Thay $t = n/200 \implies x[n] = 3\cos\left(\frac{\pi}{2}n\right)$ ($\omega = \frac{\pi}{2}\text{ rad/sample}$, $f = \frac{1}{4}\text{ cycles/sample}$).
3. **Tính tuần hoàn của tín hiệu rời rạc:**
   - $x_a(t) = 3\cos(5t + \pi/6)$: **Luôn tuần hoàn**, $T_0 = \frac{2\pi}{5}\text{ s}$.
   - $x[n] = 3\cos(5n + \pi/6)$: $\frac{\omega}{2\pi} = \frac{5}{2\pi}$ vô tỉ $\implies$ **Không tuần hoàn**.
   - $x[n] = \cos(\pi n/2) - \sin(\pi n/8) + 3\cos(\pi n/4 + \pi/3)$: $N_1 = 4, N_2 = 16, N_3 = 8 \implies$ **Tuần hoàn** với $N_0 = \text{LCM}(4, 16, 8) = \mathbf{16}$.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Anti-Aliasing Filter** | Bộ lọc thông thấp tương tự đặt trước ADC để cắt tần số $> F_s/2$ |
| **Reconstruction Filter** | Bộ lọc thông thấp tương tự đặt sau DAC để làm mịn tín hiệu bậc thang |
| **Nyquist Rate ($F_N$)** | Tần số lấy mẫu tối thiểu lý thuyết ($F_N = 2F_{\max}$) |
| **Folding Frequency ($F_{\text{fold}}$)** | Giới hạn trần tần số tín hiệu ($F_s/2$) không bị trùm phổ |
| **Aliasing** | Hiện tượng trùm phổ khi tần số cao hơn $F_s/2$ bị gấp về dải tần thấp |
| **Quantization / SQNR** | Định lượng biên độ / Tỉ số tín hiệu trên nhiễu định lượng ($\approx 6.02Q + 1.76\text{ dB}$) |
| **Harvard Architecture & MAC** | Kiến trúc tách bộ nhớ lệnh–dữ liệu & phép nhân–tích lũy đặc trưng của DSP |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm $\Omega$ (rad/s) với $F$ (Hz):** Trong $\cos(100\pi t)$, $\Omega = 100\pi \implies F = \frac{100\pi}{2\pi} = 50\text{ Hz}$ (không phải $100\pi\text{ Hz}$).
2. **Tưởng tín hiệu sin rời rạc nào cũng tuần hoàn:** $\cos(\omega n)$ chỉ tuần hoàn khi $\frac{\omega}{2\pi}$ là **số hữu tỉ**; ví dụ $\cos(3n)$ **không tuần hoàn**.
3. **Nhầm $F_N$ và $F_{\text{fold}}$:** Khi biết $F_s = 1000\text{ Hz}$, tần số trần không bị aliasing là $F_{\text{fold}} = F_s/2 = 500\text{ Hz}$.
4. **Tính sai độ tăng SQNR:** Tăng $k$ bit làm SNR tăng thêm $\approx 6.02k\text{ dB}$ (tăng 4 bit $\implies +24\text{ dB}$).
5. **Nhầm Multichannel với Multidimensional:** ECG 12 chuyển đạo là **1D Multichannel** (1 biến thời gian $t$), không phải 12D.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** An analog signal is given by $x_a(t) = 4\cos(100\pi t) + 7\sin(400\pi t) - 2\cos(250\pi t)$. What is the Nyquist sampling rate?
A. `200 Hz`
B. `400 Hz`
C. `800 Hz`
D. `400π Hz`

> **Đáp án đúng:** **B**
> **Giải thích:** $F_1 = 50\text{ Hz}, F_2 = 200\text{ Hz}, F_3 = 125\text{ Hz} \implies F_{\max} = 200\text{ Hz} \implies F_N = 2F_{\max} = 400\text{ Hz}$.

**Question 2:** Which of the following discrete-time signals is **PERIODIC**?
A. $x[n] = \cos(0.4n)$
B. $x[n] = 5\sin\left(\frac{3\pi}{7}n + \frac{\pi}{4}\right)$
C. $x[n] = \exp(j2n)$
D. $x[n] = \cos(n/4) + \sin(\pi n/4)$

> **Đáp án đúng:** **B**
> **Giải thích:** Chỉ đáp án B có $\frac{\omega}{2\pi} = \frac{3\pi/7}{2\pi} = \frac{3}{14}$ là số hữu tỉ (chu kỳ cơ sở $N = 14$).

**Question 3:** If the resolution of an ADC is increased from `10 bits` to `14 bits`, by how much does the SQNR approximately increase?
A. `4 dB`
B. `8 dB`
C. `24 dB`
D. `40 dB`

> **Đáp án đúng:** **C**
> **Giải thích:** Tăng thêm 4 bit $\implies \Delta\text{SQNR} \approx 4 \times 6.02 \approx 24.08\text{ dB}$.

**Question 4:** What is the primary purpose of inserting an **Anti-Aliasing Filter** before the ADC in a DSP system?
A. To convert discrete-time signals into continuous-time signals
B. To amplify high-frequency components
C. To attenuate frequencies above half the sampling rate ($F_s/2$) to prevent spectral overlapping
D. To eliminate ADC quantization noise

> **Đáp án đúng:** **C**
> **Giải thích:** Bộ lọc thông thấp tương tự Anti-Aliasing giới hạn băng thông tín hiệu nhỏ hơn $F_s/2$ trước khi lấy mẫu để tránh hiện tượng Aliasing.

**Question 5:** An analog signal $x_a(t) = \cos(300\pi t)$ is sampled at $F_s = 200\text{ Hz}$. What is the resulting aliased frequency after reconstruction?
A. `50 Hz`
B. `100 Hz`
C. `150 Hz`
D. `300 Hz`

> **Đáp án đúng:** **A**
> **Giải thích:** $F = 150\text{ Hz} > F_{\text{fold}} = 100\text{ Hz} \implies F_{\text{alias}} = |F - F_s| = |150 - 200| = 50\text{ Hz}$.
