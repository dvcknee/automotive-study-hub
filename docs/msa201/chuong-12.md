# MSA201 — Chương 12: Three-Dimensional Complete Vehicle Models (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `13_Session_49_50_51 - Chapter12_Three Dimensional Complete Vehicle Models.pptx` + `14_Session_52_53 - Chapter12_Three Dimensional Complete Vehicle Models.pptx` (NotebookLM — Targeted Sources `(2)`)  
> **Trạng thái:** ✅ Mentor Audited (đã xóa citation artifacts trong ASCII, chuẩn hóa bảng Tables 12.1–12.3, kiểm chứng công thức Grübler, `FASIM_C++` & bộ tích số Heun/Adams/LSODAR)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
**Chapter 12: Three-Dimensional Complete Vehicle Models** đóng vai trò là đỉnh cao tích hợp trong chương trình MSA201. Chương này nâng cấp các mô hình hệ thống con riêng lẻ (thân xe Chapter 5, hệ thống treo Chapter 6, lốp Chapter 7, hệ truyền lực Chapter 8, và các thành phần lực Chapter 9) thành một **Mô hình Xe Nguyên chiếc Không gian 3D** hoàn chỉnh. Xe được lý tưởng hóa thành một hệ nhiều vật (**Multibody System — MBS**) phức tạp gồm các vật cứng, khớp nối lý tưởng và các phần tử lực chủ động, kết hợp với các hệ thống điều khiển điện tử mechatronics hiện đại.

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Nắm vững phương pháp luận mô hình hóa hệ nhiều vật (MBS) cho xe nguyên chiếc không gian 3D theo cấu trúc phân mô-đun (**Modular Framework**).
- **CLO2**: Phân tích và so sánh số bậc tự do (DoF), số vật cứng (Bodies) và cấu trúc vòng kín (Kinematic Loops) của 3 hệ truyền động tiêu chuẩn: Cầu sau chủ động (**RWD — BMW 5-Series E60**), Cầu trước chủ động (**FWD — VW Golf VI**), và Dẫn động 4 bánh (**4WD/AWD — Audi A5 8T**).
- **CLO3**: Sử dụng công cụ toán học vi phân động học (**Kinematic Differentials**) để thiết lập hệ phương trình chuyển động 3D ở dạng ma trận tối thiểu $\mathbf{M}(\mathbf{q})\ddot{\mathbf{q}} + \mathbf{b}(\mathbf{q},\dot{\mathbf{q}}) = \mathbf{Q}$ và phân tích ma trận khối lượng suy rộng $\mathbf{M}$.
- **CLO4**: Phân tích dòng tính toán giải động học/động lực học trong phần mềm mô phỏng chuyên dụng **`FASIM_C++`** và ứng dụng trong phát triển hệ thống cân bằng điện tử ESP, ABS, ASR.
- **CLO5**: Lựa chọn và đánh giá các phương pháp tích số (**Heun 1-step** cho HiL thời gian thực, **Adams multi-step**, **LSODAR** cho hệ phương trình vi phân cứng *stiff ODEs*) và xử lý sự kiện ngắt thời gian gián đoạn (**Event handling**).

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Kiến trúc Mô hình Xe Nguyên chiếc 3D & Phân Mô-đun (Modular Framework)

Mô hình xe nguyên chiếc được xây dựng theo phương pháp **Phân mô-đun (Modularization)**, cho phép tách biệt các hệ thống cơ khí và phi cơ khí để dễ dàng ghép nối và thay thế:

```text
                     MÔ HÌNH PHÂN MÔ-ĐUN XE NGUYÊN CHIẾC 3D
                     =======================================

     ┌───────────────────────────────────────────────────────────────────┐
     │                      CÁC MÔ-ĐUN CƠ KHÍ (MBS)                      │
     │  ┌──────────────┐   ┌──────────────────┐   ┌───────────────────┐  │
     │  │ Chassis/Body │   │ Front Suspension │   │  Rear Suspension  │  │
     │  │   (6 DoF)    │   │  (MacPherson /   │   │  (Integral-IV /   │  │
     │  │              │   │   5-Link)        │   │  Trapezoidal)     │  │
     │  └──────┬───────┘   └────────┬─────────┘   └─────────┬─────────┘  │
     │         │                    │                       │            │
     │         └────────────────────┼───────────────────────┘            │
     │                              ▼                                    │
     │                     ┌──────────────────┐                          │
     │                     │ Drivetrain/Wheels│                          │
     │                     └────────┬─────────┘                          │
     └──────────────────────────────┼────────────────────────────────────┘
                                    │
                                    ▼
     ┌───────────────────────────────────────────────────────────────────┐
     │                    CÁC MÔ-ĐUN PHI CƠ KHÍ                          │
     │  ┌──────────────┐   ┌──────────────────┐   ┌───────────────────┐  │
     │  │ Brake Hydr.  │   │  Driver Model    │   │ Sensors/ECUs (ESP)│  │
     │  └──────────────┘   └──────────────────┘   └───────────────────┘  │
     └───────────────────────────────────────────────────────────────────┘
```

- **Thân xe (Chassis / Car Body)**: Được mô hình hóa thành 1 vật cứng có khối lượng và tensor quán tính không gian đầy đủ (6 DoF so với hệ quán tính $K_E$).
- **Gối đỡ động cơ (Engine Bracket)**: Có 2 DoF (nhún $s_M$ và xoay roll $\varphi_M$) ở xe BMW 5-Series / VW Golf VI hoặc 3 DoF ở Audi A5.
- **Hệ thống treo & Bánh xe**: Các moay-ơ bánh xe (**wheel carriers**) liên kết với thân xe qua các đòn treo và khớp nối tạo thành các vòng kín động học (**closed kinematic loops**).

---

### 2.2. Phân tích Số Bậc Tự Do (DoF) & Topology 3 Dạng Xe Tiêu Biểu

#### a. Bảng So sánh Động học 3 Dạng Cấu hình Xe (Tables 12.1, 12.2, 12.3)

| Thành phần Xe (Vehicle Component) | BMW 5-Series E60 (RWD) | VW Golf VI (FWD) | Audi A5 8T (4WD/AWD) |
| :--- | :--- | :--- | :--- |
| **Chassis (Thân xe)** | 6 DoF · 1 Body · 0 Loops | 6 DoF · 1 Body · 0 Loops | 6 DoF · 1 Body · 0 Loops |
| **Front Suspension (Treo trước)** | MacPherson (dissolved wishbone): $2 \times 1 + 1$ DoF · 11 Bodies · $2 \times 3$ Loops | MacPherson (elastic hinge): $2 \times 1 + 1$ DoF · 13 Bodies · $2 \times 2$ Loops | Five-Link (5 liên kết): $2 \times 1 + 1$ DoF · 13 Bodies · $2 \times 4$ Loops |
| **Rear Suspension (Treo sau)** | Integral-IV (multilink): $2 \times 1$ DoF · 14 Bodies · $2 \times 4$ Loops | Four-Link (4 liên kết): $2 \times 1$ DoF · 10 Bodies · $2 \times 3$ Loops | Trapezoidal-Link: $2 \times 1$ DoF · 14 Bodies · $2 \times 4$ Loops |
| **Engine Bracket (Gối động cơ)** | 2 DoF · 1 Body · 0 Loops | 2 DoF · 1 Body · 0 Loops | 3 DoF · 1 Body · 0 Loops |
| **Drivetrain (Hệ truyền lực)** | 6 DoF · 12 Bodies · 3 Loops | 5 DoF · 15 Bodies · 2 Loops | 7 DoF · 20 Bodies · 4 Loops |
| **TỔNG NGUYÊN CHIẾC (TOTAL)** | **19 DoF · 41 Bodies · 17 Loops** | **18 (20) DoF · 40 Bodies · 12 (14) Loops** | **21 DoF · 49 Bodies · 20 Loops** |

#### b. Phân tích Chi tiết Công thức Grübler cho các Hệ thống Treo
- **BMW 5-Series MacPherson trước (Hình 12.4)**:
  $$f = 6n_B - \sum_{i=1}^{n_G}(6 - f_{G_i}) = 6 \cdot 6 - [7(6-3) + 2(6-1)] = 36 - 31 = 5 \quad (1\text{ spring} + 1\text{ steering} + 3\text{ isolated DoF})$$
- **BMW 5-Series Integral-IV sau (Hình 12.8)**:
  $$f = 6 \cdot 7 - [9(6-3) + 1(6-1) + 1(6-1)] = 42 - 37 = 5 \quad (1\text{ deflection} + 4\text{ isolated DoF})$$
- **Audi A5 Five-Link trước (Hình 12.27)**:
  $$f = 6 \cdot 7 - [10(6-3) + 1(6-1)] = 42 - 35 = 7 \quad (1\text{ spring} + 1\text{ steering} + 5\text{ isolated DoF})$$

---

### 2.3. Hệ Phương trình Chuyển động 3D Tổng quát (Equations of Motion)

#### a. Dạng Nguyên lý d'Alembert — Lagrange (Eq. 12.3)
Phương trình chuyển động của hệ xe nguyên chiếc gồm $n_B$ vật cứng có khối lượng được thiết lập theo Nguyên lý d'Alembert dạng Lagrange:
$$\sum_{i=1}^{n_B} \left[ (m_i \ddot{\mathbf{r}}_{S_i} - \mathbf{F}_i)^T \delta\mathbf{r}_{S_i} + (\boldsymbol{\Theta}_{S_i}\dot{\boldsymbol{\omega}}_i + \boldsymbol{\omega}_i \times \boldsymbol{\Theta}_{S_i}\boldsymbol{\omega}_i - \mathbf{T}_{S_i})^T \delta\boldsymbol{\varphi}_i \right] = 0 \quad (12.3)$$

#### b. Dạng Ma trận Tối thiểu (Minimal Matrix Form — Eq. 12.4)
Thông qua thuật toán Vi phân Động học (**Kinematic Differentials**) của Kecskeméthy & Hiller, hệ phương trình được thu gọn về dạng ma trận tọa độ suy rộng tối thiểu $\mathbf{q}$ kích thước $[f \times 1]$:
$$\mathbf{M}(\mathbf{q}) \ddot{\mathbf{q}} + \mathbf{b}(\mathbf{q}, \dot{\mathbf{q}}) = \mathbf{Q}(\mathbf{q}, \dot{\mathbf{q}}, t) \quad (12.4)$$

Các thành phần ma trận được tính toán tường minh:
- **Ma trận Khối lượng Suy rộng ($\mathbf{M}$)**:
  $$M_{j,k} = \sum_{i=1}^{n_B} \left[ m_i \tilde{\mathbf{r}}_{S_i}^{(j)} \cdot \tilde{\mathbf{r}}_{S_i}^{(k)} + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot (\boldsymbol{\Theta}_{S_i} \tilde{\boldsymbol{\omega}}_i^{(k)}) \right] \quad (12.5,\; 12.8)$$
- **Vector Lực Quán tính Quay / Coriolis ($\mathbf{b}$)**:
  $$b_j = \sum_{i=1}^{n_B} \left[ m_i \tilde{\mathbf{r}}_{S_i}^{(j)} \cdot \tilde{\ddot{\mathbf{r}}}_{S_i} + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot (\boldsymbol{\Theta}_{S_i} \tilde{\dot{\boldsymbol{\omega}}}_i + \boldsymbol{\omega}_i \times \boldsymbol{\Theta}_{S_i}\boldsymbol{\omega}_i) \right] \quad (12.6,\; 12.9)$$
- **Vector Lực Chủ động Suy rộng ($\mathbf{Q}$)**:
  $$Q_j = \sum_{i=1}^{n_B} \left[ \tilde{\mathbf{r}}_{S_i}^{(j)} \cdot \mathbf{F}_i + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot \mathbf{T}_i \right] \quad (12.7,\; 12.10)$$
- *Trong đó các vi phân động học được định nghĩa*:
  $$\tilde{\mathbf{r}}_{S_i}^{(j)} = \frac{\partial \mathbf{r}_{S_i}}{\partial q_j}, \qquad \tilde{\boldsymbol{\omega}}_i^{(j)} = \frac{\partial \boldsymbol{\omega}_i}{\partial \dot{q}_j} \quad (12.11,\; 12.12)$$

#### c. Cấu trúc Ma trận Khối lượng & Triệt tiêu Phép tính 0 (Zero-Operations Avoidance)
Ma trận khối lượng $\mathbf{M}$ có tính chất **đối xứng** (chỉ cần tính nửa tam giác trên). Nhờ sự hủy ghép nối động học (**kinematic decoupling**) giữa một số hệ thống con, ma trận chứa nhiều khối thưa (**sparse coupling blocks**). Việc loại bỏ các phép nhân với số 0 (**zero-operations avoidance**) giúp giảm thiểu tối đa chi phí tính toán số.

---

### 2.4. Công cụ Mô phỏng `FASIM_C++`, Tích hợp Thời gian Thực (HiL) & Thuật toán Tích số

#### a. Môi trường Mô phỏng `FASIM_C++` & Lịch sử Phát triển
- **`FASIM_C++`** là phần mềm mô phỏng động lực học xe 3D do Đại học Duisburg hợp tác với Robert Bosch GmbH phát triển (1990–1995).
- Phần mềm đóng vai trò lịch sử trong việc phát triển hệ thống cân bằng điện tử thương mại đầu tiên (**ESP**) cho dòng xe **Mercedes-Benz S-Class (W140)** của Daimler-Benz AG.

```text
                LUỒNG TÍNH TOÁN VÀ TÍCH HỢP TRONG FASIM_C++
                ===========================================

       Vector Tọa độ Suy rộng q
                 │
                 ▼ (Từ Gốc đến Ngọn - Root to Leaves)
  ┌─────────────────────────────────────────────────────────────┐
  │ 1. ĐỘNG HỌC MBS: Chassis ──► Axles ──► Drivetrain ──► Wheels │
  └──────────────┬──────────────────────────────────────────────┘
                 │ (Vị trí, Vận tốc, Vi phân Động học)
                 ▼
  ┌─────────────────────────────────────────────────────────────┐
  │ 2. CÁC MÔ-ĐUN PHI CƠ KHÍ: Driver ──► Engine ──► Hydraulics  │
  └──────────────┬──────────────────────────────────────────────┘
                 │ (Lực và Mô-men Tác dụng)
                 ▼ (Theo Chiều Nối Tiếp Ngược)
  ┌─────────────────────────────────────────────────────────────┐
  │ 3. ĐỘNG LỰC HỌC MBS: Thiết lập Ma trận M, Vector b, Vector Q │
  └──────────────┬──────────────────────────────────────────────┘
                 │
                 ▼
  ┌─────────────────────────────────────────────────────────────┐
  │ 4. KHUNG MÔ PHỎNG: Dạng Vector Trạng thái x_dot = f(x, t)    │
  └──────────────┬──────────────────────────────────────────────┘
                 │
                 ▼ (Thuật toán Heun / Adams / LSODAR)
  ┌─────────────────────────────────────────────────────────────┐
  │ 5. TÍCH SỐ VÀ CẬP NHẬT TỌA ĐỘ SUY RỘNG CHO BƯỚC THỜI GIAN KẾ│
  └─────────────────────────────────────────────────────────────┘
```

#### b. Các Thuật toán Tích số (Numerical Integrators — Sect. 12.2.4)
- **Phương pháp Heun (Explicit 1-Step Method)**: Thuật toán hiển đơn bước với chi phí tính toán thấp, đáp ứng tính năng thời gian thực (**Real-Time capability**) phục vụ mô phỏng Phần cứng trong vòng lặp (**Hardware-in-the-Loop — HiL**).
- **Phương pháp Adams (Predictor-Corrector Multi-Step Method)**: Thuật toán đa bước dự đoán–hiệu chỉnh cho độ chính xác cao.
- **Phương pháp LSODAR (Automatic Switching Integrator)**: Tự động chuyển đổi giữa phương pháp hiển **Adams** (cho phương trình thường) và phương pháp ẩn **BDF** (*Backward Differentiation Formula*, cho hệ phương trình vi phân cứng **stiff ODEs** xuất hiện khi các thành phần mechatronics có tần số riêng rất lệch nhau).

#### c. Xử lý Sự kiện (Event Handling) & Thời gian Gián đoạn
Bộ điều khiển tích số (**Integrator stepsize control**) liên tục theo dõi các sự kiện thời gian (**time events**), sự kiện bước (**step events**) và sự kiện trạng thái (**state events**). Khi xuất hiện sự kiện ngắt (như phanh tràn dốc *overrun brake* hoặc va đập *impact*), bộ tích số điều chỉnh số DoF, tái khởi tạo (**re-initialization**) và khởi động lại bước tích số.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **Complete Vehicle Model** | Mô hình xe nguyên chiếc | Mô hình MBS 3D tích hợp toàn bộ các hệ thống con cơ khí và điều khiển mechatronics. |
| **Modular Framework** | Khung cấu trúc phân mô-đun | Phương pháp thiết kế mô hình cho phép tách biệt và dễ dàng thay thế các mô-đun hệ thống con. |
| **Kinematic Decoupling** | Sự hủy ghép nối động học | Hiện tượng chuyển vị của tọa độ suy rộng ở hệ thống con này không ảnh hưởng đến hệ thống khác. |
| **Kinematic Differentials** | Vi phân động học | Đạo hàm riêng của vị trí và vận tốc theo tọa độ suy rộng ($\tilde{\mathbf{r}}^{(j)}, \tilde{\boldsymbol{\omega}}^{(j)}$). |
| **Sparse Mass Matrix** | Ma trận khối lượng thưa | Ma trận khối lượng suy rộng chứa nhiều khối phần tử bằng 0 do hủy ghép nối động học. |
| **Zero-Operations Avoidance** | Bỏ qua phép tính với số 0 | Thuật toán tối ưu hóa mã nguồn triệt tiêu các phép nhân/cộng với số 0 để tăng tốc mô phỏng. |
| **`FASIM_C++`** | Phần mềm mô phỏng FASIM | Môi trường mô phỏng động lực học xe 3D phát triển cho dự án ESP thương mại đầu tiên. |
| **Hardware-in-the-Loop (HiL)** | Mô phỏng Phần cứng trong Vòng lặp | Phương pháp kiểm thử ECU thực tế kết nối với mô hình xe ảo chạy thời gian thực. |
| **Stiff Differential Equations** | Hệ phương trình vi phân cứng | Hệ ODEs chứa các thành phần có tần số riêng chênh lệch rất lớn (như cơ khí và thủy lực). |
| **LSODAR Integrator** | Bộ tích số LSODAR | Thuật toán tích số tự động chuyển đổi giữa Adams (hiển) và BDF (ẩn) để giải hệ stiff ODEs. |
| **State Event / Time Event** | Sự kiện trạng thái / thời gian | Điểm gián đoạn trong mô phỏng kích hoạt sự thay đổi cấu trúc hoặc tái khởi tạo bộ tích số. |
| **Integral-IV Suspension** | Treo Integral-IV | Hệ thống treo sau đa liên kết cao cấp trang bị trên dòng xe BMW 5-Series (E60). |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Nhầm lẫn Số Bậc Tự Do (DoF) Xe Nguyên chiếc và Tổng DoF Các Hệ thống Con**
  - *Sai lầm*: Cộng trực tiếp số DoF độc lập của từng hệ thống treo riêng lẻ để ra tổng DoF xe nguyên chiếc.
  - *Sự thật chuẩn slide*: Khi ghép nối lên xe nguyên chiếc, các hệ thống treo được liên kết qua thanh cùm lái (**steering rack**) và thanh cân bằng. Ví dụ ở BMW 5-Series (Table 12.1), hai treo trước có chung 1 DoF dẫn hướng lái ($2 \times 1 + 1 = 3\text{ DoF}$), tổng DoF xe là **19 DoF**.
- **Bẫy 2: Tính Chất Khả Nghịch và Cấu trúc Ma trận Khối lượng Suy rộng $\mathbf{M}(\mathbf{q})$**
  - *Sai lầm*: Cho rằng ma trận khối lượng suy rộng $\mathbf{M}(\mathbf{q})$ trong Eq. (12.4) là ma trận chéo (**diagonal matrix**).
  - *Sự thật chuẩn slide*: Ma trận $\mathbf{M}(\mathbf{q})$ là ma trận **đối xứng** chứa các khối ngoài đường chéo (**off-diagonal blocks**) biểu diễn sự ghép nối quán tính (**inertia coupling**) giữa thân xe, các cầu và bánh xe.
- **Bẫy 3: Phạm vi Sử dụng Phương pháp Tích số Hiển đơn bước Heun**
  - *Sai lầm*: Cho rằng thuật toán Heun là lựa chọn tối ưu cho mọi bài toán mô phỏng chuyển động ngặt như phanh chết hay lật xe (**rollover**).
  - *Sự thật chuẩn slide*: Thuật toán Heun có ưu điểm chạy rất nhanh và đạt tính năng thời gian thực cho HiL, nhưng **độ chính xác không đủ (inadequate)** cho các kịch bản động lực học ngặt như lật xe hay bó cứng phanh; các kịch bản này bắt buộc phải dùng **LSODAR** hoặc **Adams**.
- **Bẫy 4: Bản chất của Khớp Nối Gối Động cơ (Engine Bracket) trong Mô hình MBS**
  - *Sai lầm*: Coi khối động cơ được gắn cứng hoàn toàn (0 DoF) vào thân xe (chassis).
  - *Sự thật chuẩn slide*: Trong các mô hình xe 3D thực tế (Tables 12.1, 12.2, 12.3), gối đỡ động cơ được mô hình hóa có **2 DoF** (nhún $s_M$ và roll $\varphi_M$) ở BMW 5-Series / VW Golf VI và **3 DoF** ở Audi A5 để mô phỏng dập tắt dao động lắc động cơ.
- **Bẫy 5: Luồng Tính toán Động học và Động lực học trong `FASIM_C++`**
  - *Sai lầm*: Nghĩ rằng `FASIM_C++` tính toán lực động lực học trước rồi mới tính toán động học vị trí/vận tốc.
  - *Sự thật chuẩn slide*: Slide 12.2.1 chỉ rõ luồng tính toán: (1) Tính Động học MBS từ Gốc đến Ngọn (`Chassis → Axles → Drivetrain → Wheels`), (2) Tính các mô-đun phi cơ khí (`Driver, Engine, Hydraulics`), (3) Tính Động lực học MBS theo chiều ngược lại để lập ma trận $\mathbf{M}$ và vector $\mathbf{b}, \mathbf{Q}$.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** According to Table 12.1 in Chapter 12, what is the total number of Degrees of Freedom (DoF), rigid bodies, and kinematic loops specified for the complete multibody model of the REAR-WHEEL DRIVE BMW 5-Series (E60)?  
A. 14 DoF, 9 Bodies, and 4 Loops  
B. 19 DoF, 41 Bodies, and 17 Loops  
C. 21 DoF, 49 Bodies, and 20 Loops  
D. 18 DoF, 40 Bodies, and 12 Loops

- **Correct Answer:** **B**
- **Explanation:** Slide 12.1.1 (Table 12.1, p. 70) explicitly collects the kinematic structure of the BMW 5-series (E60): Chassis (6 DoF), Front suspension (3 DoF), Rear suspension (2 DoF), Engine bracket (2 DoF), Drivetrain (6 DoF), resulting in a total of 19 DoF, 41 Bodies, and 17 Loops.

---

**Question 2:** Historical vehicle dynamics simulation software `FASIM_C++`, developed by the University of Duisburg and Robert Bosch GmbH, played a crucial role in developing which first production safety system for the Mercedes-Benz S-Class (W140)?  
A. Passive Airbag Inflation Control  
B. Electronic Stability Program (ESP)  
C. Continuous Damping Control (CDC)  
D. Electric Power Steering (EPS)

- **Correct Answer:** **B**
- **Explanation:** Slide 12.2 (p. 203) highlights that `FASIM_C++` was developed between 1990 and 1995 and played a key role in the first series production ESP development for the Mercedes-Benz S-Class (W140).

---

**Question 3:** In the minimal matrix equation of motion $\mathbf{M}(\mathbf{q}) \ddot{\mathbf{q}} + \mathbf{b}(\mathbf{q}, \dot{\mathbf{q}}) = \mathbf{Q}(\mathbf{q}, \dot{\mathbf{q}}, t)$ derived using D'Alembert's principle in Lagrange version, how are the elements $M_{j,k}$ of the generalized mass matrix computed?  
A. $M_{j,k} = \sum_{i=1}^{n_B} \left[ m_i \tilde{\mathbf{r}}_{S_i}^{(j)} \cdot \tilde{\mathbf{r}}_{S_i}^{(k)} + \tilde{\boldsymbol{\omega}}_i^{(j)} \cdot (\boldsymbol{\Theta}_{S_i} \tilde{\boldsymbol{\omega}}_i^{(k)}) \right]$  
B. $M_{j,k} = \text{diag}(m_1, m_2, \dots, m_{n_B})$  
C. $M_{j,k} = \sum_{i=1}^{n_B} \left[ \mathbf{F}_i \cdot \delta \mathbf{r}_{S_i} + \mathbf{T}_i \cdot \delta \boldsymbol{\varphi}_i \right]$  
D. $M_{j,k} = \mathbf{J}^T \mathbf{M}_{rigid} \mathbf{J}^{-1}$

- **Correct Answer:** **A**
- **Explanation:** Slide 12.2.3 (Eq. 12.5 / 12.8, p. 285, 288) presents the analytical formula for $M_{j,k}$ using kinematic translational differentials $\tilde{\mathbf{r}}_{S_i}^{(j)}$ and rotational differentials $\tilde{\boldsymbol{\omega}}_i^{(j)}$.

---

**Question 4:** Why is the explicit single-step HEUN integration method specifically advantageous for Hardware-in-the-Loop (HiL) simulation setups?  
A. Because it automatically solves stiff differential equations without stepsize control.  
B. Because it possesses real-time capability by calculating values using only current time-instant data.  
C. Because it completely eliminates the need for calculating kinematic differentials.  
D. Because it guarantees 100% precision during extreme vehicle rollover maneuvers.

- **Correct Answer:** **B**
- **Explanation:** Slide 12.2.4 (p. 303) states that the great advantage of Heun's explicit one-step approach is its real-time capability, required for Hardware-in-the-Loop (HiL) simulations, as it only uses current time-instant values.

---

**Question 5:** When simulating mechatronic vehicle models containing components with vastly different eigenfrequencies (such as mechanical links and fast hydraulic brake lines), what numerical integration approach does `FASIM_C++` employ to handle the resulting STIFF differential equations?  
A. Euler forward explicit integration with fixed step size.  
B. LSODAR integrator, which automatically switches between explicit Adams and implicit BDF methods.  
C. Runge-Kutta 2nd-order non-adaptive method.  
D. Direct Fourier series transformation.

- **Correct Answer:** **B**
- **Explanation:** Slide 12.2.4 & Conclusions (p. 186, 296, 328) explain that mechatronic systems produce stiff differential equations, requiring robust integrators such as LSODAR, which dynamically switches between explicit Adams and implicit BDF methods.
