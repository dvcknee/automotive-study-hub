# **Chapter 13: Control Systems — Thiết kế hệ thống điều khiển**

## **Controllers in the s-Domain (Bộ điều khiển trong miền s)**


P: tăng  làm đáp ứng nhanh hơn và giảm (nhưng không loại bỏ) offset. PD: dự đoán thay đổi sai lệch, tăng hệ số tắt dần nhưng nhạy nhiễu. PI: loại bỏ offset. Chọn P, PI hay PID tùy yêu cầu độ chính xác xác lập, độ tắt dần, tốc độ và độ nhạy nhiễu. Ví dụ PD với đối tượng bậc hai: hàm truyền vòng hở .

## **Proportional Offset (Sai lệch tĩnh của điều khiển tỉ lệ)**

Phản hồi đơn vị, , , bậc đơn vị:


: ; : ; : . Tăng  làm offset nhỏ dần, nhưng chỉ tiến về 0 khi .

## **Disturbance Rejection (Khử nhiễu)**

Với nhiễu ở đầu vào đối tượng  và ở đầu ra :


Các số hạng nhiễu đều chia cho : tăng  thì khử nhiễu tốt hơn.

## **Integral Wind-up and Bumpless Transfer (Bão hòa tích phân và chuyển chế độ không giật)**

**Integral wind-up:** chấp hành có giới hạn (van chỉ từ đóng đến mở hết). Khi chấp hành bão hòa mà khâu tích phân vẫn tích lũy, đầu ra bộ điều khiển vượt quá khả năng chấp hành; khi sai lệch giảm, tích phân phải “xả” (unwind) trước khi chấp hành phản ứng, làm chậm điều khiển. Giải pháp: mạch anti-wind-up ngắt tích phân khi bão hòa.

**Bumpless transfer:** khi chuyển từ manual sang automatic, đầu ra PID có thể khác đầu ra manual, gây bước nhảy đột ngột ở van, bơm. Giải pháp: đưa đầu ra hiện tại về khối PID trong lúc chuyển để đầu ra PID bằng đầu ra manual; hầu hết bộ điều khiển hiện đại có sẵn chức năng này.

## **Frequency Response of Controllers (Đáp ứng tần số của bộ điều khiển)**

**P:** dịch đường biên độ lên (hoặc xuống), không đổi đường pha.

**PI:**  có độ lợi rất lớn ở tần số thấp (khâu tích phân, giảm sai lệch xác lập) và thêm pha trễ (đến  ở tần số thấp), nên làm giảm PM; ở tần số cao độ lợi về , không khuếch đại nhiễu tần số cao.

**PD:**  có độ lợi tăng  dB/decade sau  và thêm pha dương, nên tăng PM nhưng khuếch đại nhiễu tần số cao.

**PID:** hình dạng phụ thuộc  và , thường chọn . (Slide mô tả ảnh hưởng độ lợi của PI và PD hơi khó hiểu; các em nhớ theo dạng hàm truyền ở trên.)

**Ví dụ:** hệ có độ lợi tỉ lệ 12; slide yêu cầu GM 3 dB và kết luận phải giảm độ lợi còn . Lưu ý: hệ số  ứng với  dB; GM 3 dB ứng với hệ số khoảng . Cách làm đúng là: độ lợi tỉ lệ chỉ dịch đường biên độ, nên đọc độ lợi vòng hở tại phase crossover trên Bode, rồi nhân  với hệ số cần thiết để độ lợi tại đó thấp hơn 0 dB đúng bằng GM yêu cầu.

## **Systems with Dead Time (Hệ có thời gian chết)**

*A dead-time element gives an output identical to its input but delayed by a time* *.*


Biên độ không đổi, pha trễ tăng tuyến tính theo tần số (với  s:  tại 0,1 rad/s,  tại 1 rad/s), nên dead time làm giảm mạnh PM và dễ mất ổn định. Cần giảm trễ, đặt cảm biến gần biến được điều khiển. Ví dụ: cán thép đo độ dày ở cách trục cán , vận tốc : . Phễu cấp muối, đo nồng độ cách 2 m,  m/s:  s, .

## **Cascade Control (Điều khiển tầng)**

*Cascade control uses two controllers, the output of the outer (master) controller providing the set point for the inner (slave) controller.*

Ví dụ điều khiển mức bể lớn: vòng đơn phản ứng chậm vì mức thay đổi chậm. Với điều khiển tầng, vòng ngoài đo mức và đặt giá trị cho vòng trong; vòng trong điều khiển lưu lượng vào và phản ứng nhanh với nhiễu lưu lượng trước khi chúng kịp ảnh hưởng đến mức. Ưu điểm: khử nhiễu tốt hơn.

## **Feedforward Control (Điều khiển truyền thẳng)**

Ở hệ kín thường, nhiễu phải đi qua quá trình, xuất hiện ở sai lệch rồi mới được sửa. Feedforward đo trực tiếp nhiễu  và cộng thêm một tín hiệu vào đầu ra bộ điều khiển để triệt nhiễu trước. Với  là hệ đo nhiễu,  là khâu truyền thẳng,  là chấp hành, điều kiện triệt:


Ví dụ , : , có dạng một bộ PD với thời gian vi phân bằng hằng số thời gian của chấp hành (dấu âm nghĩa là tác động ngược chiều với nhiễu; slide bỏ dấu âm khi ghi kết quả). Feedforward thường dùng kèm phản hồi để sửa phần nhiễu còn lại.

## **Digital Control Systems (Hệ điều khiển số)**

Vi xử lý thực hiện luật điều khiển; ADC lấy mẫu  thành  theo chu kỳ , DAC dùng **zero-order hold** (giữ mỗi giá trị đến mẫu tiếp theo). Bậc đơn vị thành dãy ; dốc thành  Theo định lý Shannon, . Đầu ra số phụ thuộc mẫu hiện tại và quá khứ, nên dùng **phương trình sai phân** thay cho phương trình vi phân (ví dụ dân số tăng 10% mỗi năm: ).

## **The z-Transform (Biến đổi z)**


Các cặp cần nhớ:


Hàm truyền rời rạc . Ví dụ số hóa :


**Long division:**  với bậc : , tức dãy ra  (slide viết số hạng đầu là ; chia đúng thì số hạng đầu là ).

**Zero-order hold:** . Với đối tượng  và  s:


Với đầu vào dốc đơn vị, phương trình sai phân  cho dãy , khớp với các giá trị trên slide.

**Stability in the z-plane:** vì , nửa trái mặt phẳng  () ánh xạ vào trong đường tròn đơn vị. Hệ số **ổn định** khi mọi cực nằm trong đường tròn đơn vị (), không ổn định nếu có cực ngoài (), biên ổn định nếu có cực trên đường tròn và các cực khác ở trong.

## **Digital PID (PID số)**

Xấp xỉ tích phân bằng tổng hình chữ nhật và vi phân bằng sai phân lùi:



Phần mềm: ngắt timer định chu kỳ lấy mẫu; mỗi lần ngắt đọc setpoint và đầu ra, tính sai lệch, tính PID, cập nhật các số hạng; chương trình chính gửi tín hiệu cho chấp hành.

## **Industrial Control Networks (Mạng điều khiển công nghiệp)**

**Analogue và digital:** vòng 4–20 mA mỗi tín hiệu một cáp, dễ nhiễu; truyền số cho phép nhiều loại dữ liệu trên một cáp, chống nhiễu tốt hơn và kiểm tra lỗi được, nhưng cần địa chỉ cho từng thiết bị. **Even parity**: thêm một bit để tổng số bit 1 là chẵn; sai thì máy thu gửi NAK yêu cầu gửi lại, đúng thì gửi ACK. **Protocol** là bộ quy tắc định dạng, mã hóa, truyền dữ liệu.

**Truyền dữ liệu:** song song (mỗi bit một dây, nhanh, chỉ cho khoảng cách ngắn) và nối tiếp (một đôi dây, rẻ, cho khoảng cách xa). Không đồng bộ (mỗi ký tự có start bit, stop bit, kém hiệu quả hơn) và đồng bộ (dùng chung xung nhịp, hiệu quả hơn). Simplex (một chiều), half-duplex (hai chiều nhưng không đồng thời), full-duplex (hai chiều đồng thời).

**Topology:** bus (đơn giản, rẻ, một nút hỏng không làm sập mạng), star (qua hub trung tâm; hub hỏng thì mất liên lạc), tree (nhiều bus nối với nhau), ring (vòng kín, cho LAN khoảng cách ngắn), mesh (nhiều đường, tin cậy cao). Truy cập: token passing, slot passing (ring), CSMA/CD (bus, Ethernet: nghe trước khi gửi, va chạm thì dừng và thử lại sau thời gian ngẫu nhiên). LAN trong một tòa nhà hoặc khu; WAN nối các thành phố, quốc gia.

**CAN bus (ô tô):** bus nối tiếp đa chủ (multi-master); khung chuẩn gồm 1 start bit, 11 bit định danh (arbitration), các bit điều khiển, trường dữ liệu (theo chuẩn CAN là 0–8 byte; slide ghi 8 bit), 16 bit CRC, 2 bit ACK, 7 bit kết thúc. **Bitwise arbitration**: các nút cùng phát và theo dõi bus; bit 0 (dominant) đè bit 1 (recessive), nút thua dừng phát và thử lại sau, nên định danh nhỏ hơn có ưu tiên cao hơn. **LIN**: mạng rẻ, chậm, một master và đến 16 slave, chỉ master khởi tạo nên không cần phát hiện va chạm. **DeviceNet**: mạng công nghiệp dùng CAN làm lớp liên kết dữ liệu, chuẩn mở.

**Mạng khác:** InterBus-S (ring, cho tín hiệu bật/tắt trên dây chuyền lắp ráp, full-duplex, thiết bị định danh theo vị trí trong vòng); HART (tín hiệu số FSK chồng lên vòng 4–20 mA: bit 1 là 1200 Hz, bit 0 là 2200 Hz, khoảng 1200 bit/s, master–slave); Profibus, Fieldbus (thuần số, nhanh hơn; Fieldbus theo IEC 61158, phân tán điều khiển đến gần cảm biến và chấp hành).

**PLC networks:** Ethernet, DeviceNet và ControlNet (dùng CIP). Phân cấp: thiết bị vào ra ở nhà máy, PLC điều khiển trực tiếp, PLC hoặc máy tính giám sát, máy tính cấp công ty.

**SCADA và DCS: SCADA** (Supervisory Control and Data Acquisition) giám sát và điều khiển tập trung các quá trình phân tán trên nhiều địa điểm (điện, nước, viễn thông, giao thông), dùng PLC hoặc RTU ở hiện trường, truyền về máy chủ SCADA, có HMI và cảnh báo. **DCS** (Distributed Control System) điều khiển sản xuất trong một nhà máy bằng hệ thống bộ điều khiển phân tán nối mạng. SCADA thiên về giám sát tập trung, DCS thiên về điều khiển phân tán.

**CIP (Common Industrial Protocol):** giao thức thống nhất cho điều khiển, an toàn, đồng bộ, chuyển động, thông tin và quản lý mạng trên EtherNet/IP, DeviceNet, ControlNet; mỗi đối tượng CIP có thuộc tính, dịch vụ, kết nối và hành vi.

**Security:** mạng công nghiệp cần tính bảo mật, toàn vẹn và chống tấn công (phần mềm độc hại, truy cập trái phép); biện pháp: tường lửa, kênh truyền an toàn, mã hóa, xác thực thiết bị.

## **Key Distinctions (Điểm dễ nhầm)**

**Cascade và feedforward:** cascade là hai vòng phản hồi lồng nhau (vòng trong nhanh xử lý nhiễu sớm); feedforward đo nhiễu và bù trước, không chờ sai lệch.

**Mặt phẳng s và z:** ổn định trong  là nửa trái; trong  là trong đường tròn đơn vị.

**SCADA và DCS:** SCADA giám sát tập trung trên diện rộng; DCS điều khiển phân tán trong một nhà máy.



