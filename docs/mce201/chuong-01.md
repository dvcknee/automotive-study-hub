# **Chapter 1: Measurement Systems — Hệ thống đo lường**

## **Systems and Block Diagrams (Hệ thống và sơ đồ khối)**

*A system is a set of components working together within a defined boundary to perform a particular function; inputs cross the boundary into the system and outputs leave it.*

Ranh giới (boundary) tách hệ thống khỏi môi trường (environment). Mọi tác động từ môi trường vào hệ là **input**, mọi thứ hệ trả ra môi trường là **output**. Kỹ sư thường xem hệ là một **black box**: chỉ quan tâm hệ biến đổi đầu vào thành đầu ra thế nào (độ lợi, băng thông, méo, đáp ứng động), không cần biết chi tiết bên trong. Trong sơ đồ khối, mũi tên là đường đi của thông tin, không nhất thiết là dây dẫn thật. Hệ lớn gồm nhiều khối nối tiếp, đầu ra khối này là đầu vào khối sau (ví dụ đầu CD  bộ khuếch đại  loa).

## **Instrumentation Systems (Hệ thống đo)**

*An instrumentation (measurement) system gives a numerical value of the variable being measured; its input is the true value and its output is the measured value.*

Giá trị đo có thể khác giá trị thật do giới hạn hiệu chuẩn, sai số đọc, hoặc do chính phép đo làm thay đổi đại lượng (ví dụ nhúng nhiệt kế lạnh vào chất lỏng nóng). Hệ thống đo gồm ba khối chức năng:

**Sensor (cảm biến):** tiếp xúc trực tiếp với quá trình, biến đại lượng cần đo thành một đại lượng khác đo được. Ví dụ cặp nhiệt (thermocouple) biến nhiệt độ thành s.đ.đ. nhỏ; nhiệt điện trở biến nhiệt độ thành thay đổi điện trở.

**Signal processor (khối xử lý tín hiệu):** biến đầu ra cảm biến thành dạng phù hợp để hiển thị hoặc truyền đi (cầu Wheatstone, bộ khuếch đại, bộ lọc, bộ chuyển đổi).

**Data presentation (khối hiển thị):** hiển thị giá trị đo (đồng hồ kim, màn hình số, máy tính) hoặc lưu lại.

**Transducer** (bộ chuyển đổi) là phần tử biến thay đổi của một đại lượng vật lý thành thay đổi của đại lượng khác, thường là điện. Cảm biến là một loại transducer, nhưng trong hệ còn có thể có transducer ở các khối khác. Giá trị đo có thể đưa vào hệ điều khiển để giữ biến ở giá trị đặt (set point).

## **Performance Terms (Các thông số đặc tính)**

**Accuracy (độ chính xác):** mức độ gần của giá trị đo với giá trị thật, thường tính theo % toàn thang (full-scale deflection). **Error** (sai số)  giá trị đo  giá trị thật, có thể dương hoặc âm.

**Resolution (độ phân giải):** thay đổi nhỏ nhất của đầu vào mà thiết bị phát hiện được.

**Range (dải đo):** giới hạn mà đầu vào có thể thay đổi trong khi thiết bị vẫn làm việc đúng (ví dụ  °C đến  °C). **Dead band/dead space** (vùng chết): dải đầu vào không tạo ra đầu ra, do ma sát hoặc ngưỡng tác động.

**Hysteresis error và non-linearity error:** sai số trễ là chênh lệch giữa đầu ra khi đầu vào tăng và khi đầu vào giảm qua cùng một giá trị; sai số phi tuyến là độ lệch lớn nhất của đặc tuyến so với đường thẳng lý tưởng, thường tính theo % toàn thang.

**Precision, repeatability, reproducibility:** precision (độ chụm) là mức độ tập trung của các lần đo lặp lại; repeatability (độ lặp lại) là khả năng cho cùng kết quả trong cùng điều kiện (cùng người, cùng phương pháp, cùng thiết bị); reproducibility (độ tái lập) là khả năng cho cùng kết quả khi điều kiện thay đổi (khác thiết bị, khác người, khác môi trường).

**Sensitivity (độ nhạy):** tỉ số thay đổi đầu ra trên thay đổi đầu vào, tức độ dốc của đặc tuyến. Ví dụ cặp nhiệt V/°C. Thuật ngữ này cũng dùng cho thay đổi không mong muốn do môi trường (ví dụ temperature sensitivity, độ nhạy nhiệt độ).

**Stability và drift:** stability là khả năng cho cùng đầu ra với đầu vào không đổi trong thời gian dài; thay đổi dần của đầu ra khi đầu vào không đổi gọi là **drift** (trôi), thường tính theo % toàn thang; **zero drift** là trôi khi đầu vào bằng 0.

Phân biệt: **accuracy** là gần giá trị thật; **precision** là các lần đo gần nhau. Một thiết bị có thể rất chụm nhưng sai lệch hệ thống (precise nhưng không accurate).

## **Dynamic Characteristics (Đặc tính động)**

Mô tả hệ đo đáp ứng thế nào trong khoảng từ khi đầu vào thay đổi đến khi đầu ra ổn định. **Response time**: thời gian từ khi đầu vào thay đổi đột ngột đến khi đầu ra đạt một phần trăm quy định của giá trị cuối (thường 95%). **Rise time**: thời gian đầu ra tăng từ 10% lên 90% (hoặc 95%) giá trị xác lập. **Settling time**: thời gian để đầu ra nằm trong một dải hẹp (ví dụ ) quanh giá trị cuối.

## **Dependability and Reliability (Độ tin cậy)**

*Dependability is the ability of a system to deliver a service that can be trusted; reliability is the probability that a system will perform to an agreed level for a specified time under defined conditions.*

Dependability gồm các thuộc tính: availability (sẵn sàng), reliability (liên tục làm việc đúng), safety (an toàn), maintainability (dễ bảo trì), integrity (không bị sửa đổi sai). Biện pháp: fault prevention, fault tolerance, fault removal, fault forecasting. Lỗi có thể do phần cứng, phần mềm, con người, hành vi phá hoại hoặc môi trường, có thể lâu dài hoặc tạm thời.

Reliability giảm theo thời gian do lão hóa, trôi, mài mòn. **Failure rate** là số lần hỏng trên mỗi hệ thống trong một đơn vị thời gian; **MTBF** (mean time between failures) là thời gian làm việc trung bình giữa hai lần hỏng. Với hệ nhiều phần tử, độ tin cậy chung phụ thuộc vào phần tử yếu nhất.

## **Requirements and Calibration (Yêu cầu và hiệu chuẩn)**

Yêu cầu cơ bản là **fitness for purpose**: độ chính xác của hệ đo phải đáp ứng được độ chính xác mà ứng dụng đòi hỏi. Ví dụ hệ có độ chính xác  mm thì mọi giá trị đọc chỉ được bảo đảm trong khoảng đó.

*Calibration compares the output of an instrument with known reference standards.*

Hiệu chuẩn phải dùng thiết bị có **traceability** (truy nguyên) đến chuẩn quốc gia hoặc quốc tế. Mỗi thiết bị có hồ sơ hiệu chuẩn: nhận dạng, kết quả, ngày, chu kỳ hiệu chuẩn lại, quy trình, sửa chữa. Các chuẩn sơ cấp (khối lượng, chiều dài, thời gian, dòng điện, nhiệt độ, cường độ sáng, lượng chất) được duy trì ở các phòng thí nghiệm quốc gia như NPL, NIST. Chuỗi truy nguyên: chuẩn quốc gia  chuẩn của trung tâm hiệu chuẩn  chuẩn của nhà sản xuất  chuẩn nội bộ công ty  thiết bị đo hằng ngày.



