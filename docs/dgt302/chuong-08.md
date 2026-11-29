# Chapter 8: Efficient Computation of the DFT (`FFT`) (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát độ phức tạp Direct DFT ($O(N^2)$) vs Radix-2 FFT ($O(N\log_2 N)$), thuật toán DIT-FFT (Cooley–Tukey) vs DIF-FFT (Sande–Tukey), cấu trúc nút bướm Butterfly, Bit-Reversal Ordering, In-Place Computation, Fixed-Point Per-Stage Scaling (`x >> 1`), và hoàn thiện đầy đủ 5 câu MCQ chuẩn FE.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 8 trình bày thuật toán **Fast Fourier Transform (`FFT`)** sử dụng chiến lược **Chia để trị (Divide-and-Conquer)** để giảm độ phức tạp tính toán DFT từ $O(N^2)$ xuống $O(N\log_2 N)$ — nền tảng của xử lý tín hiệu số thời gian thực.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** So sánh chi phí phép nhân/cộng phức giữa **Direct DFT** ($N^2$) và **Radix-2 FFT** ($\frac{N}{2}\log_2 N$ phép nhân, $N\log_2 N$ phép cộng).
- **CLO 2:** Làm chủ **Radix-2 DIT-FFT** (chia chỉ số chẵn/lẻ, nhân $W_N^k$ trước khi cộng/trừ).
- **CLO 3:** Làm chủ **Radix-2 DIF-FFT** (chia nửa đầu/nửa sau, cộng/trừ trước rồi mới nhân $W_N^k$).
- **CLO 4:** Thực hiện **Bit-Reversal Ordering** và tối ưu RAM bằng **In-Place Computation**.
- **CLO 5:** Chống tràn số Fixed-Point bằng **Per-Stage Scaling (`x >> 1`)** và đánh giá phương sai nhiễu định lượng đầu ra.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Độ phức tạp: Direct DFT vs Radix-2 FFT ($N = 2^\nu$, $\nu = \log_2 N$ tầng)
- **Direct DFT:** $N^2$ phép nhân phức và $N(N-1)$ phép cộng phức.
- **Radix-2 FFT:** $\nu = \log_2 N$ tầng, mỗi tầng có $N/2$ nút bướm $\implies$ **$\frac{N}{2}\log_2 N$ phép nhân phức** và **$N\log_2 N$ phép cộng phức**.
  - Ví dụ $N = 8$ ($\nu = 3$): FFT chỉ cần **`12` phép nhân phức** (vs `64` Direct DFT).
  - Ví dụ $N = 1024$ ($\nu = 10$): FFT cần **`5,120` phép nhân phức** (vs `1,048,576` — nhanh hơn **> 200 lần**).
  - *(1 phép nhân phức = 4 phép nhân thực + 2 phép cộng thực).*

### 2.2. So sánh `DIT-FFT` (Cooley–Tukey) vs `DIF-FFT` (Sande–Tukey)

| Tiêu chí | `DIT-FFT` (Decimation-In-Time) | `DIF-FFT` (Decimation-In-Frequency) |
| :--- | :--- | :--- |
| **Cách chia** | Chỉ số chẵn $x(2r)$ & lẻ $x(2r+1)$ | Nửa đầu $x(n)$ & nửa sau $x(n+N/2)$ |
| **Thứ tự Đầu vào $\rightarrow$ Đầu ra** | **Bit-Reversed** $\rightarrow$ **Natural** | **Natural** $\rightarrow$ **Bit-Reversed** |
| **Phương trình Nút bướm** | $A \pm W_N^k B$ (**Nhân trước**, cộng/trừ sau) | $A + B$ và $(A - B)W_N^k$ (**Cộng/trừ trước**, nhân sau) |
| **Span qua các tầng** | Tăng dần ($1 \rightarrow 2 \rightarrow 4 \dots$) | Giảm dần ($N/2 \rightarrow N/4 \rightarrow \dots \rightarrow 1$) |
| **Chi phí & Bộ nhớ** | $\frac{N}{2}\log_2 N$ mults, hỗ trợ **In-place** | $\frac{N}{2}\log_2 N$ mults, hỗ trợ **In-place** |

### 2.3. Bit-Reversal, In-Place Computation & Fixed-Point Scaling
- **In-Place Computation:** Kết quả $(X_{\text{top}}, X_{\text{bottom}})$ ghi đè trực tiếp lên 2 ô nhớ của $(A, B)$ $\implies$ FFT $N$-điểm chỉ cần đúng **$N$ ô nhớ phức**.
- **Bit-Reversal ($N = 8$, 3 bits):**
  `0(000)->0`, `1(001)->4`, `2(010)->2`, `3(011)->6`, `4(100)->1`, `5(101)->5`, `6(110)->3`, `7(111)->7` $\implies$ thứ tự đầu vào DIT: **`{0, 4, 2, 6, 1, 5, 3, 7}`**.
- **Fixed-Point Per-Stage Scaling:** Biên độ có thể tăng gấp 2 sau mỗi tầng bướm $\implies$ dịch phải 1 bit (`x >> 1`, chia 2, chỉ tốn 1 chu kỳ clock) sau mỗi tầng (tổng hệ số $1/N$) để chống **Overflow** và giữ phương sai nhiễu đầu ra ổn định $\sigma_q^2 = \frac{4}{3}2^{-2b}$ độc lập với $N$.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Radix-2 FFT** | Thuật toán chia để trị tính DFT độ dài $N = 2^\nu$ với độ phức tạp $O(N\log_2 N)$ |
| **DIT / DIF** | Giảm mẫu theo thời gian (Cooley–Tukey) / Giảm mẫu theo tần số (Sande–Tukey) |
| **Butterfly Diagram** | Sơ đồ bướm 2 vào – 2 ra thực hiện hạt nhân phép tính FFT |
| **Bit-Reversal Ordering** | Đảo ngược chuỗi bit nhị phân của chỉ số để sắp mảng cho DIT/DIF |
| **In-Place Computation** | Ghi đè đầu ra nút bướm ngay vào ô nhớ đầu vào để tiết kiệm RAM |
| **Per-Stage Scaling (`x >> 1`)** | Chia đôi sau mỗi tầng bướm nhằm chống tràn số trên phần cứng Fixed-Point |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quên đảo bit đầu vào khi tính DIT-FFT:** Tầng 1 của DIT phải nhận `{x(0), x(4), x(2), x(6), x(1), x(5), x(3), x(7)}`.
2. **Đảo ngược vị trí nhân $W_N^k$ giữa DIT và DIF:** DIT **nhân trước** cộng/trừ; DIF **cộng/trừ trước** rồi mới nhân ở nhánh dưới.
3. **Nhầm số phép nhân phức với số phép nhân thực:** 8-point FFT tốn `12` phép nhân **phức** (tối đa $12 \times 4 = 48$ phép nhân thực).
4. **Nhầm số tầng ($\nu = \log_2 N$) với số bướm mỗi tầng ($N/2$):** Với $N = 1024$, có **`10` tầng** và **`512` bướm/tầng**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** How many complex multiplications are required for a `1024-point` Radix-2 FFT compared to Direct DFT?
A. `1,048,576` (Direct DFT) vs `5,120` (FFT)
B. `1,048,576` vs `10,240`
C. `5,120` vs `1,048,576`
D. `2,048` vs `512`

> **Đáp án đúng:** **A**
> **Giải thích:** Direct DFT cần $1024^2 = 1{,}048{,}576$; Radix-2 FFT cần $\frac{1024}{2}\log_2(1024) = 512 \times 10 = 5{,}120$.

**Question 2:** In an `8-point` Radix-2 DIT-FFT, what is the bit-reversed index for $n = 3$ (`011` binary)?
A. `6`
B. `3`
C. `4`
D. `5`

> **Đáp án đúng:** **A**
> **Giải thích:** Đảo ngược 3 bit của `011` cho `110` $= 6$.

**Question 3:** Which structural difference correctly distinguishes the **DIF** butterfly from the **DIT** butterfly?
A. DIT multiplies by $W_N^k$ before addition/subtraction, whereas DIF performs addition/subtraction before multiplying the lower branch by $W_N^k$
B. DIF requires bit-reversed input, whereas DIT accepts natural-order input
C. DIF uses half as many complex multiplications as DIT
D. DIT cannot perform in-place computation

> **Đáp án đúng:** **A**
> **Giải thích:** Nút bướm DIT tính $A \pm W_N^k B$ (nhân trước), còn DIF tính $A+B$ và $(A-B)W_N^k$ (cộng/trừ trước).

**Question 4:** What is the main memory advantage of **In-Place Computation** in a Radix-2 FFT on an embedded DSP?
A. It reduces complex multiplications to $O(N)$
B. Outputs of each butterfly overwrite their own input locations, requiring only $N$ complex RAM locations with no auxiliary buffer
C. It eliminates the need for bit-reversal ordering
D. It removes quantization noise completely

> **Đáp án đúng:** **B**
> **Giải thích:** Ghi đè trực tiếp vào 2 ô nhớ đầu vào giúp FFT $N$-điểm chỉ tốn đúng $N$ ô nhớ RAM.

**Question 5:** Why is a right-shift by 1 bit (`x >> 1`) applied after each stage (**Per-Stage Scaling**) in a fixed-point Radix-2 FFT?
A. To double the output frequency resolution
B. To prevent fixed-point arithmetic overflow across butterfly stages with minimal single-cycle overhead
C. To convert DIF output to natural order
D. To increase the twiddle factor precision

> **Đáp án đúng:** **B**
> **Giải thích:** Biên độ có thể tăng gấp đôi sau mỗi tầng bướm; dịch phải 1 bit (chia 2) chống tràn số hiệu quả trong đúng 1 chu kỳ clock.
