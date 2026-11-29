# MSA201 — Chương 11: Twin Track Models (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `12 - Session_45_48 - Chapter11 Twin Track Models.pptx` (NotebookLM — Targeted Source `(1)`)  
> **Trạng thái:** ✅ Mentor Audited (đã chuẩn hóa bảng Markdown, khôi phục ký hiệu $n_K \in [0, 1]$, kiểm chứng 14 DoF / 9 Rigid Bodies, phân bố tải đứng động & Newton-Euler bánh xe)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
Trong cấu trúc môn học MSA201, **Chapter 11: Twin Track Models** đóng vai trò mở rộng mô hình xe từ phẳng 2D (**Single Track / Bicycle Model** ở Chương 10) lên không gian 3D đầy đủ. Mô hình xe một vết gộp hai bánh xe trên cùng một cầu thành một bánh xe giả định, dẫn đến hạn chế lớn: không thể khảo sát sự phân bố lực bất đối xứng giữa hai bên trái/phải, hiện tượng dịch chuyển tải trọng ngang (**lateral load transfer**), và hiện tượng lật xe (**rollover**). **Twin Track Model** (Mô hình xe hai vết / 4 bánh độc lập) giải quyết hoàn toàn hạn chế này bằng cách thiết lập công thức toán học không gian 3D, tính toán lực tiếp xúc lốp-đường riêng biệt cho từng bánh xe.

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Phân tích sự khác biệt động học và động lực học giữa Mô hình xe một vết (**Single Track**) và Mô hình xe hai vết (**Twin Track Model** 3D không gian).
- **CLO2**: Nắm vững cấu trúc **14 Bậc tự do (14 DoF)** và hệ thống **9 vật cứng (9 Rigid Bodies)** của mô hình xe hai vết.
- **CLO3**: Thiết lập hệ phương trình chuyển động tịnh tiến Newton và xoay Euler cho từng bánh xe riêng biệt, tính toán tải trọng đứng động $F_{z,i}$ khi có gia tốc dọc $a_x$ và gia tốc ngang $a_y$.
- **CLO4**: Mô hình hóa tích hợp các hệ thống con: Hệ truyền lực 1D (**Drivetrain**), Hệ thống phanh (**Braking distribution**), và Động học cơ cấu lái phi tuyến (**Steering kinematics**).
- **CLO5**: Xây dựng Mô hình Người lái Giản lược (**Simplified Driver Model**) gồm bộ điều khiển vận tốc PID và bộ điều khiển hướng dự báo (**"carriage shaft model"**).

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Lý do Mở rộng & Cấu trúc Hình học Mô hình Xe Hai Vết (Twin Track Model)

#### a. Sự cần thiết của Mô hình Xe Hai Vết
Mô hình Xe một vết (Single Track) ở Chương 10 giả định xe đối xứng qua mặt phẳng dọc trung tuyến, bỏ qua khoảng cách vệt bánh xe (track width). Mô hình Xe hai vết (Twin Track Model) khắc phục bằng cách tách biệt 4 bánh xe độc lập (**Front-Left 1, Rear-Left 2, Front-Right 3, Rear-Right 4**), cho phép mô phỏng chính xác các bài toán quay vòng ngặt, phanh trên đường bám không đều ($\mu$-split), hệ thống phanh ABS/ESP, và hiện tượng lật xe (rollover).

```text
                 SƠ ĐỒ HÌNH HỌC MÔ HÌNH XE HAI VẾT (TOP VIEW)
                 ============================================

               ◄────────────── Vệt bánh trước 2S_v ─────────────►

      Wheel 1 (Front Left)                            Wheel 3 (Front Right)
         ┌───────┐                                       ┌───────┐
         │       │                                       │       │
         └───┬───┘                                       └───┬───┘
             │                                               │
             │                   x_V (Hướng tiến)            │
             │                        ▲                      │
             ├────────────────────────┼──────────────────────┤  ▲
             │                        │                      │  │ l_v
             │                        │                      │  │
             │                        O_V ──────► y_V (Ngang)│  ▼
             │                       Trọng tâm               │  ▲
             │                                               │  │ l_h
             ├───────────────────────────────────────────────┤  ▼
             │                                               │
         ┌───┴───┐                                       ┌───┴───┐
         │       │                                       │       │
         └───────┘                                       └───────┘
      Wheel 2 (Rear Left)                             Wheel 4 (Rear Right)

               ◄────────────── Vệt bánh sau 2S_h ──────────────►
```

#### b. 14 Bậc Tự Do (14 Degrees of Freedom — DoF)
Mô hình xe hai vết cơ bản vận hành với **14 Bậc tự do** độc lập:
- **6 DoF cho Thân xe (Chassis)**: 3 DoF tịnh tiến không gian $(x_V, y_V, z_V)$ và 3 DoF xoay định hướng theo bộ góc CARDAN $(\psi_V, \theta_V, \varphi_V)$ (Yaw, Pitch, Roll).
- **4 DoF cho Dịch chuyển Đứng tương đối của 4 Bánh xe**: Hành trình nhún thẳng đứng $z_{R_i}$ (hoặc góc lắc đòn treo $\varphi_i$) của từng moay-ơ bánh xe so với thân xe (với $i = 1, \dots, 4$).
- **4 DoF cho Chuyển động Quay của 4 Bánh xe**: Góc quay tự do quanh trục bánh xe $\rho_{R_i}$ (hoặc $q_{R_i}$).
- **Hệ thống 9 Vật cứng (9 Rigid Bodies)**: Khi tích hợp động học treo, xe được mô hình hóa thành 1 thân xe (**chassis**), 4 moay-ơ đỡ bánh xe (**wheel carriers**), và 4 bánh xe (**wheels**).

---

### 2.2. Phân bố Tải trọng Thẳng đứng Động (Dynamic Vertical Load Transfer)

Khi xe tăng tốc, phanh hoặc quay vòng, tải trọng pháp tuyến $F_{z,i}$ tại vết tiếp xúc của 4 bánh xe bị thay đổi mạnh do gia tốc dọc $a_x$ và gia tốc ngang $a_y$.

- **Tải trọng tĩnh ban đầu tại mỗi bánh xe**:
  $$F_{z0,v} = \frac{m g l_h}{2 l} \quad (\text{Cầu trước}), \qquad F_{z0,h} = \frac{m g l_v}{2 l} \quad (\text{Cầu sau})$$
- **Sự dịch chuyển tải trọng dọc (Longitudinal Load Transfer — do $a_x$)**:
  $$\Delta F_{z,ax} = \frac{m a_x h_S}{l}$$
- **Sự dịch chuyển tải trọng ngang (Lateral Load Transfer — do $a_y$)**:
  $$\Delta F_{z,ay,v} = \frac{m_v a_y h_S}{2 S_v} \quad (\text{Cầu trước}), \qquad \Delta F_{z,ay,h} = \frac{m_h a_y h_S}{2 S_h} \quad (\text{Cầu sau})$$
- **Tổng tải trọng thẳng đứng tĩnh & động tại 4 bánh xe**:
  $$\begin{cases} F_{z,1} = F_{z0,v} - \dfrac{m a_x h_S}{2 l} - \dfrac{m_v a_y h_S}{2 S_v} & (\text{Bánh trước - Trái}) \\[6pt] F_{z,3} = F_{z0,v} - \dfrac{m a_x h_S}{2 l} + \dfrac{m_v a_y h_S}{2 S_v} & (\text{Bánh trước - Phải}) \\[6pt] F_{z,2} = F_{z0,h} + \dfrac{m a_x h_S}{2 l} - \dfrac{m_h a_y h_S}{2 S_h} & (\text{Bánh sau - Trái}) \\[6pt] F_{z,4} = F_{z0,h} + \dfrac{m a_x h_S}{2 l} + \dfrac{m_h a_y h_S}{2 S_h} & (\text{Bánh sau - Phải}) \end{cases}$$

---

### 2.3. Phương trình Động lực học Newton-Euler cho Bánh xe & Lực Liên kết

#### a. Phương trình Tịnh tiến đứng Newton của Bánh xe (Newton's Equations — Sect. 11.1.3)
Mô tả chuyển động thẳng đứng của bánh xe $i$ trong hệ quán tính:
$$m_{R_i} \ddot{z}_{R_i} = F_{R_i,z} - F_{i,z} - m_{R_i} g \quad (i = 1, \dots, 4)$$
*Trong đó*: $m_{R_i}$ là khối lượng bánh xe; $\ddot{z}_{R_i}$ là gia tốc đứng; $F_{R_i,z}$ là phản lực thẳng đứng từ lốp; $F_{i,z}$ là lực truyền từ hệ thống treo lên thân xe tại điểm tựa $A_i$; $g$ là gia tốc trọng trường.

#### b. Phương trình Quay Euler quanh Trục Bánh xe (Euler's Equations — Sect. 11.1.3)
Mô tả động lực học quay của từng bánh xe quanh trục xoay moay-ơ:
$$H_{R_i} \ddot{q}_{R_i} = M_{A,R_i} - M_{B,R_i} - r_{R_i} F_{R_i,x} \quad (i = 1, \dots, 4)$$
*Trong đó*: $H_{R_i}$ là mô-men quán tính quay của bánh xe; $\ddot{q}_{R_i}$ là gia tốc góc quay bánh xe; $M_{A,R_i}$ là mô-men kéo từ động cơ; $M_{B,R_i}$ là mô-men phanh; $r_{R_i}$ là bán kính bánh xe; $F_{R_i,x}$ là lực bám dọc chu vi lốp.

#### c. Thành phần Lực Truyền tại Điểm Tựa Hệ thống Treo (Table 11.2)
Tổng lực $\mathbf{F}_i$ tác dụng lên thân xe tại mỗi điểm tựa $A_i$ được hợp thành từ 3 lực phần tử:
- $\mathbf{F}_{H_i}$: Phản lực nằm ngang trên mặt phẳng $(x,y)$.
- $\mathbf{F}_{F_i}$: Lực đàn hồi từ lò xo treo (phụ thuộc độ biến dạng $\Delta l_{F_i}$ và độ cứng $c_{F_i}$).
- $\mathbf{F}_{D_i}$: Lực dập cản từ giảm chấn treo (phụ thuộc vận tốc nén/rút $\dot{l}_{D_i}$ và hệ số cản $d_i$).

---

### 2.4. Mô hình Tích hợp Hệ Truyền lực, Phanh & Lái (Subsystems)

#### a. Hệ Truyền Lực 1D (Drivetrain Subsystem — Section 11.1.5)
Hệ truyền lực được đơn giản hóa (bỏ qua tính đàn hồi) để phân phối mô-men kéo ra 4 bánh xe:
- **Tốc độ quay động cơ ($x_M$)**: Liên hệ động học với vận tốc góc trung bình của các bánh xe:
  $$x_M = i_D i_G(G) \left[ (1 - n_a) i_v \frac{\dot{q}_{R_1} + \dot{q}_{R_3}}{2} + n_a i_h \frac{\dot{q}_{R_2} + \dot{q}_{R_4}}{2} \right]$$
- **Mô-men Ly hợp ($M_K$)**: Mô hình hóa trạng thái đóng/mở qua hệ số điều khiển $n_K \in [0, 1]$ ($0$ là đóng hoàn toàn, $1$ là mở hoàn toàn):
  $$M_K = (M_M - h_M a_M) (1 - n_K)$$
- **Phân phối Mô-men Kéo ($n_a$)**: Phân phối mô-men tổng $M_A$ đến cầu trước (hệ số $1 - n_a$) và cầu sau (hệ số $n_a$).

#### b. Hệ thống Phanh (Brake Subsystem — Section 11.6)
- Mô-men phanh tổng $M_B$ được phân phối đến cầu sau theo tham số $n_b$ ($M_{B,h} = n_b M_B$) và cầu trước ($M_{B,v} = (1 - n_b) M_B$).
- Mô-men từng cầu được chia đều 50/50 cho bánh xe bên trái và bên phải:
  $$M_{B,R1} = M_{B,R3} = \frac{1}{2} M_{B,v}, \qquad M_{B,R2} = M_{B,R4} = \frac{1}{2} M_{B,h}$$

#### c. Động học Cơ cấu Lái Phi tuyến (Steering Subsystem — Section 11.2.9)
- Bỏ qua biến dạng đàn hồi của thanh liên kết lái.
- Góc quay vô-lăng $\delta_H$ chuyển đổi tuyến tính thành dịch chuyển ngang của thanh răng $s_H = \delta_H / i_L$.
- Góc xoay thực tế của hai bánh xe trước $\delta_1(\delta_H)$ và $\delta_3(\delta_H)$ là các hàm phi tuyến hình học của thanh răng. Cầu sau được giả định không dẫn hướng ($\delta_2 = \delta_4 = 0$).

---

### 2.5. Mô hình Người Lái Giản Lược (Simplified Driver Model — Section 11.3)

Để thực hiện các bài toán chuyển làn (**lane change**) hay chạy ziczac (**slalom**), slide thiết lập Mô hình Người lái đóng vai trò tạo tín hiệu đầu vào vô-lăng $\delta_H$ và bàn đạp ga $p_F$.

```text
                    SƠ ĐỒ KHỐI MÔ HÌNH NGƯỜI LÁI KÍN (CLOSED-LOOP DRIVER)
                    ======================================================

     Tham chiếu Quỹ đạo ────┐
     & Vận tốc v_ref        │
                            ▼
                    ┌─────────────────────────┐
                    │  SIMPLIFIED DRIVER MODEL│
                    │                         │
                    │ 1. Velocity PID         ├──────► Bàn đạp ga p_F & Mô-men phanh M_B
                    │ 2. Course Controller    ├──────► Góc quay vô-lăng δ_H
                    └────────▲────────────────┘
                             │
                             │ Phản hồi Trạng thái (Vị trí, Yaw angle, Velocity)
                             │
                    ┌────────┴────────────────┐
                    │    TWIN TRACK MODEL     │
                    │   (Spatial 3D Dynamics) │
                    └─────────────────────────┘
```

- **Bộ điều khiển Vận tốc (Velocity Controller)**: Sử dụng bộ điều khiển PID tiêu chuẩn so sánh vận tốc xe thực tế với vận tốc tham chiếu để điều khiển bướm ga $p_F$ và phanh.
- **Bộ điều khiển Quỹ đạo (Course Controller / Steering Model)**:
  - Dựa trên Mô hình Dự báo Tuyến tính (**"Carriage Shaft Model"**). Người lái quan sát một **"Forward Point"** (điểm nhìn phía trước xe một khoảng vừa phải) và tìm cách triệt tiêu độ lệch ngang giữa điểm này với **"View Point"** tương ứng trên đường tham chiếu.
  - Kết hợp hai thành phần: **Anticipatory Control** (điều khiển tiên phong theo đường cong biết trước) và **Compensatory Control** (điều khiển bù trừ phản hồi sửa lỗi sai lệch).
  - Tích hợp khâu trễ thời gian phản ứng sinh học của con người (**Human reaction delay**).

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **Twin Track Model** | Mô hình xe hai vết | Mô hình động lực học không gian 3D tách biệt 4 bánh xe trên hai vệt bánh trái/phải. |
| **Lateral Load Transfer** | Dịch chuyển tải trọng ngang | Sự dịch chuyển phản lực đứng từ bánh xe trong cua sang bánh xe ngoài cua do gia tốc ngang $a_y$. |
| **Rollover** | Hiện tượng lật xe | Sự mất ổn định quay quanh trục dọc làm bánh xe bị nâng khỏi mặt đất. |
| **CARDAN Angles ($\psi_V, \theta_V, \varphi_V$)** | Bộ góc Cardan | Bộ 3 góc quay không gian (Yaw, Pitch, Roll) xác định hướng của thân xe so với hệ quán tính. |
| **Wheel Carrier** | Moay-ơ / Giá đỡ bánh xe | Vật cứng đỡ bánh xe có chuyển động tương đối so với thân xe. |
| **Kinematic Transformers** | Phần tử chuyển đổi động học | Mô-đun toán học mô tả vị trí, vận tốc, gia tốc tương đối của hệ thống treo. |
| **Residual Acceleration ($\Delta a$)** | Gia tốc thặng dư | Vector gia tốc bổ sung đại diện cho các hiệu ứng quán tính ly tâm, Gyroscopic và Coriolis. |
| **Semi-Trailing Arm** | Đòn treo chéo / Đòn dọc | Loại hệ thống treo độc lập được dùng làm ví dụ điển hình cho phép biến đổi động học. |
| **Carriage Shaft Model** | Mô hình cán cỗ xe | Mô hình dự báo hình học dùng trong bộ điều khiển lái người lái để giảm sai lệch ngang. |
| **Forward Point / View Point** | Điểm nhìn phía trước / Điểm tham chiếu | Điểm ảo phía trước xe và điểm tương ứng trên đường chuẩn dùng để tính toán góc đánh lái. |
| **Anticipatory / Compensatory Control** | Điều khiển tiên phong / Bù trừ | Hai thành phần điều khiển của người lái: đón đầu đường cong và sửa lỗi lệch quỹ đạo. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Số Bậc Tự Do (DoF) và Số Vật Cứng trong Mô hình Xe Hai Vết**
  - *Sai lầm*: Cho rằng mô hình xe hai vết có 9 DoF tương ứng với 9 vật cứng.
  - *Sự thật chuẩn slide*: Mô hình có **9 vật cứng** (1 chassis, 4 wheel carriers, 4 wheels) nhưng có tổng cộng **14 Bậc tự do (14 DoF)** (6 DoF chassis + 4 DoF nhún bánh xe + 4 DoF quay bánh xe).
- **Bẫy 2: Tải trọng Đứng Động khi Tăng tốc / Phanh kết hợp Quay vòng**
  - *Sai lầm*: Cho rằng tải trọng pháp tuyến bánh xe chỉ thay đổi do lực nâng khí động học.
  - *Sự thật chuẩn slide*: Tải trọng đứng $F_{z,i}$ chịu ảnh hưởng đồng thời bởi sự dịch chuyển tải dọc do $a_x$ (chuyển tải trước-sau) và sự dịch chuyển tải ngang do $a_y$ (chuyển tải trái-phải).
- **Bẫy 3: Điều kiện Đảo ngược Ma trận Quan hệ Vận tốc $\mathbf{z} = \mathbf{K}(q) \dot{\mathbf{q}}$**
  - *Sai lầm*: Cho rằng ma trận $\mathbf{K}(q)$ có thể đảo ngược ở mọi góc nghiêng thân xe.
  - *Sự thật chuẩn slide*: Slide 11.2.2 chỉ rõ ma trận $\mathbf{K}(q)$ chỉ khả nghịch khi góc nhấp nhô dọc (**Pitch angle** $\theta_V$) không bằng $90^\circ$ ($\theta_V \neq 90^\circ$).
- **Bẫy 4: Mô hình Hộp số và Ly hợp trong Hệ Truyền lực 1D của Chapter 11**
  - *Sai lầm*: Giả định mô hình truyền lực trong Chapter 11 tính đến độ đàn hồi xoắn của bán trục như Chapter 8.
  - *Sự thật chuẩn slide*: Slide 11.1.5 khẳng định mô hình truyền lực ở Chapter 11 **bỏ qua các phần tử đàn hồi (omits elastic elements)** để đơn giản hóa tính toán. Trạng thái ly hợp được mô hình hóa đơn giản qua tham số đóng/mở $n_K$.
- **Bẫy 5: Tính Chất Cơ học của Góc Lái Bánh Sau (Rear Axle Steering)**
  - *Sai lầm*: Giả định mô hình xe hai vết tiêu chuẩn luôn tích hợp hệ thống lái 4 bánh (4WS).
  - *Sự thật chuẩn slide*: Trong phiên bản tiêu chuẩn của mô hình (Section 11.2.9), góc lái bánh xe phía sau được giả định là hằng số không đổi ($\delta_2 = \delta_4 = \text{const}$), nghĩa là cầu sau không dẫn hướng.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** Why is a spatial Twin Track Model required over a simplified Single Track Model when investigating complex vehicle dynamics such as rollovers?  
A. Because Single Track Models cannot handle engine torque maps.  
B. Because Twin Track Models account for the lateral distribution of forces across left and right wheels and calculate lateral load transfer.  
C. Because Single Track Models ignore the vehicle's forward translation.  
D. Because Twin Track Models do not require tire-road friction values.

- **Correct Answer:** **B**
- **Explanation:** Slide 11.1 (p. 6 & 8) states that Twin Track Models provide the spatial formulation needed to evaluate lateral force distribution across individual left/right wheels, which is essential for studying rollovers and asymmetric maneuvers.

---

**Question 2:** How many total degrees of freedom (DoF) and rigid bodies are defined for a spatial twin-track model with kinematic wheel suspensions?  
A. 6 DoF and 5 rigid bodies.  
B. 14 DoF and 9 rigid bodies (1 chassis, 4 wheel carriers, 4 wheels).  
C. 12 DoF and 4 rigid bodies.  
D. 4 DoF and 2 rigid bodies.

- **Correct Answer:** **B**
- **Explanation:** Slides 11.1, 11.2, and 11.2.1 (p. 8, 56, 61) specify that the model comprises 14 DoFs (6 chassis, 4 wheel deflections, 4 wheel rotations) and is modeled using 9 rigid bodies.

---

**Question 3:** In Euler's rotational equation for individual wheels $H_{R_i} \ddot{q}_{R_i} = M_{A,R_i} - M_{B,R_i} - r_{R_i} F_{R_i,x}$, what does the term $M_{B,R_i}$ represent?  
A. The aerodynamic drag torque acting on the wheel rim.  
B. The braking torque applied to the specific wheel $i$.  
C. The lateral cornering force transmitted by the suspension spring.  
D. The engine flywheel rotational inertia.

- **Correct Answer:** **B**
- **Explanation:** Slide 11.1.3 (p. 33) defines $M_{B,R_i}$ as the braking torque applied to the $i$-th wheel assembly.

---

**Question 4:** Under what mathematical condition is the block diagonal matrix $\mathbf{K}(q)$ in the velocity relationship $\mathbf{z} = \mathbf{K}(q) \dot{\mathbf{q}}$ guaranteed to be invertible for numerical simulation?  
A. As long as the vehicle longitudinal velocity $v_x = 0$.  
B. As long as the chassis pitch angle $\theta_V \neq 90^\circ$.  
C. As long as all four tires have zero longitudinal slip.  
D. As long as the rear axle steering angle is non-zero.

- **Correct Answer:** **B**
- **Explanation:** Slide 11.2.2 (p. 77) explicitly specifies that inversion of matrix $\mathbf{K}(q)$ is numerically possible as long as the pitch angle $\theta_V \neq 90^\circ$.

---

**Question 5:** In the `FASIM_C++` simplified driver model, how does the Course Controller (steering model) calculate the required steering wheel angle $\delta_H$?  
A. By maintaining a constant 90-degree angle relative to the front axle.  
B. By utilizing a linear predictive model ("carriage shaft model") to minimize the lateral deviation between a forward point ahead of the vehicle and a reference trajectory view point.  
C. By directly integrating the engine speed $x_M$.  
D. By measuring the vertical damper displacement velocity $\dot{l}_{D_i}$.

- **Correct Answer:** **B**
- **Explanation:** Slides 11.3 (p. 132, 137, 140) explain that the course controller uses a linear predictive carriage shaft model to minimize lateral displacement of a forward point relative to a reference course view point.
