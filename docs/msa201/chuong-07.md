# MSA201 — Chương 7: Modeling of the Road - Tire - Contact (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `08 - Session_25_26_27 - Chapter7_Modeling of the Road - Tired - Contact.pptx` (NotebookLM — Targeted Source `(1)`)  
> **Trạng thái:** ✅ Mentor Audited (đã chuẩn hóa bảng Markdown, công thức trượt, Pacejka Magic Formula, HSRI & PT1 phi trạm)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
Lốp xe (**Tire**) đóng vai trò là giao diện điều khiển trung tâm duy nhất (**primary control interface**) giữa phương tiện và mặt đường. Mọi lực tác động để thay đổi trạng thái chuyển động của xe (tăng tốc, phanh, quay vòng) đều phải truyền qua vùng tiếp xúc nhỏ bé giữa lốp và đường (**tire contact patch**). Chương 7 thiết lập quy tắc hình học tiếp xúc, phân tích các cơ chế ma sát vật lý trạm và phi trạm, cũng như xây dựng các mô hình toán học (như **Magic Formula** của Pacejka) và mô hình vật lý (như **HSRI**) phục vụ mô phỏng số hệ nhiều vật (MBS).

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Phân tích cấu trúc 4 thành phần cơ khí cốt lõi của lốp hướng kính (**Radial tire**): Ta-lông (**Tread**), Thân lốp (**Carcass**), Đai lốp (**Belt**), và Tanh lốp (**Bead rings**).
- **CLO2**: Nắm vững quy trình 3 bước tích hợp lực lốp vào hệ nhiều vật MBS: Xác định vị trí/vận tốc điểm tiếp xúc $\to$ Tính toán biến trượt động học $\to$ Tính lực/mô-men qua mô hình lốp.
- **CLO3**: Định nghĩa chuẩn xác các biến trượt động học: Độ trượt dọc ($s_{A,B}$), Góc trượt ngang ($\alpha$), và Độ nghiêng bánh xe ($\gamma$).
- **CLO4**: Phân tích đặc tính lực dừng: Sức cản lăn ($F_R$), hai cơ chế ma sát (**Adhesion** và **Hysteresis**), tính chất phi tuyến suy giảm khi tải lớn (**Degressive behavior**), và giới hạn bám Vòng tròn Kamm (**Kamm's Circle**).
- **CLO5**: Xây dựng ma trận tham số $B, C, D, E$ của mô hình **Magic Formula (Pacejka)** cho trượt đơn và trượt kết hợp (**Superimposed slip**).
- **CLO6**: Mô hình hóa hành vi lốp phi trạm (**Instationary tire behavior**) bằng quán tính bậc nhất (PT1 system) với hằng số thời gian $T_x, T_y$ và chiều dài thư giãn (**Inlet length**).

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Cấu trúc Lốp & Quy trình Tích hợp Động lực học (Tire Construction & MBS Integration)

#### a. Cấu tạo Lốp Hướng kính (Radial Tire Construction — Fig. 7.1)
Cấu trúc lốp xe gồm 4 thành phần cơ khí chính:
1. **Tread (1 — Ta-lông lốp)**: Làm bằng cao su chứa các rãnh và hoa lốp, tiếp xúc trực tiếp với mặt đường.
2. **Carcass (2 — Thân lốp / Khung lốp)**: Gồm các lớp sợi (nylon, rayon, tơ nhân tạo) bọc cao su chạy hướng kính từ tanh lốp bên này sang tanh lốp bên kia, kết hợp áp suất khí nén tạo nên độ bền chịu lực cho lốp.
3. **Belt (3 — Đai lốp)**: Lớp hợp kim thép bao quanh bên ngoài carcass ngay dưới tread, giữ vững độ cứng cho mặt chạy.
4. **Bead rings (4 — Tanh lốp)**: Các vòng thép định hình đảm bảo lốp bám chặt và kín khí trên vành bánh xe (rim).

#### b. Quy trình 3 bước Tích hợp Lực Lốp trong Mô phỏng MBS (Section 7.2)
Toàn bộ quá trình tính lực lốp trong mô hình hệ nhiều vật tuân theo 3 bước nối tiếp:
1. **Kinematic Contact Point**: Xác định vị trí điểm tiếp xúc $A$ và vận tốc từ chuyển động động học của bánh xe.
2. **Kinematic Tire Model**: Tính toán các biến trượt dọc ($s_{A,B}$), trượt ngang ($\alpha$), và trượt xoay từ trạng thái chuyển động và dữ liệu mặt đường.
3. **Physical / Mathematical Tire Model**: Nhập các biến trượt vào mô hình toán học/vật lý để tính lực ($F_x, F_y, F_z$) và mô-men ($M_x, M_y, M_z$).

---

### 2.2. Động học Tiếp xúc & Các Biến Trượt Động học (Contact Kinematics & Slip Variables)

#### a. Khung Tọa độ 3 Chân (Wheel Tripod) & 6 Biến Vận tốc Vùng Tiếp xúc
Hệ quy chiếu gắn tại tâm bánh xe $R$ thiết lập khung tọa độ 3 chân $\{R; \mathbf{n}_R, \mathbf{n}_L, \mathbf{n}_{RA}\}$. Chuyển động của mặt tiếp xúc được mô tả bởi 6 biến vận tốc chính: $v_L$ (vận tốc dọc), $v_Q$ (vận tốc ngang), $\omega_S$ (vận tốc góc quay đứng), $\dot{\gamma}$ (tốc độ thay đổi góc camber), $\dot{R}$ (tốc độ biến dạng bán kính), và $\dot{\chi}_n$ (tốc độ quay tương đối).

#### b. Công thức Tính các Biến Trượt (Slip Variables)
- **Longitudinal Slip ($s_{A,B}$ — Độ trượt dọc)**:
  $$s_{A,B} = \frac{|v_L - \dot{\rho} r_{dyn}|}{\max(v_L, |\dot{\rho} r_{dyn}|)} \quad (7.70)$$
  *Trong đó*: $v_L$ là vận tốc tịnh tiến dọc của điểm tiếp xúc; $\dot{\rho}$ là vận tốc góc quay của bánh xe; $r_{dyn}$ là bán kính động học của lốp.
- **Lateral Slip ($\tan\alpha$ — Độ trượt ngang / Góc trượt $\alpha$)**:
  $$\tan\alpha = \frac{v_Q}{v_L} \quad (7.71)$$
  Ở điều kiện vận hành thông thường (góc trượt $\alpha < 12^\circ$), ta có xấp xỉ $\tan\alpha \approx \alpha$.

---

### 2.3. Phân tách Lực Trạm & Các Cơ chế Ma sát (Stationary Contact Forces)

#### a. Phân tách Lực tại Vết Bám Lốp (Table 7.1 & Fig. 7.2)
Hệ lực tiếp xúc giữa lốp và đường được phân tách thành 3 thành phần vuông góc:
- **Longitudinal force ($F_x$)**: Lực dọc / Lực chu vi (lực phanh hoặc lực kéo).
- **Lateral force ($F_y$)**: Lực ngang / Lực bên (lực quay vòng).
- **Vertical force ($F_z$)**: Lực pháp tuyến / Phản lực thẳng đứng từ mặt đường.

#### b. Sức Cản Lăn (Rolling Resistance $F_R$ — Section 7.3.2)
Do đặc tính giảm chấn của cao su (rubber damping), áp suất bề mặt tiếp xúc bị dồn về phía trước theo chiều lăn. Điểm đặt phản lực $F_z$ bị lệch về phía trước một khoảng $e$. Cân bằng mô-men quanh tâm bánh xe khi lăn đều:
$$F_x r_{stat} - F_z e = 0 \implies F_R = F_x = \frac{e}{r_{stat}} F_z \quad (7.3.2)$$

#### c. Hai Cơ chế Ma sát Truyền Lực Dọc (Adhesion vs. Hysteresis Friction — Fig. 7.6)
Sự truyền lực $F_x$ phụ thuộc vào 2 hiệu ứng vật lý:
- **Traction / Adhesion ($F_A$)**: Do lực liên kết phân tử giữa cao su và mặt đường. Rất mạnh trên đường khô nhưng giảm mạnh khi đường ướt.
- **Hysteresis Friction ($F_H$)**: Do tính chất dẻo-đàn hồi của cao su bị biến dạng khớp vào các nhấp nhô của mặt đường ("positive locking"). Cơ chế này ít bị ảnh hưởng bởi nước mưa.

#### d. Tính chất Suy giảm Tải trọng (Degressive Behavior under High Loads — Eq. 7.42)
Khi tải trọng thẳng đứng $F_z$ vượt quá tải trọng thiết kế $F_{z,B}$, tiềm năng lực ngang/dọc không tăng tuyến tính mà có tính chất suy giảm (**degressive**) do hệ số ma sát cao su giảm ở áp suất cao. Lực pháp tuyến hiệu dụng được điều chỉnh:
$$F_{z,eff} = F_z \left( 1 - e_z \left(\frac{F_z}{F_{z,B}}\right)^2 \right) \quad (7.42)$$

#### e. Giới hạn Ma sát & Vòng tròn Kamm (Kamm's Circle — Fig. 7.9)
Tổng hợp lực dọc $F_x$ và lực ngang $F_y$ bị giới hạn bởi khả năng bám tối đa của lốp:
$$\sqrt{F_x^2 + F_y^2} \le \mu_{max} F_z \quad (7.45)$$

```text
                       SƠ ĐỒ VÒNG TRÒN KAMM (KAMM'S CIRCLE)
                       ====================================

                           Lực Dọc Fx (Braking / Traction)
                                       ▲
                                       │       / * * * * \
                                       │     /   *     *   \  Vùng Giới Hạn Bám
                                       │    /    *  Fx *    \  (μ_max * Fz)
                                       │   |     *  │  *     |
                         ──────────────┼───┼─────┼──┼──*─────┼──────────────► Lực Ngang Fy
                                       │   |     │ /   *     |  (Cornering)
                                       │    \    │/    *    /
                                       │     \   O─────*──► Fy
                                       │       \ * * * * /
                                       │
                                    Bán kính = μ_max * Fz
```
*Ý nghĩa*: Việc tăng lực phanh/kéo ($F_x$) sẽ làm giảm trực tiếp khả năng chịu lực ngang ($F_y$) tối đa của lốp và ngược lại.

---

### 2.4. Mô hình Lốp Thực nghiệm Magic Formula (Pacejka Tire Model)

Mô hình **Magic Formula** do Hans B. Pacejka phát triển là công cụ toán học phổ biến nhất để mô tả quan hệ vào-ra trạm của lốp.

#### a. Công thức Tổng quát (Eqs. 7.72 – 7.74)
$$y(x) = D \sin\left(C \arctan\left(Bx - E(Bx - \arctan Bx)\right)\right) \quad (7.72)$$
$$Y(X) = y(x) + S_v, \quad x = X + S_h \quad (7.73,\; 7.74)$$
*Trong đó*: $X$ là biến đầu vào (độ trượt $s$ hoặc góc trượt $\alpha$); $Y$ là biến đầu ra (lực $F_x, F_y$ hoặc mô-men tự hồi $M_z$); $S_h, S_v$ lần lượt là độ dịch chuyển ngang và đứng của đường cong.

#### b. Ý nghĩa Vật lý của 4 Tham số Cốt lõi (Magic Formula Parameters)
- **$B$ (Stiffness Factor — Hệ số độ cứng)**: Quyết định độ dốc của đường cong tại gốc tọa độ.
- **$C$ (Shape Factor — Hệ số hình dạng)**: Định hình dạng tổng thể và phạm vi của hàm sin.
- **$D$ (Peak Value — Giá trị đỉnh)**: Biểu diễn lực hoặc mô-men cực đại ($F_{max}$ hoặc $M_{z,max}$).
- **$E$ (Curvature Factor — Hệ số độ cong)**: Điều chỉnh độ cong và co giãn của đồ thị gần vị trí đỉnh.
- **Tích $B \cdot C \cdot D$**: Đại diện cho **độ cứng trượt ban đầu** (longitudinal/cornering stiffness) tại vị trí trượt bằng 0 ($x = 0$).

```text
                     ĐỒ THỊ ĐẶC TÍNH LỐP PACEJKA MAGIC FORMULA
                     ==========================================

       Y (Force Fx, Fy)
          ▲
          │                          Đỉnh D (Peak Value)
          │                          ┌───────┐
          │                         ╱         ╲
          │   Độ dốc ban đầu       ╱           ╲   Vùng Trượt (Sliding Region)
          │   BCD = Stiffness     ╱             ───────────────
          │                      ╱
          │                     ╱
          │                    ╱
          o───────────────────┴───────────────────────────────► X (Slip s, α)
```

#### c. Trượt Kết hợp & Đường cong Suy giảm (Derating Curves — Section 7.4.5)
Khi phanh/tăng tốc đồng thời với quay vòng, mô hình Pacejka sử dụng các đường cong trọng số suy giảm (**weighting / derating curves $G_{ys}$**) để giảm lực ngang theo độ trượt dọc và ngược lại, đảm bảo không vượt quá giới hạn ma sát tổng hợp.

---

### 2.5. Mô hình Lốp Vật lý (HSRI) & Hành vi Lốp Phi trạm (Instationary Behavior)

#### a. Mô hình Lốp Vật lý HSRI (Section 7.4.6)
Khác với mô hình toán học thuần túy Pacejka, mô hình vật lý **HSRI** xấp xỉ diện tích tiếp xúc lốp thành hình thang chia 2 vùng riêng biệt:
- **Adhesion Region (Vùng bám)**: Nằm phía trước vết tiếp xúc, nơi các phần tử cao su bám chặt vào đường.
- **Sliding Region (Vùng trượt)**: Nằm phía sau vết tiếp xúc, xuất hiện khi lực vượt quá giới hạn bám ma sát.

Vận tốc trượt tổng hợp $v_G$ và hệ số bám $\mu$ được tính bởi:
$$v_G = v_P \sqrt{s_{A,B}^2 + \tan^2\alpha} \quad (7.79)$$
$$\mu = \mu_0 \left(1 - k_R \tanh(a v_G)^2\right) \quad (7.80)$$

#### b. Hành vi Lốp Phi trạm (Instationary / Transient Tire Behavior — Section 7.5)
Khi xe thực hiện các nghiệm pháp lái gấp (như phanh ABS hoặc đánh lái nhanh), lực lốp không đáp ứng tức thời mà có sự trễ thời gian do sự biến dạng đàn hồi của thân lốp. Hành vi phi trạm được mô hình hóa qua hệ quán tính bậc nhất (**PT1 system**):
$$T_x \frac{d F_x}{dt} + F_x = F_{x,stat} \quad (7.92)$$
$$T_y \frac{d F_y}{dt} + F_y = F_{y,stat} \quad (7.93)$$
*Trong đó*: $F_{x,stat}, F_{y,stat}$ là lực trạm tính từ mô hình Pacejka; $T_x, T_y$ là các hằng số thời gian phụ thuộc vào vận tốc xe $v_x$ và độ cứng trượt tĩnh $c_{s,stat}, c_{\alpha,stat}$:
$$T_x = \frac{c_{s,stat}}{c_{x,stat} v_x}, \quad T_y = \frac{c_{\alpha,stat}}{c_{y,stat} v_x} \quad (7.94)$$
*Khái niệm Inlet Length (Chiều dài thư giãn)*: Quãng đường lốp phải lăn để lực trễ thiết lập đạt $63\%$ giá trị trạm.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **Tire Contact Patch** | Vết tiếp xúc lốp | Diện tích tiếp xúc phẳng nhỏ giữa lốp cao su và mặt đường. |
| **Radial Tire** | Lốp hướng kính | Lốp có các lớp sợi khung carcass chạy vuông góc với chiều lăn bánh. |
| **Longitudinal Slip ($s_{A,B}$)** | Độ trượt dọc | Đại lượng động học mô tả tốc độ trượt tương đối khi phanh ($s_B$) hoặc kéo ($s_A$). |
| **Slip Angle ($\alpha$)** | Góc trượt ngang | Góc tạo bởi hướng chuyển động của tâm bánh xe và mặt phẳng bánh xe. |
| **Rolling Resistance ($F_R$)** | Sức cản lăn | Lực cản sinh ra do sự dồn áp suất bề mặt tiếp xúc về phía trước bởi tính giảm chấn cao su. |
| **Adhesion Friction** | Ma sát bám phân tử | Cơ chế ma sát do liên kết phân tử giữa cao su và đường, thống trị trên đường khô. |
| **Hysteresis Friction** | Ma sát trễ dẻo-đàn hồi | Cơ chế ma sát do cao su biến dạng ăn khớp vào nhấp nhô mặt đường, hiệu quả cả trên đường ướt. |
| **Kamm's Circle** | Vòng tròn Kamm | Vòng tròn giới hạn tổng lực ma sát ngang và dọc tối đa ($\sqrt{F_x^2 + F_y^2} \le \mu_{max} F_z$). |
| **Magic Formula (Pacejka)** | Công thức Kỳ diệu Pacejka | Mô hình toán học thực nghiệm sử dụng hàm sin/arctan để biểu diễn lực lốp trạm. |
| **Aligning Torque ($M_z$)** | Mô-men tự hồi | Mô-men xoay quanh trục đứng kéo bánh xe về thẳng lái, tạo bởi lực ngang và khoảng vút lốp. |
| **Degressive Load Effect** | Hiệu ứng suy giảm tải | Sự giảm hệ số ma sát bám khi lực pháp tuyến $F_z$ vượt quá tải trọng thiết kế. |
| **Instationary Behavior (PT1)** | Hành vi phi trạm | Trễ thời gian trong sự phát triển lực lốp khi chuyển động thay đổi nhanh, mô hình qua hệ PT1. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Nguyên nhân Vật lý Sinh ra Sức Cản Lăn ($F_R$)**
  - *Sai lầm*: Cho rằng sức cản lăn sinh ra do ma sát trượt giữa lốp và mặt đường.
  - *Sự thật chuẩn slide*: Sức cản lăn sinh ra do **tính chất giảm chấn đàn hồi của cao su (rubber damping)** làm dồn phân bố áp suất về phía trước, dẫn đến điểm đặt lực pháp tuyến $F_z$ bị dịch chuyển về phía trước một khoảng $e$.
- **Bẫy 2: Công thức Tính Mẫu số của Longitudinal Slip ($s_{A,B}$)**
  - *Sai lầm*: Dùng chung vận tốc xe $v_L$ làm mẫu số cho cả trường hợp phanh và trường hợp kéo.
  - *Sự thật chuẩn slide*: Công thức chuẩn (Eq. 7.70) dùng $\max(v_L, |\dot{\rho} r_{dyn}|)$ ở mẫu số để tránh hiện tượng chia cho 0 khi bánh xe bị khóa cứng hoặc quay trượt tại chỗ.
- **Bẫy 3: Ý nghĩa Vật lý của Tích $B \cdot C \cdot D$ trong Mô hình Pacejka**
  - *Sai lầm*: Coi $B \cdot C \cdot D$ là giá trị lực cực đại của lốp.
  - *Sự thật chuẩn slide*: Tham số $D$ mới là giá trị đỉnh cực đại (Peak value). Tích **$B \cdot C \cdot D$ đại diện cho độ cứng trượt ban đầu (Stiffness at zero slip)** tại vị trí gốc tọa độ $x = 0$.
- **Bẫy 4: Phạm vi Áp dụng của Mô hình Pacejka Nguyên bản**
  - *Sai lầm*: Sử dụng mô hình Pacejka tiêu chuẩn để tính toán lực lốp tức thời trong bài toán phanh ABS tần số cao mà không thêm điều chỉnh.
  - *Sự thật chuẩn slide*: Mô hình Pacejka gốc là mô hình **dừng / trạm (quasi-stationary model)**. Để tính toán nghiệm pháp lái nhanh hoặc phanh ABS, **bắt buộc phải ghép thêm phương trình vi phân trễ PT1** để mô tả hành vi phi trạm (**instationary behavior**).
- **Bẫy 5: Khả năng Chịu Lực Ngang khi Lốp bị Khóa Cứng (Phanh Chết)**
  - *Sai lầm*: Giả định bánh xe bị khóa cứng (độ trượt $s = 100\%$) vẫn duy trì được lực lái ngang $F_y$.
  - *Sự thật chuẩn slide*: Theo **Vòng tròn Kamm** và đường cong suy giảm (**Derating curves**), khi lực dọc $F_x$ đạt cực đại (bánh bị khóa cứng), lực ngang khả dĩ $F_y$ sẽ **sụt giảm về gần bằng 0**, làm xe mất hoàn toàn khả năng dẫn hướng lái.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** Which of the following describes the correct order of the 3-step procedure for integrating tire forces into a Multi-Body System (MBS) vehicle simulation model?  
A. Physical tire force model $\to$ Kinematic slip calculation $\to$ Contact point position and velocity.  
B. Contact point position and velocity $\to$ Kinematic slip calculation $\to$ Physical/Mathematical tire force model.  
C. Magic Formula evaluation $\to$ Wheel tripod definition $\to$ Road friction identification.  
D. Vertical force deflection $\to$ Rubber damping pressure shift $\to$ Alignment angle extraction.

- **Correct Answer:** **B**
- **Explanation:** Slide 7.2 (Section 7.2, p. 6) specifies the integration sequence: (1) Position and velocity of contact point, (2) Kinematic slip quantities calculation, and (3) Physical or mathematical tire force model.

---

**Question 2:** What physical phenomenon causes the fictional point of action of the vertical normal force $F_z$ to shift forward by a distance $e$ from the contact patch center, creating rolling resistance?  
A. Intermolecular adhesion bonding on wet surfaces.  
B. Viscoelastic damping characteristics of the tire rubber during rolling.  
C. The degressive friction bond at high constructive wheel loads.  
D. The lateral skew slip angle exceeding 12 degrees.

- **Correct Answer:** **B**
- **Explanation:** Slide 7.3.2 (p. 11) states that rubber damping causes a velocity-dependent increase in normal pressure at the front of the contact area, shifting the action point of $F_z$ forward by distance $e$, which generates rolling resistance $F_R = (e / r_{stat}) F_z$.

---

**Question 3:** In Hans B. Pacejka's Magic Formula $y(x) = D \sin(C \arctan(Bx - E(Bx - \arctan Bx)))$, what physical property is represented by the product of parameters $B \cdot C \cdot D$?  
A. The maximum peak friction force value $F_{max}$.  
B. The total circumferential sliding velocity.  
C. The initial tire slip stiffness at zero slip ($x = 0$).  
D. The horizontal offset shift $S_h$.

- **Correct Answer:** **C**
- **Explanation:** Slide 7.4.4 (p. 27) explicitly defines that the product $B \cdot C \cdot D$ represents the stiffness of the tire at zero slip (slope of the curve at the origin).

---

**Question 4:** According to Kamm's Circle principle ($\sqrt{F_x^2 + F_y^2} \le \mu_{max} F_z$), what happens to the maximum available lateral force $F_y$ when a driver applies strong braking (increasing longitudinal force $F_x$)?  
A. The maximum available lateral force $F_y$ increases linearly.  
B. The maximum available lateral force $F_y$ decreases because the total friction potential is limited.  
C. The maximum available lateral force $F_y$ remains completely unaffected.  
D. The tire aligning torque $M_z$ doubles immediately.

- **Correct Answer:** **B**
- **Explanation:** Slide 7.3.8 (p. 18) explains that because total friction potential is limited by Kamm's Circle, applying a longitudinal force (braking/accelerating) reduces the maximum lateral force the tire can provide.

---

**Question 5:** How is the transient time delay in force buildup during rapid dynamic maneuvers (instationary tire behavior) mathematically modeled in Chapter 7?  
A. By taking the second-order partial derivative of the contact tripod vectors.  
B. As a First-Order System (PT1) using longitudinal and lateral time constants $T_x, T_y$.  
C. By doubling the shape factor $C$ in the Pacejka Magic Formula.  
D. As an infinite degree-of-freedom continuous system.

- **Correct Answer:** **B**
- **Explanation:** Slide 7.5 (p. 32) states that transient force buildup is modeled as a PT1 (first-order) system using time constants $T_x = c_{s,stat} / (c_{x,stat} v_x)$ and $T_y = c_{\alpha,stat} / (c_{y,stat} v_x)$.
