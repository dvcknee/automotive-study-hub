# Chương 14. Xe tự hành

## 1. Mục tiêu chương

- Hiểu vehicle automation dùng mechatronics, AI và multi-agent systems để hỗ trợ/người lái hoặc tự lái.
- Biết các cảm biến chính: radar, lidar, camera/optics, GPS, wheel speed sensors và processors.
- Nắm các lợi ích, hạn chế và thách thức của xe tự hành.

## 2. Nội dung bài giảng

### 2.1. Khái niệm tự động hóa xe

Vehicular automation là việc dùng cơ điện tử, trí tuệ nhân tạo và hệ thống điều khiển để hỗ trợ người lái. Xe bán tự hành có thể làm một số nhiệm vụ như giữ làn, phanh khẩn cấp, tự đỗ hoặc hỗ trợ ga/phanh/lái trong điều kiện nhất định.

Autonomous car là xe có khả năng cảm nhận môi trường và điều hướng mà không cần hoặc cần rất ít can thiệp của con người, tùy cấp độ tự hành và điều kiện hoạt động.

### 2.2. Lịch sử phát triển

Các ý tưởng xe tự hành xuất hiện từ rất sớm với điều khiển radio, đường cao tốc điều khiển điện tử, cảm biến và cảnh báo. Từ thập niên 1980-1990, laser radar, computer vision và robotic control phát triển mạnh.

Từ 2000s và 2010s, GPS, lidar, camera, bản đồ 3D, AI và hệ thống tính toán thời gian thực làm xe tự hành tiến gần ứng dụng thực tế hơn. Các cuộc thi như DARPA Urban Challenge thúc đẩy nghiên cứu rất mạnh.

### 2.3. Cảm biến chính

Radar phát hiện vật thể xa, hoạt động tốt trong nhiều điều kiện thời tiết và đo tốc độ tương đối nhờ Doppler. Lidar tạo bản đồ không gian 3D bằng laser, cho hình học môi trường chính xác. Camera cung cấp thông tin màu, làn đường, biển báo, đèn giao thông và vật thể.

GPS cho vị trí toàn cục nhưng không đủ chính xác một mình trong đô thị dày đặc, nên cần kết hợp IMU, wheel speed sensors và bản đồ. Processor/ECU xử lý fusion dữ liệu, lập kế hoạch đường đi và điều khiển xe.

### 2.4. Pipeline hoạt động

Một hệ tự hành thường gồm perception, localization, prediction, planning và control. Perception nhận biết làn đường, xe, người đi bộ, biển báo. Localization xác định xe đang ở đâu. Prediction dự đoán hành vi đối tượng khác. Planning chọn đường đi. Control biến kế hoạch thành lệnh lái, ga, phanh.

Điểm khó là mọi khối phải chạy trong thời gian thực, đủ an toàn và xử lý tình huống hiếm gặp. Xe phải đưa ra quyết định trong môi trường không hoàn hảo, có nhiễu, mưa, vật cản, hành vi người khác không đoán trước.

### 2.5. Lợi ích và thách thức

Lợi ích tiềm năng gồm giảm tai nạn do lỗi con người, tăng khả năng di chuyển cho người không lái được, tối ưu giao thông và giảm căng thẳng khi lái. Tuy nhiên có nhiều rào cản: pháp lý, đạo đức, chi phí, an ninh mạng, thời tiết, trách nhiệm khi tai nạn và niềm tin người dùng.

## 3. Công thức / ý cần nhớ

- Autonomous car cần sensing + decision + control.
- Radar đo xa/tốc độ; lidar đo hình học 3D; camera nhận dạng ngữ nghĩa.
- GPS một mình không đủ cho tự hành an toàn.
- Pipeline: perception → localization → prediction → planning → control.
- Thách thức lớn nhất không chỉ là kỹ thuật mà còn pháp lý và an toàn.

## 4. Lỗi hay nhầm

- Nghĩ chỉ cần AI/camera là đủ tự hành; thực tế cần fusion nhiều cảm biến và kiểm chứng an toàn.
- Nhầm driver assistance với fully autonomous.
- Bỏ qua cybersecurity trong xe kết nối/tự hành.


