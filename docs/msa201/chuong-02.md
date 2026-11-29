# Chapter 2: Fundamentals of Mathematics and Kinematics (`MSA201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát đại số vector & ma trận chuyển đổi trực chuẩn ${}^1\mathbf{T}_2$, Tensor cấp 2 (Dyadic Product & Skew-Symmetric $\tilde{\boldsymbol{\omega}}$), chuyển động tự do 6 DOF (Motion Twist & Screw), động học tương đối (Euler, Coriolis, Centripetal accelerations), công thức Euler–Rodrigues, 5 cách tham số hóa quay, góc **Cardan/Bryant ($z \to y \to x$: Yaw $\psi$, Pitch $\theta$, Roll $\varphi$)** và phương trình động học vận tốc góc Cardan.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 2 trang bị nền tảng toán học và động học hình học 3D cho mô hình hóa ô tô: đại số vector, phép chuyển đổi hệ tọa độ trực chuẩn, Tensor cấp 2, động học vật cứng 6 bậc tự do, động học chuyển động tương đối và tham số hóa góc quay **Cardan (Bryant)**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân biệt **Physical Vectors** (bất biến hình học) và biểu diễn tọa độ cột ${}^1\mathbf{a}$ (phụ thuộc hệ quy chiếu).
- **CLO 2:** Thiết lập ma trận chuyển đổi trực chuẩn ${}^1\mathbf{T}_2$ (${}^2\mathbf{T}_1 = ({}^1\mathbf{T}_2)^{-1} = ({}^1\mathbf{T}_2)^T$).
- **CLO 3:** Vận dụng Tensor cấp 2: tích **Dyad** $\mathbf{a}\mathbf{b}^T$ và ma trận phản đối xứng **Skew-Symmetric** $\tilde{\boldsymbol{\omega}}$ cho tích có hướng $\boldsymbol{\omega} \times \mathbf{a} = \tilde{\boldsymbol{\omega}}\mathbf{a}$.
- **CLO 4:** Phân tích chuyển động tự do 6 DOF, **Motion Twist** $(\mathbf{v}_P, \boldsymbol{\omega})$ và **Động học tương đối** (gia tốc **Euler**, **Coriolis**, **Centripetal**).
- **CLO 5:** Thành thạo tham số hóa quay 3D: **Euler–Rodrigues**, **Quaternions** (tránh Gimbal Lock) và chuỗi quay **Cardan/Bryant ($z \to y \to x$)** chuẩn ô tô.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Ma trận Chuyển đổi Trực chuẩn & Ma trận Phản Đối xứng
- **Chuyển đổi tọa độ:** ${}^1\mathbf{a} = {}^1\mathbf{T}_2\,{}^2\mathbf{a}$, với **các cột** của ${}^1\mathbf{T}_2$ là tọa độ vector đơn vị của $K_2$ chiếu lên $K_1$, và **các hàng** là vector đơn vị của $K_1$ chiếu lên $K_2$.
- **Tính chất trực chuẩn:** ${}^2\mathbf{T}_1 = ({}^1\mathbf{T}_2)^{-1} = ({}^1\mathbf{T}_2)^T$.
- **Ma trận phản đối xứng (Skew-Symmetric):** Thay thế tích vector $\boldsymbol{\omega} \times \mathbf{a} = \tilde{\boldsymbol{\omega}}\mathbf{a}$:
  $$\tilde{\boldsymbol{\omega}} = \begin{bmatrix} 0 & -\omega_z & \omega_y \\ \omega_z & 0 & -\omega_x \\ -\omega_y & \omega_x & 0 \end{bmatrix}$$

### 2.2. Chuyển động Vật cứng 6 DOF & Động học Tương đối
- **Vật cứng tự do (6 DOF):** 3 DOF tịnh tiến ($\mathbf{p}(t)$) + 3 DOF quay ($\mathbf{T}(t)$).
  - Vận tốc: $\mathbf{v}_Q = \mathbf{v}_P + \boldsymbol{\omega} \times {}_P\mathbf{r}_Q$ (cặp $(\mathbf{v}_P, \boldsymbol{\omega})$ gọi là **Motion Twist**; $\boldsymbol{\omega}$ bất biến trên toàn vật cứng).
- **Động học chuyển động tương đối** (hệ kéo theo $P$ + chuyển động tương đối $Q$ so với $P$):
  $$\mathbf{v}_Q = \mathbf{v}_P + {}_P\mathbf{v}_Q + \boldsymbol{\omega}_P \times {}_P\mathbf{r}_Q$$
  $$\mathbf{a}_Q = \mathbf{a}_P + {}_P\mathbf{a}_Q + \underbrace{\dot{\boldsymbol{\omega}}_P \times {}_P\mathbf{r}_Q}_{\text{Euler}} + \underbrace{2\boldsymbol{\omega}_P \times {}_P\mathbf{v}_Q}_{\text{Coriolis}} + \underbrace{\boldsymbol{\omega}_P \times (\boldsymbol{\omega}_P \times {}_P\mathbf{r}_Q)}_{\text{Centripetal}}$$

### 2.3. Tham số hóa Quay 3D & Góc Cardan (Bryant) trong Ô tô

| Phương pháp | Số tham số | Đặc điểm & Ứng dụng |
| :--- | :---: | :--- |
| **Rotational Displacement Pair** $(\mathbf{u}, \beta)$ | `4` | Công thức **Euler–Rodrigues**: $\mathbf{T} = \cos\beta\,\mathbf{I} + (1-\cos\beta)\mathbf{u}\mathbf{u}^T + \sin\beta\,\tilde{\mathbf{u}}$ |
| **Euler Angles** ($z \to x \to z$) | `3` | Cơ học con quay, thiên văn |
| **Cardan / Bryant Angles** ($z \to y \to x$) | `3` | **Chuẩn công nghiệp Ô tô:** Yaw ($\psi$) $\to$ Pitch ($\theta$) $\to$ Roll ($\varphi$) |
| **Quaternions / Euler Parameters** | `4` | Thỏa $\sum q_i^2 = 1$, **tránh suy biến Gimbal Lock** khi mô phỏng số |
| **Rodrigues Parameters** | `3` | Biểu diễn thu gọn 3 tham số |

- **Chuỗi quay Cardan ($K_0 \xrightarrow{z_0, \psi} K_1 \xrightarrow{y_1, \theta} K_2 \xrightarrow{x_2, \varphi} K_3$):**
  $${}^0\mathbf{T}_3 = {}^0\mathbf{T}_1(\psi)\,{}^1\mathbf{T}_2(\theta)\,{}^2\mathbf{T}_3(\varphi) = \begin{bmatrix} c\psi c\theta & -s\psi c\varphi + c\psi s\theta s\varphi & s\psi s\varphi + c\psi s\theta c\varphi \\ s\psi c\theta & c\psi c\varphi + s\psi s\theta s\varphi & -c\psi s\varphi + s\psi s\theta c\varphi \\ -s\theta & c\theta s\varphi & c\theta c\varphi \end{bmatrix}$$
- **Phương trình Động học Vận tốc Góc Cardan:** $\boldsymbol{\omega} = \dot{\psi}\mathbf{e}_{z_0} + \dot{\theta}\mathbf{e}_{y_1} + \dot{\varphi}\mathbf{e}_{x_2}$. Chiếu lên hệ gắn thân xe $K_3$:
  $${}^3\boldsymbol{\omega} = \begin{bmatrix} \omega_x \\ \omega_y \\ \omega_z \end{bmatrix} = \begin{bmatrix} 1 & 0 & -\sin\theta \\ 0 & \cos\varphi & \sin\varphi\cos\theta \\ 0 & -\sin\varphi & \cos\varphi\cos\theta \end{bmatrix}\begin{bmatrix} \dot{\varphi} \\ \dot{\theta} \\ \dot{\psi} \end{bmatrix}$$
  *(Chú ý: Khi $\theta = \pm 90^\circ$, $\cos\theta = 0$ làm ma trận suy biến — hiện tượng **Gimbal Lock**; với góc nhỏ trong vận hành ô tô bình thường, ${}^3\boldsymbol{\omega} \approx [\dot{\varphi}, \dot{\theta}, \dot{\psi}]^T$).*

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Orthonormal Transformation Matrix** | Ma trận chuyển đổi trực chuẩn thỏa $\mathbf{T}^{-1} = \mathbf{T}^T$ |
| **Skew-Symmetric Matrix ($\tilde{\boldsymbol{\omega}}$)** | Ma trận phản đối xứng ($A^T = -A$) biểu diễn phép tích vector |
| **Motion Twist / Motion Screw** | Cặp $(\mathbf{v}_P, \boldsymbol{\omega})$ mô tả trạng thái chuyển động tức thời của vật cứng |
| **Coriolis / Euler / Centripetal Accel.** | Ba thành phần gia tốc phụ trong chuyển động tương đối giữa 2 hệ quy chiếu |
| **Cardan (Bryant) Angles** | Chuỗi quay $z \to y \to x$ (Yaw $\psi$, Pitch $\theta$, Roll $\varphi$) chuẩn động lực học ô tô |
| **Quaternions & Gimbal Lock** | Bộ 4 tham số Euler tránh hiện tượng suy biến mất bậc tự do quay tại $\theta = \pm 90^\circ$ |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm thứ tự quay Cardan với Euler:** Chuẩn ô tô **Cardan/Bryant** là **$z \to y \to x$** ($\psi \to \theta \to \varphi$); **Euler** là $z \to x \to z$.
2. **Đảo thứ tự nhân ma trận quay:** Quay nối tiếp quanh hệ trục mới (**intrinsic rotations**) nhân từ **trái sang phải**: ${}^0\mathbf{T}_3 = {}^0\mathbf{T}_1\,{}^1\mathbf{T}_2\,{}^2\mathbf{T}_3$ (vì phép nhân ma trận không giao hoán!).
3. **Quên hệ số `2` trong gia tốc Coriolis:** Gia tốc Coriolis là **$2\boldsymbol{\omega}_P \times {}_P\mathbf{v}_Q$** (không phải $\boldsymbol{\omega}_P \times {}_P\mathbf{v}_Q$).
4. **Nhầm dấu trong ma trận phản đối xứng $\tilde{\boldsymbol{\omega}}$:** Hàng 1 là $[0, -\omega_z, \omega_y]$; đường chéo chính luôn bằng `0` và $\tilde{\boldsymbol{\omega}}^T = -\tilde{\boldsymbol{\omega}}$.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `MSA201`

**Question 1:** For an orthonormal coordinate transformation matrix ${}^1\mathbf{T}_2$ transforming vectors from frame $K_2$ to $K_1$, how is the inverse transformation ${}^2\mathbf{T}_1$ obtained?
A. ${}^2\mathbf{T}_1 = -{}^1\mathbf{T}_2$
B. ${}^2\mathbf{T}_1 = ({}^1\mathbf{T}_2)^T$
C. ${}^2\mathbf{T}_1 = ({}^1\mathbf{T}_2)^2$
D. ${}^2\mathbf{T}_1 = \mathbf{I} - {}^1\mathbf{T}_2$

> **Đáp án đúng:** **B**
> **Giải thích:** Với ma trận trực chuẩn, ma trận nghịch đảo luôn bằng ma trận chuyển vị: ${}^2\mathbf{T}_1 = ({}^1\mathbf{T}_2)^{-1} = ({}^1\mathbf{T}_2)^T$.

**Question 2:** In the relative acceleration equation $\mathbf{a}_Q = \mathbf{a}_P + {}_P\mathbf{a}_Q + \dot{\boldsymbol{\omega}}_P \times {}_P\mathbf{r}_Q + 2\boldsymbol{\omega}_P \times {}_P\mathbf{v}_Q + \boldsymbol{\omega}_P \times (\boldsymbol{\omega}_P \times {}_P\mathbf{r}_Q)$, which term represents the **Coriolis acceleration**?
A. $\dot{\boldsymbol{\omega}}_P \times {}_P\mathbf{r}_Q$
B. $2\boldsymbol{\omega}_P \times {}_P\mathbf{v}_Q$
C. $\boldsymbol{\omega}_P \times (\boldsymbol{\omega}_P \times {}_P\mathbf{r}_Q)$
D. ${}_P\mathbf{a}_Q$

> **Đáp án đúng:** **B**
> **Giải thích:** $2\boldsymbol{\omega}_P \times {}_P\mathbf{v}_Q$ là gia tốc Coriolis; $\dot{\boldsymbol{\omega}}_P \times {}_P\mathbf{r}_Q$ là gia tốc Euler; $\boldsymbol{\omega}_P \times (\boldsymbol{\omega}_P \times {}_P\mathbf{r}_Q)$ là gia tốc hướng tâm.

**Question 3:** Which rotation sequence defines the **Cardan (Bryant) angles** $(\psi, \theta, \varphi)$ used as the industry standard in vehicle dynamics?
A. $z \to x \to z$
B. $z \to y \to x$ (Yaw $\to$ Pitch $\to$ Roll)
C. $x \to y \to z$
D. $y \to z \to x$

> **Đáp án đúng:** **B**
> **Giải thích:** Góc Cardan/Bryant thực hiện 3 phép quay liên tiếp $z \to y \to x$ tương ứng Yaw ($\psi$), Pitch ($\theta$), Roll ($\varphi$).

**Question 4:** Why are **Quaternions (Euler Parameters)** preferred over 3-parameter Cardan/Euler angles in numerical 3D vehicle simulations?
A. They require only 2 parameters
B. They avoid the mathematical singularity known as Gimbal Lock
C. They eliminate the need for mass and inertia tensors
D. They linearize all tire forces

> **Đáp án đúng:** **B**
> **Giải thích:** Bộ 4 tham số Quaternions ($q_0^2 + q_1^2 + q_2^2 + q_3^2 = 1$) tránh hoàn toàn điểm suy biến Gimbal Lock.

**Question 5:** Which matrix correctly represents the skew-symmetric matrix $\tilde{\boldsymbol{\omega}}$ such that $\tilde{\boldsymbol{\omega}}\mathbf{a} = \boldsymbol{\omega} \times \mathbf{a}$?
A. $\begin{bmatrix} 0 & -\omega_z & \omega_y \\ \omega_z & 0 & -\omega_x \\ -\omega_y & \omega_x & 0 \end{bmatrix}$
B. $\begin{bmatrix} \omega_x & 0 & 0 \\ 0 & \omega_y & 0 \\ 0 & 0 & \omega_z \end{bmatrix}$
C. $\begin{bmatrix} 0 & \omega_z & \omega_y \\ \omega_z & 0 & \omega_x \\ \omega_y & \omega_x & 0 \end{bmatrix}$
D. $\begin{bmatrix} 1 & -\omega_z & \omega_y \\ \omega_z & 1 & -\omega_x \\ -\omega_y & \omega_x & 1 \end{bmatrix}$

> **Đáp án đúng:** **A**
> **Giải thích:** Ma trận phản đối xứng $\tilde{\boldsymbol{\omega}}$ có đường chéo chính bằng 0 và thỏa $\tilde{\boldsymbol{\omega}}^T = -\tilde{\boldsymbol{\omega}}$.
