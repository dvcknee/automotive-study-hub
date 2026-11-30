# Chương 2: Cảm biến, Nhận thức môi trường & Phát hiện làn đường (Sensing, Perception & Lane Detection)

> [!NOTE]
> **Reference Pack (Pre-Syllabus):** Tài liệu được tổng hợp 100% từ 3 nguồn kiểm chứng Tier 1 & Tier 2: [Autoware Sensing Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/sensing/), [Autoware Perception Design](https://autowarefoundation.github.io/autoware-documentation/main/design/autoware-architecture-v1/components/perception/) và [Algorithms for Automated Driving — Lane Detection Overview](https://thomasfermi.github.io/Algorithms-for-Automated-Driving/LaneDetection/LaneDetectionOverview.html).

## 1. Pipeline Sensing (Cảm nhận & Tiền xử lý dữ liệu)

### 1.1. Vai trò và Kiến trúc khởi chạy
Thành phần **Sensing** trong Autoware v1 chịu trách nhiệm chuẩn hóa định dạng đầu vào và thực hiện tiền xử lý sơ cấp cho dữ liệu cảm biến thô với 2 mục tiêu:
- **Trừu tượng hóa định dạng cảm biến:** Giúp hệ thống dùng linh hoạt phần cứng từ nhiều nhà cung cấp (`vendors`) khác nhau mà không phải sửa các khối xử lý phía sau.
- **Tiền xử lý dùng chung:** Lọc nhiễu và hiệu chỉnh dữ liệu sơ cấp phục vụ đồng thời cho `Localization` và `Perception`.

Cấu trúc khởi chạy (`launch packages`): gói cấu hình bộ cảm biến (như `sample_sensor_kit_launch`) nạp các driver và pipeline tiền xử lý tương ứng thông qua hai gói dùng chung là `autoware_sensor_driver_launch` (driver LiDAR dựa trên `Nebula`) và `autoware_sensing_launch`.

### 1.2. Pipeline xử lý theo từng loại cảm biến
- **LiDAR:**
  - *Định dạng thô:* `sensor_msgs/msg/PointCloud2`.
  - *Tiền xử lý:* `autoware_pointcloud_preprocessor` (hoặc bản tăng tốc GPU `autoware_cuda_pointcloud_preprocessor`) thực hiện cắt vùng (`crop`), bù biến dạng chuyển động (`motion distortion correction`), loại điểm ngoại lệ (`outlier removal`) và ghép đám mây điểm từ nhiều LiDAR (`concatenation`).
  - *Đầu ra chính:* `/sensing/lidar/concatenated/pointcloud`.
- **Camera:**
  - *Định dạng thô:* `sensor_msgs/msg/Image` hoặc dạng nén `sensor_msgs/msg/CompressedImage`.
  - *Đặc điểm:* `Sensing` không chứa nút xử lý riêng cho camera; driver phát thẳng ảnh (ví dụ `/sensing/camera/traffic_light/image_raw`) để `Perception` hoặc `Localization` đọc và giải nén trực tiếp khi cần.
- **Radar:**
  - *Định dạng thô:* `radar_msgs/msg/RadarScan`, `radar_msgs/msg/RadarTracks` hoặc `autoware_sensing_msgs/msg/RadarObjects`.
  - *Tiền xử lý:* Các gói `autoware_radar_*` lọc nhiễu, phân tách mục tiêu tĩnh/động và chuyển đổi sang định dạng chuẩn của Autoware.
  - *Đầu ra chính:* `/sensing/radar/detected_objects`.
- **IMU & GNSS/INS:**
  - *IMU:* `sensor_msgs/msg/Imu` đi qua `autoware_imu_corrector` để hiệu chỉnh `gyro offset`, tỉ lệ (`scale`), độ lệch chuẩn và ước lượng trôi `gyro bias` -> `/sensing/imu/imu_data`.
  - *GNSS/INS:* `sensor_msgs/msg/NavSatFix`, `GnssInsOrientationStamped`, `TwistWithCovarianceStamped`, `AccelWithCovarianceStamped` được `autoware_gnss_poser` chuyển đổi thành tư thế `base_link` trong khung tọa độ `map` -> `/sensing/gnss/pose_with_covariance`.
- **Vehicle Velocity:** `autoware_vehicle_msgs/msg/VelocityReport` được `autoware_vehicle_velocity_converter` chuyển sang `geometry_msgs/msg/TwistWithCovarianceStamped` tại `/sensing/vehicle_velocity_converter/twist_with_covariance`.

## 2. Pipeline Perception (Nhận thức môi trường)

### 2.1. Triết lý thiết kế Microautonomy
Khối `Perception` nhận đầu vào từ `Sensing`, `Localization`, `Map` và dữ liệu `V2X` từ API, bổ sung thông tin ngữ nghĩa (`semantic information`) về môi trường và truyền sang `Planning`.

- **Mục tiêu (Goals):** Đáp ứng các chức năng nhận thức cơ bản cho một Miền thiết kế vận hành (`ODD`) đơn giản và cung cấp nền tảng mô-đun mở để tích hợp thuật toán của bên thứ ba.
- **Ngoài phạm vi mục tiêu (Non-goals):** Không tối ưu riêng cho một ODD đóng hẹp; không đặt mục tiêu "độ chính xác 100% không có lỗi" hay vượt qua khả năng nhận thức của con người.

### 2.2. Bốn Sub-components cốt lõi của Perception

#### 1) Object Recognition (Nhận dạng đối tượng động)
Thực hiện 3 tác vụ nối tiếp: phát hiện (`detection`), theo dõi (`tracking`) và dự đoán quỹ đạo (`prediction`).
- **Phân lớp (`ObjectClassification`):** `UNKNOWN`, `CAR`, `TRUCK`, `BUS`, `TRAILER`, `MOTORCYCLE`, `BICYCLE`, `PEDESTRIAN`, `ANIMAL`, `HAZARD`, `OVER_DRIVABLE` (có thể cán qua), `UNDER_DRIVABLE` (có thể chui qua), kèm nón giao thông (`traffic cones`) và mảnh vỡ mặt đường (`road debris`: thùng carton, thùng dầu, thùng rác, gỗ).
- **Các gói thuật toán tiêu biểu:**
  - *3D LiDAR DNN:* `autoware_lidar_centerpoint`, `autoware_lidar_transfusion`, `autoware_bevfusion`.
  - *Camera–LiDAR Fusion:* `autoware_bevfusion`, `autoware_image_projection_based_fusion` (`PointPainting`).
  - *Camera DNN:* 2D (`autoware_tensorrt_yolox`); 3D đa camera (`autoware_tensorrt_bevdet`, `autoware_camera_streampetr`, `autoware_tensorrt_bevformer`).
  - *Clustering & Segmentation LiDAR:* `autoware_euclidean_cluster`, `autoware_ptv3`, `autoware_lidar_frnet`.
  - *Radar Fusion:* `autoware_object_sorter`, `autoware_radar_fusion_to_detected_object`.
  - *Tracking:* `autoware_multi_object_tracker` hỗ trợ tối đa **12 kênh phát hiện** (`input/detection01` đến `12`) với cấu hình độ tin cậy riêng (`input_channels.param.yaml`).
  - *Prediction:* `autoware_map_based_prediction`, `autoware_simpl_prediction` dựa trên bản đồ vector để dự đoán hướng di chuyển khả dĩ.

#### 2) Obstacle Segmentation (Phân đoạn vật cản)
Tách các điểm `point cloud` thuộc vật cản mà xe bắt buộc phải tránh hoặc dừng lại:
- **Bao gồm:** Toàn bộ đối tượng động, vỉa hè (`curbs`), cọc rào (`bollards`), rào chắn (`barriers`), cây cối, tường và tòa nhà.
- **Loại trừ:** Cỏ, nước bắn, khói/hơi nước, báo chí, túi nilon.
- **Gói tiêu biểu:** `autoware_ground_segmentation`, `autoware_compare_map_segmentation`.

#### 3) Occupancy Grid Map (Bản đồ lưới chiếm giữ)
Xác định các **vùng bị che khuất / điểm mù** (`occluded areas / blind spots`) nơi cảm biến không quét tới và đối tượng động có thể bất ngờ xuất hiện. Gói tiêu biểu: `autoware_probabilistic_occupancy_grid_map`.

#### 4) Traffic Light Recognition (Nhận diện đèn giao thông)
Phân loại màu sắc đèn tín hiệu và hướng mũi tên rẽ bằng ảnh camera kết hợp vị trí ngữ cảnh từ `Vector map`. Gói tiêu biểu: `autoware_traffic_light_fine_detector`, `autoware_traffic_light_classifier`.

## 3. Pipeline phát hiện làn đường (Lane Detection)

Pipeline biến đổi ảnh từ camera hành trình (`dashcam`) thành mô hình toán học của biên làn đường phục vụ điều khiển bám làn:

```text
+------------------+     +--------------------------+     +-------------------------------+     +---------------------------+
|  Dashcam Image   | --> | Lane Boundary            | --> | Inverse Perspective Mapping   | --> | Polynomial Fitting        |
|  (RGB Input)     |     | Segmentation (Neural Net)|     | (Pixels -> Meters in BEV)     |     | y(x) = c0 + c1*x + ...    |
+------------------+     +--------------------------+     +-------------------------------+     +---------------------------+
```

### 3.1. Tạo dữ liệu huấn luyện trong Carla Simulator
Để huấn luyện mạng nơ-ron sâu, dữ liệu được thu thập trong trình mô phỏng **Carla** bằng camera RGB gắn trên xe. Nhãn huấn luyện (`label image`) được sinh tự động bằng cách chiếu tọa độ 3D của biên làn từ **HD Map** lên mặt phẳng ảnh 2D thông qua **mô hình camera lỗ kim (`pinhole camera model`)**, thu được cặp dữ liệu `(ảnh RGB thô, ảnh nhãn biên làn)`.

### 3.2. Phân đoạn biên làn đường (Lane Boundary Segmentation)
Mạng nơ-ron sâu (theo hướng tiếp cận baseline của Van Gansbeke et al.) dự đoán phân phối xác suất cho từng pixel $i$:
- $p_i(\text{left boundary})$: xác suất pixel thuộc biên làn trái.
- $p_i(\text{right boundary})$: xác suất pixel thuộc biên làn phải.
- Xác suất pixel không thuộc làn đường.

### 3.3. Chuyển đổi Pixel sang Mét bằng Inverse Perspective Mapping (IPM)
Phép chiếu ảnh 2D làm mất thông tin chiều sâu. **Inverse Perspective Mapping (IPM)** khôi phục tọa độ thực tế $(x, y, z)$ tính bằng mét trên mặt đường theo góc nhìn từ trên xuống (**Bird's Eye View — BEV**) dựa trên 2 điều kiện:
1. **Giả định mặt đường bằng phẳng** (`flat road assumption`).
2. Biết trước **chiều cao và góc nghiêng của camera** so với mặt đường.

Kết quả thu được danh sách điểm không gian kèm xác suất $(x_i, y_i, p_i(\text{left boundary}))$ và tương ứng cho biên phải.

### 3.4. Lọc điểm & Khớp đa thức bậc 3 (Polynomial Fitting)
Các điểm có xác suất $p_i$ thấp bị lọc bỏ. Tập điểm tọa độ $(x_i, y_i)$ còn lại được khớp đường cong đa thức bậc 3 cho biên trái $y_l(x)$ và biên phải $y_r(x)$:

$$y(x) = c_0 + c_1 x + c_2 x^2 + c_3 x^3$$

Trong đó $x, y$ là tọa độ mặt đường tính theo đơn vị mét. Đường trung tâm (**centerline**) nằm giữa $y_l(x)$ và $y_r(x)$ được trích xuất làm đường tham chiếu (`reference path`) gửi sang khối `Control` cho bài toán giữ làn (`lane-keeping`).

## 4. Bảng so sánh cảm biến & mô-đun nhận thức

### 4.1. So sánh cảm biến trong Sensing Stack

| Loại cảm biến | Thông điệp ROS 2 thô | Gói tiền xử lý | Tác vụ xử lý cốt lõi | Output Topic chính |
| :--- | :--- | :--- | :--- | :--- |
| **LiDAR** | `sensor_msgs/msg/PointCloud2` | `autoware_pointcloud_preprocessor` | Crop, bù biến dạng chuyển động, lọc ngoại lệ, ghép đám mây điểm | `/sensing/lidar/concatenated/pointcloud` |
| **Camera** | `sensor_msgs/msg/Image` / `CompressedImage` | Không có (driver phát thẳng) | `Perception`/`Localization` đọc và giải nén trực tiếp | `/sensing/camera/...` |
| **Radar** | `RadarScan` / `RadarTracks` / `RadarObjects` | `autoware_radar_*` | Lọc nhiễu, lọc tĩnh/động, chuyển đổi thông điệp | `/sensing/radar/detected_objects` |
| **IMU** | `sensor_msgs/msg/Imu` | `autoware_imu_corrector` | Hiệu chuẩn gyro offset/scale/std dev, ước lượng gyro bias | `/sensing/imu/imu_data` |
| **GNSS/INS** | `sensor_msgs/msg/NavSatFix` | `autoware_gnss_poser` | Chuyển đổi tọa độ GNSS/INS sang `pose` trong khung `map` | `/sensing/gnss/pose_with_covariance` |

### 4.2. So sánh các Sub-components trong Perception Stack

| Sub-component | Đầu vào chính | Chức năng chính | Thành phần bao gồm | Giới hạn / Không bao gồm |
| :--- | :--- | :--- | :--- | :--- |
| **Object Recognition** | Point cloud, Camera, Radar | Phát hiện, theo dõi, dự đoán đối tượng động | Xe cộ, người đi bộ, xe đạp, động vật, nón giao thông, mảnh vỡ | Không bao gồm vật thể tĩnh thuộc cấu trúc bản đồ |
| **Obstacle Segmentation** | Point cloud, Point cloud map | Tách điểm vật cản cần tránh hoặc dừng | Đối tượng động, vỉa hè, cọc rào, rào chắn, cây, tường, tòa nhà | Loại trừ cỏ, nước bắn, khói/hơi nước, báo chí, túi nilon |
| **Occupancy Grid Map** | Point cloud | Xác định điểm mù / vùng bị che khuất | Vùng thiếu dữ liệu cảm biến nơi vật thể có thể xuất hiện bất ngờ | Không định danh lớp đối tượng |
| **Traffic Light Recognition** | Camera image, Vector map | Phân loại trạng thái đèn & mũi tên rẽ | Màu đèn (xanh/vàng/đỏ), mũi tên hướng rẽ | Cần vị trí đèn gợi ý từ `Vector map` |

## 5. Câu hỏi trắc nghiệm (MCQ)

**Câu 1:** Trong khối `Sensing` của Autoware, dữ liệu đám mây điểm thô từ LiDAR sử dụng kiểu thông điệp ROS 2 chuẩn nào?
- A. `geometry_msgs/msg/PoseStamped`
- B. `sensor_msgs/msg/PointCloud2`
- C. `autoware_sensing_msgs/msg/RadarObjects`
- D. `sensor_msgs/msg/Image`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Dữ liệu đám mây điểm thô từ LiDAR dùng thông điệp chuẩn `sensor_msgs/msg/PointCloud2`.
</details>

**Câu 2:** Gói phần mềm nào thực hiện bù biến dạng do chuyển động (`motion distortion correction`) và ghép nối đám mây điểm LiDAR?
- A. `autoware_gnss_poser`
- B. `autoware_imu_corrector`
- C. `autoware_pointcloud_preprocessor`
- D. `autoware_vehicle_velocity_converter`

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** `autoware_pointcloud_preprocessor` (hoặc bản CUDA) đảm nhận crop, bù biến dạng chuyển động, lọc ngoại lệ và ghép đám mây điểm.
</details>

**Câu 3:** Đối tượng nào sau đây **NẰM TRONG** phạm vi vật cản cần tránh của `Obstacle Segmentation` trong Autoware?
- A. Khói và hơi nước
- B. Nước bắn
- C. Vỉa hè (`curbs`) và cọc rào (`bollards`)
- D. Túi nilon và báo chí

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: C.** `Obstacle Segmentation` giữ lại đối tượng động, vỉa hè, cọc rào, rào chắn, cây cối, tường/tòa nhà; và loại trừ cỏ, nước bắn, khói/hơi nước, báo chí, túi nilon.
</details>

**Câu 4:** Kỹ thuật **Inverse Perspective Mapping (IPM)** chuyển đổi vị trí pixel sang tọa độ mét $(x, y, z)$ trên mặt đường dựa trên giả định cốt lõi nào?
- A. Môi trường không có điểm mù.
- B. Mặt đường bằng phẳng (`flat road assumption`) kèm chiều cao và góc nghiêng camera đã biết.
- C. Vận tốc xe luôn bằng $0$.
- D. Mọi đối tượng đều là hình hộp chữ nhật.

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** IPM khôi phục tọa độ thực địa từ ảnh 2D nhờ giả định mặt đường phẳng cùng thông số chiều cao và góc nghiêng camera.
</details>

**Câu 5:** Mô hình toán học biểu diễn biên làn đường sau bước khớp đường cong (`Polynomial Fitting`) có dạng nào?
- A. $y(x) = c_0 + c_1 x$
- B. $y(x) = c_0 + c_1 x + c_2 x^2 + c_3 x^3$
- C. $y(x) = c_0 e^x$
- D. $y(x) = c_0 \sin(x) + c_1 \cos(x)$

<details>
<summary>Đáp án & Giải thích</summary>

**Đáp án đúng: B.** Pipeline khớp đa thức bậc 3 $y(x) = c_0 + c_1 x + c_2 x^2 + c_3 x^3$ với $(x, y)$ đo bằng mét trên mặt đường.
</details>
