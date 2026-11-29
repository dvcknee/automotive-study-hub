# Chapter 2: Discrete-Time Signals and Systems (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ các dãy cơ bản ($\delta[n]$, $u[n]$, $u_r[n]$, $a^n$), năng lượng/công suất, phân tích chẵn/lẻ, 5 thuộc tính hệ thống, tổng chập $y[n] = x[n]*h[n]$ (đã chuẩn hóa chỉ số $y[0..2]$), phương trình sai phân LCCDE (ZIR/ZSR, nghiệm đặc trưng), cấu trúc FIR/IIR (Direct Form I/II), và hàm tương quan (Autocorrelation / Cross-correlation).

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 2 xây dựng toàn bộ công cụ toán học trong miền thời gian rời rạc cho **DGT302**: biểu diễn tín hiệu, kiểm tra 5 thuộc tính hệ thống, phân tích hệ **LTI** bằng phép chập (**Convolution Sum**), giải phương trình sai phân (**LCCDE**), cấu trúc thực thi bộ lọc **FIR/IIR**, và phân tích tương quan (**Correlation**).

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Biểu diễn dãy rời rạc cơ bản ($\delta[n]$, $u[n]$, $u_r[n]$, $a^n$, $r^n e^{j\omega_0 n}$), tính năng lượng $E$, công suất $P$, và phân tích chẵn/lẻ.
- **CLO 2:** Kiểm tra 5 thuộc tính hệ thống: **Linearity**, **Time-Invariance**, **Causality**, **BIBO Stability**, **Memoryless/Dynamic**.
- **CLO 3:** Tính tổng chập $y[n] = x[n] * h[n]$ và kiểm tra nhân quả/ổn định BIBO của hệ LTI qua $h[n]$.
- **CLO 4:** Giải phương trình sai phân **LCCDE** (tách **ZIR** / **ZSR**, phương trình đặc trưng) và phân biệt hệ **FIR** (không đệ quy) vs **IIR** (đệ quy).
- **CLO 5:** Nắm cấu trúc thực thi (**Direct Form I / II Canonic**) và tính hàm tự tương quan / tương quan chéo.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Các Dãy Tín hiệu Cơ bản & Phân loại
- **Unit Impulse:** $\delta[n] = 1$ tại $n = 0$, bằng $0$ tại $n \neq 0$. Tính chất **Sifting:** $x[n] = \sum_{k=-\infty}^{\infty} x[k]\delta[n-k]$.
- **Unit Step:** $u[n] = 1$ với $n \ge 0$, bằng $0$ với $n < 0$.
- **Unit Ramp:** $u_r[n] = n \cdot u[n]$.
- **Real Exponential ($a^n$):** $|a|<1$ suy giảm, $|a|>1$ tăng trưởng, $a<0$ đan dấu.
- **Năng lượng & Công suất:**
  $$E = \sum_{n=-\infty}^{\infty} |x[n]|^2, \qquad P = \lim_{N \to \infty}\frac{1}{2N+1}\sum_{n=-N}^{N}|x[n]|^2$$
  *(Energy signal: $0 < E < \infty, P = 0$; Power signal: $0 < P < \infty, E = \infty$).*
- **Phân tích Chẵn / Lẻ:** $x_e[n] = \frac{1}{2}[x[n] + x[-n]]$, $x_o[n] = \frac{1}{2}[x[n] - x[-n]]$.

### 2.2. Kiểm tra 5 Thuộc tính Hệ thống

| Thuộc tính | Điều kiện toán học | Cách nhận diện nhanh |
| :--- | :--- | :--- |
| **Linearity** | $T[a_1x_1 + a_2x_2] = a_1T[x_1] + a_2T[x_2]$ | Có $x^2[n]$, $|x[n]|$, $\cos(x[n])$ hoặc cộng hằng số $+c \implies$ **Nonlinear** |
| **Time-Invariance** | $T[x[n-k]] = y[n-k]$ | Có hệ số phụ thuộc $n$ (như $n\cdot x[n]$) hoặc nén/giãn thời gian ($x[2n]$) $\implies$ **Time-Variant** |
| **Causality** | $y[n]$ chỉ phụ thuộc $x[k]$ với $k \le n$ | Chứa $x[n+1]$, $x[2n]$ ($n>0$) $\implies$ **Noncausal** |
| **BIBO Stability** | $|x[n]| \le M_x < \infty \implies |y[n]| \le M_y < \infty$ | Hệ LTI ổn định BIBO $\iff \sum_{n=-\infty}^{\infty} |h[n]| < \infty$ |
| **Memoryless (Static)** | $y[n]$ chỉ phụ thuộc $x[n]$ hiện tại | Chứa $x[n-1]$ hoặc $x[n+1]$ $\implies$ **Dynamic (with Memory)** |

### 2.3. Hệ thống LTI & Phép Chập (Convolution Sum)
$$y[n] = x[n] * h[n] = \sum_{k=-\infty}^{\infty} x[k] h[n-k]$$
- **4 bước chập đồ thị:** Folding ($h[-k]$) $\rightarrow$ Shifting ($h[n-k]$) $\rightarrow$ Multiplication ($x[k]h[n-k]$) $\rightarrow$ Summation.
- **Điều kiện LTI:**
  - **Nhân quả:** $h[n] = 0, \forall n < 0$.
  - **Ổn định BIBO:** $\sum_{n=-\infty}^{\infty} |h[n]| < \infty$.
- **Ví dụ tính chập:** $x[n] = \{1, 1\}$ ($n=0,1$) và $h[n] = \{1, -1\}$ ($n=0,1$):
  - $y[0] = x[0]h[0] + x[1]h[-1] = 1(1) + 1(0) = 1$
  - $y[1] = x[0]h[1] + x[1]h[0] = 1(-1) + 1(1) = 0$
  - $y[2] = x[0]h[2] + x[1]h[1] = 1(0) + 1(-1) = -1$
  - Kết quả: $y[n] = \{\mathbf{1}, 0, -1\}$ (độ dài $L_y = L_x + L_h - 1 = 2 + 2 - 1 = 3$).

### 2.4. Phương trình Sai phân (LCCDE), FIR vs IIR & Cấu trúc Thực thi
$$y[n] = -\sum_{k=1}^{N} a_k y[n-k] + \sum_{k=0}^{M} b_k x[n-k]$$
- **FIR (Non-recursive):** Toàn bộ $a_k = 0$ (không hồi tiếp), đáp ứng xung hữu hạn $\implies$ **luôn ổn định BIBO**.
- **IIR (Recursive):** Tồn tại $a_k \neq 0$ (có hồi tiếp đầu ra), đáp ứng xung dài vô hạn $\implies$ cần kiểm tra ổn định (nghiệm đặc trưng $|\lambda_i| < 1$).
- **Đáp ứng tổng:** $y[n] = y_{zi}[n] + y_{zs}[n]$ (**ZIR**: chỉ do điều kiện đầu, $x[n]=0$; **ZSR**: chỉ do $x[n]$, điều kiện đầu $= 0$, $y_{zs}[n] = x[n]*h[n]$).
- **Phương trình đặc trưng:** $\lambda^N + a_1\lambda^{N-1} + \dots + a_N = 0$.
  - Nghiệm thực phân biệt $\lambda_i$: $y_h[n] = \sum c_i \lambda_i^n$.
  - Nghiệm bội $m$ tại $\lambda_1$: $(c_1 + c_2 n + \dots + c_m n^{m-1})\lambda_1^n$.
  - Nghiệm phức liên hợp $re^{\pm j\theta}$: $r^n(A\cos(\theta n) + B\sin(\theta n))$.
- **Cấu trúc thực thi:** **Direct Form I** dùng $M + N$ phần tử trễ $z^{-1}$; **Direct Form II (Canonic)** dùng số phần tử trễ tối thiểu $\max(M, N)$.

### 2.5. Tương quan (Correlation)
- **Tương quan chéo (Cross-correlation):** $r_{xy}[l] = \sum_{n=-\infty}^{\infty} x[n] y[n-l] = x[l] * y[-l]$ (đo mức độ giống nhau theo độ trễ $l$, ứng dụng tìm độ trễ radar/sonar).
- **Tự tương quan (Autocorrelation):** $r_{xx}[l] = \sum_{n=-\infty}^{\infty} x[n] x[n-l]$. Tính chất: **hàm chẵn** ($r_{xx}[-l] = r_{xx}[l]$) và đạt **cực đại tại $l = 0$** ($r_{xx}[0] = E_x \ge |r_{xx}[l]|$).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **LTI System** | Hệ thống Tuyến tính Bất biến theo thời gian |
| **Impulse Response ($h[n]$)** | Đáp ứng xung — đầu ra của hệ LTI khi đầu vào là $\delta[n]$ |
| **Convolution Sum ($*$)** | Tổng chập tính đầu ra $y[n] = x[n] * h[n]$ |
| **BIBO Stability** | Ổn định đầu vào bị chặn $\rightarrow$ đầu ra bị chặn ($\sum |h[n]| < \infty$) |
| **LCCDE** | Phương trình sai phân tuyến tính hệ số hằng |
| **FIR / IIR** | Hệ đáp ứng xung hữu hạn (không hồi tiếp) / vô hạn (có hồi tiếp) |
| **ZIR / ZSR** | Đáp ứng đầu vào bằng 0 / Đáp ứng trạng thái ban đầu bằng 0 |
| **Direct Form II (Canonic)** | Cấu trúc thực thi IIR dùng số phần tử trễ $z^{-1}$ tối thiểu $\max(M, N)$ |
| **Autocorrelation ($r_{xx}[l]$)** | Hàm tự tương quan — chẵn và đạt cực đại bằng năng lượng tại $l = 0$ |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm $y[n] = ax[n] + b$ ($b \neq 0$) là hệ tuyến tính:** Đây là hệ **Affine (Nonlinear)** vì $T[0] = b \neq 0$ (vi phạm điều kiện Zero-in $\rightarrow$ Zero-out).
2. **Nhầm $y[n] = x[2n]$ là Time-Invariant và Causal:** Hệ này **Time-Variant** (co giãn thời gian) và **Noncausal** (tại $n=1$ cần $x[2]$ ở tương lai).
3. **Tính sai độ dài phép chập hai dãy hữu hạn:** $x[n]$ dài $L_x$, $h[n]$ dài $L_h \implies y[n]$ dài **$L_x + L_h - 1$** (không phải $L_x + L_h$).
4. **Nhầm giữa Convolution và Cross-correlation:** Chập có bước **lật (folding)** $h[n-k]$, còn tương quan chéo **không lật** $y[n-l]$ ($r_{xy}[l] = x[l] * y[-l]$).
5. **Nghĩ bộ lọc FIR có thể mất ổn định:** Mọi bộ lọc FIR có hệ số hữu hạn luôn có $\sum |h[n]| < \infty$ nên **luôn ổn định BIBO**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** Which of the following discrete-time systems is **NONLINEAR**?
A. $y[n] = 3x[n] - 2x[n-1]$
B. $y[n] = n \cdot x[n]$
C. $y[n] = 2x[n] + 5$
D. $y[n] = x[n+1] + x[n-1]$

> **Đáp án đúng:** **C**
> **Giải thích:** Hệ $y[n] = 2x[n] + 5$ có hằng số cộng $+5 \neq 0$ nên vi phạm tính xếp chồng ($T[0] = 5 \neq 0$) $\implies$ Nonlinear. (Chú ý: $y[n] = n \cdot x[n]$ là tuyến tính nhưng Time-Variant).

**Question 2:** An LTI system has impulse response $h[n] = (0.5)^n u[n]$. Which statement accurately describes this system?
A. Noncausal and unstable
B. Causal and BIBO stable
C. Causal and unstable
D. Noncausal and BIBO stable

> **Đáp án đúng:** **B**
> **Giải thích:** $h[n] = 0$ với $n < 0$ (Causal) và $\sum_{n=0}^{\infty} |0.5|^n = \frac{1}{1-0.5} = 2 < \infty$ (BIBO stable).

**Question 3:** If a finite-length input sequence $x[n]$ has length `5` and an FIR filter impulse response $h[n]$ has length `4`, what is the length of the convolved output $y[n] = x[n] * h[n]$?
A. `5`
B. `8`
C. `9`
D. `20`

> **Đáp án đúng:** **B**
> **Giải thích:** Độ dài chuỗi kết quả phép chập là $L_y = L_x + L_h - 1 = 5 + 4 - 1 = 8$.

**Question 4:** How many unit delay elements ($z^{-1}$) are required to implement a 3rd-order IIR system ($N = 3, M = 3$) using the **Direct Form II (Canonic)** structure?
A. `2`
B. `3`
C. `6`
D. `9`

> **Đáp án đúng:** **B**
> **Giải thích:** Direct Form II (Canonic) chia sẻ chung nhánh trễ nên chỉ cần $\max(M, N) = \max(3, 3) = 3$ phần tử trễ (Direct Form I cần $M + N = 6$).

**Question 5:** Which property is ALWAYS true for the autocorrelation sequence $r_{xx}[l]$ of a real finite-energy signal $x[n]$?
A. $r_{xx}[l]$ is an odd function ($r_{xx}[-l] = -r_{xx}[l]$)
B. $r_{xx}[l]$ achieves its maximum value at lag $l = 0$, equal to the signal energy $E_x$
C. $r_{xx}[0] = 0$ for all nonzero signals
D. $r_{xx}[l]$ is always zero for all $l \neq 0$

> **Đáp án đúng:** **B**
> **Giải thích:** Hàm tự tương quan $r_{xx}[l]$ là hàm chẵn và đạt cực đại tại $l = 0$ với $r_{xx}[0] = \sum |x[n]|^2 = E_x$.
