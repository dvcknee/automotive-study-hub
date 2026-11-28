# **Chapter 4: Control Systems — Hệ thống điều khiển**

## **Purposes of Control (Mục đích điều khiển)**

Hệ điều khiển dùng để: (1) giữ một biến ở giá trị yêu cầu (nhiệt độ phòng bằng thermostat, mức chất lỏng khi chiết chai, kích thước chi tiết trên máy CNC, loại gói hàng thiếu cân); (2) điều khiển trình tự sự kiện (máy dập, máy giặt tự động); (3) điều khiển việc một sự kiện có xảy ra hay không (khóa an toàn cửa máy giặt). **SISO**: một đầu vào điều khiển một đầu ra; **MIMO**: nhiều đầu vào, nhiều đầu ra.

## **Open-Loop and Closed-Loop Control (Điều khiển hở và kín)**

*In open-loop control the output has no effect on the input; in closed-loop control the output is fed back and compared with the required value to adjust the input.*

**Open-loop:** không có phản hồi. Ví dụ lò sưởi điện chọn cố định 1 kW hoặc 2 kW: nhiệt độ phòng không được điều chỉnh nếu điều kiện thay đổi (mở cửa sổ). Ưu điểm: đơn giản, rẻ, tin cậy. Nhược điểm: không chính xác, không tự sửa nhiễu.

**Closed-loop:** đầu ra được đo, so sánh với giá trị đặt, sai lệch dùng để điều chỉnh. Ví dụ phao trong két nước. Ưu điểm: chính xác, bù được nhiễu. Nhược điểm: phức tạp, đắt hơn, nhiều phần tử có thể hỏng.


**Negative feedback** (phản hồi âm) trừ tín hiệu phản hồi khỏi đầu vào, làm giảm sai lệch và ổn định hệ; **positive feedback** cộng vào, có thể làm mất ổn định.

## **Basic Elements of a Closed-Loop System (Các phần tử của hệ kín)**

**Comparison element:** so giá trị yêu cầu với giá trị đo, tạo tín hiệu sai lệch.

**Control law implementation element:** quyết định tác động điều khiển theo luật: on/off, proportional (tỉ lệ với sai lệch), integral (tích lũy sai lệch theo thời gian), derivative (theo tốc độ thay đổi sai lệch). **Controller** = phần tử so sánh + phần tử thực hiện luật điều khiển.

**Correction element (final control element, actuator):** tác động lên quá trình để sửa biến được điều khiển, ví dụ van điều khiển dòng chất lỏng, động cơ điều khiển tốc độ trục.

**Process:** đối tượng có biến cần điều khiển.

**Measurement element:** đo biến của quá trình, tạo tín hiệu cho đường phản hồi.

**Forward path** là đường từ tín hiệu sai lệch đến đầu ra (luật điều khiển  chấp hành  quá trình); **feedback path** là đường đưa tín hiệu đo về bộ so sánh. **Process control**: giữ các biến như mức, lưu lượng ở giá trị mong muốn. **Regulator**: hệ giữ đầu ra không đổi bất chấp nhiễu.

## **Case Studies (Các ví dụ hệ kín)**

**Motor shaft speed:** potentiometer đặt tốc độ; bộ khuếch đại vi sai so sánh với tín hiệu tachogenerator (vừa là bộ so sánh vừa thực hiện luật điều khiển); động cơ là chấp hành.

**Tool position:** vi xử lý so vị trí yêu cầu với vị trí đo bằng potentiometer, điều khiển động cơ bước qua bộ lái để dịch dao.

**Power steering:** sai lệch giữa góc vô lăng và vị trí bánh xe (đo bằng liên kết cơ khí) mở van thủy lực, xi lanh dẫn động bánh xe.

**Fuel pressure:** lò xo đặt áp suất yêu cầu, màng so sánh với áp suất thực; quá áp thì màng nâng nút bi mở đường hồi về bình, giữ áp suất nhiên liệu khoảng 2,5 bar trên áp suất đường nạp.

**Antilock brakes:** cảm biến tốc độ bánh xe; tốc độ giảm đột ngột báo hiệu sắp bó cứng, bộ điều khiển dùng van solenoid tăng, giữ hoặc xả áp suất phanh.

**Thickness control:** LVDT đo độ dày tấm kim loại (đúng độ dày cho đầu ra 0), sai lệch DC qua bộ khuếch đại điều khiển động cơ quay vít chỉnh trục cán trên.

**Liquid level (khí nén):** phao làm dịch điểm P; mức tăng thì van cấp khí mở, áp suất khí tăng, đẩy màng đóng bớt van vào; ống xếp (bellows) đóng lại đường khí để giữ vị trí mới. Mức giảm thì ngược lại.

**Robot gripper:** strain gauge hoặc cảm biến áp điện đo lực kẹp, so với lực yêu cầu; công tắc tiếp xúc xác nhận đã chạm vật trước khi điều khiển lực.

**Machine tool control:** lần lượt lấy lệnh từ bộ nhớ, sai lệch giữa lệnh và vị trí bàn máy điều khiển động cơ, lặp lại cho lệnh kế tiếp.

**Fluid flow:** cảm biến lưu lượng, sai lệch chỉnh van.

## **Discrete-Time (Sequential) Control (Điều khiển rời rạc, tuần tự)**

*In discrete-time (sequential) control systems, inputs change only at discrete moments, typically as on/off signals, and decisions are made with logic functions.*

Ví dụ: ấm điện tự ngắt khi cảm biến báo sôi; chiết bình (cảm biến đáy báo rỗng thì mở nước, cảm biến đỉnh báo đầy thì đóng); khoan tự động (cảm biến phôi khởi động động cơ hạ mũi khoan, cảm biến cuối hành trình đảo chiều rút mũi khoan). Các điều kiện thường kết hợp bằng logic AND, OR.

## **Digital Control Systems (Hệ điều khiển số)**

Tín hiệu analog liên tục được ADC chuyển thành số, bộ điều khiển số (vi điều khiển hoặc máy tính) tính toán, DAC chuyển đầu ra về analog. Vòng làm việc của vi điều khiển: lấy mẫu đầu vào, đọc giá trị yêu cầu và phản hồi, tính sai lệch, tính đầu ra điều khiển, xuất qua DAC, chờ chu kỳ lấy mẫu tiếp theo. Ưu điểm: lập trình được bằng phần mềm, dễ lưu thông tin, chính xác hơn, ít nhạy nhiễu; điều khiển được nhiều biến (ví dụ hệ quản lý động cơ ô tô điều khiển phun nhiên liệu, đánh lửa, tốc độ không tải).

**Bus systems**: một bộ điều khiển giao tiếp với nhiều cảm biến và chấp hành qua một bus chung, mỗi thiết bị có địa chỉ riêng, giảm dây nối. **Fieldbus** là mạng nối tiếp số hai chiều theo IEC 61158, ví dụ FOUNDATION Fieldbus, PROFIBUS PA, CAN bus (ô tô).

## **Hierarchical Control (Điều khiển phân cấp)**

Một hệ điều khiển giám sát và phối hợp các hệ khác, tạo thành kim tự tháp: các hệ cấp dưới điều khiển từng phần của quá trình, hệ giám sát (supervisory) điều chỉnh giá trị đặt hoặc thông số của chúng, và cấp quản lý cao hơn giám sát các hệ giám sát.

## **Key Distinctions (Điểm dễ nhầm)**

**Open-loop và closed-loop:** hệ hở không có phản hồi nên không tự sửa nhiễu; hệ kín dùng sai lệch giữa giá trị đặt và giá trị đo để tự sửa.

**Controller và correction element:** bộ điều khiển quyết định cần tác động bao nhiêu; phần tử chấp hành thực hiện tác động lên quá trình.

**Continuous và sequential control:** điều khiển liên tục giữ một biến analog ở giá trị đặt; điều khiển tuần tự bật tắt các hoạt động theo thứ tự dựa vào tín hiệu rời rạc.



