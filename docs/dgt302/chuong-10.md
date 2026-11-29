# Chapter 10: Design of Digital Filters (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát 4 loại FIR Pha tuyến tính (Type I–IV), phương pháp Cửa sổ (Gibbs ~9%, bảng 5 cửa sổ, Parks–McClellan Equiripple), thiết kế IIR từ mẫu tương tự (Butterworth, Chebyshev I/II, Elliptic), Phép biến đổi Song tuyến tính BLT ($s = \frac{2}{T}\frac{1-z^{-1}}{1+z^{-1}}$), Pre-warping ($\Omega = \frac{2}{T}\tan(\omega/2)$), và 2 bài tập thiết kế từng bước chuẩn.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 10 trình bày lý thuyết và quy trình thiết kế hai họ bộ lọc số kinh điển: **FIR** (luôn ổn định, pha tuyến tính tuyệt đối, bậc cao hơn) và **IIR** (bậc nhỏ, hiệu quả tính toán cao, pha phi tuyến, thiết kế từ mẫu tương tự qua Bilinear Transformation).

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân biệt 4 loại **Linear-Phase FIR (Type I, II, III, IV)** và giới hạn điểm zero bắt buộc tại $\omega = 0, \pi$.
- **CLO 2:** Thiết kế FIR bằng **Window Method** (xử lý **Gibbs Phenomenon**) và hiểu thuật toán **Parks–McClellan (Equiripple)**.
- **CLO 3:** Thiết kế IIR bằng **Bilinear Transformation (BLT)** kết hợp **Pre-warping** chống **Frequency Warping**.
- **CLO 4:** So sánh 4 mẫu tương tự: **Butterworth**, **Chebyshev Type I**, **Chebyshev Type II**, và **Elliptic (Cauer)**.
- **CLO 5:** Hiểu chuyển đổi tần số Constantinides và chuẩn hóa tần số trong `scipy.signal` (`firwin`, `butter`).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Bốn loại FIR Pha Tuyến tính ($\Theta(\omega) = -\alpha\omega$, $\tau_g = \alpha = \text{const}$)

| Loại | Đối xứng $h[n]$ | Độ dài $M$ | Điểm Zero bắt buộc | Ứng dụng & Giới hạn |
| :---: | :--- | :---: | :--- | :--- |
| **Type I** | Symmetric | **Lẻ** | Không có | Linh hoạt nhất — thiết kế mọi loại (`LPF`, `HPF`, `BPF`, `BSF`) |
| **Type II** | Symmetric | **Chẵn** | **$H(\pi) = 0$** | **KHÔNG** dùng cho `HPF` hoặc `BSF` |
| **Type III** | Antisymmetric | **Lẻ** | **$H(0) = 0, H(\pi) = 0$** | Dùng cho Bộ vi phân (Differentiator) & Hilbert Transformer |
| **Type IV** | Antisymmetric | **Chẵn** | **$H(0) = 0$** | **KHÔNG** dùng cho `LPF` |

### 2.2. Thiết kế FIR bằng Phương pháp Cửa sổ & Hiện tượng Gibbs
- $h[n] = h_d[n] \cdot w[n]$ ($0 \le n \le M-1$). Với LPF lý tưởng có tâm $\alpha = (M-1)/2$:
  $$h_d[n] = \frac{\sin[\omega_c(n-\alpha)]}{\pi(n-\alpha)} \quad (n \neq \alpha), \qquad h_d[\alpha] = \frac{\omega_c}{\pi}$$
- **Gibbs Phenomenon:** Cắt đột ngột bằng cửa sổ chữ nhật tạo độ vọt biên độ cố định **`~9%`**. Tăng $M$ chỉ làm hẹp dải chuyển tiếp, **không** triệt tiêu được độ vọt 9% $\implies$ phải đổi sang cửa sổ mượt.

| Cửa sổ | Peak Side-Lobe | Main-Lobe Width | Suy hao Dải chắn ($A_s$) |
| :--- | :---: | :---: | :---: |
| **Rectangular** | `-13 dB` | $4\pi/M$ | `-21 dB` |
| **Bartlett** | `-25 dB` | $8\pi/M$ | `-25 dB` |
| **Hann (Hanning)** | `-31 dB` | $8\pi/M$ | `-44 dB` |
| **Hamming** | `-41 dB` | $8\pi/M$ | **`-53 dB`** |
| **Blackman** | `-57 dB` | $12\pi/M$ | **`-74 dB`** |

- **Parks–McClellan (Equiripple):** Phân bố nhấp nhô đều tối ưu theo chuẩn Chebyshev trên cả dải thông và dải chắn.

### 2.3. Thiết kế IIR bằng Bilinear Transformation (BLT) & Analog Prototypes
- **4 Mẫu Tương tự:**
  - **Butterworth:** Phẳng tối đa (**Maximally Flat**) dải thông, không nhấp nhô, bậc $N$ cao hơn.
  - **Chebyshev Type I:** Equiripple dải thông, đơn điệu dải chắn.
  - **Chebyshev Type II:** Phẳng dải thông, equiripple dải chắn.
  - **Elliptic (Cauer):** Equiripple cả hai dải $\implies$ **bậc $N$ nhỏ nhất**.
- **Bilinear Transformation (không bao giờ bị Aliasing):**
  $$s = \frac{2}{T}\frac{1 - z^{-1}}{1 + z^{-1}} \quad \xrightarrow{T=2} \quad s = \frac{1 - z^{-1}}{1 + z^{-1}}$$
- **Frequency Warping & Pre-warping:**
  $$\Omega = \frac{2}{T}\tan\!\left(\frac{\omega}{2}\right)$$
  Trước khi thiết kế $H(s)$, bắt buộc **pre-warp** $\omega_p, \omega_s$ sang $\Omega_p, \Omega_s$ để tần số cắt số sau BLT rơi đúng vị trí mục tiêu.

### 2.4. Ví dụ Thiết kế Từng bước
1. **FIR LPF ($\omega_c = \pi/6$, $A_s \ge 50\text{ dB}$, $\Delta\omega = 0.1\pi$):** Chọn **Hamming** ($-53\text{ dB} \ge 50\text{ dB}$), $M = 8\pi / (0.1\pi) = 80 \implies$ chọn lẻ **$M = 81$** (Type I, $\alpha = 40$, $h_d[40] = 1/6$).
2. **IIR Butterworth ($\omega_p = 0.2\pi, \omega_s = 0.4\pi, A_p = 1\text{ dB}, A_s = 15\text{ dB}, T=2$):**
   - Pre-warp: $\Omega_p = \tan(0.1\pi) \approx 0.3249$, $\Omega_s = \tan(0.2\pi) \approx 0.7265$.
   - Tính bậc: $N \ge \frac{\log_{10}\sqrt{(10^{1.5}-1)/(10^{0.1}-1)}}{\log_{10}(0.7265/0.3249)} \approx 2.97 \implies \mathbf{N = 3}$.
   - Lấy $H_n(s) = \frac{1}{s^3 + 2s^2 + 2s + 1}$, scale $s \to s/\Omega_c$ ($\Omega_c \approx 0.384$), rồi thế $s = \frac{1-z^{-1}}{1+z^{-1}}$.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Linear-Phase FIR (Type I–IV)** | 4 lớp bộ lọc FIR có trễ nhóm hằng số dựa theo tính đối xứng và tính chẵn/lẻ của $M$ |
| **Gibbs Phenomenon** | Độ vọt biên độ cố định ~9% khi cắt chuỗi Fourier bằng cửa sổ chữ nhật |
| **Parks–McClellan** | Thuật toán thiết kế FIR Equiripple tối ưu theo chuẩn Chebyshev |
| **Bilinear Transformation (BLT)** | Phép thế đại số ánh xạ trục $j\Omega$ lên $|z|=1$ không gây Aliasing |
| **Frequency Warping / Pre-warping** | Méo nén tần số phi tuyến $\Omega = \frac{2}{T}\tan(\omega/2)$ / Tính trước $\Omega_c$ để bù méo |
| **Butterworth / Chebyshev / Elliptic** | Các họ bộ lọc tương tự mẫu dùng thiết kế IIR |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Dùng FIR Type II (chẵn, đối xứng) thiết kế Highpass:** Sai — Type II luôn có $H(\pi) = 0$; phải dùng **Type I** ($M$ lẻ).
2. **Nghĩ tăng $M$ sẽ xóa bỏ độ vọt 9% của Gibbs:** Sai — tăng $M$ chỉ thu hẹp dải chuyển tiếp; phải đổi hàm cửa sổ mượt hơn.
3. **Quên bước Pre-warping trước khi dùng BLT:** Làm tần số cắt của bộ lọc số bị lệch nghiêm trọng ở dải tần cao.
4. **Truyền thẳng Hz vào `scipy.signal.firwin` / `butter`:** Phải chuẩn hóa về khoảng `[0, 1]` bằng `cutoff_hz / (fs / 2)`.
5. **Quên xử lý $0/0$ tại $n = \alpha$:** Tại tâm đối xứng, $h_d[\alpha] = \frac{\omega_c}{\pi}$.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** Why is it impossible to design a Highpass FIR filter using a **Type II** Linear-Phase FIR structure (symmetric, even length $M$)?
A. Its phase is nonlinear
B. Its transfer function has a mandatory zero at $\omega = \pi$ ($H(\pi) = 0$)
C. Its impulse response is infinite
D. It requires feedback

> **Đáp án đúng:** **B**
> **Giải thích:** Type II luôn buộc $H(\pi) = 0$, triệt tiêu tần số cao tại Nyquist nên không làm được bộ lọc thông cao.

**Question 2:** What is the effect of increasing filter length $M$ in the Rectangular Window Method?
A. Completely eliminates the Gibbs overshoot
B. Narrows the transition band, while peak ripple amplitude remains approximately `9%`
C. Increases peak sidelobe above `-13 dB`
D. Converts FIR into IIR

> **Đáp án đúng:** **B**
> **Giải thích:** Tăng $M$ làm hẹp búp chính ($4\pi/M$) nhưng độ vọt ~9% của hiện tượng Gibbs không mất đi.

**Question 3:** Which analog prototype has a maximally flat passband with no ripple?
A. Chebyshev Type I
B. Elliptic (Cauer)
C. Butterworth
D. Chebyshev Type II

> **Đáp án đúng:** **C**
> **Giải thích:** Bộ lọc Butterworth phẳng tối đa (maximally flat) trong dải thông, không nhấp nhô.

**Question 4:** Why is **Pre-warping** mandatory when designing a digital IIR filter using the Bilinear Transformation (BLT)?
A. To prevent time-domain aliasing
B. To compensate for the nonlinear frequency compression $\Omega = \frac{2}{T}\tan(\omega/2)$
C. To make IIR coefficients symmetric
D. To ensure causality

> **Đáp án đúng:** **B**
> **Giải thích:** Pre-warping uốn trước tần số tương tự để sau khi BLT nén tần số phi tuyến, tần số cắt số rơi đúng vào $\omega_c$ mong muốn.

**Question 5:** An FIR lowpass filter requires $A_s \ge 50\text{ dB}$ and $\Delta\omega = 0.1\pi$. Which window and minimum odd length $M$ should be chosen?
A. Rectangular, $M = 41$
B. Hanning, $M = 61$
C. Hamming, $M = 81$
D. Blackman, $M = 121$

> **Đáp án đúng:** **C**
> **Giải thích:** Hamming đạt $-53\text{ dB} \ge 50\text{ dB}$ với $M = 8\pi/(0.1\pi) = 80 \implies$ chọn lẻ $M = 81$ (Type I).
