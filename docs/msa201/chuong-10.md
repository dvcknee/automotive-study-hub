# MSA201 — Chương 10: Single Track Models (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `11 - Session_40_44 - Chapter10_ Single Track Models.pptx` (NotebookLM — Targeted Source `(1)`)  
> **Trạng thái:** ✅ Mentor Audited (đã chuẩn hóa bảng Markdown, khôi phục ký hiệu $n_a \in [0, 1]$, kiểm chứng phương trình Riekert-Schunk, $EG$, $v_{ch}$, $v_{kr}$ & Linear Roll Model)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
**Chapter 10: Single Track Models** giữ vị trí nền tảng trong mảng Động lực học Ngang (**Lateral Dynamics**) của môn MSA201. Chương này trình bày chi tiết phương pháp mô hình hóa giản lược chuyển động quay vòng và ổn định hướng của xe thông qua mô hình xe một vết (**Linear & Nonlinear Single Track Model** — còn gọi là **Riekert-Schunk / Bicycle Model**) và mở rộng mô hình lắc ngang tuyến tính (**Linear Roll Model**).

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Nắm vững 4 giả thiết đơn giản hóa cốt lõi của Mô hình Xe một vết Tuyến tính (**Riekert-Schunk Model**) trong phạm vi gia tốc ngang $a_y \le 0.4g$.
- **CLO2**: Thiết lập phương trình chuyển động tịnh tiến ngang và xoay quanh trục đứng (**Yaw dynamics**) dưới dạng Không gian Trạng thái (**State Space Representation**).
- **CLO3**: Định nghĩa và tính toán Góc lái Ackermann ($\delta_A$), Hệ số tự lái (**Self-steering gradient** $EG$), Tốc độ đặc trưng ($v_{ch}$) và Tốc độ tới hạn ($v_{kr}$).
- **CLO4**: Phân biệt chuẩn xác 3 đặc tính tự lái ở trạng thái ổn định quay vòng: Thiếu lái (**Understeer** $EG > 0$), Trung tính (**Neutral steer** $EG = 0$), và Thừa lái (**Oversteer** $EG < 0$) kèm điều kiện ổn định nghiệm.
- **CLO5**: Xây dựng Mô hình Xe một vết Phi tuyến (**Nonlinear Single Track Model**) tích hợp hệ truyền động (FWD/RWD/AWD), phanh, lực lốp phi tuyến Pacejka, và đáp ứng động phi trạm PT1.
- **CLO6**: Phân tích Mô hình Lắc ngang Tuyến tính (**Linear Roll Model**), giải thích hiện tượng suy giảm độ cứng bám ngang tổng hợp (**Degressive cornering stiffness**) khi chuyển vị tải đứng (**Vertical load shift**) và ứng dụng thanh cân bằng (**Anti-roll bar**) để điều chỉnh tính tự lái.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Giả thiết Đơn giản hóa Mô hình Xe Một Vết Tuyến tính (Riekert-Schunk Model)

Mô hình xe một vết tuyến tính (**Riekert-Schunk Model**) xấp xỉ động lực học ngang của xe với khối lượng tính toán tối thiểu, phản ánh chính xác hành vi lái trên đường khô ở vùng gia tốc ngang nhỏ $a_y \le 0.4g$.

**4 Giả thiết Cơ bản (Core Simplifications)**:
1. **Constant Velocity (Vận tốc không đổi)**: Vận tốc dọc tại trọng tâm $S$ được giả định là hằng số ($v_x = \text{const}$).
2. **Neglected Degrees of Freedom (Bỏ qua các bậc tự do)**: Bỏ qua hoàn toàn chuyển động nhún đứng (Heave), lắc ngang (Roll), và nhấp nhô dọc (Pitch).
3. **Concentrated Mass (Khối lượng tập trung)**: Toàn bộ khối lượng xe $m$ được coi là tập trung tại trọng tâm $S$.
4. **Single-Track Approximation (Xấp xỉ một vết / Bicycle model)**: Hai bánh xe trên cầu trước và hai bánh xe trên cầu sau được gộp thành một bánh xe giả định duy nhất cho mỗi cầu.

```text
                SƠ ĐỒ HÌNH HỌC MÔ HÌNH XE MỘT VẾT (SINGLE TRACK MODEL)
                ======================================================

                                     Direction of Travel v
                                         ▲
                                        /  β (Side slip angle)
                                       /
                                   (V) o───────────────────► Front Wheel
                                      / \
                                     /   \  α_v (Front slip angle)
                                    /     \
                                   /       ▼
                      l_v         /      v_v
                   ┌─────────────┐
                   │             │
        (S) CoG    o             │  Yaw Rate ψ_dot_V
                   │             │
                   └─────────────┘
                      l_h         \
                                   \     v_h
                                    \     ▲
                                     \   /  α_h (Rear slip angle)
                                      \ /
                                   (H) o───────────────────► Rear Wheel
```

---

### 2.2. Hình học Góc Trượt & Phương trình Chuyển động Ngang / Yaw

#### a. Các Biến Động học Lõi
- **Góc lái Ackermann ($\delta_A$)**: Góc lái cần thiết để xe quay vòng ở tốc độ rất thấp (khi lực hướng tâm không đáng kể):
  $$\delta_A = \frac{l}{R} \quad (10.1)$$
  *Trong đó*: $l = l_v + l_h$ là chiều dài cơ sở; $R$ là bán kính quay vòng.
- **Góc trượt ngang tại lốp trước ($\alpha_v$) và lốp sau ($\alpha_h$)**:
  $$\alpha_v = \delta - \left(\beta + \frac{l_v \dot{\psi}_V}{v_x}\right), \quad \alpha_h = -\beta + \frac{l_h \dot{\psi}_V}{v_x} \quad (10.2)$$
  *Trong đó*: $\beta$ là góc trượt thân xe tại trọng tâm; $\dot{\psi}_V$ là vận tốc góc quay vòng (Yaw rate).

#### b. Quan hệ Tuyến tính Lực Bám Ngang
Trong dải tuyến tính, lực bám ngang tỉ lệ thuận với góc trượt lốp qua hệ số độ cứng góc trượt (**Cornering stiffness** $c_{\alpha,v}, c_{\alpha,h}$):
$$F_{v,y} = c_{\alpha,v} \cdot \alpha_v, \quad F_{h,y} = c_{\alpha,h} \cdot \alpha_h \quad (10.3)$$

#### c. Phương trình Chuyển động Vi phân (Linear EoM)
Áp dụng định luật II Newton cho tịnh tiến ngang và xoay quanh trục đứng $z_V$:
- **Tịnh tiến ngang (Lateral force balance)**:
  $$m (\dot{v}_y + v_x \dot{\psi}_V) = F_{v,y} + F_{h,y} \quad (10.4)$$
- **Chuyển động xoay (Yaw moment balance)**:
  $$I_{zz} \ddot{\psi}_V = l_v F_{v,y} - l_h F_{h,y} \quad (10.5)$$
Viết dưới dạng Không gian Trạng thái (**State Space Form**) với 2 biến trạng thái $\mathbf{x} = [\beta, \dot{\psi}_V]^T$ và tín hiệu điều khiển góc lái $\delta$.

---

### 2.3. Trạng thái Ổn định Quay vòng & Hệ số Tự Lái (Self-Steering Gradient)

#### a. Phương trình Quay vòng Ổn định (Steady-State Cornering)
Khi xe quay vòng với vận tốc hằng số ($\dot{\beta} = 0, \ddot{\psi}_V = 0$), phương trình góc lái $\delta$ liên hệ với gia tốc ngang $a_y = v_x \dot{\psi}_V = \frac{v_x^2}{R}$ theo công thức:
$$\delta = \delta_A + EG \cdot a_y = \frac{l}{R} + EG \cdot \frac{v_x^2}{R} \quad (10.6)$$
- **Hệ số Tự Lái (Self-Steering Gradient $EG$)**:
  $$EG = \frac{m_v}{c_{\alpha,v}} - \frac{m_h}{c_{\alpha,h}} = \frac{m}{l} \left( \frac{l_h}{c_{\alpha,v}} - \frac{l_v}{c_{\alpha,h}} \right) \quad (10.7)$$
  *Trong đó*: $m_v = m \frac{l_h}{l}$ và $m_h = m \frac{l_v}{l}$ là tải trọng tĩnh phân bổ lên cầu trước và cầu sau.

#### b. 3 Đặc tính Tự Lái (Self-Steering Behaviors)

| Đặc tính Lái (Handling Behavior) | Giá trị $EG$ | Sự thay đổi góc lái $\delta$ theo vận tốc $v_x$ | Tốc độ Đặc trưng / Tới hạn | Ổn định Động học (Stability) |
| :--- | :---: | :--- | :--- | :--- |
| **Understeering (Thiếu lái)** | $EG > 0$ | Góc lái $\delta$ bắt buộc phải **tăng thêm** khi tăng tốc độ để giữ nguyên bán kính $R$. | Tốc độ đặc trưng: $v_{ch} = \sqrt{\frac{l}{EG}}$ (tại đó góc lái tăng gấp đôi $2\delta_A$). | **Ổn định tuyệt đối** tại mọi vận tốc. |
| **Neutral Steer (Trung tính)** | $EG = 0$ | Góc lái $\delta = \delta_A$ **không đổi** ở mọi vận tốc. | Không định nghĩa. | Ổn định. |
| **Oversteering (Thừa lái)** | $EG < 0$ | Góc lái $\delta$ **giảm dần** khi tăng tốc độ để giữ nguyên bán kính $R$. | Tốc độ tới hạn: $v_{kr} = \sqrt{\frac{l}{-EG}}$ (tại đó hệ số khuếch đại yaw rate tiến tới vô cùng). | **Mất ổn định** khi $v_x > v_{kr}$ (xe bị xoay quăng đuôi). |

---

### 2.4. Mô hình Xe Một Vết Phi Tuyến (Nonlinear Single Track Model)

Khi xe vận hành ở dải gia tốc ngang lớn hoặc góc lái rộng, giả thiết tuyến tính không còn đúng. Mô hình mở rộng phi tuyến tích hợp các hệ thống con phức tạp.

```text
              SƠ ĐỒ KHỐI MÔ HÌNH XE MỘT VẾT PHI TUYẾN (NONLINEAR MODEL)
              ========================================================

  Driver Inputs:
    Góc lái vô-lăng δ_H ──┐
    Bàn đạp ga p_F ───────┼─► ┌────────────────────────────────┐     Outputs:
    Bàn đạp phanh p_B ─────┼─► │  NONLINEAR SINGLE TRACK MODEL  │ ──► Trạng thái pose: r_V, ψ_V, r_dot_V, ψ_dot_V
    Cấp số G ─────────────┘   │  (12-Dimensional State Vector) │ ──► Vận tốc góc bánh xe: q_dot_v, q_dot_h
                              └────────────────────────────────┘ ──► Lực lốp động: F_v,x/y, F_h,x/y
```

#### a. Khung Cấu trúc & Động học Lớp Chassis
- **3 DoF Mặt phẳng**: Vị trí tịnh tiến $(x_V, y_V)$ và góc quay yaw $\psi_V$ trong hệ quán tính $K_E$.
- **Góc lái thực tế**: $\delta = \delta_H / i_L$ (với $i_L$ là tỉ số truyền cơ cấu lái).
- **Phân phối Mô-men Kéo ($n_a$)**: Hệ số phân phối $n_a \in [0, 1]$ mô hình hóa cấu hình dẫn động: $n_a = 0$ (FWD), $n_a = 1$ (RWD), $0 < n_a < 1$ (AWD):
  $$M_{A,v} = (1 - n_a) M_A, \quad M_{A,h} = n_a M_A \quad (10.8)$$
- **Tốc độ quay động cơ ($\omega_M$)**: Liên hệ với tốc độ quay các bánh xe:
  $$\omega_M = i_D \cdot i_G(G) \cdot \left[ (1 - n_a) i_v \dot{q}_v + n_a i_h \dot{q}_h \right] \quad (10.9)$$
- **Phân phối Mô-men Phanh ($n_b$)**: $M_{B,v} = (1 - n_b) M_B(p_B)$, $M_{B,h} = n_b M_B(p_B)$.

#### b. Lực Lốp Phi tuyến & Phương trình Động PT1 (Instationary Process)
- Lực lốp ma sát trạm tính theo mô hình **Pacejka Magic Formula** kết hợp thông số suy giảm tải đứng $e_z$.
- Phương trình vi phân bậc nhất (**PT1 system**) mô hình hóa sự trễ thời gian sinh lực động học với hằng số thời gian $T_x, T_y = \frac{\text{stiffness}}{r \cdot \dot{q}}$.
- **Vector Trạng thái 12 Chiều ($\mathbf{x}$)**:
  $$\mathbf{x} = [x_V, y_V, \psi_V, \dot{x}_V, \dot{y}_V, \dot{\psi}_V, \dot{q}_v, \dot{q}_h, F_{v,x}, F_{v,y}, F_{h,x}, F_{h,y}]^T \quad (10.10)$$

---

### 2.5. Mô hình Lắc Ngang Tuyến tính (Linear Roll Model) & Ảnh hưởng đến Tính Tự Lái

#### a. Phương trình Vi phân Chuyển động Lắc Ngang (Roll Dynamics)
Khi xe quay vòng, lực hướng tâm tác dụng lên trọng tâm $S$ (nằm cao hơn tâm lắc $W$ một khoảng $h_S - h_W$) sinh ra mô-men lật nghiêng thân xe. Chuyển động nghiêng lắc được cân bằng bởi độ cứng $c_{roll}$ và dập cản $d_{roll}$ của hệ thống treo và thanh cân bằng:
$$I_{xx,A} \ddot{\varphi} + d_{roll} \dot{\varphi} + c_{roll} \varphi = m_A a_y (h_S - h_W) + m_A g \varphi (h_S - h_W) \quad (10.11)$$

#### b. Ảnh hưởng của Chuyển vị Tải đứng lên Tính Tự Lái (Self-Steering Tuning)
- **Đặc tính Suy giảm Độ cứng Bám Ngang (Degressive Cornering Stiffness $c_\alpha(F_z)$)**: Độ cứng góc trượt $c_\alpha$ của lốp là một hàm phi tuyến suy giảm theo tải trọng thẳng đứng $F_z$ (được xấp xỉ bằng đa thức bậc 3).
- **Sự Sụt giảm Độ cứng Bám Tổng hợp**: Khi vào cua, tải trọng thẳng đứng dịch chuyển từ bánh xe phía trong sang bánh xe phía ngoài. Do đặc tính suy giảm, phần độ cứng bám mà bánh ngoài nhận thêm luôn **nhỏ hơn** phần độ cứng bám mà bánh trong bị mất đi. Kết quả là tổng độ cứng bám ngang của cả cầu xe bị sụt giảm, yêu cầu góc trượt lớn hơn để duy trì cùng một lực ngang.
- **Điều khiển Tính Tự Lái qua Thanh Cân bằng (Anti-Roll Bar Tuning)**: Bằng cách tăng độ cứng chống lắc ở cầu trước (ví dụ: lắp thanh cân bằng trước cứng hơn), độ dịch chuyển tải đứng ở cầu trước tăng lên $\to$ tổng độ cứng bám góc trượt cầu trước $c_{\alpha,v}$ giảm mạnh hơn $\to$ **tăng đặc tính thiếu lái (Increases Understeering)** của xe.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **Single Track Model (Bicycle Model)** | Mô hình xe một vết | Mô hình giản lược gộp hai bánh xe trên mỗi cầu thành một bánh xe giả định duy nhất. |
| **Riekert-Schunk Model** | Mô hình Riekert-Schunk | Tên gọi chuẩn của mô hình xe một vết tuyến tính khảo sát động lực học ngang. |
| **Ackermann Steering Angle ($\delta_A$)** | Góc lái Ackermann | Góc lái hình học hình thành khi xe quay vòng ở tốc độ rất thấp ($\delta_A = l / R$). |
| **Self-Steering Gradient ($EG$)** | Hệ số tự lái | Đại lượng xác định đặc tính thiếu lái, trung tính hay thừa lái của xe ($EG = \frac{m_v}{c_{\alpha,v}} - \frac{m_h}{c_{\alpha,h}}$). |
| **Understeering** | Đặc tính thiếu lái | Trạng thái xe cần tăng thêm góc lái khi tốc độ tăng ($EG > 0$), luôn ổn định. |
| **Oversteering** | Đặc tính thừa lái | Trạng thái xe cần giảm góc lái khi tốc độ tăng ($EG < 0$), mất ổn định khi vượt $v_{kr}$. |
| **Characteristic Velocity ($v_{ch}$)** | Tốc độ đặc trưng | Tốc độ tại đó xe thiếu lái có độ nhạy góc lái lớn nhất (góc lái gấp đôi $2\delta_A$). |
| **Critical Velocity ($v_{kr}$)** | Tốc độ tới hạn | Tốc độ mà xe thừa lái bị mất ổn định động học (vận tốc góc quay vòng tiến tới vô cùng). |
| **Linear Roll Model** | Mô hình lắc ngang tuyến tính | Mô hình khảo sát chuyển động nghiêng lắc của thân xe quanh trục lắc $W$. |
| **Roll Center ($W$)** | Tâm lắc ngang | Điểm đòn bẩy tức thời mà thân xe quay quanh đó khi chịu lực hướng tâm tác dụng. |
| **Degressive Cornering Stiffness** | Độ cứng bám ngang suy giảm | Đặc tính phi tuyến làm giảm tốc độ tăng của độ cứng bám $c_\alpha$ khi tải đứng $F_z$ tăng cao. |
| **Anti-Roll Bar** | Thanh cân bằng chống lắc | Phần tử đàn hồi xoắn điều chỉnh sự phân bố độ cứng chống lắc giữa cầu trước và cầu sau. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Phạm vi Áp dụng Gia tốc Ngang của Mô hình Xe Một Vết Tuyến tính**
  - *Sai lầm*: Sử dụng Mô hình Xe một vết tuyến tính để tính toán quỹ đạo xe khi đánh lái gấp ở gia tốc ngang lớn $a_y > 0.8g$.
  - *Sự thật chuẩn slide*: Mô hình tuyến tính (Riekert-Schunk) chỉ hợp lệ trong phạm vi gia tốc ngang nhỏ **$a_y \le 0.4g$** trên đường khô. Khi gia tốc ngang lớn hơn, bắt buộc dùng Mô hình Xe một vết Phi tuyến (**Nonlinear Model**).
- **Bẫy 2: Sự Tồn tại của Tốc độ Tới hạn ($v_{kr}$) đối với Xe Thiếu Lái (Understeering)**
  - *Sai lầm*: Tìm cách tính tốc độ tới hạn $v_{kr}$ cho xe có đặc tính thiếu lái ($EG > 0$).
  - *Sự thật chuẩn slide*: Tốc độ tới hạn $v_{kr} = \sqrt{\frac{l}{-EG}}$ chỉ tồn tại và áp dụng cho xe **Thừa lái (Oversteering — $EG < 0$)**. Xe thiếu lái có $EG > 0$ luôn ổn định ở mọi tốc độ và chỉ có Tốc độ đặc trưng $v_{ch}$.
- **Bẫy 3: Tác động của Dịch chuyển Tải đứng (Vertical Load Shift) lên Tổng Độ cứng Bám Ngang**
  - *Sai lầm*: Cho rằng khi lắc ngang, độ cứng bám ngang tăng lên ở bánh xe ngoài cua sẽ bù trừ hoàn toàn phần giảm đi ở bánh xe trong cua.
  - *Sự thật chuẩn slide*: Do đặc tính bám góc trượt là hàm phi tuyến suy giảm (**degressive function**), phần độ cứng bám tăng thêm của bánh ngoài luôn nhỏ hơn phần độ cứng sụt giảm của bánh trong, làm **sụt giảm tổng độ cứng bám ngang của cả cầu xe**.
- **Bẫy 4: Ứng dụng Lắp Thanh Cân bằng (Anti-Roll Bar) để Điều chỉnh Đặc tính Tự Lái**
  - *Sai lầm*: Cho rằng tăng độ cứng thanh cân bằng ở cầu sau sẽ làm xe tăng đặc tính thiếu lái (Understeer).
  - *Sự thật chuẩn slide*: Tăng độ cứng chống lắc ở **cầu trước** mới làm tăng dịch chuyển tải trước, làm giảm tổng độ cứng bám góc trượt lốp trước $\to$ **tăng đặc tính thiếu lái (Understeer)**. Ngược lại, tăng độ cứng chống lắc ở cầu sau sẽ làm tăng đặc tính thừa lái (Oversteer).
- **Bẫy 5: Số Bậc Tự Do trong Vector Trạng thái của Mô hình Phi Tuyến**
  - *Sai lầm*: Đánh giá vector trạng thái của Mô hình Xe một vết Phi tuyến chỉ gồm 3 biến vị trí phẳng.
  - *Sự thật chuẩn slide*: Vector trạng thái đầy đủ $\mathbf{x}$ của Mô hình Xe một vết Phi tuyến bao gồm **12 biến trạng thái** (3 pose thân xe, 3 vận tốc thân xe, 2 vận tốc góc quay bánh xe, và 4 lực lốp động lực học PT1).

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** Which of the following set of assumptions correctly defines the linear single-track (Riekert-Schunk) vehicle model?  
A. Variable longitudinal velocity, 6-DoF chassis motion, and separate left/right tires.  
B. Constant longitudinal velocity, planar motion (neglecting roll/pitch/heave), concentrated mass at CoG, and one imaginary tire per axle.  
C. Zero front cornering stiffness, active roll control, and 3D tire friction ellipse.  
D. Infinite axle stiffness, unconstrained lifting motion, and independent wheel steering angles.

- **Correct Answer:** **B**
- **Explanation:** Slides 10.1 & 10.1.1 (p. 5) specify the 4 core simplifications: constant velocity, neglected roll/pitch/lifting motions, concentrated mass at CoG, and single-track approximation (one wheel per axle).

---

**Question 2:** How is the self-steering gradient $EG$ mathematically expressed in terms of axle loads $m_v, m_h$ and cornering stiffnesses $c_{\alpha,v}, c_{\alpha,h}$?  
A. $EG = \frac{m_v}{c_{\alpha,v}} - \frac{m_h}{c_{\alpha,h}}$  
B. $EG = \frac{c_{\alpha,v}}{m_v} + \frac{c_{\alpha,h}}{m_h}$  
C. $EG = \frac{l_v \cdot c_{\alpha,h}}{l_h \cdot c_{\alpha,v}}$  
D. $EG = m \cdot l \cdot (c_{\alpha,v} - c_{\alpha,h})$

- **Correct Answer:** **A**
- **Explanation:** Slide 10.1.2 (Eq. 10.7, p. 7) formulates the self-steering gradient as $EG = \frac{m_v}{c_{\alpha,v}} - \frac{m_h}{c_{\alpha,h}}$.

---

**Question 3:** Why does an oversteering vehicle ($EG < 0$) become dynamically unstable when its forward velocity exceeds the critical speed $v_{kr} = \sqrt{\frac{l}{-EG}}$?  
A. Because the front tire cornering stiffness becomes infinite.  
B. Because the required steering angle drops to zero and the yaw rate gain approaches infinity.  
C. Because the engine drive torque distribution factor $n_a$ automatically resets to zero.  
D. Because the Ackermann steering angle increases exponentially.

- **Correct Answer:** **B**
- **Explanation:** Slides 10.1.2 & 10.1.3 (p. 7–8) state that for oversteering vehicles ($EG < 0$), exceeding the critical velocity $v_{kr}$ causes instability where even minor steering inputs result in infinite yaw rates.

---

**Question 4:** In the 12-dimensional state space formulation $\dot{\mathbf{x}} = \mathbf{f}(\mathbf{x}, t, \mathbf{u})$ of the nonlinear single track model, what does the input parameter $n_a = 0$ signify?  
A. A pure rear-wheel-drive (RWD) vehicle configuration.  
B. A pure front-wheel-drive (FWD) vehicle configuration.  
C. A four-wheel-drive (AWD) vehicle with 50/50 torque split.  
D. A vehicle with completely locked friction brakes.

- **Correct Answer:** **B**
- **Explanation:** Slide 10.2.3 (p. 14) explicitly defines the driving torque distribution factor: $n_a = 0$ represents a pure front-wheel-drive vehicle (FWD), whereas $n_a = 1$ represents rear-wheel-drive (RWD).

---

**Question 5:** Due to the degressive relationship between tire cornering stiffness $c_\alpha$ and normal load $F_z$, how does installing a STIFFER FRONT anti-roll bar affect vehicle handling during cornering?  
A. It increases rear wheel slip angle and creates an oversteering tendency.  
B. It increases vertical load transfer at the front axle, causing a net loss of front cornering stiffness and increasing understeer.  
C. It eliminates the vehicle's roll angle without changing axle load distribution.  
D. It increases the critical speed $v_{kr}$ of an oversteering vehicle to infinity.

- **Correct Answer:** **B**
- **Explanation:** Slides 10.3.3 (p. 26–28) explain that a stiffer front anti-roll bar increases front load shift, causing the front axle to lose more net cornering stiffness due to degressive tire behavior, thereby increasing understeer.
