# Chapter 13: Linear Prediction and Optimum Linear Filters (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát mô hình tham số AR / MA / ARMA, Dự báo tuyến tính tiến/lùi, Nguyên lý Vuông góc, hệ phương trình Yule–Walker ($\mathbf{\Gamma}_p \mathbf{a}_p = -\mathbf{\gamma}_p$), thuật toán đệ quy Levinson–Durbin ($O(p^2)$) & cấu trúc Lattice ($|K_m| < 1$), hệ Wiener–Hopf ($\mathbf{\Gamma}_{xx}\mathbf{h} = \mathbf{\gamma}_{dx}$), chuẩn hóa chỉ số ma trận và hiệu chỉnh làm tròn Ví dụ 2 Wiener FIR 2-tap.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 13 mở rộng xử lý tín hiệu sang **tín hiệu ngẫu nhiên (Random / Stochastic Signals)** như tiếng nói, nhiễu kênh truyền và radar: mô hình hóa tham số **AR/MA/ARMA**, dự báo tuyến tính **Yule–Walker / Levinson–Durbin**, và thiết kế **Bộ lọc Tối ưu Wiener (MMSE)**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân biệt mô hình tham số **AR($p$)** (All-Pole), **MA($q$)** (All-Zero) và **ARMA($p,q$)** theo mô hình đổi mới (Innovations Representation).
- **CLO 2:** Thiết lập phương trình **Yule–Walker** ($\mathbf{\Gamma}_p \mathbf{a}_p = -\mathbf{\gamma}_p$) từ **Nguyên lý Vuông góc (Orthogonality Principle)** và tính sai số tối thiểu $E_p^f$.
- **CLO 3:** Áp dụng đệ quy **Levinson–Durbin** ($O(p^2)$), trích xuất hệ số phản xạ $K_m$ (Lattice) và kiểm tra điều kiện ổn định / Minimum-Phase ($|K_m| < 1$).
- **CLO 4:** Thiết lập hệ **Wiener–Hopf** ($\mathbf{\Gamma}_{xx}\mathbf{h} = \mathbf{\gamma}_{dx}$) cho 3 bài toán: **Filtering**, **Prediction**, **Smoothing** và tính $E_{\min}$.
- **CLO 5:** Hiểu ứng dụng **LPC** (mã hóa tiếng nói GSM $p=10$) và vai trò bộ lọc thích nghi **LMS** trong môi trường không dừng.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Mô hình Tham số (AR / MA / ARMA) & Dự báo Tuyến tính
- **AR($p$) (All-Pole, $H(z) = 1/A(z)$):** $x[n] = -\sum_{k=1}^p a_k x[n-k] + w[n]$ — mô tả đường phát âm (LPC GSM $p=10$), giải tuyến tính qua Yule–Walker.
- **MA($q$) (All-Zero, $H(z) = B(z)$):** Luôn ổn định nhưng ước lượng hệ số phi tuyến.
- **Dự báo tiến:** $\hat{x}[n] = -\sum_{k=1}^p a_{pk} x[n-k]$, sai số $f_p[n] = x[n] + \sum_{k=1}^p a_{pk} x[n-k]$.
- **Nguyên lý Vuông góc:** $E[f_p[n]x^*[n-m]] = 0$ ($m = 1..p$) $\implies$ hệ **Yule–Walker (Ma trận Toeplitz):**
  $$\mathbf{\Gamma}_p \mathbf{a}_p = -\mathbf{\gamma}_p \qquad \left(\text{vế phải CÓ dấu âm!}\right)$$
  $$E_p^f = \gamma_{xx}[0] + \sum_{k=1}^p a_{pk}\gamma_{xx}[-k]$$
- **Levinson–Durbin Recursion:** Giảm độ phức tạp giải ma trận Toeplitz từ $O(p^3)$ xuống **$O(p^2)$**; trích xuất hệ số phản xạ $K_m = a_{mm}$. Bộ lọc $A_p(z)$ đạt **Minimum-Phase** (và bộ lọc tổng hợp $1/A_p(z)$ **ổn định**) $\iff \mathbf{|K_m| < 1, \forall m}$.

### 2.2. Bộ lọc Tối ưu Wiener (FIR / IIR) & Hệ Wiener–Hopf
- **3 bài toán:** Filtering ($d[n] = s[n]$), Prediction ($d[n] = s[n+D]$), Smoothing ($d[n] = s[n-D]$).
- **Hệ phương trình Wiener–Hopf (FIR độ dài $M$):**
  $$\mathbf{\Gamma}_{xx} \mathbf{h} = \mathbf{\gamma}_{dx} \qquad \left(\text{vế phải dấu DƯƠNG!}\right)$$
  $$E_{\min} = \gamma_{dd}[0] - \sum_{k=0}^{M-1} h[k]\gamma_{dx}^*[k]$$
- **Wiener IIR:** Non-causal $H(e^{j\omega}) = \frac{\Gamma_{dx}(\omega)}{\Gamma_{xx}(\omega)}$ (nhỏ nhất tuyệt đối nhưng không chạy real-time); Causal dùng **Spectral Factorization**. Trong môi trường thống kê thay đổi theo thời gian, dùng bộ lọc thích nghi **LMS**.

### 2.3. Ví dụ Tính toán Chuẩn
1. **Giải Yule–Walker AR(2)** ($\gamma_{xx}[0] = 1.0, \gamma_{xx}[1] = 0.8, \gamma_{xx}[2] = 0.5$):
   $$\begin{bmatrix} 1.0 & 0.8 \\ 0.8 & 1.0 \end{bmatrix}\begin{bmatrix} a_{21} \\ a_{22} \end{bmatrix} = \begin{bmatrix} -0.8 \\ -0.5 \end{bmatrix} \implies a_{22} = \frac{0.14}{0.36} \approx \mathbf{0.389}, \quad a_{21} \approx \mathbf{-1.111}$$
   $$E_2^f = 1.0 + (-1.111)(0.8) + (0.389)(0.5) \approx \mathbf{0.306}$$
2. **Wiener FIR 2-tap khử nhiễu** ($s[n] = 0.6s[n-1] + v[n]$, $\sigma_v^2 = 0.64 \implies \gamma_{ss}[0] = 1.0, \gamma_{ss}[1] = 0.6$; $x[n] = s[n] + w[n]$ với $\sigma_w^2 = 1.0$):
   - $\gamma_{xx}[0] = 2.0, \gamma_{xx}[1] = 0.6$; $\gamma_{dx}[0] = 1.0, \gamma_{dx}[1] = 0.6$:
   $$\begin{bmatrix} 2.0 & 0.6 \\ 0.6 & 2.0 \end{bmatrix}\begin{bmatrix} h_0 \\ h_1 \end{bmatrix} = \begin{bmatrix} 1.0 \\ 0.6 \end{bmatrix} \implies h_1 = \frac{0.3}{1.82} \approx \mathbf{0.165}, \quad h_0 \approx \mathbf{0.451}$$
   $$E_{\min} = 1.0 - (0.451 \times 1.0 + 0.165 \times 0.6) \approx \mathbf{0.451}$$

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **AR / MA / ARMA Model** | Mô hình All-Pole / All-Zero / Kết hợp Cực–Không điểm cho tín hiệu ngẫu nhiên |
| **Orthogonality Principle** | Sai số dự báo tối ưu vuông góc thống kê với mọi mẫu dữ liệu đầu vào |
| **Yule–Walker Equations** | Hệ ma trận Toeplitz $\mathbf{\Gamma}_p \mathbf{a}_p = -\mathbf{\gamma}_p$ tìm hệ số AR |
| **Levinson–Durbin Recursion** | Thuật toán giải hệ Yule–Walker trong $O(p^2)$ và sinh hệ số phản xạ $K_m$ |
| **Wiener–Hopf Equations** | Hệ $\mathbf{\Gamma}_{xx}\mathbf{h} = \mathbf{\gamma}_{dx}$ tìm hệ số bộ lọc Wiener MMSE |
| **LPC & LMS** | Mã hóa dự báo tuyến tính tiếng nói (GSM) & Thuật toán lọc thích nghi |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm dấu vế phải giữa Yule–Walker và Wiener–Hopf:** Yule–Walker có **dấu âm** ($-\mathbf{\gamma}_p$); Wiener–Hopf có **dấu dương** ($+\mathbf{\gamma}_{dx}$).
2. **Quên cộng $\sigma_w^2$ vào đường chéo chính $\gamma_{xx}[0]$:** Khi $x[n] = s[n] + w[n]$ (độc lập), $\gamma_{xx}[0] = \gamma_{ss}[0] + \sigma_w^2$ (nhưng $\gamma_{xx}[m] = \gamma_{ss}[m]$ với $m \neq 0$).
3. **Nhầm độ phức tạp của Levinson–Durbin:** Giải trực tiếp tốn $O(p^3)$, Levinson–Durbin giảm xuống **$O(p^2)$**.
4. **Dùng bộ lọc Wiener tĩnh cho tín hiệu không dừng:** Khi thống kê tín hiệu thay đổi theo thời gian, phải dùng bộ lọc thích nghi (**LMS**).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** Which matrix equation correctly represents the **Yule–Walker normal equations** for a $p$-th order Forward Linear Predictor?
A. $\mathbf{\Gamma}_p \mathbf{a}_p = +\mathbf{\gamma}_p$
B. $\mathbf{\Gamma}_p \mathbf{a}_p = -\mathbf{\gamma}_p$
C. $\mathbf{\Gamma}_{xx} \mathbf{h} = \mathbf{\gamma}_{dx}$
D. $\mathbf{W}_N \mathbf{x} = \mathbf{X}$

> **Đáp án đúng:** **B**
> **Giải thích:** Hệ Yule–Walker luôn có dấu âm ở vế phải ($\mathbf{\Gamma}_p \mathbf{a}_p = -\mathbf{\gamma}_p$), trong khi Wiener–Hopf mang dấu dương.

**Question 2:** What is the computational complexity of solving the $p \times p$ Toeplitz Yule–Walker system using the **Levinson–Durbin recursion** compared to standard Gaussian elimination?
A. $O(p^3)$ vs $O(p^2)$
B. $O(p^2)$ vs $O(p^3)$
C. $O(p\log p)$ vs $O(p^2)$
D. $O(p)$ vs $O(p^3)$

> **Đáp án đúng:** **B**
> **Giải thích:** Khai thác tính đối xứng Toeplitz giúp Levinson–Durbin giảm độ phức tạp từ $O(p^3)$ xuống $O(p^2)$.

**Question 3:** Under the **Orthogonality Principle**, what condition guarantees that an FIR Wiener filter minimizes the Mean-Square Error (MSE)?
A. The output $y[n]$ is zero for all $n$
B. The estimation error $e[n] = d[n] - y[n]$ is statistically orthogonal (uncorrelated) to all input samples $x[n-l]$ used by the filter
C. The filter coefficients sum to 1
D. The input noise variance equals zero

> **Đáp án đúng:** **B**
> **Giải thích:** $E[e[n]x^*[n-l]] = 0$ đảm bảo toàn bộ thông tin tương quan đã được khai thác hết, đạt MMSE.

**Question 4:** A speech signal is modeled by an AR($p$) filter $H(z) = 1/A_p(z)$ synthesized from Lattice reflection coefficients $K_m$. What condition guarantees that $H(z)$ is stable?
A. $|K_m| > 1$ for all $m$
B. $|K_m| < 1$ for all $m = 1, \dots, p$
C. $K_m = 1$ for all $m$
D. $\sum K_m = 0$

> **Đáp án đúng:** **B**
> **Giải thích:** Mọi hệ số phản xạ $|K_m| < 1$ đảm bảo $A_p(z)$ là Minimum-Phase, nên toàn bộ cực của $H(z) = 1/A_p(z)$ nằm trong $|z| < 1$.

**Question 5:** When designing a Wiener filter to recover $s[n]$ from noisy observation $x[n] = s[n] + w[n]$ (where $s[n]$ and white noise $w[n]$ are uncorrelated), how is $\gamma_{xx}[0]$ related to $\gamma_{ss}[0]$?
A. $\gamma_{xx}[0] = \gamma_{ss}[0]$
B. $\gamma_{xx}[0] = \gamma_{ss}[0] + \sigma_w^2$
C. $\gamma_{xx}[0] = \gamma_{ss}[0] - \sigma_w^2$
D. $\gamma_{xx}[0] = \sigma_w^2$

> **Đáp án đúng:** **B**
> **Giải thích:** Vì $s[n]$ và $w[n]$ độc lập thống kê, $\gamma_{xx}[m] = \gamma_{ss}[m] + \sigma_w^2\delta[m]$, nên tại $m = 0$ phải cộng thêm $\sigma_w^2$.
