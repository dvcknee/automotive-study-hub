# Chương 6: Tích hợp toàn hệ thống ROS 2, Luồng điều khiển an toàn & Giao tiếp Drive-by-Wire (System Integration, Safety Gate & Drive-by-Wire)

> [!NOTE]
> **Reference Pack (Pre-Syllabus):** Tài liệu được tổng hợp 100% từ 3 nguồn kiểm chứng Tier 1: [Autoware Architecture 1.0](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/), [Control Component Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/control/) và [Vehicle Interface Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/vehicle/) (Autoware Foundation).

## 1. Chuỗi xử lý đầu–cuối (End-to-End ROS 2 Dataflow)

### 1.1. Kiến trúc phân tầng 7 khối của Autoware v1
Autoware Architecture 1.0 tổ chức toàn bộ phần mềm xe tự hành thành **kiến trúc phân tầng dựa trên quy tắc** gồm 7 khối chính (`Sensing`, `Map`, `Localization`, `Perception`, `Planning`, `Control`, `Vehicle Interface`), giúp minh bạch trách nhiệm từng mô-đun, giảm phụ thuộc chéo và cho phép thay thế linh hoạt từng khối qua chuẩn giao diện ROS 2.

### 1.2. Luồng dữ liệu ROS 2 từ Cảm biến tới Chấp hành

```text
+-----------------------------------------------------------------------------------+
|                                     SENSING                                       |
|      (LiDAR PointCloud2, Camera Image, Radar Scan/Tracks, IMU, GNSS/INS)          |
+-----------------------------------------------------------------------------------+
       | Preprocessed Sensors                       | Raw Sensor Data
       v                                            v
+-----------------------+                   +-----------------------+
|     LOCALIZATION      |                   |      PERCEPTION       | <--- Map (Vector & PointCloud)
|  (Pose & Velocity)    |                   |  (Objects & Traffic)  |
+-----------------------+                   +-----------------------+
       | Pose & Velocity                            | Tracked Objects & Lights
       +-------------------+    +-------------------+
                           |    |
                           v    v
+-----------------------------------------------------------------------------------+
|                                     PLANNING                                      |
|            (Mission Planning -> Scenario Selector -> Behavior & Motion)           |
+-----------------------------------------------------------------------------------+
                                         | Target Trajectory (/planning/trajectory)
                                         v
+-----------------------------------------------------------------------------------+
|                                     CONTROL                                       |
| (Trajectory Follower -> Shift Decider -> Vehicle Command Gate -> Safety Checkers) |
+-----------------------------------------------------------------------------------+
                                         | Generic Control Command (/control/command/control_cmd)
                                         v
+-----------------------------------------------------------------------------------+
|                                VEHICLE INTERFACE                                  |
|   (raw_vehicle_cmd_converter -> Vehicle-specific Interface/Driver -> DBW System)  |
+-----------------------------------------------------------------------------------+
                                         | Mechanical Actuation (Accel/Brake/Steer)
                                         v
+-----------------------------------------------------------------------------------+
|                              PHYSICAL VEHICLE / DBW                               |
|        (Feedback: Velocity Status & Steering Status -> Sensing/Localization)      |
+-----------------------------------------------------------------------------------+
```

1. **Sensing:** Thu thập và tiền xử lý dữ liệu LiDAR, Camera, Radar, IMU, GNSS/INS.
2. **Localization & Perception:** Kết hợp dữ liệu `Sensing` và `Map` để ước lượng tư thế/vận tốc xe (`Localization`) và phát hiện, theo dõi vật thể động, đèn giao thông (`Perception`).
3. **Planning:** Tổng hợp bản đồ, vị trí và nhận thức để lập `Route` và sinh quỹ đạo tham chiếu `/planning/trajectory`.
4. **Control:** `Trajectory Follower` tính sai số bám quỹ đạo và xuất `/control/command/control_cmd` gồm điều khiển ngang (`steering_tire_angle`, `steering_tire_rotation_rate`) và điều khiển dọc (`velocity`, `acceleration`, `jerk`).
5. **Vehicle Interface:** `autoware_raw_vehicle_cmd_converter` quy đổi gia tốc/vận tốc sang giá trị chân ga/phanh qua `accel/brake maps`, sau đó driver riêng của dòng xe (ví dụ `pacmod_interface`) đóng gói sang khung CAN gửi tới hệ thống **Drive-by-Wire (DBW)**. Chiều ngược lại, phản hồi `velocity_status` và `steering_status` được đưa về `Sensing`/`Localization`/`Control`.

## 2. Cổng kiểm soát lệnh an toàn (`Vehicle Command Gate`)

### 2.1. Chọn nguồn lệnh duy nhất (Command Source Selection)
`autoware_vehicle_cmd_gate` là chốt chặn cuối cùng trước `Vehicle Interface`, chọn đúng 1 trong 3 nguồn lệnh:
1. **Autonomous Command:** Từ `autoware_trajectory_follower_node` khi vận hành tự hành.
2. **External Operator Command:** Từ người điều khiển từ xa (`Remote`) hoặc tại chỗ (`Local`) thông qua `autoware_external_cmd_selector` và `autoware_external_cmd_converter`.
3. **Emergency Command (MRM):** Từ `autoware_mrm_handler` khi kích hoạt dừng an toàn rủi ro tối thiểu (**Minimal Risk Maneuver**).

### 2.2. Bộ lọc giới hạn tín hiệu (`Signal Limiters`)
- **Giới hạn góc lái:** Giới hạn tốc độ thay đổi góc lái nhằm ngăn bẻ vô lăng đột ngột ở tốc độ cao.
- **Giới hạn gia tốc & độ giật:** Chặn lệnh tăng ga hoặc phanh gấp vượt ngưỡng vật lý an toàn.
- **Đồng bộ tín hiệu phụ trợ:** Gộp `gear_cmd` (từ `autoware_shift_decider`), `turn_indicators_cmd` và `hazard_lights_cmd` để gửi đồng bộ xuống `Vehicle Interface`.

### 2.3. Phối hợp với hệ thống MRM
Các mô-đun giám sát (`autoware_system_monitor`, `autoware_control_validator`) liên tục kiểm tra sức khỏe phần mềm/phần cứng. Khi xảy ra lỗi nghiêm trọng hoặc mất định vị, `autoware_mrm_handler` kích hoạt trạng thái khẩn cấp; `vehicle_cmd_gate` lập tức ngắt luồng tự hành và chuyển sang `/control/command/emergency_cmd` (`tier4_vehicle_msgs/msg/VehicleEmergencyStamped`) để đưa xe về trạng thái dừng an toàn.

## 3. Quản lý chuyển đổi chế độ vận hành (`Operation Mode Transition Manager`)

### 3.1. Điều kiện chuyển chế độ an toàn
`autoware_operation_mode_transition_manager` điều phối việc chuyển đổi giữa các chế độ (`Stop`, `Autonomous`, `Local`, `Remote`). Trước khi cho phép chuyển từ lái thủ công sang `Autonomous`, mô-đun này xác minh toàn bộ điều kiện an toàn (độ ổn định định vị, trạng thái vật cản, trạng thái sẵn sàng của xe) rồi mới gọi service đổi chế độ tới `Vehicle Interface`.

### 3.2. Chuẩn giao tiếp `ControlModeCommand` và `ControlModeReport`

```text
+-----------------------------------------------------------------------------------+
|                        CONTROL / OPERATION MODE MANAGER                           |
+-----------------------------------------------------------------------------------+
         |
         | Service Request: /control/control_mode_request
         | (autoware_vehicle_msgs/srv/ControlModeCommand)
         | Modes: AUTONOMOUS, AUTONOMOUS_STEER_ONLY, AUTONOMOUS_VELOCITY_ONLY, MANUAL, NO_COMMAND
         v
+-----------------------------------------------------------------------------------+
|                                VEHICLE INTERFACE                                  |
+-----------------------------------------------------------------------------------+
         |
         | Topic Report: /vehicle/status/control_mode
         | (autoware_vehicle_msgs/msg/ControlModeReport)
         | Reported Status: AUTONOMOUS, MANUAL, DISENGAGED, NOT_READY, ...
         v
+-----------------------------------------------------------------------------------+
|                        AUTOWARE SYSTEM & AD API / HMI                             |
+-----------------------------------------------------------------------------------+
```

- **Service yêu cầu (`/control/control_mode_request`):** Hỗ trợ `AUTONOMOUS`, `AUTONOMOUS_STEER_ONLY`, `AUTONOMOUS_VELOCITY_ONLY`, `MANUAL`, `NO_COMMAND`.
- **Topic báo cáo (`/vehicle/status/control_mode`):** Bổ sung thêm 2 trạng thái phản hồi thực tế từ xe là **`DISENGAGED`** (đã ngắt tự hành) và **`NOT_READY`** (DBW chưa sẵn sàng).

### 3.3. Ngắt tự hành thủ công (`Disengagement / Manual Intervention`)
Tài xế an toàn (`Safety Driver`) luôn có quyền ghi đè tức thì:
- **Can thiệp cơ khí:** Xoay vô lăng hoặc đạp phanh/ga — cảm biến trên xe ngắt DBW ngay lập tức và báo `DISENGAGED` hoặc `MANUAL`.
- **Nút cứng dừng khẩn cấp:** Nhấn `emergency disengage button`.

## 4. Bảng giao tiếp ROS 2 & Lưu ý triển khai xe thật / mô phỏng

### 4.1. Các Topic & Service cốt lõi giữa Control và Vehicle Interface

| Hướng giao tiếp | Tên Topic / Service | Kiểu thông điệp / Service | Chức năng chính |
| :--- | :--- | :--- | :--- |
| Input từ Autoware | `/control/command/control_cmd` | `autoware_control_msgs/msg/Control` | Lệnh điều khiển ngang & dọc chuẩn |
| Input từ Autoware | `/control/command/gear_cmd` | `autoware_vehicle_msgs/msg/GearCommand` | Lệnh chuyển số (`Drive`, `Reverse`, `Park`, `Neutral`) |
| Input từ Autoware | `/control/command/turn_indicators_cmd` | `autoware_vehicle_msgs/msg/TurnIndicatorsCommand` | Bật/tắt đèn báo rẽ |
| Input từ Autoware | `/control/command/hazard_lights_cmd` | `autoware_vehicle_msgs/msg/HazardLightsCommand` | Bật/tắt đèn cảnh báo nguy hiểm |
| Input từ Autoware | `/control/control_mode_request` | `autoware_vehicle_msgs/srv/ControlModeCommand` | Service yêu cầu đổi chế độ vận hành |
| Input tùy chọn | `/control/command/emergency_cmd` | `tier4_vehicle_msgs/msg/VehicleEmergencyStamped` | Lệnh phanh/dừng khẩn cấp từ MRM |
| Input tùy chọn | `/vehicle/doors/command` | `autoware_adapi_v1_msgs/srv/SetDoorCommand` | Service đóng/mở cửa xe từ AD API |
| Output về Autoware | `/vehicle/status/velocity_status` | `autoware_vehicle_msgs/msg/VelocityReport` | Phản hồi vận tốc thực tế cho `Sensing`/`Localization` |
| Output về Autoware | `/vehicle/status/steering_status` | `autoware_vehicle_msgs/msg/SteeringReport` | Phản hồi góc bánh lái thực tế cho `Control` |
| Output về Autoware | `/vehicle/status/gear_status` | `autoware_vehicle_msgs/msg/GearReport` | Phản hồi vị trí cần số hiện tại |
| Output về Autoware | `/vehicle/status/control_mode` | `autoware_vehicle_msgs/msg/ControlModeReport` | Phản hồi chế độ vận hành thực tế |

### 4.2. Lưu ý triển khai thực tế & mô phỏng
- **Tần số thiết kế (`Design Rates`):** `velocity_status` và `steering_status` thiết kế chuẩn ở **10 Hz** (trình giả lập `autoware_simple_planning_simulator` phát ở **40 Hz**); lệnh `/control/command/control_cmd` phát ở khoảng **33 Hz**.
- **Giả lập phần cứng thiếu hụt:** Xe không có hộp số vật lý phải giả lập trạng thái số trong `Vehicle Interface`; xe không có đèn xi-nhan/khẩn cấp sẽ bỏ qua lệnh và báo `disabled`.
- **Ngoại vi chưa có chuẩn ROS 2:** `handbrake`, `headlights`, `horn`, `wipers` chưa có thông điệp chuẩn trong Autoware v1 và cần thông điệp tùy biến theo dòng xe.
- **Hiệu chuẩn ma trận ga/phanh:** Với xe nhận lệnh pedal trực tiếp, dùng `autoware_accel_brake_map_calibrator` để xây dựng và cập nhật `accel/brake maps` từ dữ liệu lái thực tế.
- **Giả định hệ thống an toàn cơ sở:** Khối `Control` mặc định giả định xe đã có sẵn **ABS** và **ESC** ở cấp phần cứng.

## 5. Câu hỏi trắc nghiệm (MCQ)

**Câu 1:** Thông điệp `/control/command/control_cmd` chứa các thành phần giá trị nào?
- A. Vị trí bàn đạp ga, bàn đạp phanh và lực xoay vô lăng.
- B. Góc quay bánh xe, tốc độ góc lái, vận tốc mục tiêu, gia tốc mục tiêu và độ giật.
- C. Áp suất phanh, mô-men xoắn động cơ và RPM.
- D. Kinh độ, vĩ độ GPS và hướng la bàn.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** `autoware_control_msgs/msg/Control` trừu tượng hóa hoàn toàn phần cứng, chỉ truyền `steering_tire_angle`, `steering_tire_rotation_rate`, `velocity`, `acceleration` và `jerk`.
</details>

**Câu 2:** `autoware_vehicle_cmd_gate` lựa chọn lệnh điều khiển từ 3 nguồn nào?
- A. `Trajectory Follower` (tự hành), `External Operator` (điều khiển ngoài) và `Emergency Commands` (MRM).
- B. `Sensing`, `Localization` và `Perception`.
- C. `Map Loader`, `Scenario Selector` và `Obstacle Avoidance`.
- D. `AD API`, `HMI` và `GNSS Poser`.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: A.** `vehicle_cmd_gate` chọn 1 trong 3 nguồn lệnh: Autonomous, External (Remote/Local), và Emergency MRM.
</details>

**Câu 3:** `ControlModeReport` có thêm 2 trạng thái nào mà `ControlModeCommand` không có?
- A. `AUTONOMOUS` và `MANUAL`
- B. `DISENGAGED` và `NOT_READY`
- C. `AUTONOMOUS_STEER_ONLY` và `NO_COMMAND`
- D. `EMERGENCY` và `STOP`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Xe phản hồi thêm `DISENGAGED` (đã ngắt tự hành) và `NOT_READY` (DBW chưa sẵn sàng).
</details>

**Câu 4:** Gói phần mềm nào quy đổi gia tốc mục tiêu thành giá trị chân ga/phanh thông qua ma trận tra cứu (`accel/brake maps`)?
- A. `autoware_operation_mode_transition_manager`
- B. `autoware_shift_decider`
- C. `autoware_raw_vehicle_cmd_converter`
- D. `autoware_vehicle_velocity_converter`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** `autoware_raw_vehicle_cmd_converter` đóng vai trò adapter chuyển đổi gia tốc mục tiêu sang lệnh pedal qua `accel/brake maps`.
</details>

**Câu 5:** Nhóm ngoại vi nào hiện CHƯA có thông điệp ROS 2 chuẩn trong Autoware v1?
- A. `Gear command`
- B. `Turn indicators` và `Hazard lights`
- C. `Handbrake`, `Headlights`, `Horn`, `Wipers`
- D. `Door command`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** Bốn ngoại vi này chưa có thông điệp chuẩn trong Autoware v1 và cần thông điệp tùy biến theo dòng xe.
</details>
