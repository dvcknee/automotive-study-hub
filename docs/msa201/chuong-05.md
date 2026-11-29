# MSA201 — Chương 5: Kinematics and Dynamics of the Vehicle Body (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `05 - Session_13_14_15 - Chapter5_Kinematics and Dynamics of the Vehicle Body.pptx` (NotebookLM — Targeted Source `(1)`)  
> **Trạng thái:** ✅ Mentor Audited (đã chuẩn hóa bảng Markdown, ma trận quay Cardan Z-Y-X & phương trình chuyển động 6 DoF)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
Trong cấu trúc môn học MSA201, **Chapter 5: Kinematics and Dynamics of the Vehicle Body** đóng vai trò thiết lập khung quy chiếu trung tâm cho toàn bộ hệ thống ô tô. Thân xe (bao gồm khung gầm — chassis và vỏ xe — car body) được lý tưởng hóa như một vật cứng đóng vai trò làm vật tham chiếu cố định để liên kết các hệ thống con tiếp theo như hệ thống treo bánh xe trước/sau và hệ thống truyền lực (drivetrain). Chương này phát triển công thức phân tích chi tiết động học và động lực học thân xe từ nền tảng lý thuyết hệ nhiều vật (Chương 3 & 4).

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Xây dựng công thức phân tích động học và động lực học chuyên biệt cho thân xe ô tô dưới dạng mô hình vật cứng 6 bậc tự do.
- **CLO2**: Định nghĩa hệ quy chiếu gắn trên xe (**vehicle-fixed reference frame**) và mô tả vị trí, hướng trong không gian bằng bộ góc Cardan (**Yaw, Pitch, Roll**).
- **CLO3**: Thiết lập phương pháp tích hợp động học phức tạp của hệ thống treo bánh xe vào chuyển động tổng thể của thân xe thông qua sự kết hợp giữa chuỗi động học mở (thân xe) và các vòng kín động học (hệ thống treo).
- **CLO4**: Thiết lập hệ phương trình chuyển động của thân xe dưới dạng tọa độ tối thiểu thu gọn $\mathbf{M}(\mathbf{q}) \ddot{\mathbf{q}} + \mathbf{b}(\mathbf{q}, \dot{\mathbf{q}}) = \mathbf{Q}(\mathbf{q}, \dot{\mathbf{q}}, t)$ bằng nguyên lý d'Alembert và vi phân động học.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Hệ Quy Chiếu Thân Xe & Ma Trận Quay Cardan (Vehicle-Fixed Reference Frame)

#### a. Khái niệm các Hệ quy chiếu
Để mô tả chuyển động không gian của thân xe, slide bài giảng thiết lập hai hệ quy chiếu trực chuẩn:
- **Hệ quy chiếu quán tính cố định (Inertial System $K_E$)**: $K_E = \{O_E; x_E, y_E, z_E\}$ gắn liền với mặt đất.
- **Hệ quy chiếu gắn trên xe (Vehicle-Fixed System $K_V$)**: $K_V = \{O_V; x_V, y_V, z_V\}$ gắn cố định vào thân xe tại trọng tâm hoặc điểm tham chiếu. Trong hệ $K_V$, đa số các vector vị trí của thân xe là hằng số, giúp đơn giản hóa biểu thức tính toán.

```text
HỆ QUY CHIẾU THÂN XE VÀ GÓC CARDAN
====================================

       z_E, z_1                                 z_3 = z_V
          ▲                                       ▲
          │      1. ψ_V (Yaw)                     │    3. φ_V (Roll)
          │     ──────────────►                   │   ──────────────►
          │    /               \                  │  /               \
          │   /                 ▼                 │ /                 ▼
          │  /    2. θ_V (Pitch)  z_2             │/
          │ /    ──────────────►  ▲               o───────────────► y_3 = y_V
          │/    /               \ │              /
          o────┴─────────────────┼──────────────/──────► y_E, y_1 = y_2
         / \                      │             /
        /   \                     │            /
       /     ▼                    │           /
      /       x_1                 │          /
     ▼                           ▼          ▼
    x_E                         x_2        x_3 = x_V (Hướng lái / Driving direction)
```

#### b. Định nghĩa Phép quay Góc Cardan (Cardan Angles)
Hướng của hệ $K_V$ so với $K_E$ được xác định duy nhất bằng 3 góc quay Cardan liên tiếp theo chuỗi $z \to y \to x$:
1. **Quay lần 1 (Yaw Angle $\psi_V$)**: Quay quanh trục $z_E = z_1$ một góc $\psi_V$ đưa hệ $K_E$ về hệ trung gian $K_1 = \{x_1, y_1, z_1\}$.
2. **Quay lần 2 (Pitch Angle $\theta_V$)**: Quay quanh trục $y_1 = y_2$ một góc $\theta_V$ đưa hệ $K_1$ về hệ trung gian $K_2 = \{x_2, y_2, z_2\}$ ($x_2$ nằm theo hướng lái — driving direction).
3. **Quay lần 3 (Roll Angle $\varphi_V$)**: Quay quanh trục $x_2 = x_3 = x_V$ một góc $\varphi_V$ đưa hệ $K_2$ về hệ gắn trên xe $K_V = \{x_V, y_V, z_V\}$.

#### c. Ma trận Chuyển đổi Tọa độ ${}^E\mathbf{T}_V$ và ${}^V\mathbf{T}_E$
Vector vị trí tuyệt đối ${}^E_V\mathbf{r}_i$ của một điểm $i$ thuộc xe biểu diễn trong $K_E$ liên hệ với tọa độ ${}^V_V\mathbf{r}_i$ trong $K_V$ qua công thức:
$${}^E_V\mathbf{r}_i = {}^E\mathbf{T}_V {}^V_V\mathbf{r}_i \quad (5.1)$$

Ma trận quay ${}^E\mathbf{T}_V$ (kích thước $[3 \times 3]$) được tính bằng tích 3 ma trận quay thành phần (với $c = \cos, s = \sin$):
$${}^E\mathbf{T}_V = \begin{bmatrix} c\theta c\psi & s\varphi s\theta c\psi - c\varphi s\psi & c\varphi s\theta c\psi + s\varphi s\psi \\ c\theta s\psi & s\varphi s\theta s\psi + c\varphi c\psi & c\varphi s\theta s\psi - s\varphi c\psi \\ -s\theta & s\varphi c\theta & c\varphi c\theta \end{bmatrix} \quad (5.2)$$

Phép chuyển đổi ngược từ hệ quán tính $K_E$ sang hệ xe $K_V$ sử dụng ma trận chuyển vị:
$${}^V\mathbf{T}_E = ({}^E\mathbf{T}_V)^{-1} = ({}^E\mathbf{T}_V)^T$$
*Ý nghĩa*: Ma trận chuyển vị ${}^V\mathbf{T}_E$ có vai trò cực kỳ quan trọng vì tất cả các vector và tensor dùng để tính toán phương trình chuyển động đều được biểu diễn theo các thành phần của hệ $K_V$.

---

### 2.2. Vận tốc Góc & Gia tốc Góc của Thân Xe

Các đại lượng vận tốc góc ${}^V\boldsymbol{\omega}_V$ và gia tốc góc ${}^V\dot{\boldsymbol{\omega}}_V$ của thân xe được biểu diễn trực tiếp qua đạo hàm theo thời gian của các góc Cardan trong hệ tọa độ $K_V$:
- **Vận tốc góc thân xe ${}^V\boldsymbol{\omega}_V$**:
  $${}^V\boldsymbol{\omega}_V = \begin{bmatrix} -\sin\theta & 0 & 1 \\ \cos\theta \sin\varphi & \cos\varphi & 0 \\ \cos\theta \cos\varphi & -\sin\varphi & 0 \end{bmatrix} \begin{bmatrix} \dot{\psi} \\ \dot{\theta} \\ \dot{\varphi} \end{bmatrix} \quad (5.3)$$
- **Gia tốc góc thân xe ${}^V\dot{\boldsymbol{\omega}}_V$**:
  $${}^V\dot{\boldsymbol{\omega}}_V = \begin{bmatrix} -\sin\theta & 0 & 1 \\ \cos\theta \sin\varphi & \cos\varphi & 0 \\ \cos\theta \cos\varphi & -\sin\varphi & 0 \end{bmatrix} \begin{bmatrix} \ddot{\psi} \\ \ddot{\theta} \\ \ddot{\varphi} \end{bmatrix} + \begin{bmatrix} -c\theta \dot{\theta} & 0 & 0 \\ -s\theta s\varphi \dot{\theta} + c\theta c\varphi \dot{\varphi} & -s\varphi \dot{\varphi} & 0 \\ -s\theta c\varphi \dot{\theta} - c\theta s\varphi \dot{\varphi} & -c\varphi \dot{\varphi} & 0 \end{bmatrix} \begin{bmatrix} \dot{\psi} \\ \dot{\theta} \\ \dot{\varphi} \end{bmatrix} \quad (5.4)$$
- **Quy tắc ký hiệu chỉ số (Index Convention)**:
  - Chỉ số phía trên bên trái (như ${}^V\boldsymbol{\omega}$): Chỉ hệ tọa độ dùng để biểu diễn các thành phần vector (hệ $K_V$).
  - Chỉ số phía dưới bên phải (như $\boldsymbol{\omega}_V$): Chỉ vật thể hoặc hệ thống đang được khảo sát chuyển động (thân xe $V$).
  - Chỉ số phía dưới bên trái (nếu có): Chỉ hệ quy chiếu động trong chuyển động tương đối (nếu là hệ quán tính $K_E$ thì bỏ qua).

---

### 2.3. Động học Điểm thuộc Thân Xe (Kinematics of Body-Fixed Points)

Bằng cách sử dụng vận tốc góc ${}^V\boldsymbol{\omega}_V$ và gia tốc góc ${}^V\dot{\boldsymbol{\omega}}_V$, vận tốc tuyệt đối $\dot{\mathbf{r}}_i$ và gia tốc tuyệt đối $\ddot{\mathbf{r}}_i$ của một điểm $i$ bất kỳ cố định trên thân xe được xác định bởi:
$$\dot{\mathbf{r}}_i = \dot{\mathbf{r}}_V + \boldsymbol{\omega}_V \times {}_V\mathbf{r}_i \quad (5.5)$$
$$\ddot{\mathbf{r}}_i = \ddot{\mathbf{r}}_V + \dot{\boldsymbol{\omega}}_V \times {}_V\mathbf{r}_i + \boldsymbol{\omega}_V \times (\boldsymbol{\omega}_V \times {}_V\mathbf{r}_i) \quad (5.6)$$
*Trong đó*: $\mathbf{r}_V, \dot{\mathbf{r}}_V, \ddot{\mathbf{r}}_V$ lần lượt là vector vị trí, vận tốc và gia tốc của điểm gốc thân xe $O_V$; ${}_V\mathbf{r}_i$ là vị trí tương đối của điểm $i$ so với $O_V$.

---

### 2.4. Tích hợp Động học Hệ thống treo Bánh xe (Wheel Suspensions Kinematics)

Một điểm mấu chốt của Chương 5 là tích hợp các hệ thống treo chứa vòng kín (loop topology) vào chuỗi động học mở của thân xe (tree-type structure).

```text
TÍCH HỢP CHUỖI CÂY THÂN XE VÀ VÒNG KÍN HỆ THỐNG TREO
=====================================================

  ┌────────────────────────┐              ┌────────────────────────┐
  │   Chuỗi Mở (Tree)      │              │   Vòng Kín (Loops)     │
  │ Thân Xe (6 DoF Tự Do)  │              │ Hệ Thống Treo Bánh Xe  │
  │ E_x_V, E_y_V, E_z_V    │              │ (Moay-ơ bánh xe T)     │
  │ ψ_V, θ_V, φ_V          │              │ c_z3, δ_z3             │
  └───────────┬────────────┘              └───────────┬────────────┘
              │                                       │
              │   Chuyển động kéo theo (Guiding)      │ Chuyển động tương đối (Relative)
              ▼                                       ▼
  ┌────────────────────────────────────────────────────────────────┐
  │                   ĐỘNG HỌC TOÀN CỤC HỆ THỐNG                   │
  │   Vị trí:      r = r_V + _V r                                  │
  │   Vận tốc:     r_dot = r_V_dot + w_V x _V r + _V r_dot          │
  │   Gia tốc:     r_ddot = r_V_ddot + w_V_dot x _V r + ...         │
  └────────────────────────────────────────────────────────────────┘
```

#### a. Nguyên lý Phân tách và Tích hợp
- **Phân tách**: Phân tích độc lập chuỗi mở thân xe (gồm 6 DoF tự do so với hệ quán tính) và các hệ thống treo chứa vòng kín (như hệ thống treo đa liên kết rear wheel carrier).
- **Tích hợp**: Sử dụng công thức chuyển động tương đối để ghép nối động học hệ thống treo vào thân xe:
  $$\mathbf{r} = \mathbf{r}_V + {}_V\mathbf{r} \quad (5.7)$$
  $$\dot{\mathbf{r}} = \dot{\mathbf{r}}_V + \boldsymbol{\omega}_V \times {}_V\mathbf{r} + {}_V\dot{\mathbf{r}} \quad (5.8)$$
  $$\ddot{\mathbf{r}} = \ddot{\mathbf{r}}_V + \dot{\boldsymbol{\omega}}_V \times {}_V\mathbf{r} + \boldsymbol{\omega}_V \times (\boldsymbol{\omega}_V \times {}_V\mathbf{r}) + 2\boldsymbol{\omega}_V \times {}_V\dot{\mathbf{r}} + {}_V\ddot{\mathbf{r}} \quad (5.9)$$
  $$\boldsymbol{\omega} = \boldsymbol{\omega}_V + {}_V\boldsymbol{\omega} \quad (5.10)$$
  $$\dot{\boldsymbol{\omega}} = \dot{\boldsymbol{\omega}}_V + \boldsymbol{\omega}_V \times {}_V\boldsymbol{\omega} + {}_V\dot{\boldsymbol{\omega}} \quad (5.11)$$
- *Ý nghĩa thành phần*:
  - Chuyển động kéo theo (**Guiding motion**): $\dot{\mathbf{r}}_V, \boldsymbol{\omega}_V$ do thân xe di chuyển trong không gian.
  - Chuyển động tương đối (**Relative motion**): ${}_V\dot{\mathbf{r}}, {}_V\boldsymbol{\omega}$ do bánh xe nhún/dẫn hướng so với thân xe.
  - Thành phần gia tốc Coriolis $2\boldsymbol{\omega}_V \times {}_V\dot{\mathbf{r}}$ xuất hiện do sự tương tác giữa quay kéo theo của thân xe và vận tốc tương đối của hệ thống treo.

#### b. Đơn giản hóa Vận tốc Giả (Pseudo-Velocities)
Khi áp dụng thuật toán Vi phân Động học (Sect. 4.6.1), các thành phần vận tốc giả được đơn giản hóa tùy theo bậc tự do đang xét thuộc chuỗi cây hay vòng kín:
- Nếu DoF thuộc chuỗi cây (thân xe): Số hạng cuối cùng bên phải ở Eq. (5.8) và (5.9) triệt tiêu bằng 0 (${}_V\dot{\mathbf{r}} = \mathbf{0}$).
- Nếu DoF thuộc vòng kín (hệ thống treo): Các số hạng chuyển động kéo theo thân xe triệt tiêu vì vận tốc thân xe được gán bằng 0 trong bước vi phân.

---

### 2.5. Phương trình Chuyển động Tối thiểu của Thân Xe (Equations of Motion)

#### a. Nguyên lý d'Alembert cho Hệ Thân xe & Hệ thống treo
Áp dụng Nguyên lý d'Alembert cho hệ gồm $n_B$ vật cứng (thân xe + các khâu treo):
$$\sum_{i=1}^{n_B} \left[ (m_i \ddot{\mathbf{r}}_{Si} - \mathbf{F}_i) \cdot \delta \mathbf{r}_{Si} + (\boldsymbol{\Theta}_{Si} \dot{\boldsymbol{\omega}}_i + \boldsymbol{\omega}_i \times \boldsymbol{\Theta}_{Si} \boldsymbol{\omega}_i - \mathbf{T}_i) \cdot \delta \boldsymbol{\varphi}_i \right] = 0 \quad (5.12)$$
*Trong đó*: $m_i, \boldsymbol{\Theta}_{Si}$ là khối lượng và tensor quán tính tại trọng tâm; $\ddot{\mathbf{r}}_{Si}$ là gia tốc trọng tâm; $\boldsymbol{\omega}_i, \dot{\boldsymbol{\omega}}_i$ là vận tốc/gia tốc góc; $\mathbf{F}_i, \mathbf{T}_i$ là lực và mô-men ngoại lực; $\delta \mathbf{r}_{Si}, \delta \boldsymbol{\varphi}_i$ là độ dời ảo tịnh tiến và xoay.

#### b. Vi phân Động học và Độ dời Ảo
Độ dời ảo và gia tốc được biểu diễn qua tọa độ suy rộng $\mathbf{q} = [q_1, \dots, q_f]^T$ và các vi phân động học $\tilde{\dot{\mathbf{r}}}_{Si}^{(j)}, \tilde{\boldsymbol{\omega}}_i^{(j)}$:
$$\delta \mathbf{r}_i = \sum_{j=1}^f \tilde{\dot{\mathbf{r}}}_{Si}^{(j)} \delta q_j, \quad \ddot{\mathbf{r}}_i = \sum_{j=1}^f \tilde{\dot{\mathbf{r}}}_{Si}^{(j)} \ddot{q}_j + \tilde{\ddot{\mathbf{r}}}_{Si} \quad (5.13)$$
$$\delta \boldsymbol{\varphi}_i = \sum_{j=1}^f \tilde{\boldsymbol{\omega}}_i^{(j)} \delta q_j, \quad \dot{\boldsymbol{\omega}}_i = \sum_{j=1}^f \tilde{\boldsymbol{\omega}}_i^{(j)} \ddot{q}_j + \tilde{\dot{\boldsymbol{\omega}}}_i \quad (5.14)$$

#### c. Dạng Ma trận Tối thiểu (Minimal Matrix Form)
Thay thế Eqs. (5.13)–(5.14) vào Eq. (5.12), ta thu được hệ phương trình vi phân thường (ODEs) tối thiểu:
$$\mathbf{M}(\mathbf{q}) \ddot{\mathbf{q}} + \mathbf{b}(\mathbf{q}, \dot{\mathbf{q}}) = \mathbf{Q}(\mathbf{q}, \dot{\mathbf{q}}, t) \quad (5.15)$$

Các phần tử ma trận được tính toán theo công thức tường minh:
- **Ma trận Khối lượng Suy rộng ($\mathbf{M}$)**:
  $$M_{j,k} = \sum_{i=1}^{n_B} \left[ m_i \tilde{\dot{\mathbf{r}}}_{Si}^{(j)} \cdot \tilde{\dot{\mathbf{r}}}_{Si}^{(k)} + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot (\boldsymbol{\Theta}_{Si} \tilde{\boldsymbol{\omega}}_i^{(k)}) \right] \quad (5.16)$$
- **Vector Lực Quán tính Quay / Coriolis Suy rộng ($\mathbf{b}$)**:
  $$b_j = \sum_{i=1}^{n_B} \left[ m_i \tilde{\dot{\mathbf{r}}}_{Si}^{(j)} \cdot \tilde{\ddot{\mathbf{r}}}_{Si} + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot (\boldsymbol{\Theta}_{Si} \tilde{\dot{\boldsymbol{\omega}}}_i + \boldsymbol{\omega}_i \times \boldsymbol{\Theta}_{Si} \boldsymbol{\omega}_i) \right] \quad (5.16)$$
- **Vector Lực Chủ động Suy rộng ($\mathbf{Q}$)**:
  $$Q_j = \sum_{i=1}^{n_B} \left[ \tilde{\dot{\mathbf{r}}}_{Si}^{(j)} \cdot \mathbf{F}_i + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot \mathbf{T}_i \right] \quad (5.16)$$

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **Vehicle Body** | Thân xe | Tổ hợp khung gầm (chassis) và vỏ xe (car body) đóng vai trò làm vật tham chiếu trung tâm. |
| **Vehicle-Fixed Reference Frame ($K_V$)** | Hệ quy chiếu gắn trên xe | Hệ tọa độ trực chuẩn $K_V = \{O_V; x_V, y_V, z_V\}$ di chuyển cùng thân xe. |
| **Inertial Reference System ($K_E$)** | Hệ quy chiếu quán tính | Hệ tọa độ cố định gắn liền với mặt đất $K_E = \{O_E; x_E, y_E, z_E\}$. |
| **Cardan Angles ($\psi_V, \theta_V, \varphi_V$)** | Góc Cardan | Bộ 3 góc quay không gian (Yaw $\psi_V$, Pitch $\theta_V$, Roll $\varphi_V$) mô tả hướng thân xe. |
| **Transformation Matrix (${}^E\mathbf{T}_V$)** | Ma trận chuyển đổi tọa độ | Ma trận trực chuẩn $[3 \times 3]$ chuyển đổi biểu diễn vector từ hệ xe $K_V$ sang hệ quán tính $K_E$. |
| **Guiding Motion** | Chuyển động kéo theo | Chuyển động tuyệt đối của thân xe (hệ quy chiếu động $K_V$) so với hệ quán tính $K_E$. |
| **Relative Motion** | Chuyển động tương đối | Chuyển động của các phần tử thuộc hệ thống treo/bánh xe so với thân xe. |
| **Pseudo-Velocities** | Vận tốc giả | Biểu thức vận tốc trung gian trong thuật toán Vi phân Động học để trích xuất ma trận Jacobian. |
| **Tree-Type Structure** | Cấu trúc cây (Chuỗi mở) | Cấu trúc động học mở mô tả chuyển động tự do 6 DoF của thân xe so với hệ quán tính. |
| **Loop-Type Structure** | Cấu trúc vòng kín | Cấu trúc động học chứa vòng lặp khép kín của các cơ cấu treo bánh xe. |
| **Coriolis Acceleration** | Gia tốc Coriolis | Thành phần gia tốc $2\boldsymbol{\omega}_V \times {}_V\dot{\mathbf{r}}$ sinh ra do sự kết hợp giữa quay thân xe và chuyển động tương đối. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Nhầm lẫn Hướng Chuyển đổi Ma trận ${}^E\mathbf{T}_V$ và ${}^V\mathbf{T}_E$**
  - *Sai lầm*: Dùng ${}^E\mathbf{T}_V$ để chuyển tọa độ vector từ hệ quán tính $K_E$ sang hệ xe $K_V$.
  - *Sự thật chuẩn slide*: ${}^E\mathbf{T}_V$ dùng để chuyển vector từ $K_V$ sang $K_E$ (${}^E_V\mathbf{r} = {}^E\mathbf{T}_V {}^V_V\mathbf{r}$). Để chuyển từ $K_E$ sang $K_V$, bắt buộc phải dùng **ma trận chuyển vị** ${}^V\mathbf{T}_E = ({}^E\mathbf{T}_V)^T$.
- **Bẫy 2: Đọc sai Ký hiệu Chỉ số (Index Notation) của Vận tốc Góc ${}^V\boldsymbol{\omega}_V$**
  - *Sai lầm*: Hiểu chỉ số trên bên trái và chỉ số dưới bên phải biểu diễn cùng một ý nghĩa.
  - *Sự thật chuẩn slide*: Chỉ số **trên bên trái (${}^V\cdot$)** là hệ tọa độ dùng để biểu diễn các thành phần vô hướng; chỉ số **dưới bên phải ($\cdot_V$)** mới là vật thể/hệ thống đang khảo sát chuyển động (thân xe $V$).
- **Bẫy 3: Bỏ sót Gia tốc Coriolis trong Động học Tích hợp Hệ thống Treo**
  - *Sai lầm*: Viết gia tốc tuyệt đối bánh xe chỉ gồm gia tốc kéo theo $\ddot{\mathbf{r}}_V$ và gia tốc tương đối ${}_V\ddot{\mathbf{r}}$.
  - *Sự thật chuẩn slide*: Công thức gia tốc tuyệt đối đầy đủ Eq. (5.9) bắt buộc phải chứa thành phần **Gia tốc Coriolis** $2\boldsymbol{\omega}_V \times {}_V\dot{\mathbf{r}}$ và gia tốc hướng tâm $\boldsymbol{\omega}_V \times (\boldsymbol{\omega}_V \times {}_V\mathbf{r})$.
- **Bẫy 4: Áp dụng Sai Quy tắc Triệt tiêu Vận tốc Giả cho Chuỗi Cây và Vòng Kín**
  - *Sai lầm*: Giả định thành phần vận tốc tương đối ${}_V\dot{\mathbf{r}}$ luôn xuất hiện khi tính vi phân cho Bậc tự do thuộc chuỗi cây thân xe.
  - *Sự thật chuẩn slide*: Khi vi phân theo DoF của **chuỗi cây (thân xe)**, vận tốc tương đối ${}_V\dot{\mathbf{r}} = \mathbf{0}$; ngược lại, khi vi phân theo DoF của **vòng kín (hệ thống treo)**, vận tốc chuyển động kéo theo của thân xe $\dot{\mathbf{r}}_V = \mathbf{0}, \boldsymbol{\omega}_V = \mathbf{0}$.
- **Bẫy 5: Nhầm lẫn giữa Mô hình Vật cứng Thân xe và Đàn hồi Thân xe**
  - *Sai lầm*: Cho rằng Chapter 5 xét đến sự biến dạng uốn/xoắn mềm của vỏ xe.
  - *Sự thật chuẩn slide*: Slide 5.1 & Conclusions khẳng định việc coi thân xe và vỏ xe là **một vật cứng đơn lẻ (single rigid body)** là một sự lý tưởng hóa hiệu quả để nghiên cứu động lực học tổng thể phương tiện.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** In Chapter 5, how is the vehicle body (chassis and car body) idealized for the purpose of deriving the complete vehicle dynamics equations?  
A. As a collection of flexible finite elements with continuous elasticity.  
B. As a single rigid body acting as a central reference frame for all other subsystems.  
C. As a 2-DOF single track linear bicycle model.  
D. As a massless force element connecting front and rear axles.

- **Correct Answer:** **B**
- **Explanation:** Slide 5.1 and Chapter 5 conclusions explicitly state that the vehicle body, consisting of the chassis and car body, plays the role of a central reference body/frame for subsequent components and is effectively idealized as a single rigid body.

---

**Question 2:** Given the transformation matrix ${}^E\mathbf{T}_V$ parameterized by Cardan angles $(\psi_V, \theta_V, \varphi_V)$, which relationship correctly calculates the inverse transformation matrix ${}^V\mathbf{T}_E$ from the inertial frame $K_E$ to the vehicle frame $K_V$?  
A. ${}^V\mathbf{T}_E = -{}^E\mathbf{T}_V$  
B. ${}^V\mathbf{T}_E = ({}^E\mathbf{T}_V)^T$  
C. ${}^V\mathbf{T}_E = \det({}^E\mathbf{T}_V) \cdot {}^E\mathbf{T}_V$  
D. ${}^V\mathbf{T}_E = ({}^E\mathbf{T}_V)^2$

- **Correct Answer:** **B**
- **Explanation:** Slide 5.1 (Eqs. 5.1–5.2 text) highlights that because transformation matrices are orthonormal, the inverse transformation ${}^V\mathbf{T}_E$ equals the transposed matrix $({}^E\mathbf{T}_V)^T$, which is essential since all physical vectors are represented in components of the vehicle system.

---

**Question 3:** When integrating wheel suspension points into the overall motion of the vehicle body, which equation correctly expresses the absolute acceleration $\ddot{\mathbf{r}}$ of a suspension point in terms of guiding motion and relative motion?  
A. $\ddot{\mathbf{r}} = \ddot{\mathbf{r}}_V + {}_V\ddot{\mathbf{r}}$  
B. $\ddot{\mathbf{r}} = \ddot{\mathbf{r}}_V + \dot{\boldsymbol{\omega}}_V \times {}_V\mathbf{r} + \boldsymbol{\omega}_V \times (\boldsymbol{\omega}_V \times {}_V\mathbf{r}) + 2\boldsymbol{\omega}_V \times {}_V\dot{\mathbf{r}} + {}_V\ddot{\mathbf{r}}$  
C. $\ddot{\mathbf{r}} = \boldsymbol{\omega}_V \times {}_V\dot{\mathbf{r}} + {}_V\ddot{\mathbf{r}}$  
D. $\ddot{\mathbf{r}} = \ddot{\mathbf{r}}_V + \dot{\boldsymbol{\omega}}_V \times (\boldsymbol{\omega}_V \times {}_V\mathbf{r})$

- **Correct Answer:** **B**
- **Explanation:** Slide 5.2.1 (Eq. 5.9) presents the complete relative acceleration formula including body translational acceleration, angular acceleration cross product, centripetal acceleration, Coriolis acceleration $2\boldsymbol{\omega}_V \times {}_V\dot{\mathbf{r}}$, and relative acceleration ${}_V\ddot{\mathbf{r}}$.

---

**Question 4:** In the index notation ${}^V\boldsymbol{\omega}_V$ used throughout Chapter 5, what does the upper-left index "$V$" specifically denote?  
A. The angular velocity is measured relative to the front axle.  
B. The vector components are represented in the vehicle-fixed coordinate system $K_V$.  
C. The motion refers to a virtual displacement parameter.  
D. The system belongs to a loop-type suspension structure.

- **Correct Answer:** **B**
- **Explanation:** Slide 5.1 explicitly states that the upper left index indicates the coordinate system in which the vector components are given (in this case, system $K_V$), while the lower right index "V" indicates that we are observing the motion of the vehicle body.

---

**Question 5:** In the minimal matrix equation of motion $\mathbf{M}(\mathbf{q}) \ddot{\mathbf{q}} + \mathbf{b}(\mathbf{q}, \dot{\mathbf{q}}) = \mathbf{Q}(\mathbf{q}, \dot{\mathbf{q}}, t)$ for the complete vehicle body system, how is an individual element $M_{j,k}$ of the generalized mass matrix computed?  
A. $M_{j,k} = \sum_{i=1}^{n_B} \left[ m_i \tilde{\dot{\mathbf{r}}}_{Si}^{(j)} \cdot \tilde{\dot{\mathbf{r}}}_{Si}^{(k)} + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot (\boldsymbol{\Theta}_{Si} \tilde{\boldsymbol{\omega}}_i^{(k)}) \right]$  
B. $M_{j,k} = \sum_{i=1}^{n_B} \left[ m_i \ddot{\mathbf{r}}_{Si} + \mathbf{F}_i \right]$  
C. $M_{j,k} = \text{diag}(m_1, m_2, \dots, m_{n_B})$  
D. $M_{j,k} = \sum_{i=1}^{n_B} \left[ \boldsymbol{\Theta}_{Si} \tilde{\dot{\boldsymbol{\omega}}}_i + \mathbf{T}_i \right]$

- **Correct Answer:** **A**
- **Explanation:** Slide 5.2.2 (Eq. 5.16) gives the explicit analytical formula for $M_{j,k}$ as the sum over all $n_B$ bodies of the dot product of first-kind kinematic velocity differentials weighted by mass $m_i$ and rotational inertia tensor $\boldsymbol{\Theta}_{Si}$.
