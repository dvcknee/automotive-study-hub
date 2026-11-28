# **Chapter 5: Process Controllers — Bộ điều khiển quá trình**

## **Process Characteristics (Đặc tính quá trình)**

**Direct và reverse action:** direct action là đầu vào tăng thì đầu ra tăng (tăng thermostat của máy sưởi thì nhiệt độ phòng tăng); reverse action là đầu vào tăng thì đầu ra giảm (cấp thêm năng lượng cho máy lạnh thì nhiệt độ giảm).

**Dead time (thời gian chết):** độ trễ giữa thay đổi đầu vào và đáp ứng của hệ, do thời gian đáp ứng của cảm biến (cặp nhiệt khoảng 0,5 s, RTD vài giây) và trễ vận chuyển (nước chảy trong ống, vật liệu trên băng tải). Dead time gây vọt lố hoặc mất ổn định nếu không tính đến.

**Capacitance (dung lượng):** khả năng tích trữ đại lượng được điều khiển, quyết định tốc độ đáp ứng. Bể có diện tích mặt thoáng lớn thì mức thay đổi chậm; tương tự mạch RC có  lớn thì điện áp tăng chậm.

## **On–Off Control (Điều khiển hai vị trí)**

*In on–off (two-step) control, the controller acts as a switch giving only a fully on or fully off output, depending on the sign of the error.*

Ví dụ: thermostat lưỡng kim, thermostat sáp (sáp giãn nở đẩy van, dùng trong hệ làm mát động cơ và van radiator), relay (dòng nhỏ qua cuộn solenoid hút phần ứng đóng tiếp điểm cho dòng lớn). Vì có trễ thời gian, biến được điều khiển dao động quanh giá trị đặt. **Dead band (neutral zone)** tránh đóng ngắt liên tục do thay đổi nhỏ: ví dụ đặt 20 °C, bật ở 19,5 °C, tắt ở 20,5 °C. Dead band lớn thì dao động lớn; nhỏ thì đóng ngắt nhiều. On–off phù hợp với quá trình có dung lượng lớn (đáp ứng chậm), đơn giản và rẻ.

## **Proportional Control (Điều khiển tỉ lệ)**

*In proportional control, the controller output is proportional to the size of the error.*


 là độ lợi tỉ lệ. Ví dụ phao và đòn bẩy: dịch chuyển ra  sai lệch. Đầu ra thường tính theo % toàn dải (0% là phần tử chấp hành đóng hoàn toàn, 100% là mở hoàn toàn).

**Range và span:** range là hai giá trị cực trị mà hệ làm việc (ví dụ 4–20 mA); span là hiệu của chúng.

**Deviation:** absolute deviation là sai lệch tuyệt đối; fractional deviation là sai lệch chia cho span (sai 3 °C trên span 0–30 °C là 10%).

**Proportional band (dải tỉ lệ):** phần trăm sai lệch làm đầu ra bộ điều khiển thay đổi 100%:


PB 50% nghĩa là sai lệch 50% đã cho đầu ra 100%. PB tỉ lệ nghịch với .

**Limitation:** tác động điều chỉnh tỉ lệ với sai lệch, nên khi sai lệch bằng 0 thì không còn tác động. Vì vậy điều khiển tỉ lệ thuần túy luôn còn **steady-state error** (offset, sai lệch xác lập). Tăng  làm giảm offset nhưng dễ gây dao động do trễ thời gian.

## **Derivative Control (Điều khiển vi phân)**

*In derivative control, the controller output is proportional to the rate of change of the error.*


 có đơn vị thời gian (derivative time). Tác động vi phân phản ứng nhanh với sai lệch đang thay đổi (có tính “dự đoán”), cải thiện ổn định; với sai lệch tăng đều thì cho đầu ra không đổi. Không dùng riêng vì sai lệch không đổi thì đầu ra bằng 0. PD vẫn còn offset.

## **Integral Control (Điều khiển tích phân)**


Phần tích phân tích lũy sai lệch quá khứ, nên vẫn cho đầu ra khi sai lệch hiện tại bằng 0: **loại bỏ sai lệch xác lập**. Đổi lại, do trễ của tích phân, PI có thể gây dao động khi sai lệch thay đổi nhanh.

## **PID Control (Điều khiển PID)**

*A PID (three-term) controller combines proportional, integral and derivative actions.*

P phản ứng ngay với sai lệch hiện tại, I loại bỏ offset, D giảm ảnh hưởng trễ bằng cách phản ứng với tốc độ thay đổi sai lệch.


Dạng interactive có phần vi phân tác động lên đầu ra của phần tích phân; nếu không dùng D thì hai dạng interactive và non-interactive như nhau.

**Integrator windup:** khi chấp hành chạm giới hạn (van mở hết, động cơ tốc độ tối đa) nhưng phần tích phân vẫn tiếp tục tích lũy, gây vọt lố và hồi phục chậm. Bộ điều khiển thương mại có mạch **anti-windup** ngắt tích phân khi chấp hành bão hòa. Bộ PID thương mại thường có auto-tuning, chuyển manual/auto, tăng dần setpoint khi khởi động, báo đứt cảm biến.

## **Tuning (Chỉnh định bộ điều khiển)**

Tuning là chọn , ,  để đáp ứng nhanh, ít vọt lố, dao động tắt nhanh. Với đầu vào bậc: P nhanh nhưng còn offset; PI hết offset nhưng dao động hơn; PID hết offset và D giảm dao động.

**Process reaction method (Ziegler–Nichols, hở vòng):** ngắt bộ điều khiển, đưa bậc  (% thay đổi vào phần tử chấp hành), ghi đường cong phản ứng. Vẽ tiếp tuyến tại điểm dốc nhất: **lag**  là thời gian từ lúc đưa bậc đến khi tiếp tuyến cắt trục thời gian;  (slide ký hiệu ) là độ dốc lớn nhất (%/phút). Cài đặt cho đáp ứng **quarter-amplitude decay** (mỗi dao động bằng 1/4 dao động trước):


Ví dụ: ,  phút,  %/phút: ;  phút,  phút;  phút,  phút.

**Ultimate cycle method (kín vòng):** chỉ để tác động P, tăng dần  (mỗi lần thử bằng thay đổi setpoint 5–10%) cho đến khi xuất hiện dao động duy trì (không tăng không giảm); ghi **critical gain**  và chu kỳ :


Ví dụ: ,  s: ;  s,  s;  s,  s.

**Quarter amplitude decay (biến thể):** chỉnh  (chỉ P) bằng thử sai đến khi đáp ứng có tắt dần 1/4, đo chu kỳ , rồi đặt , .

**Lambda tuning:** nhằm đáp ứng không dao động. Ở chế độ manual, đưa bậc và đo dead time , hằng số thời gian , độ lợi quá trình . Chọn hằng số thời gian vòng kín mong muốn ; dạng thường gặp là , ,  (slide viết  và nêu vài biến thể cho ; các em theo đúng dạng thầy cô dùng).

**Adaptive và self-tuning:** bộ điều khiển thích nghi tự thay đổi , ,  khi quá trình thay đổi (ví dụ tải thay đổi). Auto-tuning là một dạng: bộ điều khiển tự đưa nhiễu nhỏ, đo đáp ứng và chỉnh thông số.

## **Direct Digital Control (Điều khiển số trực tiếp)**

Máy tính hoặc vi điều khiển lấy mẫu phản hồi qua ADC theo chu kỳ , tính sai lệch, tính luật điều khiển, xuất qua DAC, chờ chu kỳ tiếp theo. Chương trình dùng giá trị hiện tại và giá trị trước:


## **Fuzzy Logic Control (Điều khiển logic mờ)**

*Fuzzy logic control uses a set of linguistic rules and degrees of membership between 0 and 1, rather than crisp values and a precise mathematical model.*

Tập mờ cho phép một giá trị thuộc nhiều tập với các độ thuộc khác nhau (ví dụ 18 °C thuộc “cold” 0,2 và “warm” 0,8). Bộ điều khiển mờ có ba bước: **fuzzification** (đổi đầu vào rõ thành độ thuộc qua hàm thuộc), **rule-based decision** (luật IF–THEN, nhiều luật có thể cùng kích hoạt với các mức khác nhau), **defuzzification** (đổi đầu ra mờ thành một giá trị rõ; phương pháp Mamdani cắt hàm thuộc đầu ra theo độ thuộc, gộp diện tích rồi lấy trọng tâm). Ứng dụng: điều khiển nhiệt độ (luật theo sai lệch cho thời gian bật lò), cruise control dạng PD mờ (đầu vào sai lệch tốc độ và gia tốc), máy giặt (khối lượng, loại vải, độ bẩn quyết định thời gian giặt, tốc độ vắt). Logic mờ còn dùng để tự chỉnh PID: offset lớn thì tăng , dao động thì tăng , vọt lố nhiều thì giảm .

## **Neural Networks (Mạng nơ-ron)**

Mạng nơ-ron nhân tạo gồm lớp vào, lớp ẩn và lớp ra; mỗi liên kết có trọng số, nơ-ron ẩn tính tổng có trọng số rồi qua hàm kích hoạt (ngưỡng). Trọng số được xác định bằng **supervised learning**: so đầu ra thực với đầu ra mong muốn và chỉnh trọng số để giảm sai số. **Direct neural control**: mạng làm trực tiếp bộ điều khiển (ví dụ đầu vào nhiệt độ phòng, tốc độ thay đổi, nhiệt độ ngoài trời, đầu ra bật/tắt sưởi). **Indirect neural control**: mạng mô hình hóa đối tượng để dự đoán, bộ điều khiển thường dùng dự đoán đó để chọn thông số; hữu ích khi không có mô hình toán.

## **Key Distinctions (Điểm dễ nhầm)**

**P, I, D:** P giảm sai lệch nhưng còn offset; I loại offset nhưng làm chậm, dễ dao động; D tăng ổn định, phản ứng nhanh với thay đổi nhưng nhạy nhiễu và không dùng riêng được.

**Proportional band và gain:** PB lớn tương ứng  nhỏ.

**Process reaction và ultimate cycle:** process reaction thử ở vòng hở (đo , ); ultimate cycle thử ở vòng kín (đo , ).



