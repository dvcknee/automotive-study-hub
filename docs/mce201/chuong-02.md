# **Chapter 2: Instrumentation System Elements — Các phần tử của hệ thống đo**

## **Displacement Sensors (Cảm biến dịch chuyển)**

Đo vị trí thẳng hoặc góc, phát hiện chuyển động hoặc sự có mặt của vật; chia thành loại tiếp xúc và không tiếp xúc.

**Potentiometer:** con trượt chạy trên phần tử điện trở; điện áp ra tỉ lệ với tỉ số điện trở đã đi qua, tức tỉ lệ với dịch chuyển thẳng hoặc góc. Rẻ, nhanh, độ chính xác vừa phải (ví dụ đo vị trí bướm ga).

**Strain gauge (điện trở lực căng):** lá kim loại, dây hoặc bán dẫn thay đổi điện trở khi bị kéo hoặc nén:


với  là gauge factor (khoảng 2 với lá kim loại). Kéo thì  tăng, nén thì  giảm. Dán lên dầm công-xôn (gauge trên bị kéo, gauge dưới bị nén) để đo dịch chuyển khoảng 1–30 mm. Nhược điểm: điện trở thay đổi theo nhiệt độ, cần bù.

**Capacitive sensor:** điện dung  đổi khi diện tích chồng  hoặc khoảng cách  thay đổi. Kiểu push–pull: một tụ tăng, một tụ giảm, đo vi sai bằng cầu AC; độ nhạy cao, tuyến tính tốt.

**LVDT (Linear Variable Differential Transformer):** một cuộn sơ cấp và hai cuộn thứ cấp giống nhau, lõi sắt từ di động, kích thích AC. Lõi ở giữa thì hai điện áp thứ cấp bằng nhau và ngược pha, đầu ra bằng 0; lõi dịch chuyển thì hiệu điện áp tỉ lệ với vị trí. Dải từ khoảng 2 mm đến vài trăm mm, phi tuyến khoảng .

**Encoder:** cho đầu ra số. **Incremental**: đĩa có rãnh và cảm biến quang tạo chuỗi xung, số xung tỉ lệ với góc quay so với mốc; độ phân giải phụ thuộc số rãnh. **Absolute**: đĩa nhiều vòng rãnh cho mã nhị phân hoặc mã Gray chỉ vị trí thật;  vòng rãnh cho  vị trí (10 vòng cho 1024 bước).

**Moiré fringes:** hai cách tử lệch nhau tạo vân; chuyển động tương đối làm vân dịch, tế bào quang đếm xung; độ phân giải đến khoảng 1 m, dùng cho máy công cụ.

**Proximity sensors (cảm biến tiệm cận):** quang (kiểu xuyên qua hoặc phản xạ, LED và photodiode/phototransistor); pyroelectric (chỉ cho điện áp khi bức xạ hồng ngoại thay đổi, dùng trong báo động); công tắc cơ (limit switch, reed switch đóng khi có nam châm); điện dung (phát hiện cả kim loại và phi kim, khoảng 3–30 mm); cảm ứng (cuộn dây AC, chỉ phát hiện kim loại, đến khoảng 8 mm).

## **Speed Sensors (Cảm biến tốc độ)**

Đo tốc độ thẳng bằng thời gian giữa hai chùm sáng bị ngắt; đo tốc độ góc bằng encoder incremental (đếm xung mỗi giây) hoặc **tachogenerator**: cuộn dây quay trong từ trường tạo điện áp có biên độ tỉ lệ với tốc độ góc.

## **Pressure Sensors (Cảm biến áp suất)**

Ba loại áp suất: **absolute** (so với chân không), **gauge** (so với áp suất khí quyển), **differential** (hiệu hai áp suất).

**Diaphragm:** màng biến dạng theo áp suất, dịch chuyển đo bằng strain gauge, điện dung hoặc LVDT; mặt sau là chân không (tuyệt đối), khí quyển (dư) hoặc áp suất thứ hai (vi sai).

**Piezoelectric:** tinh thể (thạch anh, PZT) bị nén sinh điện tích; **chỉ đo áp suất động**, không đo được áp suất tĩnh.

**Bourdon tube:** ống hình C hoặc xoắn duỗi ra khi áp suất tăng, kéo kim chỉ hoặc con trượt potentiometer.

## **Flow Measurement (Đo lưu lượng)**

**Pressure-drop methods:** chất lỏng qua chỗ thắt tăng vận tốc và giảm áp suất; lưu lượng quan hệ phi tuyến với chênh áp:


Chỗ thắt diện tích cố định: Venturi (côn từ từ, tổn thất áp thấp, chính xác , đắt), nozzle (ngắn hơn, tổn thất áp lớn hơn), Dall tube (rất ngắn), orifice plate (đĩa có lỗ, rẻ, kém chính xác hơn , dễ tắc). Chỗ thắt diện tích thay đổi: rotameter.

**Các loại khác:** turbine (rôto quay với tốc độ góc tỉ lệ lưu lượng, đếm xung từ cuộn cảm biến); ultrasonic (chênh lệch thời gian truyền xuôi và ngược dòng, hoặc dịch Doppler khi có bọt, hạt); vortex (vật cản tạo xoáy, tần số xoáy tỉ lệ lưu lượng); Coriolis (đo trực tiếp **lưu lượng khối lượng** qua độ xoắn của ống dao động, không cần bù khối lượng riêng).

## **Liquid Level (Đo mức chất lỏng)**

Các nguyên lý: phao (float) nối với potentiometer; displacer theo định luật Archimedes (lực đẩy  với trụ đứng); chênh áp tại đáy  (bể hở so với khí quyển, bể kín so với khí phía trên); cân khối lượng bình; độ dẫn điện giữa hai đầu dò (báo mức tới hạn); điện dung (chất lỏng là điện môi giữa hai ống đồng trục, điện dung đổi theo mức); siêu âm (thời gian bay của xung phản xạ, không tiếp xúc, sai số theo nhiệt độ do tốc độ âm thay đổi); bức xạ gamma (cường độ giảm theo lượng chất giữa nguồn và đầu thu, không tiếp xúc).

## **Temperature Sensors (Cảm biến nhiệt độ)**

Dựa trên các tính chất thay đổi theo nhiệt độ: giãn nở, điện trở, s.đ.đ. nhiệt điện, dòng qua tiếp giáp bán dẫn.

**Bimetallic strip:** hai kim loại có hệ số giãn nở khác nhau bị uốn cong khi nhiệt độ đổi; rẻ, bền, đáp ứng chậm (thermostat gia đình).

**Liquid-in-glass:** chất lỏng giãn nở trong ống mao dẫn.

**Resistance thermometer (RTD) và thermistor:** điện trở kim loại tăng gần tuyến tính,  (bạch kim  K); thermistor bán dẫn có điện trở thay đổi rất mạnh và phi tuyến (thường giảm khi nhiệt độ tăng).

**Thermocouple:** hai kim loại khác nhau tạo hai mối nối; nếu hai mối nối khác nhiệt độ thì sinh s.đ.đ. thực, gần đúng . Mối nối lạnh (cold junction) thường lấy chuẩn ở 0 °C. Nếu mối nối lạnh không ở 0 °C, dùng **law of intermediate temperatures**:


với  là nhiệt độ trung gian (nhiệt độ môi trường). Loại kim loại thường (E, J, K, T) rẻ; loại kim loại quý (R) đắt, ổn định.

**Semiconductor sensors:** IC như LM35 cho điện áp tuyến tính 10 mV/°C, dễ nối vi điều khiển.

**Pyrometers (hỏa kế, không tiếp xúc):** optical pyrometer so độ sáng dây tóc với vật nóng (600–3000 °C); total radiation pyrometer hội tụ toàn bộ bức xạ lên đầu thu (thermopile), đầu ra tỉ lệ với  (định luật Stefan–Boltzmann).

## **Sensor Selection (Chọn cảm biến)**

Xét yêu cầu đo (đại lượng, giá trị danh định, dải, độ chính xác, tốc độ, độ tin cậy, môi trường), yêu cầu đầu ra (để chọn xử lý tín hiệu), và đặc điểm cảm biến (dải, độ chính xác, tuyến tính, thời gian đáp ứng, tuổi thọ, nguồn, độ bền, giá). Ví dụ: đo 10–80 °C, chính xác khoảng 1 °C, đầu ra để điều khiển dòng điện: chọn nhiệt điện trở, hoặc thermistor nếu dải và độ chính xác hạn chế.

## **Signal Processing (Xử lý tín hiệu)**

**Potential divider:** biến thay đổi điện trở thành điện áp, .

**Wheatstone bridge:** cân bằng (đầu ra 0) khi . Đầu ra:


Đầu ra tỉ lệ với thay đổi điện trở cảm biến; điều kiện là không có tải ở đầu ra. Điện trở dây nối gây sai số, khắc phục bằng nối ba dây hoặc bốn dây. Ví dụ: RTD bạch kim ,  K, cầu cân bằng ở 0 °C với ,  V: /°C và  V/°C.

**Bù nhiệt cho strain gauge:** dùng dummy gauge giống hệt, không chịu lực, đặt ở nhánh đối diện của cầu để hiệu ứng nhiệt triệt nhau; hoặc cầu bốn gauge (hai kéo, hai nén) vừa bù nhiệt vừa tăng đầu ra.

**Bù mối nối lạnh cho thermocouple:** thêm điện áp bằng s.đ.đ. mà cặp nhiệt sẽ sinh ra giữa 0 °C và nhiệt độ môi trường, dùng cầu có nhiệt điện trở  cảm nhận nhiệt độ môi trường. Với , đầu ra cầu  phải bằng  (với  là độ nhạy của cặp nhiệt), nên


Ví dụ: sắt–constantan V/°C, phần tử niken ,  K,  V:  k. (Slide viết điều kiện dạng  là bị lỗi đánh máy; kết quả số khoảng 2,6 k của slide khớp với công thức trên.)

**Bảo vệ mạch:** điện trở nối tiếp và cầu chì giới hạn dòng; diode Zener chống quá áp và ngược cực; optoisolator cách ly điện giữa hai mạch.

**ADC và DAC:** ADC lấy mẫu (với tốc độ lớn hơn tốc độ Nyquist, gấp đôi tần số cao nhất), giữ mẫu (sample-and-hold), rồi mã hóa thành từ nhị phân. ADC  bit có  mức, độ phân giải  (10 bit, 10 V: khoảng 9,8 mV). Loại: successive approximation (cân bằng tốc độ và giá), ramp, flash (nhanh nhất). Ví dụ: cặp nhiệt 0,4 mV/°C, dải 0–200 °C (toàn thang 80 mV), cần độ phân giải 0,5 °C (0,2 mV): , , nên cần  bit. DAC: mỗi bit điều khiển một khóa có trọng số theo vị trí bit (3 bit: 001 là 1 V, 010 là 2 V, 100 là 4 V); **settling time** là thời gian để đầu ra ổn định trong  LSB. Ví dụ: DAC 8 bit cho 6,0 V khi từ mã là 11111111, mỗi bit thay đổi khoảng  V.

**Op-amp:** độ lợi rất lớn, trở kháng vào rất cao.


Inverting có ngõ đảo là “virtual earth” (gần 0 V). Voltage follower là non-inverting với , độ lợi 1, dùng cho cảm biến trở kháng cao. Current-to-voltage: . Voltage-to-current: . Ví dụ: khuếch đại cặp nhiệt V/°C thành 1 mV/°C cần . Charge amplifier dùng cho cảm biến áp điện.

## **Signal Transmission (Truyền tín hiệu)**

**Analogue voltage:** đơn giản nhưng dễ nhiễu và sụt áp trên dây, chỉ hợp khoảng cách ngắn.

**Current loop 4–20 mA:** dòng ít bị ảnh hưởng bởi điện trở dây và nhiễu; 4 mA ứng với giá trị 0 nên phân biệt được với đứt dây (0 mA); chuẩn công nghiệp cho khoảng cách xa.

**Digital:** nối tiếp hoặc song song; RS-232 (đến khoảng 15 m), RS-485 (đến khoảng 1200 m); ít nhạy nhiễu, phát hiện lỗi bằng parity hoặc checksum.

**Fibre optic:** miễn nhiễu điện từ, suy hao thấp, an toàn ở vùng nguy hiểm.

**Radio telemetry:** không dây, cho cảm biến quay hoặc ở xa; điều chế ASK, FSK, PSK.

**Noise (nhiễu):** gồm interference từ bên ngoài (ghép cảm ứng, ghép điện dung, nhiều điểm nối đất) và random noise trong linh kiện. Giảm bằng dây xoắn đôi, bọc kim và nối đất một điểm, bộ khuếch đại vi sai, bộ lọc.

## **Smart Sensors and MEMS (Cảm biến thông minh và MEMS)**

*A smart sensor combines the sensor, signal processing and a microprocessor in one unit.*

Có thể tự bù, tự hiệu chuẩn, tuyến tính hóa, tự chẩn đoán lỗi và giao tiếp số. Chuẩn IEEE 1451.4 chia thành STIM (smart transducer interface module: cảm biến, xử lý tín hiệu, ADC) và TEDS (transducer electronic datasheet: thông tin nhận dạng, hiệu chuẩn), cho phép cắm là chạy. **MEMS** (micro-electro-mechanical systems) tích hợp vi cảm biến, vi mạch và vi chấp hành trên một chip, ví dụ cảm biến gia tốc túi khí (tấm tụ vi mô dịch chuyển khi giảm tốc đột ngột), cảm biến áp suất y tế (màng silicon áp trở).

## **Data Presentation (Hiển thị dữ liệu)**

Ba nhóm: **indicators** (đồng hồ kim, ví dụ moving-coil meter), **illuminative displays** (LED, LCD dạng 7 đoạn hoặc ma trận điểm, màn hình CRT, LCD, OLED, plasma; giao diện GUI và mimic display), và **recorders** (ghi lại theo thời gian, dùng khi sự kiện nhanh, nhiều dữ liệu hoặc cần lưu: data logger, máy in, ghi từ). Đồng hồ moving-coil có điện trở thấp nên có thể gây **loading effect** (ảnh hưởng tải) lên mạch đo; vôn kế số có điện trở vào cao (khoảng 10 M) nên ít ảnh hưởng.



