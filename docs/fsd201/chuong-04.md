# Chương 4: Lập kế hoạch tuyến đường, Hành vi & Quỹ đạo chuyển động (Mission, Behavior & Motion Planning)

> [!NOTE]
> **Reference Pack (Pre-Syllabus):** Tài liệu được tổng hợp 100% từ nguồn kiểm chứng Tier 1: [Autoware Planning Component Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/planning/) (Autoware Foundation).

## 1. Tổng quan phân cấp khối Planning trong Autoware v1

### 1.1. Mục tiêu và Kiến trúc tổng thể
Khối **Planning** tạo ra quỹ đạo mục tiêu (`target trajectory` gồm hình dạng đường đi và hồ sơ vận tốc) đáp ứng đồng thời 3 tiêu chí: **an toàn (safe)**, **tuân thủ luật giao thông (obey traffic rules)** và **hoàn thành nhiệm vụ (complete mission)**.

Theo triết lý **Microautonomy**, Planning được mô-đun hóa để dễ mở rộng cho nhiều ODD khác nhau. Trong Autoware 2.0, hệ thống áp dụng kiến trúc **generator–selector**, trong đó bộ lập kế hoạch theo kịch bản và quy tắc (`rule-based scenario planner`) vẫn là bộ tạo quỹ đạo mặc định.

Khối Planning chia thành 3 thành phần con chính:
1. **Mission Planning:** Tính tuyến đường tổng thể từ vị trí hiện tại tới điểm đích dựa trên bản đồ vector.
2. **Planning Modules:** Lập kế hoạch hành vi và chuyển động để sinh quỹ đạo chi tiết cùng lệnh đèn báo rẽ.
3. **Validation:** Kiểm tra độc lập tính an toàn của quỹ đạo trước khi truyền sang `Control`.

```text
+-----------------------------------------------------------------------------------+
|                                  MISSION PLANNING                                 |
|            (mission_planner: Lập tuyến đường Route từ Map & AD API Goal)          |
+-----------------------------------------------------------------------------------+
                                         | Route
                                         v
+-----------------------------------------------------------------------------------+
|                                 SCENARIO SELECTOR                                 |
|              (Lựa chọn kịch bản: Lane Driving Scenario / Parking Scenario)        |
+-----------------------------------------------------------------------------------+
       |                                                                     |
       | (Lane Driving)                                                      | (Parking)
       v                                                                     v
+-----------------------------+                               +-----------------------------+
|      BEHAVIOR PLANNING      |                               |      FREESPACE PLANNING     |
| (behavior_path_planner &    |                               |  (costmap_generator &       |
|  behavior_velocity_planner) |                               |   freespace_planner)        |
+-----------------------------+                               +-----------------------------+
       | Path & Velocity                                                     | Trajectory
       v                                                                     |
+-----------------------------+                                              |
|       MOTION PLANNING       |                                              |
| (elastic_band_smoother,     |                                              |
|  path_optimizer,            |                                              |
|  motion_velocity_planner,   |                                              |
|  velocity_smoother)         |                                              |
+-----------------------------+                                              |
       | Trajectory                                                          |
       +------------------------------+--------------------------------------+
                                      | Trajectory
                                      v
+-----------------------------------------------------------------------------------+
|                                 PLANNING VALIDATOR                                |
|        (Kiểm tra va chạm, gia tốc, độ trễ trước khi xuất tới Control Block)       |
+-----------------------------------------------------------------------------------+
```

### 1.2. Scenario Selector (Bộ chọn kịch bản)
Do lái xe trên đường có làn và đỗ xe trong không gian tự do đòi hỏi thuật toán khác nhau, nút `autoware_scenario_selector` chuyển đổi giữa hai kịch bản:
- **Lane Driving Scenario:** Dùng cho đường giao thông tiêu chuẩn (đi qua `Behavior Planning` -> `Motion Planning`).
- **Parking Scenario:** Dùng trong bãi đỗ hoặc không gian hẹp, kết hợp `costmap_generator` (tạo bản đồ chi phí) và `freespace_planner` (tìm đường tiến/lùi tự do).

## 2. Lập kế hoạch hành vi (Behavior Planning)

Tầng `Behavior Planning` quyết định hành vi tuân thủ luật giao thông thông qua 2 nút dạng plugin:

### 2.1. Behavior Path Planner (`autoware_behavior_path_planner`)
Sinh đường đi sơ bộ (`Path`) kèm vùng có thể di chuyển (`Drivable Area`):
- **Lane Following:** Tạo đường tham chiếu dọc theo đường trung tâm làn (`lane centerline`) từ bản đồ Lanelet2.
- **Lane Change (`autoware_behavior_path_lane_change_module`):** Tính đường chuyển sang làn kế cận để bám lộ trình hoặc vượt xe.
- **Static Obstacle Avoidance (`autoware_behavior_path_static_obstacle_avoidance_module`):** Đánh lái tránh vật cản tĩnh (như xe đỗ ven đường).
- **Pull Over & Pull Out (`goal_planner_module` / `start_planner_module`):** Tấp vào lề để dừng/đỗ và xuất phát nhập lại làn chính.
- **Mô-đun mở rộng:** `Side shift` (dịch làn theo lệnh ngoại vi), `Bidirectional traffic` (đường hai chiều hẹp), `Avoidance by lane change`.

### 2.2. Behavior Velocity Planner (`autoware_behavior_velocity_planner`)
Tính giới hạn vận tốc và các điểm dừng bắt buộc theo luật giao thông:
- **Stop Line:** Tạo điểm dừng bắt buộc trước vạch dừng trên bản đồ.
- **Intersection:** Quản lý rẽ tại giao lộ — kiểm tra xe ngược chiều (`oncoming vehicle`), vùng che khuất (`occlusion`), ùn tắc phía sau giao lộ (`traffic jam detection`) và nhập làn từ đường nội bộ.
- **Crosswalk & Walkway:** Giảm tốc hoặc dừng an toàn khi có người đi bộ băng qua đường.
- **Traffic Light:** Nhận trạng thái đèn từ `Perception` và đặt điểm dừng khi đèn đỏ/vàng.
- **Blind Spot:** Kiểm tra điểm mù phía sau đối với xe 2 bánh khi rẽ tại giao lộ.
- **Mô-đun mở rộng:** `Detection area`, `No stopping area`, `Speed bump`, `No drivable lane`, `Virtual traffic light`, `Occlusion spot`.

## 3. Lập kế hoạch chuyển động (Motion Planning)

Tiếp nhận `Path` từ tầng Behavior để sinh `Trajectory` mượt mà, khả thi về mặt động học và êm ái cho hành khách:

### 3.1. Tối ưu hóa & Làm mượt đường đi
- **Elastic Band Smoother (`autoware_path_smoother`):** Làm mượt các đoạn gấp khúc của `Path`.
- **Path Optimizer (`autoware_path_optimizer`):** Tối ưu đường đi khả thi về mặt động học nằm gọn trong `Drivable Area`, hỗ trợ lái trong không gian hẹp và dừng xe nếu có nguy cơ đè ra ngoài biên `Drivable Area`.

### 3.2. Điều chỉnh vận tốc theo vật cản (`autoware_motion_velocity_planner`)
- **Obstacle Stop:** Tạo điểm dừng an toàn phía trước vật cản chắn đường.
- **Obstacle Slow Down:** Giảm tốc khi đi sát vật cản ven đường.
- **Obstacle Cruise:** Điều khiển hành trình thích ứng (**ACC**), giữ khoảng cách an toàn với xe phía trước và xử lý tình huống xe khác tạt đầu (`cut-in`).
- **Mô-đun bổ sung:** `Dynamic obstacle stop`, `Out of lane`, `Obstacle velocity limiter`, `Run out` (phòng ngừa đối tượng lao ra bất ngờ).

### 3.3. Làm mượt vận tốc & Kiểm tra vật cản xung quanh
- **Motion Velocity Smoother (`autoware_velocity_smoother`):** Áp giới hạn gia tốc (`acceleration`), độ giật (`jerk`) và giảm tốc khi vào cua (`curve deceleration`) theo `lateral_acceleration_limits`; thuật toán mặc định là **`JerkFiltered`**.
- **Surround Obstacle Checker (`autoware_surround_obstacle_checker`):** Chỉ hoạt động khi xe đang dừng; giữ xe đứng yên nếu phát hiện người hoặc vật cản quá sát thân xe trước khi khởi hành.

## 4. Luồng dữ liệu & Giao diện ROS 2

### 4.1. Giao diện nội bộ (Internal Interfaces)
- **`Route` (`/planning/mission_planning/route`):** Danh sách ID làn đường (`autoware_planning_msgs/msg/LaneletRoute`) nối từ điểm xuất phát đến điểm đích.
- **`Path` (`autoware_planning_msgs/msg/Path`):** Đường đi không gian kèm vận tốc thô với khoảng cách giữa các điểm khoảng **1 m**, đồng thời chứa đường biên trái/phải (`left and right bounds`) biểu diễn `Drivable Area`.
- **`Trajectory` (`autoware_planning_msgs/msg/Trajectory`):** Chuỗi điểm tư thế (`pose`), vận tốc (`twist`) và gia tốc (`acceleration`) mượt mà có khoảng thời gian giữa các điểm là **0.1 s** và tầm nhìn dự báo khoảng **10 s**. Sau khi qua `planning_validator`, quỹ đạo được xuất tại `/planning/trajectory`.

### 4.2. Giao diện ngoài (External Interfaces)
- **Inputs:** `/map/vector_map`, `/perception/object_recognition/objects`, `/perception/obstacle_segmentation/pointcloud`, `/perception/occupancy_grid_map/map`, `/perception/traffic_light_recognition/traffic_signals`, `/localization/kinematic_state`, `/planning/scenario_planning/max_velocity_default`, và các service duyệt thao tác RTC (`/planning/cooperate_commands/`).
- **Outputs:** `/planning/trajectory`, `/planning/turn_indicators_cmd`, `/planning/hazard_lights_cmd`, `/diagnostics`, và `/planning/planning_factors/<module>`.

| Tầng / Sub-component | Đầu vào chính | Đầu ra chính | Gói phần mềm chính | Chức năng cốt lõi |
| :--- | :--- | :--- | :--- | :--- |
| **Mission Planning** | Vector Map, Goal/Checkpoints | `Route` (`LaneletRoute`) | `autoware_mission_planner_universe` | Lập tuyến đường tổng thể qua các ID làn |
| **Scenario Selector** | Route, Kinematic state | Kịch bản lái | `autoware_scenario_selector` | Chuyển đổi `Lane Driving` <-> `Parking` |
| **Behavior Path** | Route, Vector Map, Objects | `Path` & `Drivable Area` | `autoware_behavior_path_planner` | Bám làn, chuyển làn, tránh vật cản, tấp lề |
| **Behavior Velocity** | Path, Traffic lights, Map | Path kèm giới hạn vận tốc | `autoware_behavior_velocity_planner` | Vạch dừng, giao lộ, đèn tín hiệu, người đi bộ |
| **Motion Planning** | Path, Drivable Area, Objects | Trajectory thô | `elastic_band_smoother`, `path_optimizer`, `motion_velocity_planner` | Làm mượt, tối ưu động học, dừng/giảm tốc/ACC |
| **Velocity Smoother** | Trajectory thô | Trajectory đã làm mượt | `autoware_velocity_smoother` | Giới hạn gia tốc, độ giật, giảm tốc vào cua (`JerkFiltered`) |
| **Validation** | Trajectory | Trajectory an toàn | `autoware_planning_validator` | Kiểm tra va chạm, gia tốc, độ trễ trước khi gửi `Control` |

## 5. Câu hỏi trắc nghiệm (MCQ)

**Câu 1:** Trong thông điệp `Path` do Behavior Planning truyền sang Motion Planning, vùng có thể di chuyển (`Drivable Area`) được lưu ở đâu?
- A. Trường `header` của `PointCloud2`.
- B. Hai đường biên giới hạn trái và phải (`left and right bounds`) của `Path`.
- C. Chuỗi mã hóa `MGRS` của bản đồ vector.
- D. Service `/planning/cooperate_commands`.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Thông điệp `autoware_planning_msgs/msg/Path` biểu diễn `Drivable Area` qua cặp biên trái và phải (`left and right bounds`).
</details>

**Câu 2:** Nút phần mềm nào chuyển đổi giữa kịch bản `Lane Driving` và `Parking`?
- A. `autoware_mission_planner_universe`
- B. `autoware_velocity_smoother`
- C. `autoware_scenario_selector`
- D. `autoware_planning_validator`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** `autoware_scenario_selector` nhận `Route` và chọn luồng thực thi `Lane Driving` hoặc `Parking`.
</details>

**Câu 3:** Khoảng thời gian (`time interval`) tiêu chuẩn giữa các điểm trên `autoware_planning_msgs/msg/Trajectory` gửi tới `Control` là bao nhiêu?
- A. `1.0 s`
- B. `0.5 s`
- C. `0.1 s`
- D. `0.01 s`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** Quỹ đạo `Trajectory` có tầm nhìn khoảng `10 s` với bước thời gian chuẩn giữa các điểm là `0.1 s`.
</details>

**Câu 4:** Plugin nào trong `Motion Velocity Planner` đảm nhận tính năng Điều khiển hành trình thích ứng (`ACC`)?
- A. `Obstacle Stop`
- B. `Obstacle Slow Down`
- C. `Obstacle Cruise`
- D. `Surround Obstacle Checker`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** `autoware_motion_velocity_obstacle_cruise_module` giữ khoảng cách an toàn bám theo xe trước và xử lý tình huống tạt đầu (`cut-in`).
</details>

**Câu 5:** `Surround Obstacle Checker` hoạt động trong điều kiện nào?
- A. Khi xe chạy tốc độ cao trên cao tốc.
- B. Chỉ khi xe đang dừng, giữ xe không khởi hành nếu phát hiện vật cản quá sát thân xe.
- C. Khi tìm chỗ đỗ trong bãi xe.
- D. Khi chuyển làn vượt xe.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** `autoware_surround_obstacle_checker` chỉ kích hoạt ở trạng thái xe đang dừng để ngăn khởi hành khi có người hoặc vật cản ở sát xe.
</details>
