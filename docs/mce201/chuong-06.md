# **Chapter 6: Correction Elements — Phần tử chấp hành**

## **Types of Actuators (Các loại cơ cấu chấp hành)**

*The correction (final control) element converts the controller output into a physical action on the process.*

Bốn loại: **hydraulic** (piston trong xi lanh được đẩy bằng áp suất dầu), **pneumatic** (bằng áp suất khí), **electric** (động cơ điện), **mechanical** (bánh răng, puli, xích, vít biến chuyển động quay thành tịnh tiến).

## **Pneumatic and Hydraulic Systems (Hệ khí nén và thủy lực)**

Van khí nén rẻ, xử lý được lưu lượng lớn, nhưng khí bị nén nên cần bình tích để ổn định áp suất. Thủy lực cho công suất lớn hơn, không bị vấn đề nén, nhưng đắt hơn và có nguy cơ rò dầu.

**Current-to-pressure converter:** biến dòng 4–20 mA thành áp suất khí 20–100 kPa; lực từ trên cuộn dây làm xoay đòn, thay đổi khe flapper–nozzle, điều chỉnh áp suất ra.

**Nguồn khí nén:** máy nén chạy bằng động cơ điện, lọc khí vào, làm mát, tách ẩm, bình chứa (giảm dao động áp suất), van an toàn.

**Nguồn thủy lực:** bơm hút dầu từ bể, van một chiều (chống chảy ngược), **accumulator** (tích dầu áp suất, làm phẳng dao động áp suất), van an toàn.

**Control valves: directional control valves** (hữu hạn vị trí, mở hoặc đóng hoàn toàn, dẫn dòng theo các đường khác nhau, giống công tắc), **pressure control valves** (giữ áp suất an toàn hoặc mong muốn), **flow control valves** (vô hạn vị trí, chỉnh liên tục lưu lượng, dùng trong điều khiển quá trình).

## **Cylinders (Xi lanh)**

**Single-acting**: áp suất tác dụng một phía, lò xo kéo về. **Double-acting**: áp suất tác dụng cả hai phía, piston chuyển động hai chiều. **Cushioning** hạn chế khí xả gần cuối hành trình để giảm va đập. Thủy lực cho lực lớn hơn, khí nén cho tốc độ cao hơn.


Lực cực đại chỉ phụ thuộc áp suất và diện tích piston, không phụ thuộc lưu lượng; tốc độ phụ thuộc lưu lượng. Ví dụ:  mm ( m): khí nén 500 kPa cho  N; thủy lực 15 000 kPa cho  kN (slide ghi 2,95 kN là sai một bậc). Với  m/s:  m/s.

**Ví dụ thiết kế:**  kN, hành trình 250 mm trong 20 s,  mm:  m,  MPa,  m/s,  m/s  L/min.

**Rotary actuators:** tạo chuyển động quay bằng áp suất chất lỏng, ví dụ vane motor (cánh gạt bị ép vào vỏ, chênh áp giữa cửa vào và cửa ra làm quay).

## **Directional Control Valves (Van phân phối)**

Ký hiệu: mỗi ô vuông là một vị trí, đường trong ô là đường dòng, mũi tên là chiều, đường cụt là chặn. Gọi tên theo số cửa/số vị trí: 2/2, 3/2, 4/2, 5/3. Van 3/2 solenoid–lò xo: không cấp điện thì xả cửa tín hiệu, cấp điện thì cấp áp; dùng cho xi lanh đơn. Van hai solenoid điều khiển xi lanh kép và giữ vị trí cũ đến khi cuộn kia được cấp điện. **Spool valve**: con trượt có các vai chặn hoặc mở cửa; dịch con trượt bằng tay, cơ khí, điện hoặc áp suất. Van 4/3 ở vị trí giữa có thể đóng tất cả cửa.

**Sequencing:** xi lanh ký hiệu A, B, ...; 1 là duỗi, 2 là co. Trình tự A1, B1, A2, B2: nhấn start thì A duỗi; A duỗi hết chạm công tắc hành trình  làm B duỗi; B duỗi hết chạm  làm A co; A co hết chạm  làm B co; B co hết chạm  báo xong chu kỳ. Biểu diễn bằng displacement-step diagram.

## **Flow Control Valves (Van điều khiển lưu lượng)**

Van khí nén có thân van, nút (plug) gắn trên cần, cần được màng (diaphragm) đẩy ngược lực lò xo; cần dịch đến khi lực khí cân bằng lực lò xo. Van một đế (single-seated) đóng kín tốt nhưng cần lực lớn; hai đế (double-seated) cần lực nhỏ hơn. Có kiểu direct action và reverse action (khác vị trí lò xo).

**Đặc tính van (dạng nút):**


 là hành trình cần van. Quick-opening: lưu lượng tăng mạnh với dịch chuyển nhỏ, dùng cho on/off. Van tuyến tính thường dùng điều khiển mức chất lỏng.

**Rangeability và turndown:**  (ví dụ  thì ); turndown  (ví dụ 70%/2% ).

**Sizing (chọn cỡ van):** van gây sụt áp, ; với chất lỏng , hoặc dùng hệ số lưu lượng  (ví dụ ); có công thức riêng cho khí và hơi nước.

**Valve positioner:** bù ma sát và lực mất cân bằng trên nút, tăng lực và tốc độ, giúp cần van đến đúng vị trí; dùng ống xếp, flapper–nozzle và hồi tiếp vị trí cần.

**Các loại khác:** globe, three-way, gate, ball (đóng kín tốt), butterfly, louvre.

**Fail-safe:** khi mất nguồn hoặc mất khí, van phải về trạng thái an toàn: van nhiên liệu phải đóng, van nước làm mát phải mở. Ví dụ van tác động thuận: mất khí thì lò xo đẩy van đóng.

## **Motors (Động cơ)**

**DC motor:** dây dẫn có dòng trong từ trường chịu lực . Rôto (phần ứng) mang cuộn dây, stato tạo từ trường bằng nam châm vĩnh cửu hoặc cuộn kích từ; cổ góp và chổi than đảo chiều dòng để mô-men liên tục. Tăng điện áp thì tăng mô-men khởi động; mô-men giảm khi tốc độ tăng; đảo dòng phần ứng thì đảo chiều quay. Loại: **series-wound** (mô-men khởi động rất lớn, tốc độ không tải nguy hiểm), **shunt-wound** (mô-men khởi động thấp, tốc độ gần như không đổi theo tải), **compound** (kết hợp hai loại trên), **separately excited** (nguồn riêng cho phần ứng và kích từ). Điều khiển tốc độ bằng dòng phần ứng hoặc dòng kích từ, hiệu quả nhất là **PWM** (thay đổi điện áp trung bình bằng đóng ngắt).

**Brushless DC motor:** cuộn dây ở stato, rôto là nam châm vĩnh cửu; transistor đóng ngắt dòng các cuộn theo thứ tự, cảm biến Hall phát hiện vị trí rôto để đóng ngắt đúng lúc. Không có chổi than nên bền và ít bảo trì.

**Stepper motor:** biến mỗi xung số thành một bước góc. Step angle  (ví dụ 1,8° cho 200 bước/vòng). Loại: **permanent magnet** (rôto nam châm, bước lớn như 7,5°, 15°), **variable reluctance** (rôto thép mềm có răng, nhẹ, rẻ, tăng tốc nhanh, không có mô-men giữ khi mất điện), **hybrid** (kết hợp, bước nhỏ đến 1,8°, mô-men lớn, phổ biến nhất). Thông số: holding torque (mô-men giữ khi có điện), pull-in torque/rate (mô-men, tốc độ xung tối đa để khởi động không mất bước), pull-out torque/rate (tối đa khi đang chạy), slew range (vùng giữa pull-in và pull-out: chạy đồng bộ được nhưng không khởi động hay đảo chiều được). Lái: unipolar (dòng một chiều mỗi pha, đơn giản), bipolar (dòng hai chiều, mô-men lớn hơn, cần cầu H), microstepping (chia nhỏ mỗi bước, ví dụ 1,8° thành 10 bước 0,18°, quay mượt). Động cơ bước làm việc vòng hở; nhược điểm là có thể mất bước khi quá tải.

## **Case Studies (Ví dụ)**

**Liquid level:** van điều khiển lưu lượng giữ mức; xoáy bề mặt gây nhiễu tần số cao, dùng stilling well để lọc; displacer di chuyển con trượt potentiometer tạo tín hiệu mức.

**Milling machine:** động cơ bước qua vít me dịch bàn máy theo trục x và y, vòng hở.

**Robot:** các van phân phối hai solenoid điều khiển kẹp, duỗi/co tay, lên/xuống và xoay đế.



