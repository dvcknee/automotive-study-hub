# MSA201 — Chương 4: Equations of Motion of Complex Multibody Systems (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `04 - Session_10_11_12 - Chapter4_Equations of Motion of Complex Multibody Systems..pptx` (NotebookLM — Targeted Source `(1)`)  
> **Trạng thái:** ✅ Mentor Audited (đã chuẩn hóa bảng Markdown, phương trình Lagrange/d'Alembert & Kinematic Differentials)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
**Chapter 4: Equations of Motion of Complex Multibody Systems** đóng vai trò hạt nhân trong mảng Động lực học (Dynamics) của môn MSA201. Chương này nối tiếp các công cụ Động học (Kinematics) ở Chapter 2 và Chapter 3 bằng cách bổ sung thuộc tính khối lượng (mass), tensor quán tính (inertia tensor), cùng hệ thống lực chủ động (applied forces) và mô-men chủ động (applied torques). Mục tiêu là xây dựng hệ phương trình vi phân mô tả chuyển động của hệ nhiều vật phức tạp chứa nhiều vòng kín (kinematic loops).

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Nắm vững nguyên lý cơ học kinh điển: Phương trình cơ bản động lực học, Nguyên lý Jourdain (Công suất ảo), Phương trình Lagrange loại 1 & loại 2, và Nguyên lý d'Alembert cho vật cứng.
- **CLO2**: Phân biệt bản chất toán học giữa dạng Phương trình Vi phân Đại số (**DAEs**) chứa nhân tử Lagrange và dạng Phương trình Vi phân Thường tối thiểu (**ODEs**).
- **CLO3**: Thiết lập ma trận tensor quán tính $\boldsymbol{\Theta}_S$ và động năng chuyển động $T$ của vật cứng trong không gian 3D.
- **CLO4**: Áp dụng phương pháp Vi phân Động học (**Kinematic Differentials**) kết hợp Nguyên lý d'Alembert và Động học Toàn cục (**Global Kinematics**) để tự động hóa việc lập ma trận khối lượng $\mathbf{M}(\mathbf{q})$, vector lực quán tính quay/Coriolis $\mathbf{b}(\mathbf{q}, \dot{\mathbf{q}})$, và vector lực suy rộng $\mathbf{Q}$ trên máy tính.
- **CLO5**: Giải quyết bài toán động lực học cho cơ cấu vòng kín không gian (**Spatial Multibody Loop**) với 1 bậc tự do, xuất ra phương trình vô hướng dạng đóng.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Phương trình Cơ bản Động lực học & Nguyên lý Jourdain

#### a. Phương trình Cơ bản Động lực học (Fundamental Equation of Dynamics — Sect. 4.1)
Xét hệ $N$ chất điểm $m_i$ (với $i = 1, \dots, N$). Phương trình chuyển động Newton:
$$m_i \mathbf{a}_i = \mathbf{F}_i + \mathbf{R}_i \quad (4.3)$$
Trong đó $\mathbf{F}_i$ là lực chủ động, $\mathbf{R}_i$ là phản lực liên kết. Công ảo của phản lực liên kết holonomic triệt tiêu:
$$\delta A = -\sum_{i=1}^N \mathbf{R}_i \cdot \delta \mathbf{r}_i = 0 \quad (4.4)$$
Thay vào thu được **Phương trình Cơ bản Động lực học**:
$$\sum_{i=1}^N [\mathbf{F}_i - m_i \mathbf{a}_i] \cdot \delta \mathbf{r}_i = 0 \quad (4.5)$$

#### b. Nguyên lý Jourdain / Công suất Ảo (Jourdain's Principle — Sect. 4.2)
Nguyên lý Jourdain thay thế độ dời ảo $\delta \mathbf{r}_i$ bằng **vận tốc ảo** $\delta \mathbf{v}_i$:
$$\sum_{i=1}^N [\mathbf{F}_i - m_i \mathbf{a}_i] \cdot \delta \mathbf{v}_i = 0 \quad (4.6)$$
- **Đặc điểm quan trọng**: Nguyên lý Jourdain áp dụng được cho cả hệ **Holonomic** lẫn hệ **Non-holonomic** (hệ có ràng buộc vận tốc không lấy tích phân được như lốp xe lăn không trượt). Công suất ảo của các phản lực liên kết bằng 0.

---

### 2.2. Phương trình Lagrange Loại 1 vs. Loại 2 & So sánh DAEs vs. ODEs

#### a. Phương trình Lagrange Loại 1 (Lagrange Equations of the 1st Kind — Sect. 4.3)
Sử dụng tọa độ tuyệt đối $\mathbf{r}_i$ cùng hệ số nhân Lagrange $\lambda_\alpha$ (cho $g$ ràng buộc holonomic) và $\mu_\beta$ (cho $k$ ràng buộc kinematic/non-holonomic):
$$m_i \mathbf{a}_i = \mathbf{F}_i + \sum_{\alpha=1}^g \lambda_\alpha \frac{\partial f_\alpha}{\partial \mathbf{r}_i} + \sum_{\beta=1}^k \mu_\beta \mathbf{l}_{i\beta}, \quad i = 1, \dots, N \quad (4.9)$$
- Phản lực liên kết: $\mathbf{R}_i = \sum_{\alpha=1}^g \lambda_\alpha \frac{\partial f_\alpha}{\partial \mathbf{r}_i} + \sum_{\beta=1}^k \mu_\beta \mathbf{l}_{i\beta}$.
- Dạng toán học: Hệ **Phương trình Vi phân Đại số (DAEs)** gồm phương trình vi phân chuyển động ghép với các phương trình đại số ràng buộc. Ẩn số bao gồm tọa độ vị trí và các nhân tử $\lambda, \mu$.

#### b. Phương trình Lagrange Loại 2 cho Vật cứng (Lagrange Equations of the 2nd Kind — Sect. 4.4)
Sử dụng tọa độ suy rộng tối thiểu độc lập $\mathbf{q} = [q_1, \dots, q_f]^T$ (với $f$ là số bậc tự do):
$$\frac{d}{dt}\left(\frac{\partial T}{\partial \dot{q}_j}\right) - \frac{\partial T}{\partial q_j} = Q_j, \quad j = 1, \dots, f \quad (4.13)$$
- **Động năng vật cứng** (Kinetic Energy $T$):
  $$T = T_{trans} + T_{rot} = \frac{1}{2} m \mathbf{v}_S^2 + \frac{1}{2} \boldsymbol{\omega}^T \boldsymbol{\Theta}_S \boldsymbol{\omega} \quad (4.14)$$
- Nếu chọn hệ tọa độ gắn trên vật là hệ trục quán tính chính (**principal-axis system**), ma trận tensor quán tính là ma trận đường chéo $\boldsymbol{\Theta}_S = \text{diag}(A, B, C)$, động năng quay đơn giản hóa thành:
  $$T_{rot} = \frac{1}{2} (A \omega_x^2 + B \omega_y^2 + C \omega_z^2) \quad (4.15)$$

#### c. So sánh DAEs vs. ODEs và Đánh giá Phương pháp

| Tiêu chí So sánh | Lagrange Loại 1 (DAEs) | Lagrange Loại 2 (ODEs) | d'Alembert + Kinematic Differentials |
| :--- | :--- | :--- | :--- |
| **Biến số sử dụng** | Tọa độ tuyệt đối dư thừa + Nhân tử $\lambda, \mu$. | Tọa độ suy rộng tối thiểu $\mathbf{q}$ ($f$ DoF). | Tọa độ suy rộng tối thiểu $\mathbf{q}$ ($f$ DoF). |
| **Dạng phương trình** | **DAEs** (Vi phân - Đại số). | **ODEs** (Vi phân Thường). | **ODEs** tối ưu $\mathbf{M}\ddot{\mathbf{q}} + \mathbf{b} = \mathbf{Q}$. |
| **Số lượng phương trình** | Rất lớn. | Tối thiểu (bằng $f$). | Tối thiểu (bằng $f$). |
| **Phản lực liên kết** | Tính trực tiếp qua nhân tử $\lambda, \mu$. | Tự động triệt tiêu. | Tự động triệt tiêu. |
| **Đánh giá Tính toán** | Khối lượng lớn, hệ thưa, dễ lập trình. | Động năng $T$ rất phức tạp khi có vòng kín. | **Tối ưu nhất**, tránh đạo hàm analytical bậc 2. |

---

### 2.3. Nguyên lý d'Alembert cho Hệ Vật cứng (Sect. 4.5)

Mở rộng cho hệ gồm $n_B$ vật cứng, nguyên lý d'Alembert cân bằng lực quán tính tịnh tiến và mô-men quán tính quay:
$$\sum_{i=1}^{n_B} \left[ (m_i \ddot{\mathbf{r}}_{S_i} - \mathbf{F}_i) \cdot \delta \mathbf{r}_{S_i} + (\boldsymbol{\Theta}_{S_i} \dot{\boldsymbol{\omega}}_i + \boldsymbol{\omega}_i \times \boldsymbol{\Theta}_{S_i} \boldsymbol{\omega}_i - \mathbf{T}_i) \cdot \delta \boldsymbol{\varphi}_i \right] = 0 \quad (4.16,\; 4.38)$$
- Quán tính tịnh tiến: $m_i \ddot{\mathbf{r}}_{S_i} - \mathbf{F}_i$ (Lực quán tính $-$ Lực chủ động).
- Quán tính quay: $\boldsymbol{\Theta}_{S_i} \dot{\boldsymbol{\omega}}_i + \boldsymbol{\omega}_i \times \boldsymbol{\Theta}_{S_i} \boldsymbol{\omega}_i - \mathbf{T}_i$ (Mô-men quán tính Euler/Gyroscopic $-$ Mô-men chủ động).

---

### 2.4. Thuật toán Vi phân Động học trên Máy tính (Sect. 4.6)

Khi mô hình hóa hệ xe chứa nhiều vòng kín, việc lấy đạo hàm riêng analytical bậc hai $\frac{\partial^2 \mathbf{r}}{\partial q_j \partial q_k}$ bị bùng nổ dữ liệu trung gian. Slide đề xuất phương pháp **Vi phân Động học (Kinematic Differentials)** kết hợp Động học Toàn cục (Global Kinematics).

#### a. Thiết lập Vector Trạng thái & Vi phân Động học
Định nghĩa vector vị trí/hướng tuyệt đối của vật $i$:
$$\mathbf{w}_i = \begin{bmatrix} \mathbf{r}_{S_i} \\ \boldsymbol{\varphi}_i \end{bmatrix} \quad (4.26)$$
Vận tốc và gia tốc tuyệt đối được biểu diễn qua ma trận Jacobian $\mathbf{J}_{w_i}$ và vector gia tốc phụ $\mathbf{a}_{w_i}$:
$$\dot{\mathbf{w}}_i = \mathbf{J}_{w_i} \dot{\mathbf{q}}, \quad \ddot{\mathbf{w}}_i = \mathbf{J}_{w_i} \ddot{\mathbf{q}} + \mathbf{a}_{w_i} \quad (4.28,\; 4.29)$$
- **Kinematic Differentials of the 1st Kind**: Cột thứ $j$ của Jacobian $\mathbf{J}_{w_i}$ trích xuất bằng cách gán vận tốc suy rộng $\dot{q}_j = 1$ và các $\dot{q}_k = 0$ (với $k \neq j$):
  $$\text{Cột thứ } j \text{ của } \mathbf{J}_{w_i} = \tilde{\dot{\mathbf{w}}}_i^{(j)} = \begin{bmatrix} \tilde{\dot{\mathbf{r}}}_{S_i}^{(j)} \\ \tilde{\boldsymbol{\omega}}_i^{(j)} \end{bmatrix} \quad (4.32,\; 4.34)$$
- **Kinematic Differentials of the 2nd Kind**: Vector gia tốc phụ $\mathbf{a}_{w_i}$ thu được bằng cách gán gia tốc suy rộng $\ddot{\mathbf{q}} = \mathbf{0}$:
  $$\mathbf{a}_{w_i} = \tilde{\ddot{\mathbf{w}}}_i = \begin{bmatrix} \tilde{\ddot{\mathbf{r}}}_{S_i} \\ \tilde{\dot{\boldsymbol{\omega}}}_i \end{bmatrix} \quad (4.35)$$

#### b. Phương trình Ma trận Tối thiểu (Sect. 4.6.2 — Eq. 4.41 / 4.42)
Thay thế vi phân động học vào nguyên lý d'Alembert thu được phương trình dạng ma trận:
$$\mathbf{M}(\mathbf{q}) \ddot{\mathbf{q}} + \mathbf{b}(\mathbf{q}, \dot{\mathbf{q}}) = \mathbf{Q}(\mathbf{q}, \dot{\mathbf{q}}, t) \quad (4.17,\; 4.41)$$

Công thức tính toán từng phần tử:
- **Ma trận Khối lượng Suy rộng ($\mathbf{M}$)**:
  $$M_{j,k} = \sum_{i=1}^{n_B} \left[ m_i \tilde{\dot{\mathbf{r}}}_{S_i}^{(j)} \cdot \tilde{\dot{\mathbf{r}}}_{S_i}^{(k)} + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot (\boldsymbol{\Theta}_{S_i} \tilde{\boldsymbol{\omega}}_i^{(k)}) \right] \quad (4.42)$$
- **Vector Lực Quán tính Quay / Coriolis / Hướng tâm Suy rộng ($\mathbf{b}$)**:
  $$b_j = \sum_{i=1}^{n_B} \left[ m_i \tilde{\dot{\mathbf{r}}}_{S_i}^{(j)} \cdot \tilde{\ddot{\mathbf{r}}}_{S_i} + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot (\boldsymbol{\Theta}_{S_i} \tilde{\dot{\boldsymbol{\omega}}}_i + \boldsymbol{\omega}_i \times \boldsymbol{\Theta}_{S_i} \boldsymbol{\omega}_i) \right] \quad (4.42)$$
- **Vector Lực Chủ động Suy rộng ($\mathbf{Q}$)**:
  $$Q_j = \sum_{i=1}^{n_B} \left[ \tilde{\dot{\mathbf{r}}}_{S_i}^{(j)} \cdot \mathbf{F}_i + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot \mathbf{T}_i \right] \quad (4.42)$$

---

### 2.5. Ví dụ Tính toán: Động lực học Vòng kín Không gian (Sect. 4.6.3)

Xét cơ cấu 4 khâu không gian (Crank-Coupler-Lever spatial loop, Fig. 4.2) có 1 bậc tự do suy rộng chọn là góc quay tay quay $q = \beta_1$.
- **Phương trình Vô hướng Dạng đóng** (Eq. 4.85):
  $$M(\beta_1) \ddot{\beta}_1 + b(\beta_1, \dot{\beta}_1) = Q(\beta_1) \quad (4.85)$$
- **Hệ số Chi tiết** (Eq. 4.86):
  $$\begin{cases} M = m \tilde{\dot{\mathbf{s}}} \cdot \tilde{\dot{\mathbf{s}}} + (\boldsymbol{\Theta}_S \tilde{\boldsymbol{\omega}}) \cdot \tilde{\boldsymbol{\omega}} \\ b = m \tilde{\dot{\mathbf{s}}} \cdot \tilde{\ddot{\mathbf{s}}} + (\boldsymbol{\Theta}_S \tilde{\dot{\boldsymbol{\omega}}} + \boldsymbol{\omega} \times \boldsymbol{\Theta}_S \boldsymbol{\omega}) \cdot \tilde{\boldsymbol{\omega}} \\ Q = -m g \mathbf{e}_z \cdot \tilde{\dot{\mathbf{s}}} \end{cases} \quad (4.86)$$
  *Trong đó*: $\tilde{\dot{\mathbf{s}}}, \tilde{\boldsymbol{\omega}}$ là vi phân vận tốc cấp 1; $\tilde{\ddot{\mathbf{s}}}, \tilde{\dot{\boldsymbol{\omega}}}$ là vi phân gia tốc cấp 2; và $Q$ đại diện cho lực trọng trường suy rộng.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **Equations of Motion (EoM)** | Phương trình chuyển động | Hệ phương trình vi phân mô tả sự biến đổi trạng thái động lực học của hệ thống theo thời gian. |
| **Virtual Displacements ($\delta \mathbf{r}$)** | Độ dời ảo | Vi phân vị trí ảo vô cùng nhỏ thỏa mãn điều kiện ràng buộc tại thời điểm cố định. |
| **Virtual Velocities ($\delta \mathbf{v}$)** | Vận tốc ảo | Biến đổi vận tốc ảo trong Nguyên lý Jourdain cho cả hệ holonomic và non-holonomic. |
| **Jourdain's Principle** | Nguyên lý Jourdain | Nguyên lý công suất ảo, phát biểu rằng công suất ảo của các lực liên kết triệt tiêu. |
| **Lagrange Multipliers ($\lambda, \mu$)** | Nhân tử Lagrange | Đại lượng đại diện cho cường độ phản lực liên kết trong phương trình Lagrange loại 1. |
| **Differential-Algebraic Equations (DAEs)** | Phương trình Vi phân Đại số | Hệ phương trình gồm phương trình vi phân chuyển động ghép nối với phương trình đại số ràng buộc. |
| **Ordinary Differential Equations (ODEs)** | Phương trình Vi phân Thường | Hệ phương trình vi phân tối thiểu thu được khi sử dụng tọa độ suy rộng độc lập. |
| **Inertia Tensor ($\boldsymbol{\Theta}_S$)** | Tensor quán tính | Ma trận cấp 2 $[3 \times 3]$ mô tả phân bố khối lượng và khả năng chống lại gia tốc góc quanh trọng tâm. |
| **Principal Axis System** | Hệ trục quán tính chính | Hệ tọa độ gắn trên vật làm cho ma trận tensor quán tính có dạng đường chéo. |
| **Kinematic Differentials** | Vi phân Động học | Thuật toán trích xuất cột Jacobian từ phân tích động học vận tốc/gia tốc thay cho đạo hàm analytical. |
| **Generalized Mass Matrix ($\mathbf{M}$)** | Ma trận khối lượng suy rộng | Ma trận đối xứng xác định dương mô tả thuộc tính quán tính tổng hợp của toàn hệ. |
| **Gyroscopic Forces ($\mathbf{b}$)** | Lực hướng tâm / Coriolis suy rộng | Vector lực quán tính phi tuyến sinh ra do vận tốc góc quay không gian. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Phạm vi Áp dụng của Nguyên lý Jourdain vs. d'Alembert**
  - *Sai lầm*: Cho rằng Nguyên lý d'Alembert áp dụng trực tiếp cho hệ Non-holonomic mà không cần biến đổi.
  - *Sự thật chuẩn slide*: Slide 4.1 & 4.2 nhấn mạnh **Nguyên lý Jourdain (Virtual Power)** áp dụng tự nhiên cho cả hệ **Holonomic và Non-holonomic** nhờ sử dụng vận tốc ảo $\delta \mathbf{v}_i$.
- **Bẫy 2: Phản lực Liên kết trong Phương trình Lagrange Loại 2**
  - *Sai lầm*: Tìm cách tính phản lực khớp nối trực tiếp từ Phương trình Lagrange loại 2.
  - *Sự thật chuẩn slide*: Phương trình Lagrange loại 2 dựa trên tọa độ suy rộng tối thiểu $\mathbf{q}$ nên các phản lực liên kết **đã bị triệt tiêu hoàn toàn**. Muốn tính phản lực khớp, phải dùng **Lagrange loại 1** (chứa nhân tử $\lambda$).
- **Bẫy 3: Dạng của Tensor Quán tính trong Hệ Trục Tọa độ Bất kỳ**
  - *Sai lầm*: Giả định Tensor quán tính $\boldsymbol{\Theta}_S$ luôn là ma trận đường chéo trong mọi hệ tọa độ.
  - *Sự thật chuẩn slide*: $\boldsymbol{\Theta}_S = \text{diag}(A, B, C)$ **CHỈ đúng khi hệ tọa độ gắn trên vật là Hệ trục quán tính chính**. Trong hệ tọa độ bất kỳ, ma trận chứa các thành phần quán tính ly tâm ngoài đường chéo.
- **Bẫy 4: Phân biệt Vi phân Động học Cấp 1 và Cấp 2**
  - *Sai lầm*: Nhầm lẫn điều kiện gán biến khi tính Jacobian $\mathbf{J}_{w_i}$ và vector gia tốc phụ $\mathbf{a}_{w_i}$.
  - *Sự thật chuẩn slide*: **Cấp 1 (1st Kind)**: Gán $\dot{q}_j = 1$ và các $\dot{q}_k = 0$ để trích xuất **cột thứ $j$** của ma trận Jacobian $\mathbf{J}_{w_i}$. **Cấp 2 (2nd Kind)**: Gán gia tốc suy rộng $\ddot{\mathbf{q}} = \mathbf{0}$ để thu được vector gia tốc phụ $\mathbf{a}_{w_i} = \tilde{\ddot{\mathbf{w}}}_i$.
- **Bẫy 5: Nhược điểm của Đạo hàm Analytical trong Hệ Vòng kín**
  - *Sai lầm*: Cho rằng dùng công cụ tính toán biểu thức (Symbolic tools như MAPLE/MATHEMATICA) lấy đạo hàm analytical là phương pháp tối ưu cho hệ nhiều vật phức tạp.
  - *Sự thật chuẩn slide*: Slide 4.6.1 chỉ rõ việc lấy đạo hàm analytical bậc hai $\frac{\partial^2 \mathbf{w}}{\partial q_j \partial q_k}$ làm **bùng nổ dữ liệu trung gian** do ràng buộc vòng kín. Thuật toán Vi phân Động học mới là giải pháp tối ưu trên máy tính.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** Which classical mechanics principle is specifically noted in Chapter 4 for its direct applicability to BOTH holonomic and non-holonomic dynamic systems by replacing virtual displacements with virtual velocities?  
A. d'ALEMBERT's Principle  
B. LAGRANGE Equations of the Second Kind  
C. JOURDAIN's Principle  
D. HAMILTON's Equations

- **Correct Answer:** **C**
- **Explanation:** Slide 4.1 and 4.2 explicitly state that Jourdain's principle (Eq. 4.6) uses virtual velocities $\delta \mathbf{v}_i$ and applies directly to both holonomic and non-holonomic systems.

---

**Question 2:** What type of mathematical system is formulated when applying LAGRANGE Equations of the First Kind to a constrained multibody system?  
A. Ordinary Differential Equations (ODEs) in minimal coordinates.  
B. Differential-Algebraic Equations (DAEs) containing constraint multipliers.  
C. Pure linear algebraic equations without time derivatives.  
D. Partial Differential Equations (PDEs) with infinite degrees of freedom.

- **Correct Answer:** **B**
- **Explanation:** Slide 4.3 (Eq. 4.9) shows that Lagrange equations of the first kind combine differential equations of motion with algebraic constraint equations, forming Differential-Algebraic Equations (DAEs).

---

**Question 3:** In a body-fixed principal-axis coordinate system, how is the rotational kinetic energy $T_{rot}$ of a rigid body expressed in terms of principal moments of inertia $A, B, C$?  
A. $T_{rot} = \frac{1}{2} m (v_x^2 + v_y^2 + v_z^2)$  
B. $T_{rot} = \frac{1}{2} (A \omega_x^2 + B \omega_y^2 + C \omega_z^2)$  
C. $T_{rot} = A \dot{\psi} + B \dot{\theta} + C \dot{\varphi}$  
D. $T_{rot} = \frac{1}{2} \boldsymbol{\omega}^T (\mathbf{F} \times \mathbf{r})$

- **Correct Answer:** **B**
- **Explanation:** Slide 4.4 (Eq. 4.15) specifies that if a principal-axis system is chosen, the inertia tensor $\boldsymbol{\Theta}_S = \text{diag}(A,B,C)$ and rotational energy simplifies to $T_{rot} = \frac{1}{2} (A \omega_x^2 + B \omega_y^2 + C \omega_z^2)$.

---

**Question 4:** How is the $j$-th column of the JACOBIAN matrix $\mathbf{J}_{w_i}$ systematically extracted when using Kinematic Differentials of the First Kind?  
A. By setting all generalized coordinates $\mathbf{q} = \mathbf{0}$.  
B. By taking the analytical second derivative of position vectors with respect to time.  
C. By evaluating the velocity response under the specific input $\dot{q}_j = 1$ and $\dot{q}_k = 0$ for $k \neq j$.  
D. By setting the generalized acceleration vector $\ddot{\mathbf{q}} = 1$.

- **Correct Answer:** **C**
- **Explanation:** Slide 4.6.1 (Eq. 4.32 & 4.34) explains that the $j$-th column of $\mathbf{J}_{w_i}$ is obtained by evaluating the kinematic velocity expressions under the input vector $\mathbf{e}^{(j)}$ where $\dot{q}_j = 1$ and all other velocities are zero.

---

**Question 5:** In the minimal matrix form of equations of motion $\mathbf{M}(\mathbf{q}) \ddot{\mathbf{q}} + \mathbf{b}(\mathbf{q}, \dot{\mathbf{q}}) = \mathbf{Q}(\mathbf{q}, \dot{\mathbf{q}}, t)$, what does the term $b_j$ represent?  
A. The generalized applied force from external springs and dampers.  
B. The generalized gyroscopic, Coriolis, and centripetal force contribution.  
C. The Lagrange multiplier corresponding to joint reaction forces.  
D. The trace of the principal inertia tensor.

- **Correct Answer:** **B**
- **Explanation:** Slide 4.5 & 4.6.2 (Eq. 4.21 & 4.42) define $\mathbf{b}$ as the vector of generalized gyroscopic, Coriolis, and centripetal forces.
