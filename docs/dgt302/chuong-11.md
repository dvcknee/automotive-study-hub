# Chapter 11: Multirate Digital Signal Processing (`DGT302`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát Decimation by $D$ (giãn phổ & Anti-Aliasing LPF $\omega_c = \pi/D$), Interpolation by $I$ (nén phổ & Anti-Imaging LPF $\omega_c = \pi/I$, Gain $= I$), chuyển đổi tỷ lệ $I/D$, Noble Identities 1 & 2, Polyphase Decomposition, Ngân hàng bộ lọc QMF 2 kênh, và 2 bài tập tính toán chuẩn.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 11 trình bày kỹ thuật **Xử lý Tín hiệu Đa tốc độ (Multirate DSP)** cho phép chuyển đổi tần số lấy mẫu hoàn toàn trong miền số (ví dụ CD `44.1 kHz` $\leftrightarrow$ DAT `48 kHz`), tối ưu chi phí tính toán và xây dựng ngân hàng bộ lọc nén dữ liệu (`MP3`, `AAC`, `JPEG2000`).

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân tích **Decimation by $D$** (giãn phổ, Aliasing) và thiết kế **Anti-Aliasing LPF** ($\omega_c = \pi/D$) đặt **trước** khối hạ mẫu.
- **CLO 2:** Phân tích **Interpolation by $I$** (chèn số 0, nén phổ, Imaging) và thiết kế **Anti-Imaging LPF** ($\omega_c = \pi/I$, **DC Gain $= I$**) đặt **sau** khối nâng mẫu.
- **CLO 3:** Thiết kế **Rational Sampling Rate Conversion ($I/D$)** (`Interpolate I` trước $\rightarrow$ bộ lọc gộp $\omega_c = \min(\pi/I, \pi/D)$, Gain $= I$ $\rightarrow$ `Decimate D` sau).
- **CLO 4:** Vận dụng **Polyphase Decomposition** và **Noble Identities** đưa bộ lọc về tốc độ chậm nhất (tiết kiệm $D$ hoặc $I$ lần phép tính).
- **CLO 5:** Phân tích ngân hàng bộ lọc 2 kênh **QMF** (triệt tiêu Aliasing & điều kiện Tái tạo hoàn hảo **PR**).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Decimation by $D$ vs Interpolation by $I$ vs Rational $I/D$
- **Decimation by $D$** ($y[m] = x[mD]$, $F_y = F_s/D$):
  $$Y(e^{j\omega}) = \frac{1}{D}\sum_{k=0}^{D-1} X\!\left(e^{j\frac{\omega - 2\pi k}{D}}\right)$$
  **Quy tắc:** **Filter first ($\omega_c = \pi/D$), Downsample second** — tránh giãn phổ gây **Aliasing**.
- **Interpolation by $I$** (chèn $I-1$ số 0, $F_v = I\cdot F_s$):
  $$V(e^{j\omega}) = X(e^{j\omega I})$$
  **Quy tắc:** **Upsample first, Filter second ($\omega_c = \pi/I$, DC Gain $= I$)** — xóa **Imaging** và bù suy giảm năng lượng.
- **Chuyển đổi tỷ lệ $I/D$** (ví dụ `44.1 kHz → 48 kHz`: $I/D = 160/147$): Bắt buộc **Interpolate $I$ trước, Decimate $D$ sau** với bộ lọc gộp $\omega_c = \min(\pi/I, \pi/D)$ và Gain $= I$.

### 2.2. Polyphase Decomposition & Noble Identities
- **Phân rã Đa pha:** $H(z) = \sum_{k=0}^{M-1} z^{-k} P_k(z^M)$ với $p_k[n] = h[nM + k]$.
- **Noble Identity 1 (Decimation):** $H(z^D) \rightarrow [\downarrow D] \;\equiv\; [\downarrow D] \rightarrow H(z)$ (lọc ở tốc độ chậm $F_s/D$).
- **Noble Identity 2 (Interpolation):** $[\uparrow I] \rightarrow H(z^I) \;\equiv\; H(z) \rightarrow [\uparrow I]$ (lọc trước khi chèn số 0).
- **Hiệu quả:** Triệt tiêu hoàn toàn phép nhân với `0` hoặc mẫu bị vứt bỏ $\implies$ giảm tính toán **$D$ lần** (Decimator) và **$I$ lần** (Interpolator).

### 2.3. Ngân hàng Bộ lọc 2 kênh QMF (Quadrature Mirror Filter)
- **Điều kiện Triệt tiêu Aliasing:** $H_1(z) = H_0(-z)$, $G_0(z) = H_0(z)$, $G_1(z) = -H_0(-z)$.
- **Điều kiện Tái tạo Hoàn hảo (Perfect Reconstruction — PR):** $|H_0(e^{j\omega})|^2 + |H_0(e^{j(\omega-\pi)})|^2 = 1$.

### 2.4. Ví dụ Tính toán Chuẩn
1. **Decimation ($F_s = 10\text{ kHz} \to F_s' = 2\text{ kHz}$, $F_{\max} = 800\text{ Hz}$):**
   - $D = 5$; chuẩn hóa theo tốc độ nhanh $F_s = 10\text{ kHz}$: $\omega_p = 2\pi\frac{800}{10000} = \mathbf{0.16\pi}$, $\omega_s = 2\pi\frac{1000}{10000} = \mathbf{0.2\pi}$.
2. **Interpolation ($F_s = 8\text{ kHz} \to F_s' = 24\text{ kHz}$, $B = 3.5\text{ kHz}$):**
   - $I = 3$; chuẩn hóa theo tốc độ nhanh $F_s' = 24\text{ kHz}$: $\omega_p = 2\pi\frac{3500}{24000} = \mathbf{\frac{7\pi}{24}}$, biên ảnh đầu tiên $8000 - 3500 = 4500\text{ Hz} \implies \omega_s = 2\pi\frac{4500}{24000} = \mathbf{0.375\pi}$, DC Gain $= 3$.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Decimation / Interpolation** | Hạ mẫu ($\downarrow D$, lọc trước) / Nâng mẫu ($\uparrow I$, lọc sau với Gain $= I$) |
| **Spectral Expansion / Compression** | Giãn phổ (gây Aliasing) / Nén phổ (gây Imaging) |
| **Noble Identities** | Đồng nhất thức hoán đổi bộ lọc $H(z^M)$ qua khối $\downarrow D$ hoặc $\uparrow I$ |
| **Polyphase Decomposition** | Tách $H(z)$ thành $M$ bộ lọc con song song chạy ở tốc độ thấp |
| **QMF & Perfect Reconstruction** | Ngân hàng lọc gương 2 kênh triệt Aliasing và tái tạo hoàn hảo |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Chuẩn hóa sai tần số tham chiếu:** Anti-Aliasing chuẩn hóa theo $F_s$ ban đầu (nhanh); Anti-Imaging chuẩn hóa theo $F_s'$ đầu ra (nhanh).
2. **Đảo thứ tự trong chuyển đổi tỷ lệ $I/D$:** Phải **Interpolate $I$ trước**, **Decimate $D$ sau**; hạ mẫu trước sẽ mất vĩnh viễn thành phần tần số cao.
3. **Quên DC Gain $= I$ cho Anti-Imaging LPF:** Thiếu Gain $= I$ làm biên độ tín hiệu bị suy giảm $I$ lần.
4. **Nhầm Aliasing với Imaging:** Downsampling $\rightarrow$ **Aliasing**; Upsampling $\rightarrow$ **Imaging**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `DGT302`

**Question 1:** What is the spectral consequence of downsampling a digital signal by $D$ without prior anti-aliasing filtering?
A. Horizontal compression introducing high-frequency images
B. Horizontal expansion causing overlapping spectral replicas and aliasing
C. Pure amplitude attenuation by $D$
D. Uniform phase shift

> **Đáp án đúng:** **B**
> **Giải thích:** Hạ mẫu làm giãn phổ theo trục tần số; nếu tín hiệu chưa giới hạn trong $\pi/D$ sẽ gây chồng phổ (Aliasing).

**Question 2:** In an `8 kHz → 24 kHz` interpolator ($I = 3$), what cutoff frequency $\omega_c$ and DC gain are required for the anti-imaging LPF?
A. $\omega_c = \pi/3$, Gain $= 1$
B. $\omega_c = \pi/3$, Gain $= 3$
C. $\omega_c = 3\pi/4$, Gain $= 3$
D. $\omega_c = \pi/6$, Gain $= 1/3$

> **Đáp án đúng:** **B**
> **Giải thích:** Bộ lọc Anti-Imaging cần $\omega_c = \pi/I = \pi/3$ và DC Gain $= I = 3$ để bù năng lượng do chèn 0.

**Question 3:** Why must rational rate conversion by $I/D$ perform interpolation by $I$ before decimation by $D$?
A. Upsampling uses less memory
B. Decimating first permanently discards high-frequency content above $\pi/D$ that cannot be recovered later
C. Noble Identities fail otherwise
D. To avoid combining filters

> **Đáp án đúng:** **B**
> **Giải thích:** Hạ mẫu trước sẽ cắt bỏ hoặc gây aliasing không thể phục hồi ở bước nâng mẫu sau.

**Question 4:** According to **Noble Identity 1**, filtering with $H(z^D)$ followed by $[\downarrow D]$ is equivalent to:
A. $[\downarrow D]$ followed by filtering with $H(z)$
B. Filtering with $H(z)$ followed by $[\downarrow D]$
C. $[\downarrow D]$ followed by filtering with $H(z^D)$
D. $[\uparrow D]$ followed by filtering with $H(z)$

> **Đáp án đúng:** **A**
> **Giải thích:** $H(z^D) \to [\downarrow D] \equiv [\downarrow D] \to H(z)$, giúp bộ lọc chạy ở tốc độ chậm $F_s/D$.

**Question 5:** In a two-channel QMF bank with $H_0(z)$, which relationship guarantees exact aliasing cancellation?
A. $H_1(z) = H_0(z)$ and $G_1(z) = G_0(z)$
B. $H_1(z) = H_0(-z)$, $G_0(z) = H_0(z)$, and $G_1(z) = -H_0(-z)$
C. $H_1(z) = z^{-1}H_0(z)$ and $G_1(z) = H_1(z)$
D. $H_0(z)H_1(z) = 1$

> **Đáp án đúng:** **B**
> **Giải thích:** Điều kiện gương $H_1(z) = H_0(-z)$, $G_0(z) = H_0(z)$, $G_1(z) = -H_0(-z)$ triệt tiêu hoàn toàn thành phần aliasing $X(-z)$.
