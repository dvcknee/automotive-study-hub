# Chương 1: Kiến trúc hệ thống xe tự hành & Giao diện phương tiện (Autonomous Driving Architecture & Vehicle Interface)

> [!NOTE]
> **Reference Pack (Pre-Syllabus):** Tài liệu được tổng hợp 100% từ nguồn kiểm chứng Tier 1 ([Autoware Architecture 1.0](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/) & [Vehicle Interface Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/vehicle/) — Autoware Foundation). Dùng làm nền tảng kỹ thuật chuẩn trước khi FPTU FLM công bố slide chính thức cho `FSD201`.

## 1. Mục tiêu chương & Tổng quan kiến trúc Sense–Plan–Act trong Autoware v1

### 1.1. Mục tiêu chương
- Nắm vững nguyên lý **kiến trúc phân tầng (layered architecture)** và luồng xử lý dữ liệu khép kín **Sense – Plan – Act** trong Autoware Architecture 1.0.
- Hiểu rõ chức năng, dữ liệu đầu vào và đầu ra của 8 thành phần cốt lõi trong hệ thống xe tự hành.
- Phân tích cơ chế hoạt động của **Vehicle Interface**, bộ chuyển đổi lệnh thô (`autoware_raw_vehicle_cmd_converter`) và kết nối tới hệ thống điều khiển cơ điện tử **Drive-by-Wire (DBW)**.
- Nắm rõ các chế độ vận hành (`Control Modes`), cơ chế can thiệp thủ công (`Manual Intervention / Disengagement`), cùng các giả định và giới hạn kỹ thuật thực tế.

### 1.2. Tổng quan kiến trúc Sense–Plan–Act trong Autoware v1
**Autoware Architecture 1.0** là một kiến trúc phân tầng dựa trên quy tắc (**rule-based layered architecture**). Ngay cả trong giai đoạn Autoware 2.0, stack này vẫn đóng vai trò là **stack mặc định**, trong đó khối lập kế hoạch (`Planning`) hoạt động như một bộ tạo quỹ đạo chuyển động dựa trên quy tắc.

Thiết kế phân tầng của Autoware v1 mang lại 3 ưu điểm kỹ thuật cốt lõi:
1. **Tính minh bạch (Transparency):** Làm rõ vai trò của từng mô-đun phần mềm và đơn giản hóa các giao diện giao tiếp giữa chúng.
2. **Dễ dàng hợp tác phát triển (Collaborative Development):** Giảm thiểu sự phụ thuộc chéo giữa các nhóm kỹ sư phát triển từng khối.
3. **Tính mô-đun hóa cao (Modularity):** Cho phép thay thế bất kỳ thành phần nào (ví dụ: khối `Localization`) bằng phần mềm tùy chỉnh chỉ bằng cách bao bọc (`wrap`) theo đúng chuẩn giao diện của Autoware.

Luồng xử lý dữ liệu tuân theo vòng lặp khép kín **Sense – Plan – Act**:
- **Sense (Cảm nhận & Định vị):** `Sensing` thu thập và tiền xử lý dữ liệu từ cảm biến phần cứng (`LiDAR`, `Camera`, `Radar`, `GNSS/INS`, `IMU`). `Map` cung cấp bản đồ đám mây điểm (`Point cloud map`) và bản đồ vector (`Vector map`). `Localization` ước lượng vị trí (`pose`) và vận tốc (`velocity`) của xe. `Perception` phát hiện, theo dõi, dự đoán đối tượng động và nhận diện đèn giao thông.
- **Plan (Lập kế hoạch):** `Planning` tính toán tuyến đường (`route`) và sinh quỹ đạo chuyển động (`trajectory`) an toàn thông qua bộ chọn kịch bản (`Scenario selector` như `Lane driving`, `Parking`).
- **Act (Điều khiển & Chấp hành):** `Control` tính toán lệnh điều khiển dọc và ngang để bám quỹ đạo. `Vehicle Interface` chuyển đổi các lệnh này sang định dạng riêng của từng dòng xe để truyền xuống hệ thống **Drive-by-Wire (DBW)**.

## 2. Phân tách các thành phần chính trong Autoware v1

Hệ thống Autoware v1 gồm 7 khối chức năng chính kết hợp với các gói mở rộng quản lý hệ thống (`System & Safety Extensions`):

- **Sensing:** Quản lý driver cảm biến (`LiDAR`, `Camera`, `Radar`, `GNSS/INS`, `IMU`) và tiền xử lý dữ liệu thô.
- **Map:** Cung cấp bản đồ đám mây điểm (`Point cloud map`) phục vụ định vị và bản đồ vector (`Vector map`) chứa ngữ cảnh giao thông.
- **Localization:** Ước lượng chính xác tư thế (`pose`) và vận tốc (`velocity`) của phương tiện trong hệ tọa độ bản đồ.
- **Perception:** Thực hiện phát hiện (`detection`), theo dõi (`tracking`), dự đoán (`prediction`) đối tượng động, phân đoạn vật cản (`obstacle segmentation`) và nhận diện đèn giao thông.
- **Planning:** Lập kế hoạch tuyến đường (`Mission`) và sinh quỹ đạo chuyển động (`Trajectory`) theo từng kịch bản lái xe (`Lane driving`, `Parking`).
- **Control:** Phát ra lệnh điều khiển (`Control commands`) để xe bám sát quỹ đạo từ `Planning`.
- **System & Safety Extensions:** Giám sát sức khỏe hệ thống (`autoware_diagnostic_graph_aggregator`, `autoware_system_monitor`), xử lý dừng an toàn rủi ro tối thiểu MRM (`autoware_mrm_handler`), giao diện ứng dụng `AD API`, giao tiếp thời gian thực (`agnocast`), và giao diện chuyển mạch hệ thống dự phòng (`autoware_redundancy_switcher_interface`).
- **Vehicle Interface:** Lớp cầu nối giao tiếp hai chiều giữa phần mềm Autoware và hệ thống phần cứng DBW của xe.

| Thành phần | Chức năng chính | Dữ liệu đầu vào (Inputs) | Dữ liệu đầu ra (Outputs) |
| :--- | :--- | :--- | :--- |
| **Sensing** | Tiền xử lý dữ liệu cảm biến | Dữ liệu thô LiDAR, Camera, Radar, GNSS/INS, IMU | Dữ liệu cảm biến đã tiền xử lý |
| **Map** | Cung cấp dữ liệu bản đồ | Tệp bản đồ lưu trữ | `Point cloud map`, `Vector map` |
| **Localization** | Định vị vị trí & vận tốc | Sensing, Map, Velocity status từ Vehicle | `Pose` (vị trí/hướng) & `Velocity` |
| **Perception** | Nhận thức môi trường xung quanh | Sensing, Map | Đối tượng động, trạng thái đèn giao thông |
| **Planning** | Lập lộ trình & sinh quỹ đạo | Pose/Velocity (Localization), Perception, Map | `Route` (tuyến đường), `Trajectory` (quỹ đạo) |
| **Control** | Bám quỹ đạo & phát lệnh | Trajectory (Planning), Vehicle status (Vehicle) | `Control command` |
| **Vehicle Interface** | Chuyển đổi lệnh & phản hồi | Control / Gear / Turn / Hazard commands | Lệnh chấp hành tới DBW; Status về Autoware |

## 3. Giao diện Vehicle Interface, Drive-by-Wire & Chế độ vận hành

### 3.1. Mục tiêu và Phạm vi thiết kế
- **Chuyển đổi hai chiều:** Chuyển lệnh điều khiển từ Autoware sang định dạng riêng của xe và chuyển trạng thái từ xe về các thông điệp ROS 2 chuẩn.
- **Trừu tượng hóa phần cứng:** Giao diện giữa Autoware và phương tiện độc lập hoàn toàn với phần cứng DBW bên dưới.
- **Khả năng mở rộng:** Cho phép bổ sung các lệnh đặc thù theo từng dòng xe (ví dụ: điều khiển đèn pha).
- **Ngoài phạm vi mục tiêu (Non-goals):** Thiết kế giao diện không quy định độ chính xác hay tốc độ đáp ứng vật lý của phần cứng phương tiện.

### 3.2. Cấu trúc bên trong Vehicle Interface
Thành phần `Vehicle Interface` gồm 2 nút phần mềm chính (được khởi chạy bởi `tier4_vehicle_launch` thông qua `vehicle_interface.launch.xml`):
1. **`autoware_raw_vehicle_cmd_converter`:** Nếu DBW hỗ trợ điều khiển vận tốc/gia tốc trực tiếp, lệnh được chuyển tiếp thẳng. Ngược lại, nút này dùng ma trận gia tốc (**acceleration map**) để chuyển đổi gia tốc mục tiêu thành giá trị bàn đạp ga/phanh (`accel/brake pedal values`), và chuyển lệnh ngang thành góc xoay vô lăng/bánh xe.
2. **Vehicle-specific Vehicle Interface:** Ví dụ `pacmod_interface`, đóng vai trò driver giao tiếp trực tiếp với bus CAN và phần cứng riêng của dòng xe đó.

### 3.3. Chế độ vận hành (Control Modes)
- **Yêu cầu từ Autoware (`ControlModeCommand`):** `AUTONOMOUS`, `AUTONOMOUS_STEER_ONLY`, `AUTONOMOUS_VELOCITY_ONLY`, `MANUAL`, `NO_COMMAND`.
- **Trạng thái báo cáo từ xe (`ControlModeReport`):** Bao gồm toàn bộ 5 chế độ trên và bổ sung 2 trạng thái đặc thù: **`DISENGAGED`** (đã ngắt tự hành) và **`NOT_READY`** (chưa sẵn sàng).

### 3.4. Tín hiệu điều khiển và Phản hồi (ROS 2 Topics & Services)

**Tín hiệu điều khiển gửi tới Vehicle Interface (từ `vehicle_command_gate` thuộc khối `Control`):**

| Lệnh điều khiển (Input) | Tên Topic / Service ROS 2 | Kiểu thông điệp (Message / Service Type) |
| :--- | :--- | :--- |
| Control command | `/control/command/control_cmd` | `autoware_control_msgs/msg/Control` |
| Gear command | `/control/command/gear_cmd` | `autoware_vehicle_msgs/msg/GearCommand` |
| Turn indicators command | `/control/command/turn_indicators_cmd` | `autoware_vehicle_msgs/msg/TurnIndicatorsCommand` |
| Hazard lights command | `/control/command/hazard_lights_cmd` | `autoware_vehicle_msgs/msg/HazardLightsCommand` |
| Control mode request | `/control/control_mode_request` | `autoware_vehicle_msgs/srv/ControlModeCommand` *(Service)* |
| Emergency command *(tùy chọn)* | `/control/command/emergency_cmd` | `tier4_vehicle_msgs/msg/VehicleEmergencyStamped` |
| Door command *(tùy chọn)* | `/vehicle/doors/command` | `autoware_adapi_v1_msgs/srv/SetDoorCommand` *(Service)* |

> **Chi tiết thông điệp `Control`:** Bao gồm phần điều khiển ngang (`steering tire angle` và `rotation rate`) và phần điều khiển dọc (`velocity`, `acceleration`, `jerk`).

**Tín hiệu phản hồi từ Vehicle Interface về Autoware:**

| Tín hiệu phản hồi (Output) | Tên Topic ROS 2 | Kiểu thông điệp (Message Type) |
| :--- | :--- | :--- |
| Velocity status | `/vehicle/status/velocity_status` | `autoware_vehicle_msgs/msg/VelocityReport` |
| Steering status | `/vehicle/status/steering_status` | `autoware_vehicle_msgs/msg/SteeringReport` |
| Gear status | `/vehicle/status/gear_status` | `autoware_vehicle_msgs/msg/GearReport` |
| Turn indicators status | `/vehicle/status/turn_indicators_status` | `autoware_vehicle_msgs/msg/TurnIndicatorsReport` |
| Hazard lights status | `/vehicle/status/hazard_lights_status` | `autoware_vehicle_msgs/msg/HazardLightsReport` |
| Control mode | `/vehicle/status/control_mode` | `autoware_vehicle_msgs/msg/ControlModeReport` |
| Actuation status *(tùy chọn)* | `/vehicle/status/actuation_status` | `tier4_vehicle_msgs/msg/ActuationStatusStamped` |
| Door status *(tùy chọn)* | `/vehicle/doors/status` | `autoware_adapi_v1_msgs/msg/DoorStatusArray` |

Dữ liệu `Velocity status` được truyền sang khối `Localization`, nơi gói `autoware_vehicle_velocity_converter` (thuộc khối `Sensing`) chuyển đổi nó thành `geometry_msgs/msg/TwistWithCovarianceStamped`.

## 4. An toàn vận hành, Giả định & Giới hạn kiến trúc

### 4.1. Can thiệp thủ công (Disengagement) & MRM
Việc ngắt chế độ tự hành phải được ưu tiên tức thì thông qua thao tác của tài xế an toàn:
- Nhấn **nút dừng khẩn cấp** (`emergency disengage button`).
- Can thiệp vật lý trực tiếp bằng cách **xoay vô lăng** hoặc **đạp phanh**.

Khi xảy ra lỗi hệ thống nghiêm trọng, gói `autoware_mrm_handler` điều phối **MRM (Minimal Risk Maneuver)** để đưa xe về trạng thái dừng rủi ro tối thiểu. Ngoài ra, `Vehicle Interface` hỗ trợ chẩn đoán (`Diagnostics`) để báo cáo danh sách tính năng hỗ trợ và cảnh báo nếu `Control` gọi tính năng không được phần cứng đáp ứng.

### 4.2. Giả định kỹ thuật & Giới hạn hiện tại
- **Mô hình động học Ackermann:** Lệnh lái giả định áp dụng cho nền tảng kiểu Ackermann. Nếu xe có nhiều hơn một bánh lái, góc lái trong thông điệp đại diện cho một bánh xe ảo đặt tại vị trí trung bình theo phương ngang của các bánh lái.
- **Tần số hoạt động:** Tần số thiết kế chuẩn cho `velocity_status` và `steering_status` là **10 Hz** (có thể khác tùy phần cứng hoặc trình giả lập, ví dụ `autoware_simple_planning_simulator` phát ở **40 Hz**). Lệnh từ `Control` được phát ở khoảng **33 Hz**.
- **Giả lập phần cứng:** Xe không có hộp số vật lý sẽ giả lập trạng thái hộp số trong phần mềm; xe không có đèn xi-nhan hoặc đèn khẩn cấp sẽ bỏ qua lệnh và báo trạng thái `disabled`.
- **Giới hạn thông điệp chuẩn:** Autoware v1 hiện chưa có thông điệp ROS 2 chuẩn cho phanh tay (`handbrake`), đèn pha (`headlights`), còi (`horn`) và gạt nước (`wipers`); các tính năng này yêu cầu thông điệp tùy biến theo từng dòng xe.

## 5. Câu hỏi trắc nghiệm (MCQ)

**Câu 1:** Kiến trúc Autoware 1.0 thuộc loại kiến trúc nào và giữ vai trò gì trong Autoware 2.0?
- A. Kiến trúc học sâu end-to-end; bị loại bỏ hoàn toàn trong Autoware 2.0.
- B. Kiến trúc phân tầng dựa trên quy tắc (rule-based layered architecture); vẫn là stack mặc định trong Autoware 2.0.
- C. Kiến trúc vi dịch vụ đám mây chỉ dùng cho mô phỏng.
- D. Kiến trúc hướng sự kiện không phân tầng.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Autoware 1.0 là kiến trúc phân tầng dựa trên quy tắc, và vẫn là stack mặc định trong Autoware 2.0 với khối `Planning` sinh quỹ đạo dựa trên quy tắc.
</details>

**Câu 2:** Thành phần nào trong `Vehicle Interface` chuyển đổi gia tốc mục tiêu thành giá trị chân ga/phanh (`accel/brake pedal values`)?
- A. `autoware_diagnostic_graph_aggregator`
- B. `autoware_vehicle_velocity_converter`
- C. `autoware_raw_vehicle_cmd_converter`
- D. `autoware_mrm_handler`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** `autoware_raw_vehicle_cmd_converter` sử dụng `acceleration map` để quy đổi gia tốc mục tiêu sang lệnh ga/phanh khi hệ thống DBW không nhận gia tốc trực tiếp.
</details>

**Câu 3:** Báo cáo `ControlModeReport` bổ sung thêm 2 trạng thái nào so với lệnh yêu cầu `ControlModeCommand`?
- A. `AUTONOMOUS` và `MANUAL`
- B. `AUTONOMOUS_STEER_ONLY` và `AUTONOMOUS_VELOCITY_ONLY`
- C. `DISENGAGED` và `NOT_READY`
- D. `NO_COMMAND` và `EMERGENCY`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** Ngoài 5 chế độ chung, `ControlModeReport` bổ sung `DISENGAGED` (đã ngắt tự hành) và `NOT_READY` (chưa sẵn sàng).
</details>

**Câu 4:** Thông điệp `Velocity status` từ `Vehicle Interface` được chuyển đổi sang `geometry_msgs/msg/TwistWithCovarianceStamped` để gửi cho khối nào?
- A. Khối `Perception` thông qua `autoware_mrm_handler`
- B. Khối `Localization` thông qua `autoware_vehicle_velocity_converter` thuộc `Sensing`
- C. Khối `Planning` thông qua `robot_state_publisher`
- D. Khối `Map` thông qua `pacmod_interface`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** `autoware_vehicle_velocity_converter` thuộc khối `Sensing` chuyển đổi `VelocityReport` sang `TwistWithCovarianceStamped` cho khối `Localization`.
</details>

**Câu 5:** Nhóm thiết bị ngoại vi nào hiện CHƯA có thông điệp ROS 2 chuẩn trong Autoware v1?
- A. Đèn báo rẽ (`Turn indicators`) và đèn cảnh báo nguy hiểm (`Hazard lights`)
- B. Cửa xe (`Doors`) và cần số (`Gear`)
- C. Phanh tay (`Handbrake`), đèn pha (`Headlights`), còi (`Horn`), gạt nước (`Wipers`)
- D. Tốc độ xe và góc lái bánh xe

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** Autoware v1 chưa định nghĩa thông điệp chuẩn cho `handbrake`, `headlights`, `horn`, và `wipers`; các thành phần này phải dùng thông điệp tùy biến theo dòng xe.
</details>
