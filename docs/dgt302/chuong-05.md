# Chapter 5: Frequency Domain Analysis of LTI Systems (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát hàm đáp ứng tần số $H(e^{j\omega})$, thuộc tính Eigenfunction, Group Delay $\tau_g(\omega) = -\frac{d\theta}{d\omega}$, đánh giá hình học Pole–Zero, các bộ lọc chuyên biệt (All-Pass, Minimum/Maximum-Phase, Notch, Comb, Resonator), Định lý Wiener–Khinchin, Deconvolution và 2 ví dụ tính toán chuẩn.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 5 trình bày phương pháp phân tích hệ thống LTI trong miền tần số qua hàm đáp ứng tần số $H(e^{j\omega})$, đánh giá đáp ứng xác lập sóng sin, phương pháp hình học Pole–Zero, các bộ lọc chuyên biệt và phổ công suất (PSD).

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Biểu diễn hàm đáp ứng tần số $H(e^{j\omega}) = |H(e^{j\omega})|e^{j\theta(\omega)}$ và hiểu quan hệ $Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega})$.
- **CLO 2:** Vận dụng thuộc tính **Eigenfunction** của sóng sin/mũ phức để tính đáp ứng xác lập $y_{ss}[n]$ và **Group Delay** $\tau_g(\omega)$.
- **CLO 3:** Đánh giá biên độ & pha bằng phương pháp hình học **Pole–Zero**; phân biệt **All-Pass**, **Minimum-Phase**, **Maximum-Phase**.
- **CLO 4:** Nhận diện thiết kế của **Notch**, **Comb**, **Resonator** và bộ lọc chọn tần (`LPF`/`HPF`/`BPF`).
- **CLO 5:** Vận dụng Định lý **Wiener–Khinchin** ($S_{yy}(e^{j\omega}) = S_{xx}(e^{j\omega})|H(e^{j\omega})|^2$) và điều kiện **Deconvolution / Inverse System**.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Hàm Đáp ứng Tần số, Eigenfunction & Group Delay
- **Định nghĩa:** $H(e^{j\omega}) = \sum_{n=-\infty}^{\infty} h[n]e^{-j\omega n} = |H(e^{j\omega})|e^{j\theta(\omega)}$.
- **Thuộc tính Eigenfunction (Đáp ứng xác lập sóng sin):** Với $x[n] = A\cos(\omega_0 n + \phi)$:
  $$y_{ss}[n] = A\left|H(e^{j\omega_0})\right|\cos\!\left(\omega_0 n + \phi + \angle H(e^{j\omega_0})\right)$$
  *(Tần số $\omega_0$ không đổi; chỉ biên độ nhân $|H(e^{j\omega_0})|$ và pha cộng thêm $\angle H(e^{j\omega_0})$).*
- **Group Delay (Trễ nhóm):**
  $$\tau_g(\omega) = -\frac{d}{d\omega}\theta(\omega)$$
  Truyền dẫn không méo pha khi $\theta(\omega) = -\tau\omega \implies \tau_g(\omega) = \tau$ (hằng số).

### 2.2. Đánh giá Hình học Pole–Zero & Các Bộ lọc Chuyên biệt
- $|H(e^{j\omega})| = |G|\frac{\prod |e^{j\omega} - z_k|}{\prod |e^{j\omega} - p_k|}$: **Zeros** gần đường tròn đơn vị $\rightarrow$ thung lũng/triệt tiêu; **Poles** gần đường tròn đơn vị $\rightarrow$ đỉnh cộng hưởng.

| Loại bộ lọc / Hệ thống | Vị trí Poles & Zeros | Đặc tính & Ứng dụng |
| :--- | :--- | :--- |
| **All-Pass Filter** | $z_k = 1/p_k^*$ (đối xứng qua đường tròn đơn vị) | $|H(e^{j\omega})| = A$ (hằng số) $\rightarrow$ bù pha (**Phase Equalization**) |
| **Minimum-Phase** | Mọi $|p_k| < 1$ và $|z_k| < 1$ | Năng lượng tập trung sớm nhất, độ trễ pha nhỏ nhất, $H^{-1}(z)$ nhân quả & ổn định |
| **Notch Filter** | Zeros **trên** $|z|=1$ tại $e^{\pm j\omega_0}$; Poles sát sau $r e^{\pm j\omega_0}$ | Triệt dải hẹp (loại nhiễu điện lưới `50/60 Hz`) |
| **Resonator Filter** | Cặp cực $p = re^{\pm j\omega_0}$ rất sát $|z|=1$ ($r \to 1$) | Tạo đỉnh cộng hưởng sắc nhọn tại $\omega_0$ |
| **Comb Filter** | Cực/không điểm lặp đều theo góc | Đáp ứng dạng răng lược, lọc/tăng cường hài bậc |

### 2.3. Định lý Wiener–Khinchin & Deconvolution
- **Wiener–Khinchin:** $S_{xx}(e^{j\omega}) = \text{DTFT}\{R_{xx}(m)\}$, và qua hệ LTI: $S_{yy}(e^{j\omega}) = S_{xx}(e^{j\omega})|H(e^{j\omega})|^2$.
- **Deconvolution ($X = Y/H$):** Chỉ khả thi và ổn định nếu $H(z)$ **không có zero nào nằm trên đường tròn đơn vị**.

### 2.4. Ví dụ Tính toán Chuẩn
1. **Đáp ứng xác lập:** $h[n] = (0.5)^n u[n]$, $x[n] = 4\cos(\frac{\pi}{3}n + \frac{\pi}{6})$:
   - $H(e^{j\pi/3}) = \frac{1}{1 - 0.5(0.5 - j\frac{\sqrt{3}}{2})} = \frac{1}{0.75 + j\frac{\sqrt{3}}{4}} \implies |H| = \frac{2}{\sqrt{3}}$, $\angle H = -\frac{\pi}{6}$.
   - $y_{ss}[n] = \frac{8}{\sqrt{3}}\cos\!\left(\frac{\pi}{3}n\right)$.
2. **LPF lý tưởng pha 0** ($\omega_c = \pi/3$): $h[n] = \frac{\sin(\frac{\pi}{3}n)}{\pi n}$ ($n \neq 0$), $h[0] = \frac{\omega_c}{\pi} = \frac{1}{3}$.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Eigenfunction** | Hàm riêng (sóng sin/mũ phức) qua hệ LTI giữ nguyên tần số, chỉ đổi biên độ & pha |
| **Group Delay ($\tau_g(\omega)$)** | Trễ nhóm $-\frac{d\theta}{d\omega}$ — độ trễ thời gian của đường bao tín hiệu |
| **All-Pass Filter** | Bộ lọc có đáp ứng biên độ phẳng tuyệt đối, dùng cân bằng pha |
| **Notch / Resonator Filter** | Bộ lọc triệt dải hẹp (zero trên $|z|=1$) / Bộ lọc cộng hưởng (pole sát $|z|=1$) |
| **Wiener–Khinchin Theorem** | Mật độ phổ công suất PSD là DTFT của hàm tự tương quan $R_{xx}(m)$ |
| **Deconvolution** | Giải chập khôi phục $x[n]$ từ $y[n]$ bằng hệ nghịch đảo $H^{-1}(e^{j\omega})$ |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quên dấu trừ trong Group Delay:** Với $\theta(\omega) = -4\omega$, $\tau_g(\omega) = -\frac{d(-4\omega)}{d\omega} = \mathbf{+4}$ mẫu (không phải `-4`).
2. **Nghĩ Minimum-Phase có biên độ nhỏ nhất:** Minimum-Phase và Maximum-Phase có thể có cùng $|H(e^{j\omega})|$; điểm khác biệt là mọi Zero nằm trong $|z| < 1$ giúp trễ pha nhỏ nhất và tích lũy năng lượng nhanh nhất.
3. **Đảo ngược vị trí Pole/Zero của Notch và Resonator:** **Notch** đặt **Zero** trên $|z|=1$; **Resonator** đặt **Pole** sát $|z|=1$.
4. **Nghĩ mọi hệ ổn định đều giải chập được:** Nếu $H(z)$ có Zero trên đường tròn đơn vị, $H^{-1}(z)$ sẽ có Pole trên $|z|=1$ gây mất ổn định.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** Why are complex sinusoids $x[n] = e^{j\omega_0 n}$ called eigenfunctions of LTI systems?
A. They alter the frequency at the output
B. The output has the exact same frequency, modified only in amplitude and phase
C. The system output is always zero
D. They linearize nonlinear systems

> **Đáp án đúng:** **B**
> **Giải thích:** $y[n] = H(e^{j\omega_0})e^{j\omega_0 n}$ giữ nguyên tần số $\omega_0$, chỉ nhân biên độ $|H|$ và cộng pha $\angle H$.

**Question 2:** An LTI system has $H(e^{j\omega}) = \frac{1}{1 - 0.5e^{-j\omega}}$. For a DC input $x[n] = 2$, what is $y_{ss}[n]$?
A. `1`
B. `2`
C. `4`
D. `0`

> **Đáp án đúng:** **C**
> **Giải thích:** DC ứng với $\omega = 0 \implies H(e^{j0}) = \frac{1}{1 - 0.5} = 2 \implies y_{ss}[n] = 2 \times 2 = 4$.

**Question 3:** Which statement correctly describes a **Minimum-Phase System**?
A. All of its poles and zeros lie strictly inside the unit circle
B. All zeros lie outside while poles lie inside
C. Its magnitude response is identically zero
D. It produces maximum phase distortion

> **Đáp án đúng:** **A**
> **Giải thích:** Hệ Minimum-Phase nhân quả ổn định có mọi cực $|p_k|<1$ và mọi zero $|z_k|<1$.

**Question 4:** What is the primary role of a **Notch Filter** in DSP?
A. Amplify low frequencies and attenuate high frequencies
B. Pass all frequencies with unity gain
C. Eliminate a narrow band of interference (such as `50/60 Hz` power-line hum)
D. Generate periodic harmonics

> **Đáp án đúng:** **C**
> **Giải thích:** Notch filter đặt cặp zero trên đường tròn đơn vị tại $\omega_0$ để triệt tiêu nhiễu dải hẹp như `50/60 Hz`.

**Question 5:** According to the **Wiener–Khinchin Theorem**, how is Power Spectral Density $S_{xx}(e^{j\omega})$ related to Autocorrelation $R_{xx}(m)$?
A. Time-domain derivative of $R_{xx}(m)$
B. The DTFT of $R_{xx}(m)$
C. Inverse convolution of $R_{xx}(m)$
D. Completely independent

> **Đáp án đúng:** **B**
> **Giải thích:** $S_{xx}(e^{j\omega}) = \sum_{m=-\infty}^{\infty} R_{xx}(m)e^{-j\omega m} = \text{DTFT}\{R_{xx}(m)\}$.
