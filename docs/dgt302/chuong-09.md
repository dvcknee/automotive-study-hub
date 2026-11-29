# Chapter 9: Implementation of Discrete-Time Systems (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát cấu trúc FIR (Direct, Cascade, Linear-Phase tiết kiệm ~50% bộ nhân, Lattice + thuật toán Step-Down), cấu trúc IIR (Direct Form I/II Canonic, Transposed DF-II, Cascade SOS/Biquads, Parallel, Lattice-Ladder), hiệu ứng độ dài từ hữu hạn (Q15, Pole Migration, Round-off Noise $\sigma_e^2 = \frac{2^{-2b}}{12}$, Overflow Wrap-around vs Saturation, và Zero-Input Limit Cycle Deadband).

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 9 trình bày kiến trúc phần cứng/phần mềm để thực thi các bộ lọc số **FIR** và **IIR** từ 3 phần tử cơ bản (Adder, Multiplier, Unit Delay $z^{-1}$), cùng các hiệu ứng sai số số học độ dài từ hữu hạn (**Finite Word-Length Effects**) trên chip DSP dấu chấm cố định (Fixed-Point).

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Triển khai các cấu trúc **FIR** (Direct Form, Cascade, **Linear-Phase** giảm ~50% bộ nhân, Lattice).
- **CLO 2:** Phân biệt cấu trúc **IIR**: Direct Form I ($M+N$ trễ), Direct Form II Canonic ($\max(M,N)$ trễ), **Transposed DF-II**, **Cascade SOS (Biquads)**, Parallel và Lattice-Ladder.
- **CLO 3:** Vận dụng thuật toán **Step-Down** chuyển Direct Form $\rightarrow$ hệ số phản xạ $K_m$ (Lattice) và hệ số thang $c_m$ (Ladder).
- **CLO 4:** Đánh giá tác động của **Coefficient Quantization** (Pole Migration gây mất ổn định IIR bậc cao).
- **CLO 5:** Tính phương sai **Round-off Noise** ($\sigma_e^2 = \frac{2^{-2b}}{12}$, quy tắc $+6\text{ dB/bit}$), chống **Overflow** (Saturation / $L_1, L_2$ scaling) và tính **Zero-Input Limit Cycle Deadband**.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Cấu trúc Bộ lọc FIR ($y[n] = \sum_{k=0}^{M-1} b_k x[n-k]$)
- **Direct Form (Tapped-Delay Line):** $M-1$ trễ, $M$ bộ nhân, $M-1$ bộ cộng; ánh xạ 1-1 vào lệnh **MAC** trên DSP.
- **Linear-Phase FIR:** Tận dụng đối xứng $h[n] = \pm h[M-1-n]$, cộng trước các mẫu đối xứng rồi mới nhân $\implies$ **giảm ~50% số bộ nhân**.
- **Lattice Structure:** $f_m[n] = f_{m-1}[n] + K_m g_{m-1}[n-1]$, $g_m[n] = K_m f_{m-1}[n] + g_{m-1}[n-1]$.
  - **Thuật toán Step-Down:** $K_m = \alpha_{m,m}$ và $\alpha_{m-1,k} = \frac{\alpha_{m,k} - K_m\alpha_{m,m-k}}{1 - K_m^2}$. Điều kiện ổn định / minimum-phase: **$|K_m| < 1, \forall m$**.

### 2.2. Cấu trúc Bộ lọc IIR ($y[n] = \sum_{k=0}^M b_k x[n-k] - \sum_{k=1}^N a_k y[n-k]$)

| Cấu trúc IIR | Số phần tử trễ $z^{-1}$ | Đặc điểm & Ưu điểm chính |
| :--- | :---: | :--- |
| **Direct Form I** | $M + N$ | Hai nhánh trễ tách biệt (Zeros trước, Poles sau) |
| **Direct Form II (Canonic)** | **$\max(M, N)$** | Gộp chung nhánh trạng thái $w[n]$ — **tối thiểu bộ nhớ** |
| **Transposed DF-II** | $\max(M, N)$ | Xen kẽ bộ cộng giữa các trễ $\rightarrow$ giảm tràn số (mặc định của `lfilter`) |
| **Cascade (SOS / Biquads)** | $\max(M, N)$ | **Chuẩn công nghiệp** — cô lập sai số định lượng, chống Pole Migration |
| **Parallel Form** | $\max(M, N)$ | Khai triển phân số một phần — tối ưu xử lý song song FPGA/ASIC |
| **Lattice-Ladder** | $N$ | Tầng Lattice ($K_m$) xử lý Poles + tầng Ladder ($c_m$) xử lý Zeros |

### 2.3. Hiệu ứng Độ dài Từ Hữu hạn (Fixed-Point DSP)
- **Q15 Format:** 1 bit dấu + 15 bit phần lẻ ($\Delta = 2^{-15}$). **Rounding** cho sai số trung bình bằng 0 ($[-\Delta/2, \Delta/2]$), tốt hơn **Truncation** (bị lệch DC $-\Delta/2$).
- **Coefficient Quantization & Pole Migration:** Làm tròn hệ số $a_k$ của IIR bậc cao ($N \ge 4$) dạng Direct Form có thể đẩy cực ra ngoài $|z|=1$ gây mất ổn định $\implies$ bắt buộc dùng **Cascade SOS**. *(FIR không có cực ngoài $z=0$ nên luôn ổn định).*
- **Round-off Noise:** $\sigma_e^2 = \frac{\Delta^2}{12} = \frac{2^{-2b}}{12}$ $\implies$ mỗi +1 bit tăng **`+6 dB` SNR**.
- **Overflow & Zero-Input Limit Cycles:**
  - Tránh **Two's Complement Wrap-Around** bằng **Saturation Arithmetic** và scaling ($L_1$/$L_2$).
  - Khi $x[n] = 0$, phép làm tròn trong vòng phản hồi IIR có thể tạo dao động tự duy trì trong **Deadband** (với hệ bậc 1 $y[n] = Q\{\alpha y[n-1]\} + x[n]$):
    $$|y_{\text{deadband}}| \le \frac{\Delta / 2}{1 - |\alpha|}$$
    *(FIR không có phản hồi nên miễn nhiễm hoàn toàn với Limit Cycles).*

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Canonic Form (DF-II)** | Cấu trúc IIR dùng số phần tử trễ tối thiểu $\max(M, N)$ |
| **Second-Order Sections (SOS)** | Chuỗi các khối Biquad bậc 2 ghép nối tiếp chống mất ổn định IIR |
| **Reflection Coefficient ($K_m$)** | Hệ số phản xạ trong cấu trúc Lattice (ổn định $\iff |K_m| < 1$) |
| **Pole Migration** | Sự dịch chuyển vị trí điểm cực do định lượng hệ số $a_k$ |
| **Zero-Input Limit Cycle** | Dao động tự duy trì biên độ nhỏ trong vùng Deadband khi $x[n] = 0$ |
| **Saturation Arithmetic** | Ghim biên độ tại mức max/min khi tràn số để tránh Wrap-Around |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm số trễ Direct Form I và II:** Với $M=4, N=4$, DF-I cần **$M+N = 8$** trễ; DF-II chỉ cần **$\max(M,N) = 4$** trễ.
2. **Nhầm dấu hệ số $a_k$:** Quy ước Proakis $y[n] = \sum b_k x[n-k] - \sum a_k y[n-k]$ $\implies$ với $y[n] = x[n] + 0.5y[n-1]$ thì $a_1 = -0.5$ và hệ số nhân nhánh hồi tiếp là $-a_1 = +0.5$.
3. **Nghĩ định lượng hệ số làm FIR mất ổn định:** FIR không bao giờ mất ổn định do định lượng hệ số.
4. **Quên trị tuyệt đối $|\alpha|$ trong công thức Deadband:** Với $\alpha = -0.8$, mẫu số là $1 - |-0.8| = 0.2$ (không phải $1 - (-0.8) = 1.8$).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** How many unit delay elements ($z^{-1}$) are required for a 4th-order IIR filter ($M=4, N=4$) in Direct Form I vs Direct Form II (Canonic)?
A. `4` for DF-I, `8` for DF-II
B. `8` for DF-I, `4` for DF-II
C. `8` for both
D. `4` for both

> **Đáp án đúng:** **B**
> **Giải thích:** Direct Form I cần $M+N = 8$ trễ; Direct Form II dùng chung dải trạng thái nên chỉ cần $\max(M,N) = 4$.

**Question 2:** What is the main hardware advantage of a Linear-Phase FIR filter structure over Direct Form FIR?
A. Eliminates all delay elements
B. Reduces the required number of multipliers by approximately `50%`
C. Eliminates round-off noise completely
D. Converts FIR into IIR

> **Đáp án đúng:** **B**
> **Giải thích:** Nhờ tính đối xứng $h[n] = \pm h[M-1-n]$, cộng các mẫu đối xứng trước khi nhân giúp giảm một nửa số bộ nhân.

**Question 3:** An all-pole / Lattice filter is guaranteed to be stable (or minimum-phase) if and only if its reflection coefficients $K_m$ satisfy:
A. $K_m > 1$
B. $|K_m| < 1$ for all $m$
C. $\sum K_m = 0$
D. $K_m = 0$

> **Đáp án đúng:** **B**
> **Giải thích:** Điều kiện ổn định tương đương với mọi hệ số phản xạ $|K_m| < 1$.

**Question 4:** Increasing fixed-point word length by `2 bits` improves the Signal-to-Round-off-Noise Ratio (SNR) by approximately:
A. `+2 dB`
B. `+6 dB`
C. `+12 dB`
D. `+24 dB`

> **Đáp án đúng:** **C**
> **Giải thích:** Mỗi bit tăng thêm cải thiện SNR khoảng $+6.02\text{ dB} \implies +2\text{ bits} \approx +12\text{ dB}$.

**Question 5:** For a 1st-order IIR system $y[n] = Q\{0.8y[n-1]\} + x[n]$ with rounding step size $\Delta = 1/16$, what is the maximum magnitude of the Zero-Input Limit Cycle Deadband?
A. $1/16$
B. $1/32$
C. $5/32$
D. $1/64$

> **Đáp án đúng:** **C**
> **Giải thích:** $|y_{\text{deadband}}| \le \frac{\Delta/2}{1 - |\alpha|} = \frac{1/32}{1 - 0.8} = \frac{5}{32}$.
