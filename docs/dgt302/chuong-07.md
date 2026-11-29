# Chapter 7: The Discrete Fourier Transform (`DFT`) (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát công thức DFT/IDFT, hệ số quay $W_N$, ma trận DFT $\mathbf{W}_N$, tính chất đối xứng phức $X(k)=X^*(N-k)$, Parseval, Circular vs Linear Convolution (đã hiệu chỉnh dãy chập tuyến tính `{4, 11, 20, 19, 13, 8, 2}` khớp tuyệt đối với chập vòng `{17, 19, 22, 19}`), Zero-Padding, Overlap-Save vs Overlap-Add, và Windowing (Spectral Leakage / Scalloping Loss).

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 7 giới thiệu **Biến đổi Fourier Rời rạc (DFT)** — lấy mẫu phổ DTFT liên tục tại $N$ tần số rời rạc $\omega_k = \frac{2\pi}{N}k$ để máy tính số lưu trữ và tính toán trực tiếp.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Nắm công thức **DFT / IDFT**, hệ số quay **Twiddle Factor ($W_N = e^{-j2\pi/N}$)** và ma trận DFT $\mathbf{W}_N$ ($O(N^2)$).
- **CLO 2:** Vận dụng tính tuần hoàn ngầm định, dịch vòng, **Conjugate Symmetry** cho tín hiệu thực và **Định lý Parseval**.
- **CLO 3:** Phân biệt **Circular Convolution** vs **Linear Convolution**, cấu trúc Ma trận Vòng (**Circulant Matrix**) và điều kiện **Zero-Padding** ($N \ge N_1 + N_2 - 1$).
- **CLO 4:** Áp dụng **Overlap-Save (OLS)** và **Overlap-Add (OLA)** để lọc luồng tín hiệu dài.
- **CLO 5:** Phân tích **Spectral Leakage**, **Picket-Fence Effect**, **Scalloping Loss (`-3.92 dB`)** và chọn cửa sổ (**Rectangular, Hann, Hamming, Blackman**).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. DFT / IDFT, Twiddle Factor & Tính chất Cốt lõi
- **DFT & IDFT** (với $W_N = e^{-j\frac{2\pi}{N}}$, $W_N^N = 1$, $W_N^{N/2} = -1$):
  $$X(k) = \sum_{n=0}^{N-1} x(n)W_N^{kn}, \qquad x(n) = \frac{1}{N}\sum_{k=0}^{N-1} X(k)W_N^{-kn}$$
- **Ma trận DFT:** $\mathbf{X} = \mathbf{W}_N \mathbf{x}$, $\mathbf{x} = \frac{1}{N}\mathbf{W}_N^* \mathbf{X}$ (độ phức tạp $O(N^2)$).
- **Đối xứng phức cho tín hiệu thực:** $X(k) = X^*(N-k)$ ($|X(k)|$ chẵn, $\angle X(k)$ lẻ $\implies$ chỉ cần lưu $N/2 + 1$ điểm).
- **Định lý Parseval:** $\sum_{n=0}^{N-1}|x(n)|^2 = \frac{1}{N}\sum_{k=0}^{N-1}|X(k)|^2$.

### 2.2. Circular vs Linear Convolution, Zero-Padding & OLS/OLA
- **Chập vòng:** $Y(k) = X_1(k)X_2(k) \longleftrightarrow y(n) = x_1(n) \circledast x_2(n)$. Nếu $N < N_1 + N_2 - 1$ sẽ xảy ra **Time-Domain Aliasing**.
- **Zero-Padding:** Để chập vòng bằng chập tuyến tính, bắt buộc **$N_{\text{pad}} \ge N_1 + N_2 - 1$**.
  - *Lưu ý:* Zero-padding chỉ làm mịn đồ thị phổ (tăng mật độ bin), **KHÔNG** làm tăng độ phân giải tần số vật lý $\Delta f \ge \frac{1}{T_{\text{obs}}} = \frac{F_s}{L}$.

| Tiêu chí | Overlap-Save (OLS) | Overlap-Add (OLA) |
| :--- | :--- | :--- |
| **Chia khối vào** | Các khối **đè gối $M-1$ mẫu cũ** (khối đầu chèn $M-1$ số 0) | Các khối **không đè nhau**, mỗi khối chèn $M-1$ số 0 |
| **Xử lý sau IFFT** | **Bỏ (Discard) $M-1$ mẫu đầu** bị nhiễu vòng, giữ $L = N-M+1$ mẫu | **Cộng gộp (Add) $M-1$ mẫu đuôi** vào đầu khối sau |

### 2.3. Rò rỉ Phổ (Spectral Leakage) & Bảng Cửa sổ

| Loại cửa sổ | Độ rộng Búp chính | Mức Búp phụ Cực đại | Ứng dụng |
| :--- | :--- | :--- | :--- |
| **Rectangular** | $4\pi / L$ | `-13 dB` | Phân biệt 2 tần số sát nhau cùng biên độ (Scalloping loss `-3.92 dB`) |
| **Hann** | $8\pi / L$ | `-31 dB` | Tổng hợp OLA mượt, phân tích phổ chung |
| **Hamming** | $8\pi / L$ | `-41 dB` | Chuẩn phân tích phổ âm thanh & viễn thông |
| **Blackman** | $12\pi / L$ | `-57 dB` | Phát hiện tín hiệu rất yếu nằm cạnh tín hiệu rất mạnh |

### 2.4. Ví dụ Tính toán Chuẩn
1. **4-Point DFT của $x(n) = \{0, 1, 2, 3\}$ ($W_4 = -j$):**
   - $X(0) = 6$, $X(1) = -2 + 2j$, $X(2) = -2$, $X(3) = -2 - 2j$ (kiểm tra: $X(3) = X^*(1)$).
2. **Chập vòng 4 điểm của $x_1 = \{1, 2, 3, 1\}$ và $x_2 = \{4, 3, 2, 2\}$:**
   - Chập tuyến tính 7 điểm: $\{4, 11, 20, 19, 13, 8, 2\}$.
   - Gập 3 mẫu đuôi $\{13, 8, 2\}$ cộng vào 3 mẫu đầu $\{4, 11, 20\}$ $\implies$ chập vòng 4 điểm: **$\{17, 19, 22, 19\}$**.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Twiddle Factor ($W_N$)** | Hệ số quay $e^{-j2\pi/N}$ thỏa mãn tuần hoàn $W_N^N=1$ và đối xứng $W_N^{N/2}=-1$ |
| **Circular Convolution ($\circledast$)** | Phép chập vòng modulo $N$ tương ứng với phép nhân hai phổ DFT |
| **Zero-Padding** | Chèn số 0 để tránh Time-Domain Aliasing hoặc nội suy mịn đồ thị phổ |
| **Overlap-Save / Overlap-Add** | Hai thuật toán lọc khối (Fast Convolution) cho luồng dữ liệu dài |
| **Spectral Leakage / Scalloping Loss** | Rò rỉ năng lượng sang bin lân cận / Suy giảm biên độ giữa 2 bin (`-3.92 dB`) |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quên hệ số $\frac{1}{N}$ trong IDFT và Parseval:** Gây sai biên độ/năng lượng gấp $N$ lần.
2. **Nghĩ Zero-Padding tăng độ phân giải tần số vật lý:** Chỉ tăng mật độ điểm hiển thị; độ phân giải vật lý chỉ tăng khi tăng thời gian thu mẫu thực $T_{\text{obs}}$.
3. **Đếm sai số mẫu loại bỏ trong Overlap-Save:** Luôn loại bỏ đúng **$M - 1$ mẫu đầu** (không phải $M$ mẫu).
4. **Áp dụng cửa sổ Hamming/Hann vào OLS/OLA Fast Convolution:** Tuyệt đối không dùng cửa sổ mượt khi lọc tín hiệu theo khối vì sẽ làm méo biên độ tín hiệu đầu ra.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** Why do digital computers use the DFT instead of the DTFT directly?
A. DTFT cannot evaluate real signals
B. DTFT produces a continuous spectrum over $[-\pi, \pi]$ that computers cannot store or compute directly
C. DFT eliminates spectral leakage
D. DTFT only applies to non-causal systems

> **Đáp án đúng:** **B**
> **Giải thích:** Phổ DTFT liên tục vô hạn điểm nên máy tính số phải lấy mẫu tại $N$ điểm rời rạc để thu được DFT.

**Question 2:** For a real-valued `8-point` sequence $x(n)$, if $X(2) = 3 - 4j$, what is $X(6)$?
A. $3 + 4j$
B. $-3 + 4j$
C. $3 - 4j$
D. $-3 - 4j$

> **Đáp án đúng:** **A**
> **Giải thích:** Theo đối xứng phức liên hợp $X(6) = X(8 - 2) = X^*(2) = 3 + 4j$.

**Question 3:** What is the minimum DFT length $N$ to perform linear convolution of $x(n)$ (length `100`) with an FIR filter $h(n)$ (length `25`) without aliasing?
A. `100`
B. `124`
C. `125`
D. `250`

> **Đáp án đúng:** **B**
> **Giải thích:** $N \ge L + M - 1 = 100 + 25 - 1 = 124$.

**Question 4:** In the Overlap-Save (OLS) method with an $M$-point FIR filter, how many samples are discarded from the beginning of each IFFT output block?
A. $N - M$
B. $L$
C. $M - 1$
D. $M$

> **Đáp án đúng:** **C**
> **Giải thích:** Hiện tượng trùm phổ vòng làm hỏng đúng $M - 1$ mẫu đầu mỗi khối trong Overlap-Save.

**Question 5:** Why does a **Blackman window** improve detection of a weak tone near a strong tone?
A. It narrows the main lobe width
B. It suppresses peak sidelobes down to `-57 dB`, preventing the strong tone's leakage from masking the weak tone
C. It increases weak signal energy
D. It eliminates zero-padding

> **Đáp án đúng:** **B**
> **Giải thích:** Cửa sổ Blackman hạ búp phụ xuống `-57 dB` (so với `-13 dB` của Rectangular), ngăn rò rỉ phổ che lấp tín hiệu yếu.
