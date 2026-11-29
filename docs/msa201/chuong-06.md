# MSA201 — Chương 6: Modeling and Analysis of Wheel Suspensions (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `06 - Session_17_18_19 - Chapter6_Modeling and Analysis of Wheel Suspensions.pptx` + `07 - Session_20_21_22 - Chapter6_Modeling and Analysis of Wheel Suspensions.pptx` (NotebookLM — Targeted Sources `(2)`)  
> **Trạng thái:** ✅ Mentor Audited (đã kiểm chứng toàn bộ bảng DoF Table 6.1–6.7, phương trình 1D Quarter-Vehicle & giải 3D Explicit/Implicit)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
**Chapter 6: Modeling and Analysis of Wheel Suspensions** đóng vai trò là cầu nối động học và động lực học giữa thân xe (chassis/vehicle body) và các bánh xe (wheels). Hệ thống treo đảm nhận chức năng đỡ khối lượng xe, truyền các lực nằm ngang (dọc và ngang), đồng thời cho phép bánh xe dịch chuyển thẳng đứng để bám theo bề mặt đường nhấp nhô. Chương này trình bày chi tiết từ phân loại cơ cấu cơ khí, thiết lập các đại lượng đặc tính hình học bánh xe, xây dựng mô hình dao động 1D Quarter-Vehicle, đến các phương pháp giải động học không gian 3D tường minh (**explicit**) và ẩn số (**implicit**).

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Định nghĩa chuẩn xác các chức năng cốt lõi của hệ thống treo bánh xe: kết nối thân xe với bánh xe, truyền lực nằm ngang, tạo khả năng dịch chuyển thẳng đứng và truyền chuyển động lái.
- **CLO2**: Phân loại và so sánh ưu/nhược điểm, đặc tính topology (vật cứng, khớp nối, bậc tự do DoF, vòng kín) của 3 nhóm hệ thống treo: Cầu cứng (**Beam axle**), Dầm xoắn (**Twist-beam axle**), và Treo độc lập (**Independent suspensions**: Trailing-arm, Double wishbone, MacPherson, Multi-link/Five-link).
- **CLO3**: Xác định và đo đạc các biến đặc tính góc đặt bánh xe (**Wheel Alignment Angles**): Góc nghiêng bánh xe (**Camber angle**), Góc chụm (**Toe angle & Toe-in**), Góc nghiêng trục xoay lái (**Kingpin inclination**), Bán kính lệch quay vô-lăng (**Scrub radius**), Góc vút trục xoay lái (**Caster angle & Caster trail**), Tâm lắc ngang/dọc (**Roll/Pitch center**), và hiệu ứng chống chúi/chống bốc đầu (**Anti-dive/Anti-squat**).
- **CLO4**: Xây dựng mô hình toán học 1D Quarter-Vehicle (Heave Ride Model) cho bài toán dao động thẳng đứng, phân tích hệ phương trình vi phân 2 DoF ($m_A, m_R, c_A, d_A, c_R$), quy đổi 3 khối lượng thân xe ($m_{A,v}, m_{A,h}, m_k$) và tỉ số truyền động học lực lò xo ($\lambda$).
- **CLO5**: Phân tích động học không gian 3D cho hệ thống treo phức tạp: Phương pháp giải tường minh (**Explicit Solution**) cho hệ MacPherson sử dụng cặp khớp đặc trưng và Phương pháp giải ẩn số (**Implicit Solution**) lặp số cho hệ treo 5 điểm (**Five-link suspension**) sử dụng biến phụ tương đối ($\boldsymbol{\beta}$).

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Chức năng & Phân loại Hệ thống treo Bánh xe

#### a. Các Chức năng Cốt lõi (Function of Wheel Suspensions)
- **Kết nối Thân xe và Bánh xe**: Nâng đỡ toàn bộ tải trọng xe và cho phép bánh xe quay tự do trên moay-ơ (wheel carrier).
- **Truyền Lực Nằm Ngang**: Truyền lực dọc (khi phanh/tăng tốc) và lực ngang (khi quay vòng) từ vết bám lốp lên thân xe.
- **Chuyển động Thẳng đứng Định hướng**: Cho phép bánh xe nhún thẳng đứng để dập tắt dao động từ mặt đường nhấp nhô nhờ kết hợp phần tử đàn hồi (lò xo) và phần tử giảm chấn, đảm bảo an toàn vận hành (**driving safety**) và độ êm dịu (**ride comfort**).
- **Truyền Chuyển động Lái**: Ở cầu trước, hệ thống treo tích hợp thanh liên kết lái (tie rod) để truyền góc quay vô-lăng.
- **Động học Đàn hồi (Elasto-kinematics)**: Độ cứng mềm theo phương ngang/dọc của các gối đỡ cao su (**rubber-elastic bushings**) làm thay đổi góc toe và camber dưới tác dụng của lực liên kết, ảnh hưởng trực tiếp đến tính ổn định khi chạy tốc độ cao.

#### b. Bảng So sánh Topology & Đặc tính 3 Nhóm Hệ thống treo Cốt lõi (Table 6.1 – 6.7)

| Loại Hệ thống treo (Suspension Type) | Số Vật ($n_B$) | Cấu trúc Khớp nối (Joints & Types) | Phương trình Chuyển động (EoM) & Ràng buộc | Bậc tự do (DoF) | Vòng kín ($n_L$) | Ưu điểm & Nhược điểm chính |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- |
| **Beam Axle** (Cầu cứng / Treo phụ thuộc) | 4 | 6 Spherical joints | $4 \times 6 = 24$ EoM; $6 \times 3 = 18$ Constraints | **6** ($f_1$ nhún đứng, $f_2$ roll, $f_3..f_6$ xoay cô lập) | **2** ($L_1, L_2$) | **Ưu**: Đơn giản, rẻ, không đổi vệt bánh. **Nhược**: Nặng, khối lượng không treo lớn, nhún 1 bên gây biến thiên camber lớn. |
| **Twist-Beam Axle** (Dầm xoắn / Bán độc lập) | 4 | 1 Revolute (w/ torsion spring), 2 Spherical, 1 Prismatic, 1 Cylindrical | $4 \times 6 = 24$ EoM; $5 + 6 + 5 + 4 = 20$ Constraints | **4** ($f_1$ nhún đối xứng, $f_2$ roll, $f_3$ xoay cô lập, bù dọc) | **1** ($L_1$) | **Ưu**: Gọn, nhẹ, chống lắc ngang tốt nhờ dầm xoắn. **Nhược**: Khó tích hợp dẫn động và hệ thống lái. |
| **Trailing-Arm Axle** (Treo độc lập 1 tay đòn dọc) | 1 | 1 Revolute joint | $1 \times 6 = 6$ EoM; $1 \times 5 = 5$ Constraints | **1** ($f_1$ nhún đứng) | **0** | **Ưu**: Đơn giản, dễ bố trí dẫn động. **Nhược**: Hạn chế tinh chỉnh elasto-kinematic. |
| **Double Wishbone** (Treo độc lập tay đòn kép) | 5 | 2 Revolute, 1 Prismatic, 4 Spherical | $5 \times 6 = 30$ EoM; $10 + 5 + 12 = 27$ Constraints | **3** ($f_1$ nhún, $f_2$ lái, $f_3$ xoay cô lập) | **2** ($L_1, L_2$) | **Ưu**: Động học không gian tối ưu (tùy chỉnh camber/toe tự do). **Nhược**: Tốn không gian, kết cấu phức tạp. |
| **MacPherson Strut** (Treo độc lập kiểu nhún) | 5 | 1 Revolute, 2 Prismatic, 4 Spherical | $5 \times 6 = 30$ EoM; $5 + 10 + 12 = 27$ Constraints | **3** ($f_1$ nhún, $f_2$ lái, $f_3$ xoay cô lập) | **2** ($L_1, L_2$) | **Ưu**: Rất gọn nhẹ, chi phí thấp, giải tường minh. **Nhược**: Chiều cao lớn, uốn ti giảm chấn gây ma sát. |
| **Five-Link Axle** (Treo đa liên kết 5 điểm) | 7 | 1 Revolute, 1 Prismatic, 9 Spherical (hoặc 5 Cardan/Spherical) | $7 \times 6 = 42$ EoM; $5 + 5 + 27 = 37$ Constraints | **5** ($f_1$ nhún, $f_2..f_5$ 4 xoay cô lập) | **4** ($L_1..L_4$) | **Ưu**: Định hướng bánh xe cực kỳ chính xác, elasto-kinematic hoàn hảo. **Nhược**: Đắt đỏ, chế tạo phức tạp. |

---

### 2.2. Động học Bánh xe & Các Biến Đặc Tính (Wheel Kinematics & Characteristic Variables)

#### a. Góc Đặt Bánh xe & Kích thước Vệt Bánh (Wheel Alignment)
- **Camber Angle ($\gamma$ — Góc nghiêng bánh xe)**: Góc giữa mặt phẳng bánh xe và phương thẳng đứng $z_V$ (xem chiếu đứng). Camber dương khi đỉnh bánh xe nghiêng ra ngoài:
  $$\gamma = -\arctan\left(\frac{z}{\sqrt{x^2+y^2}}\right) \quad (6.56)$$
- **Toe Angle ($\delta$ — Góc chụm bánh xe)**: Góc giữa mặt phẳng bánh xe và trục dọc xe $x_V$ (xem chiếu bằng). Toe-in ($\delta > 0$) khi đầu bánh xe chụm vào trong. Độ chênh lệch toe đo bằng khoảng cách giữa các vành đĩa bánh xe: $B - C$ (Hình 6.17):
  $$\delta = -\arctan\left(\frac{x}{y}\right) \quad (6.57)$$
- **Track Width ($s$ — Vệt bánh xe)**: Khoảng cách giữa hai tâm vết bám lốp trên cùng một trục.

```text
GÓC CAMBER (γ) VÀ GÓC TOE (δ)
==============================

      View từ trước (Front View)        View từ trên (Top View)
         Góc Camber (γ)                    Góc Toe-in (δ)
             z_V                                x_V
              ▲                                  ▲
              │   /                              │   /
              │  / bánh xe                       │  / bánh xe
              │ /                                │ /
        ──────┼/───────► y_V               ──────┼/───────► y_V
             O│                                 O│
              │                                  │
```

- **Kingpin Inclination ($\sigma$ — Góc nghiêng trục xoay lái)**: Góc nghiêng của trục quay lái trong mặt phẳng chiếu đứng ($y_V\text{–}z_V$).
- **Scrub Radius ($r_r$ — Bán kính lệch quay vô-lăng)**: Khoảng cách từ giao điểm $A$ của trục xoay lái với mặt đường đến tâm vết bám lốp:
  - $r_r > 0$ (**Scrub radius dương**): Giao điểm $A$ nằm **phía trong** vệt bánh xe.
  - $r_r < 0$ (**Scrub radius âm**): Giao điểm $A$ nằm **phía ngoài** vệt bánh xe (tăng tính ổn định khi phanh trên đường bám không đều $\mu$-split).
- **Caster Angle ($\tau$ — Góc vút trục xoay lái)**: Góc nghiêng của trục xoay lái trong mặt phẳng chiếu ngang ($x_V\text{–}z_V$).
- **Caster Trail ($n_l$ — Khoảng vút cơ học) & Pneumatic Trail ($l_n$ — Khoảng vút khí nén)**: Khoảng cách từ giao điểm $E$ của trục xoay lái trên mặt đường đến tâm tiếp xúc lốp $D$. Caster dương khi $E$ nằm phía trước $D$.

#### b. Tâm Lắc & Hiệu ứng Động học Khung gầm
- **Roll Center (Tâm lắc ngang) & Pitch Center (Tâm lắc dọc)**: Các điểm đòn bẩy động học tức thời, quyết định chiều cao lực truyền ngang/dọc trực tiếp từ bánh xe lên thân xe mà không thông qua lò xo.
- **Anti-dive (Chống chúi đầu khi phanh) & Anti-squat (Chống bốc đầu khi tăng tốc)**: Bố trí góc nghiêng của các đòn treo để tạo mô-men cơ học triệt tiêu lực nhún lò xo khi phanh hoặc tăng tốc.

---

### 2.3. Mô hình Lực & Mô hình 1D Quarter-Vehicle (Heave Ride Model)

#### a. Sơ đồ ASCII Mô hình Dao động 1D Quarter-Vehicle (Hình 6.21)

```text
MÔ HÌNH XE 1/4 (QUARTER-VEHICLE MODEL)
=======================================

                    ┌──────────────────────────────┐
                    │    Body Mass (Chassis) mA    │
                    └──────────────┬───────────────┘
                                   │   zA (Chassis displacement)
                    ┌──────────────┴──────────────┐
                    │   Suspension Spring cA      │
                    │   parallel with Damper dA   │
                    └──────────────┬──────────────┘
                                   │   zR (Wheel displacement)
                    ┌──────────────┴──────────────┐
                    │       Wheel Mass mR         │
                    └──────────────┬──────────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    │    Tire Stiffness cR        │
                    └──────────────┬──────────────┘
                                   │   zS (Road surface profile)
                    ─────────────────────────────── (Road Surface)
```

#### b. Phương trình Chuyển động Vi phân 2 DoF (Equations of Motion — Eqs. 6.1, 6.2)
Áp dụng định luật II Newton cho hệ hai khối lượng tịnh tiến theo phương $z$:
- **Khung xe (Chassis)**:
  $$m_A \ddot{z}_A + d_A (\dot{z}_A - \dot{z}_R) + c_A (z_A - z_R) = 0 \quad (6.1)$$
- **Bánh xe (Wheel)**:
  $$m_R \ddot{z}_R - d_A (\dot{z}_A - \dot{z}_R) - c_A (z_A - z_R) + c_R z_R = c_R z_S \quad (6.2)$$
- *Thông số tham chiếu chuẩn (Table 6.8)*: $m_R = 48\text{ kg}$, $m_A = 401\text{ kg}$, $c_R = 235{,}000\text{ N/m}$, $c_A = 28{,}426\text{ N/m}$, $d_A = 2{,}836\text{ Ns/m}$.

#### c. Quy đổi Khối lượng Thân xe 3 Điểm (3 Equivalent Body Masses — Eqs. 6.3 – 6.7)
Để phân bổ khối lượng thân xe tổng $m_{A,ges}$ về hai cầu xe mà vẫn bảo toàn trọng tâm $S_A$ và bán kính quán tính $i_y$, ta giải hệ 3 phương trình:
$$m_{A,v} + m_{A,h} + m_K = m_{A,ges} \quad (6.3)$$
$$m_{A,v} l_v - m_{A,h} l_h = 0 \quad (6.4)$$
$$m_{A,v} l_v^2 + m_{A,h} l_h^2 = m_A i_y^2 \quad (6.5)$$

Thu được các khối lượng quy đổi cho cầu trước ($m_{A,v}$), cầu sau ($m_{A,h}$) và khối lượng liên kết ($m_k$):
$$m_{A,v} = m_{A,ges} \frac{i_y^2}{l_v l}, \quad m_{A,h} = m_{A,ges} \frac{i_y^2}{l_h l}, \quad m_k = m_{A,ges} \left(1 - \frac{i_y^2}{l_h l_v}\right) \quad (6.6,\; 6.7)$$

#### d. Tỉ số Truyền Động học ($\lambda$) & Độ cứng Lò xo Quy đổi ($c_A$ — Eqs. 6.9, 6.11)
Tỉ số truyền động học lực lò xo $\lambda$ định nghĩa từ biến dạng thẳng đứng lò xo $z_r$ so với hành trình nhún bánh xe $z_s$:
$$\lambda = \frac{d z_r}{d z_s}$$

Theo nguyên lý công ảo, lực tác dụng tại vết bám lốp $F_s$ và lực lò xo $F_r$:
$$F_s \delta z_s = F_r \delta z_r \implies F_s = \frac{d z_r}{d z_s} F_r = \lambda F_r \quad (6.9)$$

Độ cứng lò xo quy đổi về bánh xe $c_A$:
$$c_A = \frac{d F_s}{d z_s} = \frac{d\lambda}{d z_s} F_r + \lambda^2 c_s \quad (6.11)$$

---

### 2.4. Động học 3D Không gian: Tường Minh (MacPherson) vs. Ẩn Số (Five-Link)

#### a. Phương pháp Giải Tường minh MacPherson (Explicit Solution — Sect. 6.5)
- **Nguyên lý**: Tách các vòng kín $L_1, L_2$ tại các khớp cầu thành hai đoạn (upper & lower segments). Sử dụng phương pháp cặp khớp đặc trưng (**characteristic pair of joints** — Woernle 1988).
- **Quy trình tính toán**:
  1. Tính khoảng cách $d_0$ giữa 2 khớp cầu $R_1$ và $F_2$ từ tọa độ các điểm phía chassis và góc xoay suy rộng $\alpha$.
  2. Giải trực tiếp biến vị trí hành trình giảm chấn $h$ từ phương trình bậc hai hình học mà **không cần lặp số (no numerical iteration)**.
  3. Trích xuất vận tốc góc thân moay-ơ $({}_F\boldsymbol{\omega}_R)_s$ và vận tốc điểm qua phép chiếu tích vector:
     $$({}_F\boldsymbol{\omega}_R)_s = -\frac{\mathbf{r}_{1,2} \times (\mathbf{u}_1 \times \mathbf{r}_{1,1})}{\mathbf{r}_{1,2}^T \mathbf{r}_{1,2}} \dot{\alpha} - \frac{(\mathbf{r}_{1,2} \times \mathbf{u}_2)}{\mathbf{r}_{1,2}^T \mathbf{r}_{1,2}} \dot{h} \quad (6.26)$$
- **Ưu điểm**: Tốc độ tính toán siêu nhanh, cực kỳ phù hợp cho các bài toán mô phỏng thời gian thực (**Real-time / HiL**).

#### b. Phương pháp Giải Ẩn số Treo 5 Điểm (Implicit Solution — Sect. 6.6)
- **Nguyên lý**: 5 thanh liên kết tạo thành 4 vòng kín ($L_1, L_2, L_3, L_4$) bị lồng ghép phức tạp.
- **Quy trình tính toán**:
  1. Loại bỏ các bậc tự do xoay cô lập quanh trục thanh bằng cách thay các khớp cầu phía chassis bằng khớp Cardan.
  2. Sử dụng các biến phụ tương đối $\boldsymbol{\beta}$ thông qua các phần tử biến đổi động học (**Kinematic Transformers**).
  3. Thiết lập hệ 3 phương trình ràng buộc phi tuyến lõi $\mathbf{g}(\boldsymbol{\beta}, q_{gen}) = \mathbf{0}$.
  4. Bắt buộc sử dụng giải thuật lặp số **Newton-Raphson** tại mỗi bước thời gian để cập nhật vị trí, vận tốc $\dot{\boldsymbol{\beta}} = \mathbf{J}_\beta^{-1} \mathbf{V} \dot{q}_{gen}$ và gia tốc.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **Wheel Suspension** | Hệ thống treo bánh xe | Cơ cấu động học và lực kết nối thân xe với bánh xe, định hướng chuyển động bánh xe. |
| **Beam Axle (Rigid Axle)** | Cầu cứng (Treo phụ thuộc) | Hệ thống treo có dầm cứng nối trực tiếp hai bánh xe đối diện. |
| **Twist-Beam Suspension** | Treo dầm xoắn (Bán độc lập) | Treo cầu sau có dầm ngang chịu xoắn đàn hồi nối hai tay đòn dọc. |
| **Independent Suspension** | Hệ thống treo độc lập | Hệ thống treo cho phép bánh xe hai bên dịch chuyển hoàn toàn độc lập. |
| **Double Wishbone Axle** | Treo tay đòn kép | Treo độc lập dùng 2 tay đòn hình chữ A nằm ở hai tầng trên và dưới. |
| **MacPherson Suspension** | Treo kiểu MacPherson | Treo độc lập tích hợp dầm giảm chấn đứng kiêm nhiệm chức năng dẫn hướng cơ học. |
| **Multi-Link / Five-Link Axle** | Treo đa liên kết / 5 điểm | Treo độc lập dùng 5 thanh liên kết không gian điều chỉnh động học cực kỳ chính xác. |
| **Camber Angle ($\gamma$)** | Góc nghiêng bánh xe | Góc giữa mặt phẳng bánh xe và phương thẳng đứng $z_V$. |
| **Toe Angle ($\delta$) / Toe-in** | Góc chụm bánh xe | Góc giữa mặt phẳng bánh xe và trục dọc xe $x_V$ (Toe-in là chụm đầu). |
| **Kingpin Inclination ($\sigma$)** | Góc nghiêng trục xoay lái | Góc nghiêng của trục xoay lái trong mặt phẳng chiếu đứng ($y_V\text{–}z_V$). |
| **Scrub Radius ($r_r$)** | Bán kính lệch quay vô-lăng | Khoảng cách từ giao điểm trục lái trên mặt đất đến tâm vết bám lốp. |
| **Caster Angle ($\tau$)** | Góc vút trục xoay lái | Góc nghiêng của trục xoay lái trong mặt phẳng chiếu ngang ($x_V\text{–}z_V$). |
| **Elasto-kinematics** | Động học đàn hồi | Sự thay đổi góc đặt bánh xe (toe/camber) do biến dạng đàn hồi của các gối đỡ cao su dưới lực. |
| **Quarter-Vehicle Model** | Mô hình xe 1/4 | Mô hình thu gọn 2 DoF phẳng dùng để phân tích dao động thẳng đứng ($z_A, z_R$). |
| **Kinematic Transmission ($\lambda$)** | Tỉ số truyền động học | Tỉ số giữa hành trình nén lò xo và hành trình nhún thẳng đứng của bánh xe ($dz_r / dz_s$). |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Sự Thay Đổi Góc Camber của Cầu Cứng (Beam Axle) khi Nhún**
  - *Sai lầm*: Cho rằng Beam Axle giữ góc Camber hoàn toàn không đổi trong mọi trường hợp nhún.
  - *Sự thật chuẩn slide*: Beam Axle không đổi góc camber khi nhún đối xứng (bilateral deflection). Tuy nhiên, khi nhún một bên (unilateral deflection), dầm nghiêng làm **biến thiên góc Camber của cả hai bánh xe rất lớn**.
- **Bẫy 2: Đếm sai Bậc Tự Do (DoF) và Bậc Tự Do Cô Lập (Isolated DoF)**
  - *Sai lầm*: Đánh giá hệ thống treo tay đòn kép hoặc MacPherson chỉ có 1 DoF (chỉ nhún đứng).
  - *Sự thật chuẩn slide*: Mô hình MBS của MacPherson và Double Wishbone có **3 DoF**: $f_1$ (nhún đứng), $f_2$ (dẫn hướng lái), và $f_3$ (**bậc tự do xoay cô lập** quanh trục thanh nối tie rod). Đối với Five-link, có 5 DoF (1 nhún + 4 isolated DoF).
- **Bẫy 3: Bản chất Toán học Giải Động học 3D của MacPherson vs. Five-Link**
  - *Sai lầm*: Nghĩ rằng cả MacPherson và Five-Link đều phải giải lặp số phi tuyến trên máy tính.
  - *Sự thật chuẩn slide*: MacPherson được giải **Tường minh (Explicit Solution)** nhờ phương pháp cặp khớp đặc trưng Woernle, không cần lặp số. Ngược lại, Five-Link chứa 4 vòng kín lồng nhau bắt buộc phải giải **Ẩn số / Lặp số (Implicit Solution)** bằng Newton-Raphson.
- **Bẫy 4: Công thức Tính Độ cứng Lò xo Quy đổi $c_A$ tại Vết Bám Lốp**
  - *Sai lầm*: Áp dụng công thức đơn giản $c_A = \lambda^2 c_s$.
  - *Sự thật chuẩn slide*: Công thức chuẩn theo Eq. (6.11) là $c_A = \frac{d\lambda}{dz_s} F_r + \lambda^2 c_s$. Khi tỉ số truyền $\lambda$ thay đổi theo hành trình ($d\lambda/dz_s \neq 0$), thành phần $\frac{d\lambda}{dz_s} F_r$ đóng vai trò quan trọng không được bỏ sót.
- **Bẫy 5: Quy ước Dấu của Bán kính Lệch Quay Vô-lăng (Scrub Radius $r_r$)**
  - *Sai lầm*: Cho rằng Scrub Radius $r_r > 0$ khi giao điểm $A$ nằm bên ngoài vệt bánh xe.
  - *Sự thật chuẩn slide*: Scrub Radius $r_r > 0$ (dương) khi giao điểm $A$ nằm **phía trong** vệt bánh xe ($s$); và $r_r < 0$ (âm) khi $A$ nằm **phía ngoài** vệt bánh xe.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** According to Table 6.1 in Chapter 6, how many total degrees of freedom (DoF) and kinematic loops are specified for the 4-body rigid model of a BEAM AXLE with 6 spherical joints?  
A. 2 DoF and 1 kinematic loop  
B. 4 DoF and 1 kinematic loop  
C. 6 DoF and 2 kinematic loops  
D. 3 DoF and 2 kinematic loops

- **Correct Answer:** **C**
- **Explanation:** Table 6.1 calculates $4 \times 6 = 24$ EoMs minus $6 \times 3 = 18$ spherical constraints = $6$ DoF ($f_1$ vertical bounce, $f_2$ roll, and $f_3\dots f_6$ four isolated rod rotations) with $n_L = 6 - 4 = 2$ kinematic loops.

---

**Question 2:** In the 1D Quarter-Vehicle heave ride model (Eqs. 6.1–6.2), what is the correct equation of motion for the chassis (sprung) mass $m_A$?  
A. $m_A \ddot{z}_A + d_A (\dot{z}_A - \dot{z}_R) + c_A (z_A - z_R) = 0$  
B. $m_A \ddot{z}_A + c_R (z_A - z_S) = 0$  
C. $m_A \ddot{z}_A - d_A (\dot{z}_A - \dot{z}_R) + c_R z_R = c_R z_S$  
D. $m_A \ddot{z}_A + c_A z_A = c_R z_S$

- **Correct Answer:** **A**
- **Explanation:** Eq. (6.1) balances inertia $m_A \ddot{z}_A$ with the parallel suspension damper force $d_A(\dot{z}_A - \dot{z}_R)$ and suspension spring force $c_A(z_A - z_R)$, with no direct tire stiffness $c_R$ acting on $m_A$.

---

**Question 3:** When calculating the effective wheel-rate spring stiffness $c_A$ from the spring stiffness $c_s$ and kinematic transmission ratio $\lambda = dz_r / dz_s$, which complete expression accounts for nonlinear kinematics?  
A. $c_A = \lambda c_s$  
B. $c_A = \lambda^2 c_s$  
C. $c_A = \frac{d\lambda}{dz_s} F_r + \lambda^2 c_s$  
D. $c_A = \frac{d F_r}{d\lambda} + \lambda c_s$

- **Correct Answer:** **C**
- **Explanation:** Differentiating $F_s = \lambda F_r$ with respect to wheel travel $z_s$ yields Eq. (6.11): $c_A = \frac{d\lambda}{dz_s} F_r + \lambda^2 c_s$.

---

**Question 4:** What distinguishes the 3D kinematic solution of a MacPherson strut suspension from a Five-Link suspension in Chapter 6?  
A. Both require iterative Newton-Raphson solvers at every time step.  
B. MacPherson allows an explicit (closed-form) solution via characteristic pairs of joints, whereas Five-Link requires an implicit iterative solver.  
C. Five-Link has zero kinematic loops and is solved explicitly, whereas MacPherson has 4 loops.  
D. Neither suspension can be modeled using multibody systems.

- **Correct Answer:** **B**
- **Explanation:** Section 6.5 uses Woernle's characteristic pair of joints to obtain an explicit (non-iterative) solution for MacPherson, whereas Section 6.6 requires an implicit Newton-Raphson solver for the 4 coupled loops of a Five-Link suspension.

---

**Question 5:** Under what geometric condition is the scrub radius $r_r$ defined as NEGATIVE ($r_r < 0$), improving straight-line braking stability on split-$\mu$ road surfaces?  
A. When the kingpin axis intersects the road inside the tire track width.  
B. When the kingpin axis intersects the road outside the tire track width (outboard of the tire contact center).  
C. When the camber angle $\gamma$ equals zero.  
D. When the caster angle $\tau$ is negative.

- **Correct Answer:** **B**
- **Explanation:** By definition in Chapter 6, $r_r > 0$ when the steering axis ground intersection $A$ lies inboard of the contact patch center, and $r_r < 0$ when $A$ lies outboard of the contact patch center.
