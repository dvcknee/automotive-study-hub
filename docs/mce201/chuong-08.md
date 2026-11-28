# **Chapter 8: System Models — Mô hình hệ thống**

## **Static and Dynamic Response (Đáp ứng tĩnh và động)**

*The static response is the output after all transients have died away; the dynamic response describes how the output changes with time.*

Ví dụ: tăng thermostat từ 20 °C lên 22 °C, nhiệt độ phòng tăng dần chứ không tức thì. Đáp ứng tĩnh chỉ cho giá trị cuối (bộ khuếch đại độ lợi 10: vào 1 V, ra 10 V). Đáp ứng động cho biết đầu ra thay đổi theo thời gian (kim cân lò xo dao động rồi mới dừng; dòng trong mạch RC thay đổi rồi ổn định). Đáp ứng động được mô tả bằng phương trình vi phân.

## **Gain (Độ lợi)**


Ví dụ: động cơ cho 5 vòng/s khi cấp 2 V, độ lợi  (vòng/s)/V. Hệ phản hồi âm có , : độ lợi tổng . Suy ra công thức phản hồi âm: tín hiệu vào khối  là , nên , .

## **Mechanical Systems (Hệ cơ học)**

Mọi hệ cơ được mô hình bằng ba phần tử lý tưởng:


Lò xo biểu diễn độ cứng (tích thế năng), giảm chấn biểu diễn lực cản nhớt (tiêu tán năng lượng), khối lượng biểu diễn quán tính (tích động năng). Với hệ quay:


## **Electrical Systems (Hệ điện)**


Điện trở tiêu tán năng lượng; cuộn cảm tích năng lượng từ , chống thay đổi đột ngột của dòng; tụ tích năng lượng điện , chống thay đổi đột ngột của điện áp. Kết hợp với định luật Kirchhoff: KCL (tổng dòng vào một nút bằng 0, bảo toàn điện tích) và KVL (tổng điện áp quanh một vòng kín bằng 0, bảo toàn năng lượng). Ví dụ mạch RLC nối tiếp:


## **Thermal Systems (Hệ nhiệt)**

**Thermal resistance:** . Dẫn nhiệt qua vật rắn: , nên . Đối lưu: , nên .

**Thermal capacitance:**  (khối lượng nhân nhiệt dung riêng), với cân bằng năng lượng


## **Hydraulic Systems (Hệ thủy lực)**


Dung lượng thủy lực suy từ  và : diện tích mặt thoáng lớn thì  lớn, áp suất (mức) thay đổi chậm. Tương tự điện: điện trở thủy lực  điện trở, dung lượng  tụ, quán tính thủy lực  cuộn cảm.

## **First-Order Systems (Hệ bậc một)**


 là **time constant** (hằng số thời gian),  là độ lợi xác lập; ở xác lập  nên . Tại , , , đầu ra đạt 63,2%, 86,5%, 95,0% giá trị cuối. Thời gian đạt 50% là ; cứ mỗi  phần còn thiếu lại giảm một nửa (đạt 3/4, rồi 7/8). Ví dụ: mạch RC, RL, phòng được sưởi bằng lò điện.

## **Second-Order Systems (Hệ bậc hai)**


 là **undamped natural angular frequency**,  là **damping ratio**,  là độ lợi xác lập (với bậc đơn vị, giá trị cuối là ). Theo :

- : dao động liên tục với tần số , chu kỳ .
-  (**under-damped**): dao động tắt dần;  càng gần 1 dao động tắt càng nhanh.
-  (**critically damped**): không dao động, đạt giá trị cuối nhanh nhất mà không vọt lố.
-  (**over-damped**): không dao động, chậm hơn tới hạn.

Ví dụ: hệ lò xo – giảm chấn – khối lượng, mạch RLC (điện áp tụ).

## **System Identification (Nhận dạng hệ thống)**

Tìm mô hình của hệ từ hành vi của nó: hoặc mô hình hóa vật lý (lập phương trình từ các phần tử và định luật), hoặc dựa vào đáp ứng (đưa vào bậc hoặc sin, phân tích đầu ra để tìm phương trình).

## **Key Distinctions (Điểm dễ nhầm)**

**Phản hồi âm và dương:** âm cho , làm giảm độ lợi và ổn định hệ; dương cho , làm tăng độ lợi và có thể mất ổn định.

**Hằng số thời gian và thời gian đạt 50%:**  ứng với 63,2%; 50% là .

**Critically damped và over-damped:** cả hai không dao động; tới hạn nhanh hơn.



