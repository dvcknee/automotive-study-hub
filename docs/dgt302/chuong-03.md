# Chapter 3: The z-Transform and Its Application to LTI Systems (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát định nghĩa Biến đổi z hai phía & một phía, 4 mô hình ROC, bảng cặp biến đổi chuẩn, 8 tính chất (đã chuẩn hóa `x[0]` trong Định lý Giá trị đầu), 3 phương pháp biến đổi ngược, phân tích Pole–Zero (Minimum/Maximum/Mixed-Phase), Tam giác ổn định bậc 2, và giải LCCDE tách ZIR/ZSR.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 3 giới thiệu **Biến đổi z (z-Transform)** — công cụ đại số trung tâm để phân tích và thiết kế hệ thống LTI thời gian rời rạc, biến tổng chập và phương trình sai phân thành các phép toán đại số đơn giản trong miền phức $z$.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Nắm định nghĩa Biến đổi z hai phía ($X(z)$) và một phía ($X^+(z)$); xác định chính xác **ROC (Region of Convergence)**.
- **CLO 2:** Vận dụng các tính chất đại số (Linearity, Time Shifting, Scaling, Time Reversal, Differentiation, Convolution, Initial/Final Value Theorems).
- **CLO 3:** Phân tích **Poles & Zeros**, đánh giá hệ Minimum/Maximum/Mixed-Phase, và kiểm tra **Causality & BIBO Stability** qua ROC.
- **CLO 4:** Thực hiện **Inverse z-Transform** bằng 3 phương pháp (Partial-Fraction Expansion, Power Series / Long Division, Contour Integration).
- **CLO 5:** Giải phương trình sai phân LCCDE bằng **Unilateral z-Transform**, tách **ZIR** và **ZSR**.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Định nghĩa Biến đổi z & 4 Mô hình ROC
- **Bilateral z-Transform:** $X(z) = \sum_{n=-\infty}^{\infty} x[n]z^{-n}$ (với $z = re^{j\omega}$; trên đường tròn đơn vị $|z| = 1$, $X(e^{j\omega})$ chính là DTFT).
- **Unilateral z-Transform:** $X^+(z) = \sum_{n=0}^{\infty} x[n]z^{-n}$ (dùng giải hệ có điều kiện ban đầu khác 0).
- **4 Mô hình ROC:**
  1. **Right-Sided (Causal):** Phía ngoài cực xa nhất ($|z| > r_{\max}$).
  2. **Left-Sided (Anticausal):** Phía trong cực gần gốc nhất ($|z| < r_{\min}$).
  3. **Two-Sided:** Hình vành khăn ($R_1 < |z| < R_2$).
  4. **Finite-Duration:** Toàn bộ mặt phẳng $z$ (trừ thể có $z=0$ và/hoặc $z=\infty$).
- **Quy tắc vàng:** ROC **không bao giờ chứa cực (pole)**; một hàm $X(z)$ chỉ xác định duy nhất $x[n]$ khi đi kèm ROC.

### 2.2. Bảng các Cặp Biến đổi z Chuẩn

| Tín hiệu $x[n]$ | Biến đổi z $X(z)$ | Miền hội tụ (ROC) |
| :--- | :--- | :--- |
| $\delta[n]$ | $1$ | Mọi $z$ |
| $u[n]$ | $\frac{1}{1 - z^{-1}}$ | $|z| > 1$ |
| $a^n u[n]$ | $\frac{1}{1 - a z^{-1}}$ | $|z| > |a|$ |
| $-a^n u[-n-1]$ | $\frac{1}{1 - a z^{-1}}$ | $|z| < |a|$ |
| $n a^n u[n]$ | $\frac{a z^{-1}}{(1 - a z^{-1})^2}$ | $|z| > |a|$ |
| $\cos(\omega_0 n) u[n]$ | $\frac{1 - z^{-1}\cos\omega_0}{1 - 2z^{-1}\cos\omega_0 + z^{-2}}$ | $|z| > 1$ |
| $\sin(\omega_0 n) u[n]$ | $\frac{z^{-1}\sin\omega_0}{1 - 2z^{-1}\cos\omega_0 + z^{-2}}$ | $|z| > 1$ |

### 2.3. Các Tính chất Cốt lõi
- **Linearity:** $\mathcal{Z}\{a_1 x_1[n] + a_2 x_2[n]\} = a_1 X_1(z) + a_2 X_2(z)$, $\text{ROC} \supseteq \text{ROC}_1 \cap \text{ROC}_2$.
- **Time Shifting (Bilateral):** $\mathcal{Z}\{x[n-k]\} = z^{-k} X(z)$.
- **Time Shifting (Unilateral):** $\mathcal{Z}^+\{y[n-k]\} = z^{-k} Y^+(z) + \sum_{m=1}^{k} y[-m]z^{-k+m}$ *(với $k=1$: $z^{-1}Y^+(z) + y[-1]$)*.
- **Scaling:** $\mathcal{Z}\{a^n x[n]\} = X(a^{-1}z)$ (ROC nhân $|a|$).
- **Time Reversal:** $\mathcal{Z}\{x[-n]\} = X(z^{-1})$ (ROC đảo nghịch $1/R_2 < |z| < 1/R_1$).
- **Differentiation:** $\mathcal{Z}\{n x[n]\} = -z \frac{dX(z)}{dz}$.
- **Convolution:** $\mathcal{Z}\{x[n] * h[n]\} = X(z)H(z)$.
- **Initial Value Theorem (Causal):** $x[0] = \lim_{z \to \infty} X(z)$.
- **Final Value Theorem:** $\lim_{n \to \infty} x[n] = \lim_{z \to 1} (z - 1) X^+(z)$ (nếu mọi cực của $(z-1)X^+(z)$ nằm trong $|z| < 1$).

### 2.4. Poles/Zeros, Nhân quả, Ổn định & Inverse z-Transform
- **Hàm truyền:** $H(z) = \frac{Y(z)}{X(z)} = \frac{\sum_{k=0}^{M} b_k z^{-k}}{1 + \sum_{k=1}^{N} a_k z^{-k}}$.
- **Causality:** ROC nằm ngoài cực xa nhất ($|z| > r_{\max}$).
- **BIBO Stability:** ROC **chứa đường tròn đơn vị $|z| = 1$**.
- **Hệ vừa Nhân quả vừa Ổn định:** **Tất cả các cực $p_k$ đều nằm nghiêm ngặt bên trong đường tròn đơn vị ($|p_k| < 1$)**.
- **Tam giác ổn định bậc 2** ($A(z) = 1 + a_1 z^{-1} + a_2 z^{-2}$): $|a_2| < 1$, $a_1 < 1 + a_2$, $a_1 > -(1 + a_2)$.
- **Phân loại theo vị trí Zeros:** **Minimum-Phase** (mọi $|z_k| < 1 \implies H^{-1}(z)$ cũng nhân quả & ổn định), **Maximum-Phase** (mọi $|z_k| > 1$), **Mixed-Phase**.
- **3 phương pháp Inverse z-Transform:** Partial-Fraction Expansion ($A_k = (1 - p_k z^{-1})X(z)|_{z=p_k}$), Power Series (Long Division), và Contour Integration (Cauchy Residue).

### 2.5. Ví dụ Giải LCCDE bằng Unilateral z-Transform
Cho $y[n] - a y[n-1] = x[n]$ với $y[-1] = y_{-1}$:
$$Y^+(z) - a\left[z^{-1}Y^+(z) + y[-1]\right] = X^+(z) \implies Y^+(z) = \underbrace{\frac{X^+(z)}{1 - az^{-1}}}_{\text{ZSR}} + \underbrace{\frac{a y[-1]}{1 - az^{-1}}}_{\text{ZIR}}$$
$$y[n] = \sum_{k=0}^{n} x[k]a^{n-k} + y[-1]a^{n+1}, \quad n \ge 0$$

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **ROC (Region of Convergence)** | Miền hội tụ trên mặt phẳng phức $z$ nơi chuỗi $X(z)$ hội tụ tuyệt đối |
| **Unilateral z-Transform** | Biến đổi z một phía ($n \ge 0$) dùng giải LCCDE có điều kiện đầu |
| **Pole / Zero** | Nghiệm mẫu số ($H(z) \to \infty$) / Nghiệm tử số ($H(z) = 0$) |
| **Minimum-Phase System** | Hệ nhân quả ổn định có mọi Zero nằm trong đường tròn đơn vị ($|z_k| < 1$) |
| **Partial-Fraction Expansion** | Khai triển phân số một phần để lấy biến đổi z ngược |
| **Stability Triangle** | Điều kiện ổn định trực tiếp theo hệ số $(a_1, a_2)$ cho hệ bậc 2 |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Bỏ qua ROC khi lấy biến đổi ngược:** $X(z) = \frac{1}{1 - a z^{-1}}$ cho $a^n u[n]$ nếu $|z| > |a|$, nhưng cho $-a^n u[-n-1]$ nếu $|z| < |a|$.
2. **Nhầm điều kiện ổn định tổng quát với hệ nhân quả:** Điều kiện tổng quát là **$|z|=1 \in \text{ROC}$**; quy tắc *"mọi cực $|p_k| < 1$"* chỉ áp dụng khi hệ **nhân quả**.
3. **Quên điều kiện ban đầu trong Unilateral z-Transform:** $\mathcal{Z}^+\{y[n-1]\} = z^{-1}Y^+(z) + y[-1]$ (không phải $z^{-1}Y^+(z)$).
4. **Chia đa thức Long Division sai chiều:** ROC $|z| > R$ chia theo lũy thừa tăng của $z^{-1}$; ROC $|z| < R$ chia theo lũy thừa tăng của $z$.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** Determine $X(z)$ and its ROC for $x[n] = 0.5^n u[n] - (-2)^n u[-n-1]$.
A. $X(z) = \frac{1}{1 - 0.5z^{-1}} + \frac{1}{1 + 2z^{-1}}$, ROC: $|z| > 2$
B. $X(z) = \frac{1}{1 - 0.5z^{-1}} + \frac{1}{1 + 2z^{-1}}$, ROC: $0.5 < |z| < 2$
C. $X(z) = \frac{1}{1 - 0.5z^{-1}} - \frac{1}{1 + 2z^{-1}}$, ROC: $|z| < 0.5$
D. $X(z) = \frac{z}{z - 0.5} - \frac{z}{z + 2}$, ROC: $|z| > 0.5$

> **Đáp án đúng:** **B**
> **Giải thích:** $0.5^n u[n]$ có ROC $|z| > 0.5$; $-(-2)^n u[-n-1]$ có $X_2(z) = \frac{1}{1 + 2z^{-1}}$ với ROC $|z| < 2$. Giao hai miền cho $0.5 < |z| < 2$.

**Question 2:** A causal LTI system has $H(z) = \frac{1 - z^{-1}}{(1 - 0.4z^{-1})(1 - 1.5z^{-1})}$. What is true about its BIBO stability?
A. Stable because it is causal
B. Stable because the zero at $z = 1$ cancels instability
C. Unstable because a pole lies outside the unit circle ($p_2 = 1.5$)
D. Marginally stable

> **Đáp án đúng:** **C**
> **Giải thích:** Hệ nhân quả có cực $p_2 = 1.5 > 1 \implies$ ROC là $|z| > 1.5$, không chứa đường tròn đơn vị $|z| = 1 \implies$ mất ổn định.

**Question 3:** Using the Initial Value Theorem, find $x[0]$ for a causal signal with $X(z) = \frac{2 + 3z^{-1}}{1 - 0.5z^{-1} + 0.25z^{-2}}$.
A. `0`
B. `2`
C. `3`
D. `5`

> **Đáp án đúng:** **B**
> **Giải thích:** $x[0] = \lim_{z \to \infty} X(z) = \frac{2 + 0}{1 - 0 + 0} = 2$.

**Question 4:** Which type of causal LTI system has all of its zeros strictly inside the unit circle ($|z_k| < 1$)?
A. Maximum-Phase System
B. Mixed-Phase System
C. Minimum-Phase System
D. Linear-Phase System

> **Đáp án đúng:** **C**
> **Giải thích:** Hệ Minimum-Phase có mọi cực và điểm không nằm trong $|z| < 1$, bảo đảm hệ nghịch đảo $H^{-1}(z)$ cũng nhân quả và ổn định.

**Question 5:** Using the unilateral z-transform time-delay property, what is $\mathcal{Z}^+\{y[n-2]\}$?
A. $z^{-2} Y^+(z)$
B. $z^{-2} Y^+(z) + y[-1] + z^{-1} y[-2]$
C. $z^{-2} Y^+(z) + z^{-1} y[-1] + y[-2]$
D. $z^2 Y^+(z) - z^2 y[0] - z y[1]$

> **Đáp án đúng:** **C**
> **Giải thích:** $\mathcal{Z}^+\{y[n-k]\} = z^{-k}Y^+(z) + \sum_{m=1}^{k} y[-m]z^{-k+m} \xrightarrow{k=2} z^{-2}Y^+(z) + z^{-1}y[-1] + y[-2]$.
