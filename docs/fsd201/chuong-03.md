# Chương 3: Định vị phương tiện & Bản đồ độ phân giải cao (Localization & HD Maps)

> [!NOTE]
> **Reference Pack (Pre-Syllabus):** Tài liệu được tổng hợp 100% từ 2 nguồn kiểm chứng Tier 1: [Autoware Localization Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/localization/) và [Autoware Map Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/map/) (Autoware Foundation).

## 1. Kiến trúc khối Localization (Định vị phương tiện)

### 1.1. Mục tiêu & Yêu cầu chức năng
Thành phần **Localization** trong Autoware v1 ước lượng **vị trí (`pose`)**, **vận tốc (`twist/velocity`)** và **gia tốc (`acceleration`)** của xe tự hành trong hệ tọa độ bản đồ cố định, cung cấp đầu vào bắt buộc cho `Planning`, `Control` và `Perception`.

Ba tiêu chí thiết kế cốt lõi:
- Duy trì ước lượng liên tục, ổn định trong thời gian dài nhất có thể.
- Tự chẩn đoán độ tin cậy của ước lượng và gửi cảnh báo tới hệ thống giám sát lỗi (`error monitor`) khi phát hiện bất thường.
- Tương thích linh hoạt với nhiều cấu hình cảm biến khác nhau.

### 1.2. Kiến trúc khuyến nghị (5 mô-đun chức năng)

```text
+-----------------------------------------------------------------------------------+
|                                 SENSING & MAP INPUTS                              |
|   (LiDAR PointCloud2, IMU, Vehicle Velocity, GNSS Pose, Point Cloud & Vector Maps)|
+-----------------------------------------------------------------------------------+
                                         |
     +-----------------------------------+-----------------------------------+
     |                                   |                                   |
     v                                   v                                   v
+-----------------------+     +-----------------------+     +-----------------------+
|    Pose Estimators    |     |    Twist Estimator    |     |   Pose Initializer    |
| (NDT Matcher, YabLoc) |     |  (Gyro Odometer, etc) |     | (GNSS/User/NDT Align) |
+-----------------------+     +-----------------------+     +-----------------------+
     |                                   |                                   |
     +-------------------+---------------+-----------------------------------+
                         |
                         v
     +-----------------------------------------------+
     |  Kinematics Fusion Filter (EKF Localizer)     | ---> Kinematic State & TF (map->base_link)
     +-----------------------------------------------+
                         |
                         v
     +-----------------------------------------------+
     |            Localization Diagnostics           | ---> Diagnostics (/diagnostics)
     |  (Error Monitor, Instability Detector)        |
     +-----------------------------------------------+
```

1. **Pose Estimator (Bộ ước lượng vị trí):** Khớp dữ liệu từ cảm biến ngoại với bản đồ môi trường, xuất `geometry_msgs/msg/PoseWithCovarianceStamped`. Các gói tiêu biểu: `autoware_ndt_scan_matcher` (thuật toán NDT khớp LiDAR point cloud với bản đồ PCD), `yabloc` (camera + Vector map), `autoware_ar_tag_based_localizer`, `autoware_lidar_marker_localizer`, và `Eagleye` (GNSS + IMU). Tham số khởi chạy `pose_source` chọn nguồn mặc định là `ndt`.
2. **Twist Estimator (Bộ ước lượng vận tốc & gia tốc):** Tính vận tốc dài và vận tốc góc (`geometry_msgs/msg/TwistWithCovarianceStamped`) từ cảm biến nội thông qua `autoware_gyro_odometer` (IMU + vận tốc bánh xe; `twist_source` mặc định là `gyro_odom`). Gia tốc (`geometry_msgs/msg/AccelWithCovarianceStamped`) được tính qua `autoware_twist2accel` bằng bộ lọc thông thấp (low-pass filter).
3. **Kinematics Fusion Filter (Bộ lọc hợp nhất động học):** Gồm `autoware_ekf_localizer` (Extended Kalman Filter), `autoware_stop_filter` và `autoware_twist2accel`. EKF xuất trạng thái động học hợp nhất ở tần số mặc định **50 Hz** và phát cây tọa độ `tf` giữa `map` và `base_link`.
4. **Pose Initializer (Bộ khởi tạo vị trí ban đầu):** Xác định vị trí khởi điểm của xe khi khởi động bằng GNSS, vị trí người dùng chọn trên giao diện, hoặc căn chỉnh NDT quanh GNSS rồi cấp cho EKF.
5. **Localization Diagnostics:** Tổng hợp trạng thái từ các mô-đun và báo cáo lỗi định vị về `/diagnostics`.

### 1.3. Cây tọa độ (TF Tree)
- `map`: Khung tọa độ gốc của bản đồ.
- `base_link`: Khung tọa độ tham chiếu của xe (hình chiếu tâm trục sau xuống mặt đường).
- `earth`: Khung tọa độ ECEF (tùy chọn theo chuẩn REP-105). Autoware không phát `tf` `earth -> map` mặc định mà truyền thông tin phép chiếu qua `/map/map_projector_info`.
- `viewer`: Khung tọa độ phục vụ hiển thị trên RViz, do `autoware_map_tf_generator` phát.

## 2. Quy trình khởi tạo vị trí & Giám sát sai số

### 2.1. Quy trình khởi tạo vị trí (Pose Initialization)
Trạng thái khởi tạo được báo cáo qua topic `/localization/initialization_state` với 3 trạng thái chính:
- **`UNINITIALIZED`:** Chưa xác định được vị trí ban đầu (hoặc `UNKNOWN` trước bản tin đầu tiên).
- **`INITIALIZING`:** Đang tính toán và khớp vị trí ban đầu (ví dụ `autoware_pose_initialization_requester` xử lý GNSS hoặc căn chỉnh NDT).
- **`INITIALIZED`:** Khởi tạo thành công; EKF bắt đầu vòng lặp dự báo/cập nhật liên tục.

Người dùng hoặc hệ thống kích hoạt khởi tạo thông qua ROS 2 Service `/localization/initialize` (`autoware_localization_msgs/srv/InitializeLocalization`).

### 2.2. Giám sát sai số, Chẩn đoán & Chỉ số KPI
- **`autoware_localization_error_monitor`:** Giám sát sai số ước lượng vị trí thực tế so với ngưỡng an toàn.
- **`autoware_pose_instability_detector`:** Phát hiện mất ổn định hoặc hiện tượng nhảy/trôi vị trí đột ngột (`pose drift/jump`), xuất kết quả ra `/diagnostics` (`diagnostic_msgs/msg/DiagnosticArray`).
- **Các KPI đánh giá hệ thống định vị:**
  - *An toàn (Safety):* Tỷ lệ quãng đường trong ODD đạt độ chính xác yêu cầu; tỷ lệ phát hiện bất thường khi mất định vị; độ chính xác phát hiện xe vượt biên ODD.
  - *Tải tính toán & Độ trễ:* Đảm bảo độ trễ đủ nhỏ để đáp ứng vòng điều khiển thời gian thực của `Control`.

## 3. Kiến trúc khối Map (Bản đồ độ phân giải cao)

### 3.1. Tổng quan
Khối **Map** cung cấp dữ liệu môi trường dưới 2 dạng: hình học 3D (**Point Cloud Map**) và ngữ nghĩa giao thông (**Vector Map**), kèm tệp thông tin phép chiếu `map_projector_info.yaml` để liên kết tọa độ cục bộ với hệ tọa độ địa lý toàn cầu.

```text
+-----------------------------------------------------------------------------------+
|                                  MAP STORAGE FILES                                |
| (pointcloud_map.pcd, metadata.yaml | lanelet2_map.osm | map_projector_info.yaml)  |
+-----------------------------------------------------------------------------------+
                                         |
     +-----------------------------------+-----------------------------------+
     |                                   |                                   |
     v                                   v                                   v
+-----------------------+     +-----------------------+     +-----------------------+
| pointcloud_map_loader |     |  lanelet2_map_loader  |     | map_projection_loader |
+-----------------------+     +-----------------------+     +-----------------------+
     |                                   |                                   |
     v                                   v                                   v
 /map/pointcloud_map               /map/vector_map            /map/map_projector_info
 (To Localization, Perception)     (To Perception, Planning)  (To GNSS, AD API, etc)
```

### 3.2. Point Cloud Map (Bản đồ đám mây điểm 3D)
- **Định dạng:** Tệp `PCD` (Point Cloud Data), bắt buộc chứa tọa độ $(X, Y, Z)$, tùy chọn độ phản xạ (`intensity`) hoặc màu `RGB`.
- **Độ phân giải & Voxel Grid:** Khoảng cách điểm khuyến nghị từ **0.1 m đến 0.2 m**. `NDT Scan Matcher` tự tạo lưới voxel với độ phân giải mặc định **2.0 m**.
- **Phân mảnh & Nạp động (Divided Map & Dynamic Loading):** Với khu vực lớn, bản đồ PCD được cắt song song theo trục $X, Y$ thành các ô lưới **20 m × 20 m** kèm tệp `pointcloud_map_metadata.yaml`. Nút `pointcloud_map_loader` cung cấp cơ chế nạp vi sai (`differential`) hoặc từng phần (`partial`) quanh xe qua service `/map/get_differential_pointcloud_map`.

### 3.3. Vector Map (Lanelet2)
- **Định dạng:** Chuẩn `Lanelet2` (`.osm`) kèm phần mở rộng của Autoware (1 tệp đơn hoặc nhiều tệp kèm `lanelet2_map_metadata.yaml`).
- **Thông tin ngữ nghĩa:**
  - Hình học làn đường, đường trung tâm (`centerline`) và liên kết mạng lưới (`predecessor`, `successor`, `left/right neighbor`).
  - Quy tắc giao thông: giới hạn tốc độ, quyền ưu tiên (`right of way`), chiều di chuyển.
  - Hạ tầng giao thông: vạch dừng (`stop lines`), đèn tín hiệu (`traffic lights`), vạch sang đường (`crosswalks`), biển báo, ô/bãi đỗ xe (`parking spaces/lots`).

### 3.4. Projection Information & Các nút Loader trong `/map`
- **`map_projection_loader`:** Nạp `map_projector_info.yaml` -> `/map/map_projector_info`. Hỗ trợ các `projector_type`: `Local`, `MGRS`, `LocalCartesianUTM`, `LocalCartesian`, `TransverseMercator`; mốc độ cao `vertical_datum` theo `WGS84` hoặc `EGM2008`. *(Lưu ý: chế độ `Local` không có tham chiếu địa lý nên GNSS sẽ không hoạt động).*
- **`lanelet2_map_loader`:** Nạp bản đồ Lanelet2 -> `/map/vector_map` (`autoware_map_msgs/msg/LaneletMapBin`).
- **`pointcloud_map_loader`:** Nạp tệp PCD -> `/map/pointcloud_map` và cung cấp các service nạp động.
- **`lanelet2_map_visualization` & `vector_map_tf_generator`:** Hiển thị marker bản đồ vector trên RViz và phát khung `viewer`.
- **`map_hash_generator`:** Phát mã băm xác thực tính toàn vẹn của tệp bản đồ.

## 4. Bảng tổng hợp Mô-đun & Giao diện ROS 2

### 4.1. Khối Localization

| Mô-đun / Gói | Đầu vào chính | Đầu ra & Topic | Kiểu thông điệp / Service |
| :--- | :--- | :--- | :--- |
| **Pose Estimator** (`autoware_ndt_scan_matcher`, `yabloc`) | `PointCloud2`, `PointCloud Map` | `/localization/pose_with_covariance` | `geometry_msgs/msg/PoseWithCovarianceStamped` |
| **Twist Estimator** (`autoware_gyro_odometer`) | IMU, Vehicle Velocity | Vận tốc & vận tốc góc tới Fusion Filter | `geometry_msgs/msg/TwistWithCovarianceStamped` |
| **EKF Localizer & Twist2Accel** | Pose & Twist With Covariance | `/localization/kinematic_state`, `/localization/acceleration`, `tf map->base_link` | `nav_msgs/msg/Odometry`, `AccelWithCovarianceStamped`, `tf` |
| **Pose Initializer** (`autoware_pose_initializer`) | GNSS Pose, lệnh Service | `/localization/initialization_state`, `/localization/initialize` | `LocalizationInitializationState`, `srv/InitializeLocalization` |
| **Localization Diagnostics** | Trạng thái từ EKF & Pose Estimator | `/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` |

### 4.2. Khối Map

| Nút xử lý (Node) | Tệp đầu vào | Topic / Service đầu ra | Kiểu thông điệp / Service | Chức năng chính |
| :--- | :--- | :--- | :--- | :--- |
| `map_projection_loader` | `map_projector_info.yaml` | `/map/map_projector_info` | `MapProjectorInfo` | Cung cấp phép chiếu local <-> geodetic |
| `lanelet2_map_loader` | `lanelet2_map.osm` | `/map/vector_map` | `LaneletMapBin` | Nạp và xuất bản đồ ngữ nghĩa Lanelet2 |
| `pointcloud_map_loader` | `pointcloud_map.pcd`, metadata | `/map/pointcloud_map`, `/map/get_differential_pointcloud_map` | `PointCloud2`, `srv/GetDifferentialPointCloudMap` | Nạp bản đồ 3D và cung cấp nạp động vi sai |
| `lanelet2_map_visualization` | `/map/vector_map` | `/map/vector_map_marker` | `visualization_msgs/msg/MarkerArray` | Chuyển bản đồ vector thành marker trên RViz |

## 5. Câu hỏi trắc nghiệm (MCQ)

**Câu 1:** Topic `/localization/kinematic_state` do `EKF Localizer` xuất ra chứa thông tin gì và dùng kiểu thông điệp nào?
- A. Chỉ chứa gia tốc; `geometry_msgs/msg/AccelWithCovarianceStamped`.
- B. Chứa vị trí (`pose`) và vận tốc (`twist`); `nav_msgs/msg/Odometry`.
- C. Chứa đám mây điểm; `sensor_msgs/msg/PointCloud2`.
- D. Chứa thông tin phép chiếu; `autoware_map_msgs/msg/MapProjectorInfo`.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** EKF Localizer hợp nhất vị trí và vận tốc vào thông điệp `nav_msgs/msg/Odometry` tại `/localization/kinematic_state`.
</details>

**Câu 2:** Nút phần mềm nào nạp bản đồ PCD và cung cấp service nạp động vi sai (`/map/get_differential_pointcloud_map`) cho NDT Scan Matcher?
- A. `lanelet2_map_loader`
- B. `map_projection_loader`
- C. `pointcloud_map_loader`
- D. `autoware_pose_initializer`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** `pointcloud_map_loader` quản lý việc nạp tệp PCD toàn phần hoặc vi sai/từng phần theo vị trí xe.
</details>

**Câu 3:** Kích thước ô lưới khuyến nghị khi chia nhỏ bản đồ Point Cloud lớn (`Divided Map`) theo trục $X, Y$ là bao nhiêu?
- A. 5 m × 5 m
- B. 20 m × 20 m
- C. 50 m × 50 m
- D. 100 m × 100 m

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Bản đồ PCD chia nhỏ được cắt song song trục $X, Y$ thành các ô **20 m × 20 m** kèm tệp `pointcloud_map_metadata.yaml`.
</details>

**Câu 4:** Giá trị `projector_type` nào trong `map_projector_info.yaml` **KHÔNG** có tham chiếu địa lý, khiến định vị GNSS không hoạt động?
- A. `MGRS`
- B. `LocalCartesianUTM`
- C. `TransverseMercator`
- D. `Local`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: D.** `Local` không có tham chiếu geodetic nên GNSS và chuyển đổi kinh độ/vĩ độ trên AD API không hoạt động.
</details>

**Câu 5:** Giá trị mặc định của tham số `pose_source` trong gói `autoware_localization_launch` là gì?
- A. `yabloc`
- B. `ndt`
- C. `eagleye`
- D. `artag`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** `pose_source` hỗ trợ `ndt`, `yabloc`, `eagleye`, `artag`, `lidar-marker` và đặt mặc định là `ndt`.
</details>
