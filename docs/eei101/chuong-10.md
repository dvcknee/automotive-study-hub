# **CHƯƠNG 10: BỘ KHUẾCH ĐẠI THUẬT TOÁN**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Bộ khuếch đại thuật toán, thường gọi là op-amp, là một trong những linh kiện quan trọng nhất trong điện tử tương tự. Op-amp được dùng rất rộng rãi trong mạch khuếch đại, mạch lọc, mạch so sánh, mạch cộng, mạch tích phân, mạch vi phân, mạch đo lường và xử lý tín hiệu.

Sau khi học xong chương này, sinh viên cần hiểu op-amp là gì, biết các chân cơ bản của op-amp, phân biệt được hệ số khuếch đại vòng hở và vòng kín, hiểu đặc tính của op-amp lý tưởng, nắm được vai trò của hồi tiếp âm, đồng thời biết một số mạch op-amp cơ bản như mạch đảo, mạch không đảo, mạch theo điện áp, mạch cộng, mạch tích phân, mạch vi phân và mạch so sánh.

Có thể xem chương này là phần mở rộng tự nhiên của Chương 9 về mạch khuếch đại. Nếu transistor là phần tử khuếch đại cơ bản, thì op-amp là một khối khuếch đại tích hợp hoàn chỉnh, dễ sử dụng hơn và có thể tạo ra nhiều chức năng mạch khác nhau chỉ bằng cách mắc thêm điện trở, tụ điện và hồi tiếp bên ngoài.

## **2. Op-amp là gì?**

Op-amp là một mạch khuếch đại vi sai có hệ số khuếch đại rất lớn. Nó thường có hai đầu vào và một đầu ra. Hai đầu vào được ký hiệu là đầu vào không đảo và đầu vào đảo.

Đầu vào không đảo ký hiệu là dấu cộng (+). Nếu tín hiệu được đưa vào chân này, đầu ra có xu hướng cùng pha với tín hiệu đầu vào.

Đầu vào đảo ký hiệu là dấu trừ (-). Nếu tín hiệu được đưa vào chân này, đầu ra có xu hướng đảo pha 180° so với tín hiệu đầu vào.

Đầu ra là nơi lấy tín hiệu đã được khuếch đại. Ngoài ra, op-amp cần có nguồn cấp, thường là nguồn đối xứng như +V và -V, ví dụ ±15 V. Một số op-amp hiện đại có thể dùng nguồn đơn như 5 V hoặc 3,3 V, tùy loại.

Trong thực tế, op-amp thường được đóng gói trong IC dạng 8 chân, 14 chân hoặc nhiều dạng vỏ khác. Một IC có thể chứa một, hai hoặc bốn op-amp bên trong.

## **3. Hệ số khuếch đại vòng hở**

Hệ số khuếch đại vòng hở, hay open-loop voltage gain, là hệ số khuếch đại của op-amp khi không có hồi tiếp từ đầu ra về đầu vào. Ký hiệu thường dùng là Av(OL).

Công thức cơ bản:

**Av(OL) = Vout / Vin**

Trong đó Vin là hiệu điện áp giữa hai đầu vào của op-amp:

**Vin = V+ - V-**

Op-amp thực tế có hệ số khuếch đại vòng hở rất lớn, có thể lên đến hàng chục nghìn hoặc hàng trăm nghìn lần. Ví dụ, một op-amp có open-loop gain bằng 200.000 nghĩa là chỉ cần điện áp vi sai đầu vào rất nhỏ cũng có thể làm đầu ra thay đổi rất lớn.

Tuy nhiên, chính vì gain vòng hở quá lớn nên op-amp gần như không được dùng trực tiếp ở chế độ vòng hở để khuếch đại tuyến tính. Nếu không có hồi tiếp, chỉ một sai lệch điện áp nhỏ giữa hai đầu vào cũng có thể làm đầu ra bão hòa lên gần nguồn dương hoặc gần nguồn âm.

Vì vậy, trong hầu hết mạch khuếch đại tuyến tính, op-amp được dùng với hồi tiếp âm để tạo hệ số khuếch đại vòng kín ổn định và dễ tính toán.

## **4. Hệ số khuếch đại vòng kín**

Hệ số khuếch đại vòng kín, hay closed-loop voltage gain, là hệ số khuếch đại của op-amp khi có hồi tiếp âm. Ký hiệu thường dùng là Av(CL).

Công thức tổng quát:

**Av(CL) = Vout / Vin**

Điểm khác biệt là trong chế độ vòng kín, gain không còn phụ thuộc chủ yếu vào gain rất lớn bên trong op-amp, mà phụ thuộc vào mạng hồi tiếp bên ngoài, thường là các điện trở. Đây là lý do op-amp rất dễ sử dụng: ta có thể đặt gain mong muốn bằng cách chọn giá trị điện trở phù hợp.

Ví dụ, nếu một op-amp có hồi tiếp âm tạo ra điện áp đầu ra 2 V khi điện áp đầu vào là 400 µV, hệ số khuếch đại vòng kín là:

Av(CL) = 2 / 400 µV

Đổi 400 µV = 0,0004 V:

Av(CL) = 2 / 0,0004 = 5000

Như vậy, mạch khuếch đại tín hiệu lên 5000 lần.

Trong thực tế, closed-loop gain thường nhỏ hơn rất nhiều so với open-loop gain, nhưng ổn định hơn, dễ điều khiển hơn và ít phụ thuộc vào sai số linh kiện bên trong op-amp.

## **5. Đặc tính của op-amp lý tưởng**

Khi học op-amp, ta thường bắt đầu bằng mô hình op-amp lý tưởng. Op-amp lý tưởng là mô hình đơn giản hóa giúp phân tích mạch dễ hơn.

Một op-amp lý tưởng có các đặc tính sau:

**Hệ số khuếch đại vòng hở vô hạn.**Chỉ cần một điện áp vi sai rất nhỏ giữa hai đầu vào cũng có thể tạo ra đầu ra lớn.

**Điện trở vào vô hạn.**Dòng điện đi vào hai chân đầu vào bằng 0. Điều này có nghĩa là op-amp không làm tải mạch phía trước.

**Điện trở ra bằng 0.**Op-amp có thể cấp điện áp đầu ra lý tưởng mà không bị sụt áp do tải.

**Băng thông vô hạn.**Op-amp có thể khuếch đại mọi tần số như nhau.

**Slew rate vô hạn.**Điện áp đầu ra có thể thay đổi tức thời theo tín hiệu đầu vào.

**Điện áp offset đầu vào bằng 0.**Khi hai đầu vào bằng nhau, đầu ra lý tưởng bằng 0.

Trong thực tế, không có op-amp nào hoàn hảo như vậy. Tuy nhiên, khi phân tích mạch cơ bản, giả thiết lý tưởng giúp ta hiểu nguyên lý và tính toán nhanh. Sau đó, khi thiết kế thực tế, ta mới xét đến các giới hạn như băng thông, slew rate, offset, dòng bias và điện áp bão hòa đầu ra.

## **6. Hai quy tắc vàng khi phân tích op-amp có hồi tiếp âm**

Với op-amp lý tưởng có hồi tiếp âm, ta thường dùng hai quy tắc rất quan trọng.

**Quy tắc 1: Dòng điện vào hai đầu vào bằng 0.**

Vì điện trở vào của op-amp lý tưởng là vô hạn, nên dòng điện đi vào chân (+) và chân (-) bằng 0.

**Quy tắc 2: Điện áp tại hai đầu vào gần bằng nhau.**

Khi có hồi tiếp âm và op-amp đang hoạt động trong vùng tuyến tính, điện áp ở đầu vào đảo và không đảo gần như bằng nhau:

**V+ ≈ V-**

Điểm này đôi khi được gọi là “virtual short”, tức là hai đầu vào có điện áp gần bằng nhau nhưng không nối trực tiếp với nhau. Nếu một đầu vào được nối mass, đầu vào còn lại có thể có điện áp gần bằng 0 V, gọi là virtual ground.

Hai quy tắc này là chìa khóa để phân tích các mạch op-amp cơ bản.

## **7. Mạch khuếch đại đảo**

Mạch khuếch đại đảo là một cấu hình op-amp rất phổ biến. Tín hiệu đầu vào được đưa qua điện trở R1 vào chân đảo (-). Chân không đảo (+) thường nối mass. Một điện trở hồi tiếp Rf được mắc từ đầu ra về chân đảo.

Vì chân không đảo nối mass và có hồi tiếp âm, chân đảo có điện áp gần bằng 0 V. Điểm này được gọi là mass ảo.

Hệ số khuếch đại của mạch đảo là:

**Av = -Rf / R1**

Dấu âm cho biết tín hiệu đầu ra đảo pha 180° so với tín hiệu đầu vào.

Ví dụ, nếu Rf = 100 kΩ và R1 = 10 kΩ:

Av = -100 kΩ / 10 kΩ = -10

Nghĩa là tín hiệu đầu ra lớn gấp 10 lần đầu vào nhưng bị đảo pha.

Mạch đảo được dùng nhiều vì gain dễ đặt bằng tỉ số điện trở. Ngoài ra, đầu vào tại mass ảo giúp mạch dễ mở rộng thành mạch cộng tín hiệu.

## **8. Mạch khuếch đại không đảo**

Mạch khuếch đại không đảo đưa tín hiệu vào chân không đảo (+). Chân đảo (-) nhận điện áp hồi tiếp từ đầu ra thông qua bộ chia điện trở gồm Rf và R1.

Hệ số khuếch đại của mạch không đảo là:

**Av = 1 + Rf / R1**

Mạch này không đảo pha, nghĩa là đầu ra cùng pha với đầu vào.

Ví dụ, nếu Rf = 90 kΩ và R1 = 10 kΩ:

Av = 1 + 90/10 = 10

Tín hiệu đầu ra lớn gấp 10 lần đầu vào và cùng pha.

Ưu điểm của mạch không đảo là điện trở vào rất cao, vì tín hiệu đưa trực tiếp vào chân không đảo của op-amp. Do đó, mạch này thích hợp khi nguồn tín hiệu yếu hoặc có trở kháng ra lớn, ví dụ cảm biến.

## **9. Mạch theo điện áp**

Mạch theo điện áp, hay voltage follower, là trường hợp đặc biệt của mạch không đảo với gain bằng 1. Đầu ra được nối trực tiếp về chân đảo, còn tín hiệu đầu vào đưa vào chân không đảo.

Công thức:

**Vout = Vin**

Thoạt nhìn mạch này có vẻ không có tác dụng vì không khuếch đại điện áp. Tuy nhiên, nó rất hữu ích vì có điện trở vào rất cao và điện trở ra thấp. Nhờ vậy, voltage follower thường được dùng làm tầng đệm.

Ví dụ, một cảm biến có tín hiệu điện áp nhưng không cấp được dòng lớn. Nếu nối trực tiếp cảm biến vào tải, điện áp có thể bị sụt. Khi đặt voltage follower giữa cảm biến và tải, op-amp nhận tín hiệu với dòng rất nhỏ và cấp tín hiệu ra tải tốt hơn.

Có thể nhớ:

**Voltage follower không tăng điện áp, nhưng giúp cách ly và đệm tín hiệu.**

## **10. Gain và băng thông**

Một giới hạn quan trọng của op-amp thực tế là tích gain–bandwidth. Với một op-amp cụ thể, tích giữa gain và băng thông gần như không đổi trong nhiều trường hợp.

Điều này có nghĩa là nếu ta thiết kế mạch có gain cao, băng thông sẽ giảm. Ngược lại, nếu muốn băng thông rộng, gain phải thấp hơn.

Ví dụ, nếu một op-amp có gain–bandwidth product là 1 MHz:

- Gain = 1 thì băng thông gần khoảng 1 MHz.
- Gain = 10 thì băng thông gần khoảng 100 kHz.
- Gain = 100 thì băng thông gần khoảng 10 kHz.

Đây là điểm rất quan trọng khi thiết kế mạch khuếch đại tín hiệu AC. Không thể chỉ chọn gain thật lớn mà bỏ qua băng thông. Nếu tín hiệu cần khuếch đại có tần số cao, phải chọn op-amp có gain–bandwidth đủ lớn.

Ngoài ra, op-amp thực tế còn bị giới hạn bởi slew rate. Nếu tín hiệu đầu ra cần thay đổi quá nhanh, op-amp không theo kịp và dạng sóng sẽ bị méo.

## **11. Mạch vi phân**

Mạch vi phân dùng op-amp, điện trở và tụ điện để tạo đầu ra tỉ lệ với tốc độ thay đổi của tín hiệu đầu vào. Mạch này phản ứng mạnh với các thay đổi nhanh của tín hiệu.

Nếu đầu vào là tín hiệu thay đổi đột ngột như xung vuông, đầu ra có thể xuất hiện các xung nhọn tại cạnh lên và cạnh xuống. Vì vậy, mạch vi phân có thể dùng để phát hiện cạnh xung hoặc tạo xung ngắn.

Một cách hiểu đơn giản:

**Tín hiệu thay đổi càng nhanh thì đầu ra mạch vi phân càng lớn.**

Tuy nhiên, mạch vi phân cũng dễ khuếch đại nhiễu cao tần vì nhiễu thường thay đổi nhanh. Vì vậy, trong thực tế người ta thường thêm linh kiện để giới hạn băng thông và tránh mạch quá nhạy với nhiễu.

## **12. Mạch tích phân**

Mạch tích phân dùng op-amp, điện trở và tụ điện để tạo đầu ra liên quan đến tổng tích lũy của tín hiệu đầu vào theo thời gian. Mạch này có xu hướng làm tín hiệu thay đổi chậm hơn và có thể biến xung vuông thành dạng sóng tam giác trong một số điều kiện.

Có thể hiểu đơn giản:

**Mạch tích phân cộng dồn ảnh hưởng của tín hiệu đầu vào theo thời gian.**

Mạch tích phân được dùng trong mạch tạo dạng sóng, mạch lọc, mạch điều khiển, mạch xử lý tín hiệu và các hệ thống đo lường.

Trong thực tế, mạch tích phân lý tưởng có thể bị trôi đầu ra do điện áp offset hoặc dòng bias. Vì vậy, người ta thường thêm điện trở song song với tụ hồi tiếp để giới hạn gain DC và giúp mạch ổn định hơn.

## **13. Mạch so sánh**

Mạch so sánh, hay comparator, dùng op-amp để so sánh hai điện áp đầu vào. Nếu điện áp tại chân không đảo lớn hơn điện áp tại chân đảo, đầu ra sẽ lên mức cao. Nếu điện áp tại chân không đảo nhỏ hơn điện áp tại chân đảo, đầu ra sẽ xuống mức thấp.

Có thể viết:

Nếu **V+ > V-**, đầu ra ở mức cao.Nếu **V+ < V-**, đầu ra ở mức thấp.

Trong mạch so sánh, op-amp thường làm việc gần chế độ vòng hở hoặc hồi tiếp dương, không phải khuếch đại tuyến tính. Đầu ra thường bão hòa lên gần nguồn dương hoặc nguồn âm.

Ứng dụng của comparator gồm:

- Phát hiện ngưỡng điện áp.
- So sánh tín hiệu cảm biến với điện áp tham chiếu.
- Tạo xung vuông từ tín hiệu analog.
- Mạch báo mức pin.
- Mạch phát hiện quá áp hoặc thấp áp.

Trong thực tế, nếu cần so sánh nhanh và chính xác, người ta thường dùng IC comparator chuyên dụng thay vì op-amp thông thường.

## **14. Mạch cộng**

Mạch cộng dùng op-amp để cộng nhiều tín hiệu đầu vào. Cấu hình phổ biến nhất dựa trên mạch khuếch đại đảo. Nhiều tín hiệu được đưa qua các điện trở riêng vào nút mass ảo ở chân đảo. Dòng điện từ các ngõ vào cộng lại rồi đi qua điện trở hồi tiếp.

Nếu các điện trở đầu vào bằng nhau, đầu ra tỉ lệ với tổng các tín hiệu đầu vào nhưng đảo dấu.

Mạch cộng được dùng trong:

- Trộn tín hiệu âm thanh.
- Cộng tín hiệu từ nhiều cảm biến.
- Tạo DAC đơn giản bằng mạng điện trở.
- Tổng hợp tín hiệu điều khiển.

Ví dụ, trong mixer âm thanh cơ bản, nhiều tín hiệu audio có thể được đưa vào một mạch cộng op-amp để tạo một tín hiệu tổng ở đầu ra.

## **15. Hồi tiếp âm và hồi tiếp dương trong op-amp**

Hồi tiếp âm lấy một phần tín hiệu đầu ra đưa về đầu vào theo chiều làm giảm sai lệch giữa hai đầu vào. Đây là kỹ thuật chủ yếu trong các mạch khuếch đại tuyến tính. Hồi tiếp âm làm giảm gain nhưng tăng độ ổn định, tăng băng thông và giảm méo.

Hồi tiếp dương đưa tín hiệu về đầu vào theo chiều làm tăng sai lệch. Hồi tiếp dương có thể làm gain tăng, băng thông giảm và dễ gây bão hòa hoặc dao động. Tuy nhiên, hồi tiếp dương không phải lúc nào cũng xấu. Nó được dùng trong mạch dao động, mạch Schmitt trigger và một số mạch tạo xung.

Có thể nhớ:

**Hồi tiếp âm dùng cho khuếch đại ổn định.Hồi tiếp dương dùng cho so sánh có ngưỡng, tạo dao động hoặc tạo trạng thái bật/tắt rõ ràng.**

Trong mạch op-amp tuyến tính, nếu mắc nhầm hồi tiếp âm thành hồi tiếp dương, mạch có thể không khuếch đại như mong muốn mà bị bão hòa ở một trong hai mức nguồn.

## **16. Mạch khuếch đại nhiều tầng dùng op-amp**

Trong một số hệ thống, một tầng op-amp không đủ để đạt yêu cầu về gain, băng thông hoặc đáp ứng tần số. Khi đó, người ta có thể dùng mạch khuếch đại nhiều tầng.

Mỗi tầng có thể đảm nhiệm một nhiệm vụ riêng. Ví dụ:

- Tầng đầu làm buffer để không tải cảm biến.
- Tầng thứ hai khuếch đại tín hiệu.
- Tầng thứ ba lọc nhiễu hoặc giới hạn băng thông.
- Tầng cuối đưa tín hiệu đến ADC hoặc tải.

Khi thiết kế nhiều tầng, cần chú ý ghép tín hiệu giữa các tầng, băng thông tổng, offset tích lũy và khả năng bão hòa đầu ra. Một sai lệch nhỏ ở tầng đầu có thể bị khuếch đại rất lớn ở các tầng sau.

Trong các mạch đo lường, người ta thường đặt tầng khuếch đại có nhiễu thấp ở đầu vào để bảo vệ tín hiệu yếu trước khi xử lý tiếp.

## **17. Lỗi và giới hạn thực tế của op-amp**

Op-amp thực tế không lý tưởng, nên khi dùng cần chú ý một số giới hạn.

Thứ nhất là điện áp nguồn. Đầu ra của op-amp không thể vượt quá nguồn cấp. Nếu nguồn là ±15 V, đầu ra chỉ có thể dao động trong khoảng gần ±15 V, thường thấp hơn một chút. Nếu dùng nguồn đơn 5 V, đầu ra cũng bị giới hạn trong khoảng gần 0 đến 5 V tùy loại op-amp.

Thứ hai là input offset voltage. Ngay cả khi hai đầu vào bằng nhau, đầu ra vẫn có thể không hoàn toàn bằng 0 do sai lệch bên trong op-amp.

Thứ ba là input bias current. Dù nhỏ, vẫn có một lượng dòng rất nhỏ đi vào đầu vào op-amp thực tế. Với mạch có điện trở lớn, dòng này có thể tạo sai số điện áp.

Thứ tư là băng thông. Gain càng cao thì băng thông càng giảm. Vì vậy, cần chọn op-amp phù hợp với tần số tín hiệu.

Thứ năm là slew rate. Nếu tín hiệu thay đổi quá nhanh, đầu ra không theo kịp và dạng sóng bị méo.

Thứ sáu là khả năng cấp dòng đầu ra. Op-amp không thể cấp dòng vô hạn. Nếu tải quá nặng, đầu ra bị sụt hoặc IC bị nóng.

## **18. Bài thực hành gợi ý**

Bài thực hành của chương này có thể là khảo sát mạch khuếch đại đảo dùng op-amp.

Quy trình thực hiện:

- Lắp mạch khuếch đại đảo với R1 = 10 kΩ và Rf = 100 kΩ.
- Cấp nguồn phù hợp cho op-amp, ví dụ ±12 V hoặc theo loại IC sử dụng.
- Đưa tín hiệu sin nhỏ vào đầu vào.
- Dùng dao động ký đo Vin và Vout.
- Tính gain thực tế bằng Av = Vout / Vin.
- So sánh với gain lý thuyết Av = -Rf/R1 = -10.
- Quan sát pha giữa tín hiệu vào và ra.
- Tăng biên độ đầu vào để xem khi nào đầu ra bị clipping.
- Thay đổi tần số đầu vào để quan sát băng thông.

Kết quả mong đợi là đầu ra có biên độ gấp khoảng 10 lần đầu vào và đảo pha 180°. Khi biên độ đầu vào quá lớn, đầu ra sẽ bị cắt đỉnh vì không thể vượt quá giới hạn nguồn cấp. Khi tần số quá cao, biên độ đầu ra có thể giảm do giới hạn băng thông của op-amp.

Bài thực hành này giúp sinh viên hiểu rõ ba ý quan trọng: gain phụ thuộc vào điện trở hồi tiếp, hồi tiếp âm giúp mạch hoạt động ổn định, và op-amp thực tế luôn có giới hạn.

## **19. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Open-loop voltage gain:**Av(OL) = Vout / Vin

**Closed-loop voltage gain:**Av(CL) = Vout / Vin

**Gain theo decibel:**Av(dB) = 20log(Av)

**Mạch khuếch đại đảo:**Av = -Rf / R1

**Mạch khuếch đại không đảo:**Av = 1 + Rf / R1

**Mạch theo điện áp:**Vout = VinAv = 1

**Quan hệ gain–bandwidth gần đúng:**Gain × Bandwidth ≈ constant

**Điều kiện so sánh:**Nếu V+ > V- thì Vout ở mức cao.Nếu V+ < V- thì Vout ở mức thấp.

## **20. Kết luận**

Chương 10 giới thiệu op-amp như một khối khuếch đại tích hợp rất linh hoạt. Nhờ có gain vòng hở rất lớn và khả năng dùng hồi tiếp ngoài, op-amp có thể tạo ra nhiều chức năng mạch khác nhau chỉ bằng cách thay đổi mạng điện trở và tụ điện bên ngoài.

Trong các mạch tuyến tính, op-amp thường dùng hồi tiếp âm để tạo gain ổn định, giảm méo và mở rộng băng thông. Hai cấu hình quan trọng nhất là mạch khuếch đại đảo và mạch khuếch đại không đảo. Ngoài ra, op-amp còn có thể dùng làm voltage follower, integrator, differentiator, comparator và summing amplifier.

Khi học op-amp, sinh viên cần nắm chắc hai quy tắc vàng: dòng vào hai đầu vào gần bằng 0 và điện áp hai đầu vào gần bằng nhau khi có hồi tiếp âm. Đây là cơ sở để phân tích hầu hết mạch op-amp cơ bản.

Tuy nhiên, op-amp thực tế có giới hạn về nguồn cấp, băng thông, slew rate, offset, dòng bias và dòng đầu ra. Vì vậy, khi thiết kế mạch thật, không chỉ tính công thức lý tưởng mà còn phải kiểm tra datasheet để đảm bảo op-amp phù hợp với yêu cầu của mạch.


