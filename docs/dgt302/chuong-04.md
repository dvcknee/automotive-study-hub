# Chapter 4: Frequency Analysis of Signals (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát ma trận 4 phép biến đổi Fourier (`CTFS`, `CTFT`, `DTFS`, `DTFT`), tính tuần hoàn $2\pi$ của DTFT, tính đối xứng Hermitian cho tín hiệu thực, Định lý Parseval, mật độ phổ năng lượng ESD / công suất PSD, quan hệ DTFT–z-Transform (đã hiệu chỉnh ví dụ ROC trong Bẫy 2), và hoàn thiện đầy đủ 5 câu MCQ chuẩn FE.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 4 xây dựng khung phân tích phổ tần số cho tín hiệu thời gian liên tục (CT) và rời rạc (DT), giúp chuyển phép chập thành phép nhân đại số và đánh giá phân bố năng lượng/công suất của tín hiệu trên miền tần số.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân biệt tần số $f$ (Hz), $\Omega = 2\pi f$ (rad/s) và tần số góc rời rạc $\omega = \Omega T_s$ (rad/sample); điều kiện tuần hoàn và hiện tượng Aliasing.
- **CLO 2:** Phân biệt và vận dụng 4 phép biến đổi Fourier: **CTFS**, **CTFT**, **DTFS**, **DTFT**.
- **CLO 3:** Vận dụng các tính chất DTFT (Linearity, Time/Frequency Shifting, Convolution) và tính **đối xứng Hermitian** cho tín hiệu thực.
- **CLO 4:** Tính **Mật độ phổ năng lượng (ESD)**, **Mật độ phổ công suất (PSD)** và áp dụng **Định lý Parseval**.
- **CLO 5:** Liên hệ DTFT với Biến đổi z trên đường tròn đơn vị ($z = e^{j\omega}$) và phân tích băng thông (**Bandwidth**).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Ma trận 4 Phép biến đổi Fourier

| Miền thời gian | Phép biến đổi | Đặc điểm miền tần số |
| :--- | :--- | :--- |
| Liên tục, Tuần hoàn | **CTFS** | Phổ **rời rạc**, không tuần hoàn ($C_k$) |
| Liên tục, Không tuần hoàn | **CTFT** | Phổ **liên tục**, không tuần hoàn ($X(\Omega)$) |
| Rời rạc, Tuần hoàn | **DTFS** | Phổ **rời rạc** & **tuần hoàn** chu kỳ $N$ |
| Rời rạc, Không tuần hoàn | **DTFT** | Phổ **liên tục** & **tuần hoàn chu kỳ $2\pi$** ($X(\omega)$) |

- **Công thức DTFT:**
  $$X(\omega) = \sum_{n=-\infty}^{\infty} x[n]e^{-j\omega n}, \qquad x[n] = \frac{1}{2\pi}\int_{-\pi}^{\pi} X(\omega)e^{j\omega n}\,d\omega$$
  *(Tính chất cốt lõi: $X(\omega + 2\pi) = X(\omega)$).*

### 2.2. Các Tính chất DTFT & Đối xứng Hermitian
- **Time Shifting:** $x[n - n_0] \longleftrightarrow X(\omega)e^{-j\omega n_0}$ (lệch pha tuyến tính, không đổi biên độ).
- **Frequency Shifting (Modulation):** $x[n]e^{j\omega_0 n} \longleftrightarrow X(\omega - \omega_0)$.
- **Convolution Theorem:** $x[n] * h[n] \longleftrightarrow X(\omega)H(\omega)$.
- **Đối xứng Hermitian (khi $x[n]$ là tín hiệu thực):** $X(\omega) = X^*(-\omega)$
  - $|X(\omega)|$ và $\text{Re}\{X(\omega)\}$ là **hàm chẵn**.
  - $\theta(\omega)$ và $\text{Im}\{X(\omega)\}$ là **hàm lẻ**.

### 2.3. Định lý Parseval, ESD, PSD & Liên hệ Biến đổi z
- **Định lý Parseval (bảo toàn năng lượng):**
  $$E = \sum_{n=-\infty}^{\infty} |x[n]|^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi} |X(\omega)|^2\,d\omega$$
- **Energy Spectral Density (ESD):** $S_{xx}(\omega) = |X(\omega)|^2$.
- **Power Spectral Density (PSD — tín hiệu tuần hoàn):** $S_{xx}(\omega) = 2\pi \sum_{k=-\infty}^{\infty} |C_k|^2 \delta(\omega - k\omega_0)$.
- **Quan hệ với Biến đổi z:** $X(\omega) = X(z)\big|_{z = e^{j\omega}}$ **khi và chỉ khi đường tròn đơn vị $|z| = 1$ nằm trong ROC**.
  - **Zeros** gần đường tròn đơn vị $\rightarrow$ suy giảm/triệt tiêu biên độ phổ.
  - **Poles** gần đường tròn đơn vị $\rightarrow$ tạo đỉnh cộng hưởng/khuếch đại phổ.

### 2.4. Ví dụ Tính toán Chuẩn từ Slide
1. **DTFT & ESD của $x[n] = a^n u[n]$ ($|a| < 1$):**
   $$X(\omega) = \frac{1}{1 - a e^{-j\omega}}, \qquad S_{xx}(\omega) = |X(\omega)|^2 = \frac{1}{1 - 2a\cos\omega + a^2}$$
2. **Inverse DTFT của bộ lọc thông thấp lý tưởng** ($X(\omega) = 1$ với $|\omega| \le \omega_c$, bằng $0$ còn lại):
   $$x[n] = \frac{\sin(\omega_c n)}{\pi n} \quad (n \neq 0), \qquad x[0] = \frac{\omega_c}{\pi}$$
   *(Với $\omega_c = \pi/2 \implies x[0] = 1/2$).*

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **DTFT** | Biến đổi Fourier thời gian rời rạc — phổ liên tục và tuần hoàn chu kỳ $2\pi$ |
| **Parseval's Theorem** | Định lý bảo toàn năng lượng giữa miền thời gian và miền tần số |
| **ESD / PSD** | Mật độ phổ năng lượng ($|X(\omega)|^2$) / Mật độ phổ công suất |
| **Hermitian Symmetry** | Tính đối xứng liên hợp phức $X(\omega) = X^*(-\omega)$ của tín hiệu thực |
| **Unit Circle ($z = e^{j\omega}$)** | Đường tròn bán kính 1 trên mặt phẳng $z$, nơi đánh giá DTFT |
| **Bandwidth ($BW$)** | Độ rộng dải tần $f_{\max} - f_{\min}$ (Audio: `20 Hz–20 kHz`, Speech: `300 Hz–3.4 kHz`) |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quên DTFT tuần hoàn với chu kỳ $2\pi$:** Inverse DTFT chỉ lấy tích phân trên **một chu kỳ** $[-\pi, \pi]$, không phải $(-\infty, +\infty)$.
2. **Thay $z = e^{j\omega}$ khi $|z| = 1 \notin \text{ROC}$:** Ví dụ $x[n] = 2^n u[n]$ có $X(z) = \frac{1}{1 - 2z^{-1}}$ với ROC $|z| > 2$ — **không** chứa đường tròn đơn vị nên DTFT **không tồn tại**.
3. **Quên hệ số $\frac{1}{2\pi}$ trong Parseval:** $E = \frac{1}{2\pi}\int_{-\pi}^{\pi} |X(\omega)|^2\,d\omega$.
4. **Nhầm chẵn/lẻ của phổ tín hiệu thực:** Biên độ & phần thực là **chẵn**; pha & phần ảo là **lẻ**.
5. **Nhầm $\Omega$ (rad/s) với $\omega$ (rad/sample):** Quan hệ đúng là $\omega = \Omega T_s = \Omega / f_s$.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** What is the fundamental property of the spectrum obtained from the DTFT of any discrete-time sequence?
A. Discrete and non-periodic
B. Continuous and periodic with period $2\pi$
C. Continuous and non-periodic from $-\infty$ to $+\infty$
D. Discrete and periodic with period $\pi$

> **Đáp án đúng:** **B**
> **Giải thích:** Phổ DTFT $X(\omega)$ luôn là hàm liên tục theo $\omega$ và tuần hoàn với chu kỳ $2\pi$.

**Question 2:** According to Parseval's Theorem, if the total energy of $x[n]$ is $E = 10$, what is the value of $\int_{-\pi}^{\pi} |X(\omega)|^2\,d\omega$?
A. `10`
B. $5\pi$
C. $20\pi$
D. $10\pi$

> **Đáp án đúng:** **C**
> **Giải thích:** $E = \frac{1}{2\pi}\int_{-\pi}^{\pi} |X(\omega)|^2\,d\omega = 10 \implies \int_{-\pi}^{\pi} |X(\omega)|^2\,d\omega = 20\pi$.

**Question 3:** For a real-valued discrete-time signal $x[n]$, which symmetry property holds for $|X(\omega)|$ and $\theta(\omega)$?
A. $|X(\omega)|$ is odd, $\theta(\omega)$ is even
B. Both are even
C. $|X(\omega)|$ is even, $\theta(\omega)$ is odd
D. Both are odd

> **Đáp án đúng:** **C**
> **Giải thích:** Theo đối xứng Hermitian $X(\omega) = X^*(-\omega)$, biên độ $|X(\omega)|$ là hàm chẵn và góc pha $\theta(\omega)$ là hàm lẻ.

**Question 4:** Under what condition can the DTFT $X(\omega)$ be obtained directly by evaluating the z-transform $X(z)$ at $z = e^{j\omega}$?
A. Always, regardless of the ROC
B. If and only if the ROC of $X(z)$ contains the unit circle $|z| = 1$
C. Only when $X(z)$ has no zeros inside the unit circle
D. Only for periodic discrete-time signals

> **Đáp án đúng:** **B**
> **Giải thích:** Phép thế $z = e^{j\omega}$ chỉ hợp lệ và hội tụ khi đường tròn đơn vị $|z| = 1$ nằm trong ROC của $X(z)$.

**Question 5:** What is the Energy Spectral Density $S_{xx}(\omega) = |X(\omega)|^2$ of the causal exponential signal $x[n] = (0.5)^n u[n]$?
A. $\frac{1}{1 - 0.5\cos\omega + 0.25}$
B. $\frac{1}{1 - \cos\omega + 0.25}$
C. $\frac{1}{1 + \cos\omega + 0.25}$
D. $\frac{1}{1.25 - 2\cos\omega}$

> **Đáp án đúng:** **B**
> **Giải thích:** Với $a = 0.5$: $S_{xx}(\omega) = \frac{1}{1 - 2a\cos\omega + a^2} = \frac{1}{1 - \cos\omega + 0.25}$.
