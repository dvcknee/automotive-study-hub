# **Chapter 3: Measurement Case Studies — Các ví dụ thiết kế hệ thống đo**

## **Design Steps (Các bước thiết kế)**

Thiết kế hệ đo đi theo trình tự: xác định yêu cầu (đại lượng, dải, độ chính xác, tốc độ, môi trường)  chọn cảm biến (dải, độ chính xác, tuyến tính, tốc độ, độ tin cậy)  chọn xử lý tín hiệu để nối với hiển thị hoặc điều khiển  chọn hiển thị, lưu trữ, truyền (song song, nối tiếp, RS-232, USB)  hiệu chuẩn và kiểm tra.

## **Temperature Measurement with a Thermistor (Đo nhiệt độ bằng thermistor)**

Yêu cầu: đo 0–100 °C, độ chính xác thô, hiển thị kim. Cảm biến: thermistor (rẻ, bền),  k ở 0 °C, 4,7 k ở 25 °C, 0,33 k ở 100 °C. Xử lý: cầu phân áp với biến trở  (0–10 k, chỉnh độ nhạy) và điện trở bảo vệ ; giới hạn công suất thermistor 250 mW.


Trường hợp xấu nhất ( V, , ):  A,  W  W, an toàn. (Slide viết mẫu số là “”, trộn lẫn đơn vị  và k; đúng là , kết quả vẫn khoảng 0,1 W.) Với  k: ở 0 °C,  V; ở 100 °C,  V. (Slide ghi 1,48 V và 5,63 V; hai giá trị này là điện áp trên phần , tức , không phải điện áp trên thermistor như công thức slide viết. Các em đối chiếu với hình mạch để biết vôn kế mắc ở đâu.) Hiệu chuẩn bằng nhiệt kế chuẩn tại các điểm nhiệt độ tham chiếu.

## **Other Case Studies (Các ví dụ khác)**

**Absolute pressure (áp suất tuyệt đối đường nạp):** màng silicon với bốn strain gauge (hai kéo, hai nén) nối thành cầu Wheatstone, vừa bù nhiệt vừa cho điện áp tỉ lệ áp suất; hiệu chuẩn bằng dead-weight tester  ( là tổng trọng lượng piston, khay và quả cân,  là tiết diện piston); đầu ra số hóa và truyền nối tiếp.

**Angular position of a shaft (góc bướm ga):** potentiometer quay, nguồn 5 V: đóng bướm ga khoảng 0,5 V, mở hết khoảng 4,3 V; op-amp so với mức chuẩn 0,5 V để có tín hiệu cao/thấp cho vi xử lý điều chỉnh tốc độ không tải.

**Air flow rate (lưu lượng khí nạp):** hot-wire anemometer: dây bạch kim nung 100–200 °C bị dòng khí làm nguội, điện trở thay đổi; dây là một nhánh cầu Wheatstone cân bằng ở lưu lượng 0, điện áp lệch cầu tỉ lệ lưu lượng. Cách khác: cảm biến xoáy, tần số khoảng 100 Hz (không tải) đến 2000 Hz (tốc độ cao).

**Fluid level (báo mức thấp):** phao từ mở reed switch khi mức quá thấp; mạch nối tiếp 39 , song song 1 k, nên điện trở đổi từ khoảng 37  lên 1 k, xử lý thành đèn báo bật/tắt.

**Relative humidity:** cảm biến điện dung (đế nhôm, lớp AlO xốp, điện cực vàng mỏng), hơi nước làm đổi hằng số điện môi; cần thêm cảm biến nhiệt độ để bù; qua ADC vào vi điều khiển, dùng bảng tra để tính độ ẩm.

**Dimension checking with LVDT:** điện áp thứ cấp ; hai vị trí đối xứng cho cùng biên độ AC, nên dùng **phase-sensitive demodulation** và bộ lọc thông thấp để có điện áp DC duy nhất cho mỗi dịch chuyển (có dấu); phi tuyến gần đầu cuộn dây được sửa bằng cuộn quấn bậc hoặc vi xử lý.

**Furnace temperature:** cặp nhiệt chromel–alumel (loại K), độ nhạy khoảng 41 V/°C (slide ghi “41 mV/°C” là nhầm đơn vị), cần bù mối nối lạnh và khuếch đại.

**Tyre pressure:** cảm biến thông minh (áp suất điện dung, nhiệt độ, xử lý tín hiệu trên một chip) với vi điều khiển và máy phát UHF trong lốp.

**Cảm biến trong ô tô:** thermistor (nhiệt độ khí, nước làm mát), áp trở silicon (áp suất đường nạp, áp suất phanh), potentiometer (vị trí bướm ga, mức nhiên liệu qua phao), cảm biến từ trở (tốc độ xe), công tắc nhỏ (vị trí cửa, số), cảm biến oxy zirconia (theo phương trình Nernst).

## **Data Acquisition (Thu thập dữ liệu)**

*Data acquisition (DAQ) is the process of converting sensor signals into digital form for analysis by a computer.*

Hệ DAQ gồm cảm biến, xử lý tín hiệu, phần cứng DAQ và máy tính có phần mềm. Card DAQ gồm bộ dồn kênh (multiplexer, thường 8–16 kênh), bộ khuếch đại đo lường, ADC (12–16 bit), giao tiếp bus và các thanh ghi (control/status register, data register). Trình tự: máy tính kích hoạt card, multiplexer chọn kênh, ADC chuyển đổi, dữ liệu vào thanh ghi, máy tính đọc. Chuyển dữ liệu bằng **interrupt** (card báo khi chuyển đổi xong, vi xử lý tạm dừng chương trình để lưu) hoặc **DMA** (dữ liệu đi thẳng vào bộ nhớ, không qua vi xử lý, nhanh hơn). Phần mềm: viết riêng hoặc dùng gói đồ họa như LabVIEW. **Data logger** đặt gần cảm biến khi cảm biến ở xa máy tính.

## **Testing and Maintenance (Kiểm tra và bảo trì)**

Ba giai đoạn kiểm tra: **pre-installation** (kiểm tra hiệu chuẩn, hoạt động của từng thiết bị), **cabling and piping** (thông mạch và điện trở cách điện của cáp; thử kín đường khí nén), **pre-commissioning** (kiểm tra toàn hệ thống và bảng điều khiển). Bảo trì gồm **breakdown/corrective** (sửa sau khi hỏng) và **preventive** (kiểm tra, bảo dưỡng, thay thế trước khi hỏng). Hoạt động: kiểm tra, điều chỉnh, thay thế, làm sạch, hiệu chuẩn lại (để bù trôi); lưu nhật ký bảo trì để chẩn đoán về sau.


