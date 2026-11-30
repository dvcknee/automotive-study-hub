# Chương 5: Mô hình hóa xe & Điều khiển chuyển động — Bicycle Model, PID & Pure Pursuit (Vehicle Modeling & Motion Control)

> [!NOTE]
> **Reference Pack (Pre-Syllabus):** Tài liệu được tổng hợp 100% từ 4 nguồn kiểm chứng Tier 1 & Tier 2: [Autoware Control Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/control/), [Kinematic Bicycle Model](https://thomasfermi.github.io/Algorithms-for-Automated-Driving/Control/BicycleModel.html), [Pure Pursuit](https://thomasfermi.github.io/Algorithms-for-Automated-Driving/Control/PurePursuit.html) và [PID Control](https://thomasfermi.github.io/Algorithms-for-Automated-Driving/Control/PID.html).

## 1. Mô hình động học xe đạp (Kinematic Bicycle Model)

### 1.1. Trung tâm quay tức thời (Instantaneous Center of Rotation — ICR)
Để mô hình hóa chuyển động phẳng của phương tiện trên mặt đường, khái niệm vật thể rắn (**rigid body**) và **Trung tâm quay tức thời (ICR)** là nền tảng hình học cốt lõi.

Xét vật thể rắn chuyển động trong mặt phẳng $x$–$y$, vận tốc $\dot{\mathbf{r}}$ của một điểm bất kỳ $\mathbf{r}$ so với điểm tham chiếu $\mathbf{r}_0$ (ví dụ tâm trục sau của xe) là:

$$\dot{\mathbf{r}} = \dot{\mathbf{r}}_0 + \mathbf{\Omega} \times (\mathbf{r} - \mathbf{r}_0)$$

Trong đó $\mathbf{\Omega} = (0, 0, \Omega_z)^T$ là vectơ vận tốc góc quay quanh trục vuông góc mặt phẳng chuyển động. Tại mọi thời điểm, tồn tại duy nhất điểm $\mathbf{r}_{\text{ICR}}$ có vận tốc tức thời bằng $0$ ($\dot{\mathbf{r}}_{\text{ICR}} = 0$). Khi đó chuyển động toàn xe quy về chuyển động quay thuần túy quanh $\mathbf{r}_{\text{ICR}}$:

$$\dot{\mathbf{r}} = \mathbf{\Omega} \times (\mathbf{r} - \mathbf{r}_{\text{ICR}})$$

Từ tính chất tích có hướng, vectơ vận tốc $\dot{\mathbf{r}}$ tại mọi điểm luôn vuông góc với đường nối từ điểm đó tới ICR.

```text
                ICR (r_ICR)
                 *
                / \
               /   \  (Vuông góc với hướng bánh xe)
              /     \
   [Bánh sau]-------[Bánh trước]
   (Vectơ v_r)      (Vectơ v_f)
```

### 1.2. Hình học lái Ackermann & Giả định không trượt
Với xe 4 bánh lái trục trước, góc đánh lái bánh trái ($\delta_l$) và bánh phải ($\delta_r$) phải khác nhau khi vào cua để đường vuông góc của cả 4 bánh đồng quy tại đúng một tâm ICR — đó là **hình học lái Ackermann**.

**Kinematic Bicycle Model** rút gọn 2 bánh trước thành 1 bánh đại diện và 2 bánh sau thành 1 bánh đại diện với 3 giả định:
1. **Chuyển động phẳng (`Planar motion`):** Xe chuyển động trên mặt phẳng 2D.
2. **Không có góc trượt ngang (`Zero side-slip angle`):** Bỏ qua lực động lực học lốp; vectơ vận tốc tại tâm bánh trùng hoàn toàn với hướng bánh xe.
3. **Lái trục trước (`Front-wheel steering`):** Bánh sau cố định dọc thân xe.

### 1.3. Hệ phương trình trạng thái động học
Gọi $L$ là chiều dài cơ sở (`wheelbase`, khoảng cách giữa tâm trục trước và tâm trục sau) và $\delta$ là góc lái bánh xe (`wheel steer angle`, khác với góc xoay vô lăng). Từ tam giác vuông tạo bởi tâm bánh sau, tâm bánh trước và ICR có bán kính quay $R$:

$$\tan(\delta) = \frac{L}{R} \implies R = \frac{L}{\tan(\delta)}$$

Vận tốc góc quay $\dot{\theta} = \Omega_z$ liên hệ với vận tốc dài $v$ tại bánh sau:

$$\dot{\theta} = \Omega_z = \frac{v}{R} = \frac{v \tan(\delta)}{L}$$

Với vectơ trạng thái $\mathbf{x}(t) = [x(t), y(t), \theta(t), v(t)]^T$ (trong đó $(x, y)$ là tọa độ tâm bánh sau, $\theta$ là góc hướng `heading angle`, $a$ là gia tốc dọc), hệ phương trình trạng thái phi tuyến có dạng:

$$\frac{d}{dt} \begin{bmatrix} x \\ y \\ \theta \\ v \end{bmatrix} = \begin{bmatrix} v \cos(\theta) \\ v \sin(\theta) \\ \frac{v \tan(\delta)}{L} \\ a \end{bmatrix}$$

## 2. Điều khiển ngang Pure Pursuit (Pure Pursuit Lateral Control)

### 2.1. Nguyên lý thuật toán
**Pure Pursuit** là thuật toán điều khiển ngang hình học tính góc lái bánh xe $\delta$ để xe bám theo quỹ đạo tham chiếu.

```text
                     Target Point (TP)
                         *
                        /|
                       / |
       Lookahead      /  |
      Distance (l_d) /   |  y_tp
                    /    |
                   / α   |
     [Bánh sau]----*-------> (Trục dọc thân xe)
                     x_tp
```

- Chọn **Điểm mục tiêu (`Target Point — TP`)** nằm trên quỹ đạo tham chiếu, cách tâm bánh sau một **khoảng nhìn trước (`Lookahead Distance`)** $l_d$.
- $l_d$ thường tỷ lệ tuyến tính với vận tốc $v$ qua hệ số $K_{dd}$ và bị chặn trong $[\text{min\_ld}, \text{max\_ld}]$:

$$l_d = \operatorname{clip}(K_{dd} \cdot v,\ \text{min\_ld},\ \text{max\_ld})$$

- Góc sai lệch $\alpha$ là góc giữa trục dọc thân xe và đường nối từ tâm bánh sau tới TP. Trong hệ tọa độ xe, với TP tại $(x_{tp}, y_{tp})$:

$$\alpha = \operatorname{atan2}(y_{tp}, x_{tp})$$

### 2.2. Công thức góc lái $\delta$
Tâm quay ICR, tâm bánh sau và điểm TP tạo thành tam giác cân tại ICR với cạnh bên bằng bán kính quay $R$. Áp dụng **định lý sin (`Law of Sines`)**:

$$\frac{l_d}{\sin(2\alpha)} = \frac{R}{\sin(90^\circ - \alpha)}$$

Dùng $\sin(90^\circ - \alpha) = \cos(\alpha)$ và $\sin(2\alpha) = 2\sin(\alpha)\cos(\alpha)$:

$$\frac{l_d}{2\sin(\alpha)\cos(\alpha)} = \frac{R}{\cos(\alpha)} \implies R = \frac{l_d}{2\sin(\alpha)}$$

Thay $R$ vào $\delta = \arctan(L / R)$ của Kinematic Bicycle Model, thu được công thức **Pure Pursuit**:

$$\delta = \arctan\left(\frac{2 L \sin(\alpha)}{l_d}\right)$$

### 2.3. Ảnh hưởng của khoảng nhìn trước $l_d$
- **$l_d$ nhỏ:** Bám sát quỹ đạo hơn nhưng phản ứng nhạy, dễ gây dao động vô lăng (`steering chatter / oscillation`).
- **$l_d$ lớn:** Chuyển động êm và ổn định hơn nhưng dễ bị **cắt góc (`corner cutting`)** ở khúc cua gấp và đáp ứng chậm hơn.

## 3. Điều khiển dọc PID Control (Longitudinal PID Control)

### 3.1. Công thức liên tục và rời rạc
Bộ điều khiển **PID (Proportional–Integral–Derivative)** tính tín hiệu điều khiển $u(t)$ nhằm đưa sai số $e(t) = r(t) - y(t)$ (giữa giá trị đặt $r(t)$ và giá trị đo $y(t)$) về $0$:

$$u(t) = K_p e(t) + K_i \int_0^t e(\tau)\,d\tau + K_d \frac{de(t)}{dt}$$

Ở dạng rời rạc với chu kỳ lấy mẫu $\Delta t$ tại bước $k$:

$$u_k = K_p e_k + K_i \sum_{j=0}^{k} (e_j \Delta t) + K_d \frac{e_k - e_{k-1}}{\Delta t}$$

### 3.2. Vai trò của từng khâu $K_p, K_i, K_d$
- **Khâu tỷ lệ (`P` — $K_p$):** Phản ứng tỷ lệ trực tiếp với sai số hiện tại, giúp tăng tốc độ đáp ứng. *Hạn chế:* Nếu chỉ dùng `P`, hệ thống luôn tồn tại **sai số xác lập (`Steady-State Error`)** vì khi $e(t) \to 0$, lực điều khiển giảm về $0$ không đủ thắng lực cản tĩnh.
- **Khâu tích phân (`I` — $K_i$):** Tích lũy sai số quá khứ theo thời gian để **triệt tiêu hoàn toàn sai số xác lập**. *Lưu ý:* Khi cơ cấu chấp hành bão hòa (ví dụ đã đạp ga cực đại $u_{\max}$), thành phần tích phân tăng quá mức gây **Integral Windup** dẫn đến vọt lố (`overshoot`) và chậm ổn định; cách khắc phục là giới hạn ngưỡng tích phân (`clipping integral term`).
- **Khâu vi phân (`D` — $K_d$):** Phản ứng theo tốc độ biến thiên $de/dt$, đóng vai trò **giảm chấn (`damping factor`)** để giảm dao động (`oscillation`) và vọt lố (`overshoot`).

## 4. Kiến trúc khối Control trong Autoware

```text
+------------------+     +--------------------+
| Planning         |     | Localization       |
| (Trajectory)     |     | (Kinematic State)  |
+------------------+     +--------------------+
         |                          |
         +------------+-------------+
                      |
                      v
     +----------------------------------+
     |       Trajectory Follower        |
     | - Lateral: MPC / Pure Pursuit    |
     | - Longitudinal: PID Controller   |
     +----------------------------------+
                      | Control Command
                      v
     +----------------------------------+
     |          Shift Decider           | ---> Gear Command
     +----------------------------------+
                      |
                      v
     +----------------------------------+
     |      Vehicle Command Gate        | <--- External Cmd Selector / MRM
     | (Limiter & Signal Multiplexer)   |
     +----------------------------------+
                      |
                      v
     +----------------------------------+
     |        Vehicle Interface         | ---> Actuation Commands to DBW
     +----------------------------------+
```

Các thành phần cốt lõi trong khối `Control`:
- **Trajectory Follower (`autoware_trajectory_follower_node`):**
  - *Lateral Controller:* Tính `steering_tire_angle` và `steering_tire_rotation_rate`; hỗ trợ `mpc` (`autoware_mpc_lateral_controller` — mặc định) hoặc `pure_pursuit` (`autoware_pure_pursuit`, `autoware_simple_pure_pursuit`).
  - *Longitudinal Controller (`autoware_pid_longitudinal_controller`):* Điều khiển dọc bằng PID tính vận tốc, gia tốc và độ giật; tích hợp **bù độ dốc (`slope compensation`)** và **bù độ trễ (`delay compensation`)**.
- **Shift Decider (`autoware_shift_decider`):** Tự động chọn số (`Drive`, `Reverse`, `Park`, `Neutral`) theo vận tốc mục tiêu và chiều quỹ đạo.
- **Vehicle Command Gate (`autoware_vehicle_cmd_gate`):** Chọn 1 trong 3 nguồn lệnh (`Trajectory Follower`, `External Operator`, hoặc `MRM Emergency`) và áp dụng các bộ giới hạn tín hiệu (`signal limiters`) tránh giật/bẻ lái đột ngột.
- **Operation Mode Transition Manager (`autoware_operation_mode_transition_manager`):** Quản lý chuyển chế độ (`Stop`, `Autonomous`, `Local`, `Remote`) và kiểm tra điều kiện an toàn trước khi bật tự hành.
- **External Command Selector & Converter:** Chọn lệnh `Remote`/`Local` và chuyển đổi sang định dạng lệnh chuẩn.
- **Control Checkers:** Giám sát an toàn độc lập gồm `autoware_control_validator`, `autoware_autonomous_emergency_braking` (AEB), `autoware_lane_departure_checker` và `autoware_collision_detector`.

## 5. Câu hỏi trắc nghiệm (MCQ)

**Câu 1:** Trong Kinematic Bicycle Model với $\mathbf{x} = [x, y, \theta, v]^T$, tốc độ thay đổi góc hướng $\dot{\theta}$ bằng biểu thức nào?
- A. $\dot{\theta} = \frac{v \sin(\delta)}{L}$
- B. $\dot{\theta} = \frac{v \tan(\delta)}{L}$
- C. $\dot{\theta} = \frac{v L}{\tan(\delta)}$
- D. $\dot{\theta} = v \cos(\theta)$

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Từ $R = L / \tan(\delta)$ và $\dot{\theta} = v / R$, suy ra $\dot{\theta} = \frac{v \tan(\delta)}{L}$.
</details>

**Câu 2:** Công thức góc lái $\delta$ của thuật toán **Pure Pursuit** là gì?
- A. $\delta = \arctan\left(\frac{L \sin(\alpha)}{2 l_d}\right)$
- B. $\delta = \arctan\left(\frac{2 L \sin(\alpha)}{l_d}\right)$
- C. $\delta = \arcsin\left(\frac{2 L \cos(\alpha)}{l_d}\right)$
- D. $\delta = \arctan\left(\frac{L \cdot l_d}{2 \sin(\alpha)}\right)$

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Từ $R = \frac{l_d}{2\sin(\alpha)}$ và $\delta = \arctan(L/R)$, ta thu được $\delta = \arctan\left(\frac{2 L \sin(\alpha)}{l_d}\right)$.
</details>

**Câu 3:** Sai số xác lập (`Steady-State Error`) xuất hiện khi chỉ dùng khâu nào trong PID, và khâu nào giúp triệt tiêu nó?
- A. Chỉ dùng khâu D; triệt tiêu bởi khâu P.
- B. Chỉ dùng khâu P; triệt tiêu bởi khâu I (`Integral`).
- C. Chỉ dùng khâu I; triệt tiêu bởi khâu D (`Derivative`).
- D. Dùng cả P và D; không thể triệt tiêu.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Bộ điều khiển P thuần để lại sai số xác lập; khâu tích phân (I) tích lũy sai số theo thời gian để triệt tiêu sai số xác lập.
</details>

**Câu 4:** Nút nào trong khối Control áp dụng các bộ giới hạn tín hiệu (`signal limiters`) và chọn một nguồn lệnh duy nhất gửi xuống `Vehicle Interface`?
- A. `autoware_shift_decider`
- B. `autoware_trajectory_follower_node`
- C. `autoware_vehicle_cmd_gate`
- D. `autoware_operation_mode_transition_manager`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** `autoware_vehicle_cmd_gate` chọn 1 nguồn duy nhất (Autonomous / External / MRM) và lọc giới hạn an toàn trước khi xuất lệnh.
</details>

**Câu 5:** Gói `autoware_pid_longitudinal_controller` tích hợp 2 cơ chế bù nào để nâng cao độ chính xác điều khiển dọc?
- A. Bù độ dốc (`slope compensation`) và bù độ trễ (`delay compensation`).
- B. Bù trượt lốp ABS và cân bằng điện tử ESC.
- C. Bù áp suất phanh và mô-men xoắn động cơ.
- D. Bù chệch làn và điểm mù.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: A.** Bộ điều khiển dọc PID của Autoware hỗ trợ `enable_slope_compensation` và `delay_compensation_time`.
</details>
