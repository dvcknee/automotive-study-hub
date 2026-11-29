# MSA201 — Chương 3: Kinematics of Multibody Systems (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `03 - Session_7_8_9 - Chapter3_Kinematics of Multibody Systems.pptx` (NotebookLM — Targeted Source `(1)`)  
> **Trạng thái:** ✅ Mentor Audited (đã chuẩn hóa bảng Markdown, công thức Kutzbach-Grübler & ma trận Jacobian)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
**Chapter 3: Kinematics of Multibody Systems** giữ vai trò cầu nối quan trọng chuyển tiếp từ hình học động học cơ bản sang xây dựng phương trình động lực học cho các hệ cơ học ô tô phức tạp. Chương này tập trung phân tích cấu trúc hình thái (**topological modeling**) của chuỗi động học (**kinematic chains**), phân loại các loại khớp cơ khí không gian (**spatial joints**), thiết lập công thức tính bậc tự do (**Degrees of Freedom — DoF**) theo tiêu chuẩn Kutzbach-Grübler, so sánh 3 phương pháp lắp ghép hệ nhiều vật (**Multibody Systems — MBS**), và xây dựng kiến trúc **Global Kinematics** giải đệ quy tường minh các vòng kín phi tuyến (**kinematic loops**) bằng thuật toán ma trận Jacobian.

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Phân biệt mô hình hình thái (**topological modeling**) của chuỗi động học mở (**open chains / tree structure**) và chuỗi động học kín (**closed chains / loops**).
- **CLO2**: Phân loại chuẩn xác các khớp động thấp (**lower kinematic pairs**) và khớp động cao (**higher kinematic pairs**), xác định bậc tự do tự nhiên của từng loại khớp.
- **CLO3**: Tính toán thành thạo số bậc tự do $f$ của hệ nhiều vật không gian, phẳng và cầu bằng công thức Kutzbach-Grübler theo số vật ($n_B$), số khớp ($n_G$) và số vòng kín ($n_L$).
- **CLO4**: So sánh ưu/nhược điểm của 3 phương pháp lắp ghép chuỗi động học: Phương pháp ma trận thưa Tọa độ Tuyệt đối (**Sparse-Methods / Absolute Coordinates**), Phương pháp Vòng Vector Lagrange (**Vector Loop Methods**), và Phương pháp Topology Tọa độ Tối thiểu (**Kinematic Transformers**).
- **CLO5**: Giải quyết bài toán động học tương đối của cơ cấu 4 khâu không gian (**Spatial Four-Bar Mechanism**) bằng ma trận Jacobian cấu trúc tam giác dưới (**lower-triangular matrix**) để giải đệ quy tường minh.
- **CLO6**: Tích hợp các module **Relative Kinematics** và **Absolute Kinematics** thành mô hình **Global Kinematics** tổng quát phục vụ lập trình mô phỏng tự động.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Phân loại Ràng buộc Toán học & Tọa độ Suy rộng (Constraint Classification & Generalized Coordinates)

#### a. Phân loại Ràng buộc (Constraints)
- **Holonomic Constraints (Ràng buộc Holonomic)**: Là các ràng buộc vị trí đại số có thể biểu diễn dưới dạng hình học thuần túy giữa các tọa độ vị trí và thời gian:
  $$g(\mathbf{q}, t) = 0$$
  *Đặc tính*: Mỗi ràng buộc Holonomic độc lập sẽ làm giảm đúng 1 bậc tự do vị trí của hệ thống.
- **Nonholonomic Constraints (Ràng buộc Nonholonomic)**: Là các ràng buộc liên quan đến vận tốc không thể lấy tích phân về dạng vị trí đại số:
  $$g(\mathbf{q}, \dot{\mathbf{q}}, t) = 0$$
  *Ví dụ tiêu biểu*: Điều kiện lốp xe lăn không trượt (**rolling without slipping**) trên mặt đường. Ràng buộc này hạn chế vận tốc nhưng không làm giảm số tọa độ vị trí cần thiết.
- **Scleronomic vs. Rheonomic Constraints**:
  - **Scleronomic**: Ràng buộc độc lập với thời gian $t$, phương trình có dạng $g(\mathbf{q}) = 0$.
  - **Rheonomic**: Ràng buộc phụ thuộc trực tiếp vào thời gian $t$, phương trình có dạng $g(\mathbf{q}, t) = 0$.

#### b. Tọa độ Suy rộng (Generalized Coordinates — $\mathbf{q}$)
Tọa độ suy rộng $\mathbf{q} = [q_1, q_2, \dots, q_f]^T$ là tập hợp nhỏ nhất các biến số độc lập (bằng đúng số bậc tự do $f$ của hệ) cần thiết để xác định hoàn toàn vị trí và trạng thái hình học của toàn bộ hệ nhiều vật trong không gian.

---

### 2.2. Cấu trúc Chuỗi Động học (Kinematic Chains) & Phân loại Khớp (Joints)

#### a. Cấu trúc Hình thái (Topological Structure — Fig. 2, 3, 4)
- **Open Kinematic Chains (Chuỗi động học mở — Cấu trúc cây)**: Đường đi giữa hai vật bất kỳ là duy nhất. Số lượng khớp bằng đúng số lượng vật chuyển động:
  $$n_G = n_B \quad (3.1)$$
- **Closed Kinematic Chains (Chuỗi động học kín — Vòng lặp động học)**: Tồn tại ít nhất một vòng kín (**kinematic loop**) trong hệ thống. Số lượng vòng kín $n_L$ được xác định bằng công thức hình thái:
  $$n_L = n_G - n_B \quad (3.2,\; 3.6)$$
- Khái niệm **Partially Closed** (kín một phần — kết hợp cây và vòng) và **Completely Closed** (kín hoàn toàn — mọi vật đều thuộc ít nhất một vòng kín).

```text
  Open Kinematic Chain (Tree)           Closed Kinematic Chain (Loop)
      (nG = nB, nL = 0)                     (nL = nG - nB > 0)
         [Body 3]                                [Body 2]
            │                                    ╱      ╲
         (Joint 3)                          (Joint 2)  (Joint 3)
            │                                 ╱            ╲
         [Body 2]                         [Body 1] ───(Joint 1)─── [Body 3]
            │                                          (Loop L1)
         (Joint 2)
            │
         [Body 1] ── (Joint 1) ── [Reference Ground]
```

#### b. Phân loại Chuyển động Động học (Kinematic Motion Categories)
- **Planar Kinematic Chains (Hệ phẳng)**: Mọi điểm thuộc vật di chuyển song song với một mặt phẳng tham chiếu (1 quay, 2 tịnh tiến).
- **Spherical Kinematic Chains (Hệ cầu)**: Mọi điểm thuộc vật di chuyển trên các mặt cầu đồng tâm quanh điểm cố định $O$ (3 quay, 0 tịnh tiến).
- **Spatial Kinematic Chains (Hệ không gian)**: Chuyển động không gian tổng quát (3 tịnh tiến, 3 quay).

#### c. Bảng Phân loại Khớp Chuẩn (Standard / Lower Kinematic Pairs — Table 3.1 & 3.3)

| Khớp động chuẩn (Standard Joint) | Ký hiệu (Symbol) | Số Bậc tự do ($f_G$) | Tọa độ tự nhiên của khớp (Natural Joint Coordinates) | Bề mặt tiếp xúc vật lý (Contact Surface) |
| :--- | :---: | :---: | :--- | :--- |
| **Screw joint (Helical)** | **H** | **1** | $\beta = \theta$, với $s = p \cdot \theta$ (bước xoắn $p$) | Mặt ren xoắn (Screw surface) |
| **Revolute joint** | **R** | **1** | $\beta = \theta$ (góc xoay) | Mặt tròn xoay (Rotational surface) |
| **Prismatic joint (Slider)** | **P** | **1** | $\beta = s$ (khoảng trượt) | Mặt lăng trụ (Prism barrel surface) |
| **Cylindrical joint** | **C** | **2** | $\beta_1 = \theta,\; \beta_2 = s$ | Mặt trụ (Cylindric barrel) |
| **CARDAN joint (Universal)** | **T** | **2** | $\beta_1 = \theta_1,\; \beta_2 = \theta_2$ | Khớp chữ thập / Hai trục quay vuông góc |
| **Planar joint** | **E** | **3** | $\beta_1 = \theta,\; \beta_2 = s_1,\; \beta_3 = s_2$ | Mặt phẳng (Plane surface) |
| **Spherical joint** | **S** | **3** | $\beta_1 = \psi,\; \beta_2 = \theta,\; \beta_3 = \varphi$ (Góc Euler) | Mặt cầu (Spherical surface) |

#### d. Khớp Phức hợp (Higher Kinematic Pairs) & Bề mặt Tiếp xúc Phi vật lý
- **Higher Kinematic Pairs**: Tiếp xúc theo đường hoặc điểm (bánh răng cam, bánh răng nón, trục vít).
- **Non-Physical Contact Surfaces**: Trong hệ thống treo 5 điểm (**five-point wheel suspension**), chuyển động tương đối giữa bánh xe và chassis được mô tả bằng trục xoắn tức thời (**instantaneous screw axis**) trượt giữa hai mặt phi vật lý: mặt đinh (**pin surface**) gắn trên bánh xe và mặt cựa (**spur surface**) gắn trên chassis.

---

### 2.3. Bậc Tự Do & Công thức Kutzbach-Grübler

Xác định số bậc tự do $f$ của toàn hệ thống là bước bắt buộc trước khi lập phương trình động lực học.

#### a. Hệ Không gian (Spatial Kinematic Chains)
- **Dạng theo Số lượng Vật và Khớp**:
  $$f = 6 n_B - \sum_{i=1}^{n_G} (6 - f_{G_i}) \quad (3.4)$$
  $$f = 6(n_B - n_G) + \sum_{i=1}^{n_G} f_{G_i} \quad (3.5)$$
- **Dạng theo Vòng kín (Loop formulation — sử dụng $n_L = n_G - n_B$)**:
  $$f = \sum_{i=1}^{n_G} f_{G_i} - 6 n_L \quad (3.7)$$

#### b. Hệ Phẳng & Hệ Cầu (Planar and Spherical Kinematic Chains)
Mỗi vật tự do có 3 DoF (thay vì 6 DoF):
$$f = 3(n_B - n_G) + \sum_{i=1}^{n_G} f_{G_i} \quad (3.8)$$
$$f = \sum_{i=1}^{n_G} f_{G_i} - 3 n_L \quad (3.9)$$

---

### 2.4. 3 Phương pháp Lắp ghép Chuỗi Động học (Assembly Principles for MBS)

Khi mô hình hóa các hệ nhiều vật ô tô có vòng kín (như hệ thống treo), slide phân loại 3 phương pháp lắp ghép toán học chính:

| Tiêu chí So sánh | 1. Sparse-Methods (Tọa độ Tuyệt đối) | 2. Vector Loop Methods (Công thức Lagrange) | 3. Topological Methods (Tọa độ Tối thiểu / Transformers) |
| :--- | :--- | :--- | :--- |
| **Nguyên lý cốt lõi** | Tháo rời **tất cả các khớp** nối. Xem các vật là hoàn toàn tự do. | Tháo rời **1 khớp tại mỗi vòng kín** để đưa hệ về dạng cây. | Đóng gói các vòng kín thành phần tử truyền động phi tuyến (**Kinematic Transformers**). |
| **Tọa độ sử dụng** | Tọa độ tuyệt đối của từng vật ($6 n_B$ tọa độ). | Biến phụ trung gian $n_\beta = \sum f_{G_i}$. | Tọa độ tương đối nội tại $\boldsymbol{\beta}$ và tọa độ suy rộng tối thiểu $\mathbf{q}$. |
| **Đặc điểm Phương trình Ràng buộc** | Hệ phương trình thưa (**Sparse Matrix**), chứa nhiều số 0, dễ lập trình tự động. | Phương trình khép kín vòng vector (Non-sparse), số lượng phương trình giảm mạnh nhưng giải phức tạp. | Phương trình truyền động nội tại phi tuyến cục bộ liên kết với phương trình nối ghép tuyến tính. |
| **Đánh giá Khối lượng Tính toán** | Khối lượng tính toán lớn do số phương trình rất nhiều. | Khối lượng tính toán trung bình, ma trận đậm đặc. | **Tối ưu nhất**, giải đệ quy tường minh, giảm tối đa biến tính toán. |

---

### 2.5. Phân tích Kinematic Transformers, Ma trận Jacobian & Động học Toàn cục (Global Kinematics)

#### a. Cơ cấu 4 khâu Không gian (Spatial Four-Link Mechanism / RSSR — Fig. 24)
Cơ cấu gồm 3 vật chuyển động ($n_B = 3$), 4 khớp ($n_G = 4$: 2 khớp R, 1 khớp T/Cardan, 1 khớp S/Spherical), tổng bậc tự do khớp $\sum f_{G_i} = 1 + 2 + 3 + 1 = 7$, số vòng kín $n_L = 4 - 3 = 1$:
$$f = \sum f_{G_i} - 6 n_L = 7 - 6 = 1 \quad (\text{DoF chính})$$

```text
              CARDAN Joint T (fG=2)               Spherical Joint S (fG=3)
                 (β2, β3)                             (β4, β5, β6)
                     o─────────────────────────────────────o
                    ╱  coupler d                            ╲
        crank r    ╱                                         ╲ output lever s
                  ╱                                           ╲
                 o Revolute Joint R (fG=1)                     o Revolute Joint R (fG=1)
                /// (β1 = q)                                  /// (β7)
```

#### b. Chuỗi Phương trình Vị trí Phi tuyến & Ma trận Jacobian Tam giác Dưới
Hệ phương trình ràng buộc vị trí trong vòng kín được sắp xếp theo thứ tự đệ quy:
$$\begin{cases} g_1(\beta_1, \beta_7) = 0 & \implies \text{Giải } \beta_7 \text{ từ } A \cos\beta_7 + B \sin\beta_7 + C = 0 \quad (3.15) \\ g_2(\beta_1, \beta_7, \beta_2) = 0 & \implies \text{Giải } \beta_2 \\ g_3(\beta_1, \beta_7, \beta_2, \beta_3) = 0 & \implies \text{Giải } \beta_3 \\ g_4(\beta_1, \beta_7, \beta_2, \beta_3, \beta_4) = 0 & \implies \text{Giải } \beta_4 \\ g_5(\beta_1, \beta_7, \beta_2, \beta_3, \beta_4, \beta_5) = 0 & \implies \text{Giải } \beta_5 \\ g_6(\beta_1, \beta_7, \beta_2, \beta_3, \beta_4, \beta_5, \beta_6) = 0 & \implies \text{Giải } \beta_6 \end{cases} \quad (3.16)$$

Ma trận Jacobian $\mathbf{J}_\beta = \frac{\partial \mathbf{g}}{\partial \boldsymbol{\beta}}$ biểu diễn quan hệ vận tốc có **cấu trúc tam giác dưới (lower-triangular matrix)**:
$$\mathbf{J}_\beta = \begin{bmatrix} \times & & & & & \\ \times & \times & & & \mathbf{0} & \\ \times & \times & \times & & & \\ \times & \times & \times & \times & & \\ \times & \times & \times & \times & \times & \\ \times & \times & \times & \times & \times & \times \end{bmatrix} \quad (3.17)$$
*Ý nghĩa*: Nhờ cấu trúc tam giác dưới, hệ phương trình vận tốc và gia tốc có thể được **giải đệ quy tường minh (explicit-recursive solution)** mà không cần đảo ma trận lớn.

#### c. Kiến trúc Động học Toàn cục (Global Kinematics Architecture — Fig. 26, 27, 28)
Kiến trúc tính toán động học toàn bộ hệ nhiều vật gồm 2 khối nối tiếp:

```text
                       GLOBAL KINEMATICS
  ┌──────────────────────────────────────────────────────────┐
  │  Input: q, q_dot, q_ddot (Generalized Coordinates)       │
  │                           │                              │
  │                           ▼                              │
  │         ┌───────────────────────────────────┐            │
  │         │   MODULE 1: RELATIVE KINEMATICS   │            │
  │         │    g(β, q) = 0                    │            │
  │         │    J_β * β_dot = V * q_dot        │            │
  │         └─────────────────┬─────────────────┘            │
  │                           │                              │
  │  Intermediates: β, β_dot, β_ddot (Relative Coordinates)   │
  │                           │                              │
  │                           ▼                              │
  │         ┌───────────────────────────────────┐            │
  │         │   MODULE 2: ABSOLUTE KINEMATICS   │            │
  │         │    Forward Kinematics Recursion   │            │
  │         └─────────────────┬─────────────────┘            │
  │                           │                              │
  │                           ▼                              │
  │  Output: w, w_dot, w_ddot (Absolute Body Coordinates)    │
  └──────────────────────────────────────────────────────────┘
```

- **Relative Kinematics Module**: Nhập tọa độ suy rộng $\mathbf{q}$ $\to$ Giải tọa độ tương đối $\boldsymbol{\beta}, \dot{\boldsymbol{\beta}}, \ddot{\boldsymbol{\beta}}$ của các khớp.
- **Absolute Kinematics Module**: Nhập tọa độ tương đối $\boldsymbol{\beta}$ $\to$ Tính đệ quy vị trí, vận tốc, gia tốc tuyệt đối $\mathbf{w}, \dot{\mathbf{w}}, \ddot{\mathbf{w}}$ của từng vật.

---

### 2.6. Ví dụ Tính toán Cụ thể từ Slide Bài giảng

#### Ví dụ 1: Tính Bậc tự do Hệ thống treo 5 điểm (Five-Link Suspension — Fig. 12)
- **Thông số hình thái từ slide**:
  - Số vật chuyển động (không tính bánh xe): $n_B = 6$ (5 thanh liên kết + 1 moay-ơ bánh xe / wheel carrier).
  - Số khớp nối: $n_G = 10$.
  - Phân loại khớp: 5 khớp cầu (Spherical **S**, $f_{G_i} = 3$) phía moay-ơ; 5 khớp Cardan (**T**, $f_{G_i} = 2$) phía chassis (đã bỏ qua góc xoay tự do quanh trục dọc thanh).
- **Tính toán từng bước**:
  - Số vòng kín: $n_L = n_G - n_B = 10 - 6 = 4$ vòng kín.
  - Tổng bậc tự do của các khớp: $\sum f_{G_i} = (5 \times 3) + (5 \times 2) = 15 + 10 = 25$.
  - Áp dụng công thức Kutzbach-Grübler vòng kín:
    $$f = \sum_{i=1}^{10} f_{G_i} - 6 n_L = 25 - (6 \times 4) = 25 - 24 = 1$$
  *Kết luận*: Hệ thống treo có đúng **1 DoF** duy nhất (chế độ nhún thẳng đứng / vertical suspension mode).

#### Ví dụ 2: Phân tích Hệ thống treo Tay đòn kép (Double Wishbone Suspension — Fig. 13, 19, 29)
- **Thông số hình thái**: $n_B = 5$ vật, $n_G = 7$ khớp, $n_L = 7 - 5 = 2$ vòng kín.
- **Tính DoF hệ thống**: $f = 3$ DoF bao gồm: (1) Nhún thẳng đứng (**deflection**), (2) Dẫn hướng lái (**steer**), và (3) Bậc tự do xoay cô lập của thước lái/thanh nối (**isolated DoF of tie rod**).
- **Cân bằng phương trình trong Phương pháp Ma trận thưa (Sparse Method — Fig. 19)**:
  - 5 vật tự do $\times$ 6 DoF = 30 phương trình chuyển động.
  - Ràng buộc từ 7 khớp: $-(3 \times 5 + 4 \times 3) = -27$ phương trình ràng buộc.
  - Bậc tự do hệ thống: $30 - 27 = 3$ DoF.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **Kinematic Chain** | Chuỗi động học | Tập hợp các vật cứng liên kết với nhau bằng các khớp động. |
| **Tree Structure / Open Chain** | Cấu trúc cây / Chuỗi mở | Chuỗi động học không chứa vòng kín, đường đi giữa hai vật là duy nhất ($n_G = n_B$). |
| **Kinematic Loop** | Vòng kín động học | Vòng lặp khép kín hình thành bởi các vật và khớp trong chuỗi động học ($n_L = n_G - n_B$). |
| **Lower Kinematic Pairs** | Khớp động thấp | Các khớp chuẩn có bề mặt tiếp xúc vật lý (H, R, P, C, T, E, S). |
| **Higher Kinematic Pairs** | Khớp động cao | Các khớp phức hợp tiếp xúc theo điểm hoặc đường (bánh răng, cam). |
| **Kutzbach-Grübler Criterion** | Tiêu chuẩn Kutzbach-Grübler | Công thức đại số xác định số bậc tự do của chuỗi động học không gian hoặc phẳng. |
| **Kinematic Transformer** | Phần tử biến đổi động học | Mô hình hóa một vòng kín động học như một phần tử truyền động phi tuyến cục bộ. |
| **Sparse-Methods** | Phương pháp ma trận thưa | Phương pháp lập phương trình động học dùng tọa độ tuyệt đối, ma trận chứa nhiều phần tử 0. |
| **Vector Loop Method** | Phương pháp vòng vector | Phương pháp Lagrange tháo 1 khớp mỗi vòng kín để chuyển hệ về cấu trúc cây. |
| **Jacobian Matrix** | Ma trận Jacobian | Ma trận đạo hàm riêng của hệ phương trình ràng buộc, có dạng tam giác dưới giúp giải đệ quy. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Nhầm lẫn Hệ số 6 và 3 trong Công thức Kutzbach-Grübler**
  - *Sai lầm*: Áp dụng công thức $f = \sum f_{G_i} - 6 n_L$ cho cơ cấu phẳng (Planar chain).
  - *Sự thật chuẩn slide*: Công thức hệ số **6** (Eq. 3.7) chỉ dùng cho **Hệ Không gian (Spatial)**. Đối với **Hệ Phẳng (Planar)** hoặc **Hệ Cầu (Spherical)**, mỗi vật chỉ có 3 DoF nên bắt buộc dùng công thức hệ số **3**: $f = \sum f_{G_i} - 3 n_L$ (Eq. 3.9).
- **Bẫy 2: Đếm sai Số Bậc Tự do của Khớp Cardan (T) và Khớp Cầu (S)**
  - *Sai lầm*: Cho rằng khớp Cardan có 1 DoF và khớp Cầu có 2 DoF.
  - *Sự thật chuẩn slide*: Khớp Cardan (Universal joint — **T**) có $f_G = 2$ (2 góc xoay); Khớp Cầu (Spherical joint — **S**) có $f_G = 3$ (3 góc xoay Euler).
- **Bẫy 3: Bỏ sót Bậc Tự do Cô lập (Isolated DoF) của Thanh Liên kết**
  - *Sai lầm*: Kết luận hệ thống treo tay đòn kép chỉ có 2 DoF (nhún + lái).
  - *Sự thật chuẩn slide*: Hệ thống treo tay đòn kép có $f = 3$ DoF vì bao gồm 1 bậc tự do cô lập (**isolated DoF**) là chuyển động tự xoay quanh trục dọc của thanh nối (tie rod).
- **Bẫy 4: Bản chất Toán học của Ma trận Jacobian trong Spatial Four-Bar Mechanism**
  - *Sai lầm*: Nghĩ rằng ma trận Jacobian $\mathbf{J}_\beta$ của cơ cấu 4 khâu không gian phải giải bằng cách đảo ma trận phức tạp.
  - *Sự thật chuẩn slide*: Hệ phương trình vị trí được sắp xếp đệ quy làm cho ma trận Jacobian $\mathbf{J}_\beta$ có **dạng tam giác dưới (lower-triangular matrix)**, cho phép giải đệ quy tường minh từng biến một cách cực kỳ nhanh chóng.
- **Bẫy 5: Khác biệt giữa Topological Methods và Sparse-Methods**
  - *Sai lầm*: Cho rằng Topological Methods sử dụng tọa độ tuyệt đối của từng vật.
  - *Sự thật chuẩn slide*: Sparse-Methods mới dùng **tọa độ tuyệt đối** ($6n_B$ biến). Topological Methods sử dụng **tọa độ tương đối nội tại** ($\boldsymbol{\beta}$) và phân tách hệ thành các Kinematic Transformers liên kết tuyến tính.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** According to Kutzbach-Grübler criterion for a SPATIAL multibody system, which formula correctly calculates the total degrees of freedom $f$ using the number of joints $n_G$, joint DoFs $f_{G_i}$, and kinematic loops $n_L$?  
A. $f = \sum_{i=1}^{n_G} f_{G_i} - 3 n_L$  
B. $f = \sum_{i=1}^{n_G} f_{G_i} - 6 n_L$  
C. $f = 6(n_B + n_G) - \sum_{i=1}^{n_G} f_{G_i}$  
D. $f = 3(n_B - n_G) + n_L$

- **Correct Answer:** **B**
- **Explanation:** Slide 3.3.1 (Eq. 3.7) defines the spatial loop degree of freedom formula as $f = \sum_{i=1}^{n_G} f_{G_i} - 6 n_L$, whereas the factor 3 is used for planar/spherical systems.

---

**Question 2:** In the topological modeling of kinematic chains, what is the exact relationship between the number of joints $n_G$ and moving bodies $n_B$ in an OPEN kinematic chain (tree structure)?  
A. $n_G = n_B + 1$  
B. $n_G = n_B - 1$  
C. $n_G = n_B$  
D. $n_G = 2 n_B$

- **Correct Answer:** **C**
- **Explanation:** Slide 3.1.1 (Eq. 3.1) specifies that for an open kinematic chain with a tree structure, the number of joints equals the number of moving bodies ($n_G = n_B$).

---

**Question 3:** Why can the position and velocity analysis of a spatial four-link mechanism (RSSR/RTRR) be solved explicitly and recursively?  
A. Because its constraint equations are entirely linear.  
B. Because its Jacobian matrix $\mathbf{J}_\beta$ possesses a lower-triangular structure.  
C. Because all joints in the mechanism have 3 degrees of freedom.  
D. Because it has zero kinematic loops.

- **Correct Answer:** **B**
- **Explanation:** Slide 3.5.3 (Eq. 3.17 & text) demonstrates that the Jacobian matrix $\mathbf{J}_\beta$ has a lower-triangular structure, which enables an explicit-recursive solution of the constraint equations.

---

**Question 4:** A five-link suspension (Raumlenkerachse) consists of $n_B = 6$ moving bodies, $n_G = 10$ joints (5 spherical joints with $f_G=3$ and 5 Cardan joints with $f_G=2$). What is the net degree of freedom $f$ of this suspension?  
A. $f = 0$  
B. $f = 1$  
C. $f = 2$  
D. $f = 5$

- **Correct Answer:** **B**
- **Explanation:** Slide 3.3.2 gives $n_L = 10 - 6 = 4$ loops. Total joint DoF $\sum f_{G_i} = (5 \times 3) + (5 \times 2) = 25$. Applying Kutzbach formula: $f = 25 - (6 \times 4) = 25 - 24 = 1$ DoF (vertical suspension mode).

---

**Question 5:** In multibody system assembly, what defines a "Standard Joint" (lower kinematic pair) according to Reuleaux classification?  
A. The interconnected bodies make contact at a single point only.  
B. The interconnected bodies make contact along a line.  
C. The interconnected bodies have surface contact between each other.  
D. The joint has no physical constraint equations.

- **Correct Answer:** **C**
- **Explanation:** Slide 3.2.4 (Table 3.3) states that standard joints (lower kinematic pairs like H, R, P, C, S, E) are characterized by surface contact between the bodies.
