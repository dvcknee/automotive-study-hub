# **Chapter 11: Frequency Response — Đáp ứng tần số**

## **Sinusoidal Inputs and Phasors (Đầu vào hình sin và phasor)**

Với hệ tuyến tính, đáp ứng xác lập với đầu vào hình sin cũng là hình sin **cùng tần số**, chỉ khác biên độ và pha. Tín hiệu  được biểu diễn bằng **phasor**: một đoạn thẳng dài  quay với vận tốc góc , hình chiếu đứng cho giá trị tức thời; pha ban đầu là góc lệch lúc đầu.

**Số phức:** , . Cộng, trừ theo từng phần; nhân ; liên hợp , ; chia thì nhân tử và mẫu với liên hợp của mẫu. Trên giản đồ Argand,  là modun và  là argument; nhân với  là quay .

## **Frequency Response Function (Hàm đáp ứng tần số)**

*The frequency response describes how the amplitude ratio and the phase of the steady-state output vary with the frequency of the sinusoidal input; it is obtained by replacing*  *with*  *in the transfer function.*

Ví dụ : ở dạng phasor , nên , đúng bằng  với . Đáp ứng xác lập:


Các cực của  ở nửa trái chỉ tạo quá độ tắt dần, không ảnh hưởng đáp ứng xác lập.

**Bậc một** :


**Bậc hai** :


Dấu âm của pha nghĩa là đầu ra trễ pha so với đầu vào.

## **Bode Plots (Biểu đồ Bode)**

*A Bode plot consists of the gain in decibels,* *, and the phase* *, both plotted against* *.*

Dùng thang log nên với các khối nối tiếp , độ lợi dB cộng lại và pha cộng lại: Bode của hệ phức tạp bằng tổng Bode các phần tử. Ví dụ  là khối  nối tiếp khối . Các phần tử cơ bản:

**Hằng số :** đường ngang  dB ( cho 20 dB); pha  nếu ,  nếu .

 **(khâu tích phân):**  dB/decade, đi qua 0 dB tại ; pha . Một khâu: 0 dB tại 1 rad/s,  dB tại 10 rad/s,  dB tại 100 rad/s.

 **(khâu vi phân):**  dB/decade, đi qua 0 dB tại ; pha .

 **(cực bậc một):** tần số gãy (corner, breakpoint) . Tiệm cận: 0 dB khi ,  dB/decade khi . Tại :  dB và pha . Pha xấp xỉ đường thẳng từ  (tại ) đến  (tại ).

 **(zero bậc một):** ảnh gương của trên:  dB/decade sau , tại  là  dB và , pha từ  đến .

**Cực phức bậc hai:** 0 dB khi ,  dB/decade khi , gãy tại ; pha từ  đến  (xấp xỉ đường thẳng qua  và ). Sai số so với tiệm cận gần  phụ thuộc  ( nhỏ thì có đỉnh cộng hưởng).

**Zero phức bậc hai:** ảnh gương:  dB/decade, pha đến .

## **System Identification from Bode Plots (Nhận dạng hệ từ Bode thực nghiệm)**

Đưa sin nhiều tần số vào hệ, đo biên độ và pha, vẽ Bode thực nghiệm, rồi khớp với các phần tử chuẩn dựa vào độ dốc và tần số gãy:

- Độ dốc tần số thấp bằng 0: không có khâu  hay ; khi đó  là mức tần số thấp. Độ dốc tần số thấp  dB/decade: có khâu .
- Độ dốc giảm thêm  dB/decade tại : thừa số  ở mẫu; tăng thêm  dB/decade: thừa số đó ở tử.
- Độ dốc giảm thêm  dB/decade tại : thừa số bậc hai  ở mẫu ( ước lượng từ hình dạng gần  hoặc từ đáp ứng bậc); tăng  dB/decade: thừa số đó ở tử.
- Nếu độ dốc tần số thấp khác 0, kéo dài tiệm cận tần số thấp đến  rad/s, giá trị dB tại đó xấp xỉ .

## **Stability from Frequency Response (Ổn định qua đáp ứng tần số)**

Hình dung một xung đi qua đường thuận  và quay về qua đường phản hồi . Nếu tín hiệu quay về bị đảo pha  (với phản hồi âm thì thành cùng pha) và có biên độ bằng tín hiệu ban đầu, dao động tự duy trì. Hàm truyền vòng hở là . Hệ **không ổn định** nếu tại tần số có  thì ; **biên ổn định** nếu bằng 1; **ổn định** nếu nhỏ hơn 1.

**Phase crossover frequency:** tần số mà pha vòng hở đạt .

**Gain margin (GM):** hệ số phải nhân với độ lợi vòng hở tại tần số đó để đạt 1; theo dB là số dB cần cộng thêm để đường biên độ đạt 0 dB tại tần số đó.

**Gain crossover frequency:** tần số mà  (0 dB).

**Phase margin (PM):**


Hệ ổn định “tốt” thường có – tại  (GM khoảng 2–2,5, tức 6–8 dB) và pha khoảng  đến  tại 0 dB (PM khoảng –); hệ như vậy hơi dưới tới hạn, vọt lố khoảng 20–30% với đầu vào bậc. Hệ ổn định khi độ lợi vòng hở tại  nhỏ hơn 0 dB (GM dương). (Slide ghi PM khoảng –; với pha  đến  thì PM tính ra là –.)

## **Compensation (Bù)**

*Compensation is the modification of a control system’s characteristics, usually by inserting a compensator in the forward path (series or cascade compensation).*

**Changing the gain:** tăng độ lợi dịch cả đường biên độ lên một lượng không đổi, không đổi đường pha; làm giảm GM và PM.

**Phase-lead compensator:** tăng pha trong một dải tần, cải thiện PM và tốc độ đáp ứng:


Với mạch RC: , . Hai tần số gãy  và ; pha lớn nhất  tại  (trung bình nhân của hai tần số gãy). Độ lợi 0 dB ở tần số thấp,  dB ở tần số cao,  dB tại . Thiết kế: từ PM yêu cầu tìm pha cần thêm , suy ra ; chọn  tại tần số mà đường biên độ chưa bù bằng  dB (đó sẽ là tần số cắt mới); tính .

**Phase-lag compensator:**


Thêm pha âm, nhưng mục đích là giảm độ lợi ở tần số trung và cao (khoảng  dB), kéo tần số cắt biên độ xuống thấp hơn, nơi hệ vốn có pha dự trữ lớn hơn; nhờ đó cải thiện ổn định gián tiếp, và có thể giữ độ lợi tần số thấp cao để giảm sai lệch xác lập. Thiết kế: chọn tần số cắt mới là tần số cho PM mong muốn (cộng thêm khoảng  bù cho pha trễ của bộ bù); đặt  thấp hơn tần số này một decade; tính  từ lượng dB cần giảm tại tần số cắt mới.

## **Key Distinctions (Điểm dễ nhầm)**

**Phase crossover và gain crossover:** phase crossover là nơi pha  (đọc GM ở đó); gain crossover là nơi biên độ  dB (đọc PM ở đó).

**Lead và lag:** lead thêm pha dương quanh tần số cắt để tăng PM và đáp ứng nhanh hơn; lag giảm độ lợi ở tần số cao để hạ tần số cắt, hệ chậm hơn nhưng ổn định hơn và ít sai lệch xác lập.

**Đáp ứng tần số vòng hở và vòng kín:** GM và PM luôn đọc trên  vòng hở, nhưng nói về ổn định của hệ vòng kín.



