# **CHƯƠNG 3: THIẾT BỊ ĐO VÀ PHÉP ĐO**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Trong điện – điện tử, việc hiểu mạch điện không chỉ dừng lại ở tính toán lý thuyết hoặc mô phỏng trên phần mềm. Khi làm việc với mạch thật, sinh viên cần biết cách sử dụng các thiết bị đo để kiểm tra điện áp, dòng điện, điện trở và dạng sóng tín hiệu. Vì vậy, Chương 3 tập trung vào các thiết bị đo cơ bản thường dùng trong phòng thí nghiệm điện tử.

Sau khi học xong chương này, sinh viên cần biết chức năng của đồng hồ đo nhiều thang, đồng hồ vạn năng số, dao động ký, logic probe và logic pulser. Ngoài ra, sinh viên cũng cần hiểu những sai số có thể xảy ra khi đo, đặc biệt là hiện tượng tải của thiết bị đo lên mạch đang kiểm tra.

Mục tiêu quan trọng của chương là hình thành thói quen đo đúng và an toàn. Một phép đo sai có thể làm kết quả thí nghiệm không chính xác, thậm chí làm hỏng thiết bị đo hoặc linh kiện trong mạch. Vì vậy, sinh viên cần hiểu nguyên lý cơ bản trước khi thao tác thực tế.

## **2. Vai trò của thiết bị đo trong điện tử**

Thiết bị đo giúp ta quan sát những đại lượng điện mà mắt thường không thể nhìn thấy. Ví dụ, ta không thể nhìn trực tiếp điện áp tại một điểm trong mạch, không thể biết dòng điện đang chạy qua linh kiện là bao nhiêu, cũng không thể thấy được dạng sóng thay đổi theo thời gian nếu không có thiết bị đo.

Trong học tập và thực hành, thiết bị đo thường được dùng để:

- Kiểm tra mạch có được cấp nguồn đúng hay không.
- Đo điện áp tại các điểm quan trọng trong mạch.
- Đo dòng điện tiêu thụ.
- Đo giá trị điện trở hoặc kiểm tra linh kiện.
- Quan sát dạng sóng tín hiệu theo thời gian.
- Tìm lỗi trong mạch nguồn, mạch khuếch đại hoặc mạch số.

Một kỹ sư điện tử giỏi không chỉ biết thiết kế mạch, mà còn phải biết đo và phân tích kết quả đo. Khi mạch không hoạt động, thiết bị đo là công cụ giúp ta tìm ra nguyên nhân lỗi.

## **3. Đồng hồ đo kim và cơ cấu moving coil**

Một trong những thiết bị đo truyền thống là đồng hồ đo kim dùng cơ cấu moving coil. Bên trong đồng hồ có một cuộn dây đặt trong từ trường. Khi có dòng điện chạy qua cuộn dây, cuộn dây chịu mô-men quay làm kim lệch đi. Độ lệch của kim tỉ lệ với dòng điện đi qua cơ cấu đo.

Về bản chất, cơ cấu moving coil là một thiết bị nhạy với dòng điện nhỏ. Từ cơ cấu này, ta có thể thiết kế thành voltmeter để đo điện áp, ammeter để đo dòng điện hoặc ohmmeter để đo điện trở.

Khi dùng đồng hồ kim, người đo phải đọc vị trí kim trên thang chia. Ưu điểm của đồng hồ kim là dễ quan sát xu hướng tăng giảm của tín hiệu. Ví dụ, khi chỉnh một biến trở, kim dịch chuyển liên tục nên ta dễ thấy sự thay đổi. Tuy nhiên, nhược điểm là độ chính xác thường thấp hơn đồng hồ số và dễ đọc sai nếu nhìn lệch góc.

## **4. Đo điện áp và dòng điện bằng đồng hồ nhiều thang**

Đồng hồ nhiều thang có thể đo nhiều đại lượng và nhiều mức giá trị khác nhau. Khi đo điện áp, đồng hồ được mắc song song với phần mạch cần đo. Khi đo dòng điện, đồng hồ phải được mắc nối tiếp với nhánh mạch cần đo.

Đây là điểm rất quan trọng:

**Đo điện áp: mắc đồng hồ song song.Đo dòng điện: mắc đồng hồ nối tiếp.**

Nếu mắc sai, kết quả đo sẽ sai hoặc có thể gây chập mạch. Ví dụ, nếu để đồng hồ ở chế độ đo dòng nhưng lại mắc song song trực tiếp vào nguồn, dòng rất lớn có thể chạy qua đồng hồ và làm cháy cầu chì bên trong.

Để đồng hồ đo được nhiều thang điện áp, người ta dùng thêm điện trở nối tiếp gọi là điện trở nhân, hay multiplier resistor. Điện trở này giới hạn dòng điện đi qua cơ cấu đo khi đo điện áp lớn.

Để đo được dòng điện lớn hơn dòng chịu được của cơ cấu moving coil, người ta dùng điện trở song song gọi là shunt resistor. Phần lớn dòng điện sẽ đi qua điện trở shunt, chỉ một phần nhỏ đi qua cơ cấu đo. Nhờ vậy, đồng hồ có thể đo các dòng lớn hơn mà không làm hỏng cơ cấu kim.

## **5. Hiển thị và độ nhạy của đồng hồ đo**

Thiết bị đo có thể sử dụng hiển thị dạng kim hoặc hiển thị số. Hiển thị kim thường dùng trong đồng hồ analogue, còn hiển thị số thường là LCD hoặc LED. Khi chọn thiết bị đo, cần quan tâm đến độ dễ đọc, độ chính xác, giá thành và mục đích sử dụng.

Một khái niệm quan trọng trong đồng hồ kim là độ nhạy. Độ nhạy cho biết đồng hồ phản ứng như thế nào với dòng điện nhỏ. Đồng hồ càng nhạy thì dòng điện cần để kim lệch toàn thang càng nhỏ.

Độ nhạy thường liên quan đến dòng lệch toàn thang, ký hiệu là f.s.d. Ví dụ, một cơ cấu đo có dòng lệch toàn thang 50 µA nghĩa là chỉ cần dòng 50 µA đi qua cơ cấu thì kim đã lệch đến cuối thang đo.

Đồng hồ kim cũng thường được mô tả bằng đơn vị ohm trên volt. Chỉ số ohm/volt càng lớn thì điện trở vào của đồng hồ càng cao, thiết bị càng ít ảnh hưởng đến mạch đang đo.

Công thức thường dùng là:

**Điện trở vào của đồng hồ = Thang đo điện áp × Chỉ số ohm/volt**

Ví dụ, nếu một đồng hồ có độ nhạy 20 kΩ/V và đang đặt ở thang 10 V, điện trở vào của đồng hồ là:

Rin = 10 × 20 kΩ = 200 kΩ

Điện trở vào càng lớn thì dòng điện bị đồng hồ lấy từ mạch càng nhỏ, kết quả đo càng ít bị sai lệch.

## **6. Hiện tượng tải khi đo**

Khi nối thiết bị đo vào mạch, bản thân thiết bị đo cũng trở thành một phần của mạch. Nếu thiết bị đo có điện trở vào không đủ lớn, nó sẽ làm thay đổi điện áp hoặc dòng điện trong mạch. Hiện tượng này gọi là loading effect, hay hiệu ứng tải của thiết bị đo.

Ví dụ, khi đo điện áp trên một điện trở có giá trị rất lớn, nếu voltmeter có điện trở vào không cao, nó sẽ tạo thành một nhánh song song với điện trở cần đo. Khi đó, điện trở tương đương của mạch thay đổi và điện áp đo được không còn đúng như trước khi mắc đồng hồ.

Trong mạch có điện trở thấp, hiệu ứng tải thường ít nghiêm trọng hơn. Nhưng trong mạch có điện trở cao, đặc biệt là mạch cảm biến hoặc mạch tín hiệu nhỏ, loading effect có thể làm sai số rất lớn.

Để giảm hiệu ứng tải, voltmeter lý tưởng cần có điện trở vào rất cao. Đồng hồ số thường có điện trở vào cao hơn đồng hồ kim, vì vậy trong nhiều trường hợp đồng hồ số cho kết quả đo chính xác hơn.

## **7. Đồng hồ vạn năng số**

Đồng hồ vạn năng số, thường gọi là digital multimeter hoặc DMM, là thiết bị đo rất phổ biến. Nó có thể đo điện áp DC, điện áp AC, dòng điện, điện trở, kiểm tra diode, kiểm tra thông mạch và đôi khi đo được cả tần số, điện dung hoặc nhiệt độ.

Ưu điểm lớn của đồng hồ số là đọc kết quả dễ dàng, độ chính xác cao, điện trở vào lớn và thao tác thuận tiện. Khi đo điện áp, ta chỉ cần chọn đúng chế độ DC hoặc AC, chọn thang đo phù hợp nếu đồng hồ không tự động chọn thang, sau đó đặt hai que đo vào hai điểm cần đo.

Khi đo điện áp DC, cần chú ý cực tính. Que đỏ thường nối với điểm có điện thế cao hơn, que đen nối với mass hoặc điểm có điện thế thấp hơn. Nếu cắm ngược, đồng hồ số thường hiển thị dấu âm, còn đồng hồ kim có thể bị lệch ngược gây hư hỏng nếu không được bảo vệ.

Khi đo điện trở, mạch cần được ngắt nguồn. Nếu đo điện trở khi mạch vẫn đang cấp điện, kết quả sẽ sai và có thể làm hỏng đồng hồ. Với linh kiện đang nằm trong mạch, giá trị đo được có thể bị ảnh hưởng bởi các linh kiện khác mắc song song hoặc nối tiếp, nên đôi khi cần tháo một chân linh kiện ra để đo chính xác hơn.

## **8. Dao động ký**

Dao động ký, hay oscilloscope, là thiết bị dùng để quan sát điện áp thay đổi theo thời gian. Nếu đồng hồ vạn năng cho ta biết một giá trị điện áp tại thời điểm đo, thì dao động ký cho ta thấy cả dạng sóng của tín hiệu.

Dao động ký đặc biệt quan trọng khi làm việc với tín hiệu AC, tín hiệu xung, tín hiệu clock, tín hiệu âm thanh, tín hiệu trong mạch dao động hoặc mạch số. Trên màn hình dao động ký, trục dọc thường biểu diễn điện áp, còn trục ngang biểu diễn thời gian.

Một dao động ký cơ bản có các núm chỉnh quan trọng:

- Volts/div: chỉnh thang điện áp theo mỗi ô dọc.
- Time/div: chỉnh thang thời gian theo mỗi ô ngang.
- Position: chỉnh vị trí dạng sóng trên màn hình.
- Trigger: giúp dạng sóng đứng yên, dễ quan sát.
- Coupling AC/DC/GND: chọn cách ghép tín hiệu vào máy.

Khi sử dụng dao động ký, cần đảm bảo các núm chỉnh được đặt đúng, đặc biệt là vị trí CAL nếu dùng dao động ký kiểu cũ. Nếu núm chỉnh không ở vị trí chuẩn, giá trị đo trên màn hình có thể không chính xác.

## **9. Cách đọc giá trị trên màn hình dao động ký**

Màn hình dao động ký có lưới chia gọi là graticule. Người dùng dựa vào số ô trên lưới và thang đo đang chọn để tính điện áp hoặc thời gian.

Công thức đo điện áp đỉnh-đỉnh là:

**Vp-p = Số ô dọc × Volts/div**

Ví dụ, nếu dạng sóng cao 4 ô dọc và thang đo là 1 V/div, điện áp đỉnh-đỉnh là:

Vp-p = 4 × 1 = 4 V

Công thức đo chu kỳ là:

**T = Số ô ngang của một chu kỳ × Time/div**

Ví dụ, nếu một chu kỳ chiếm 2,5 ô ngang và thang thời gian là 1 ms/div, chu kỳ là:

T = 2,5 × 1 ms = 2,5 ms

Từ chu kỳ, ta có thể tính tần số:

**f = 1 / T**

Nếu T = 2,5 ms = 0,0025 s, thì:

f = 1 / 0,0025 = 400 Hz

Như vậy, dao động ký không chỉ cho biết biên độ tín hiệu mà còn giúp đo chu kỳ, tần số, độ rộng xung, thời gian lên, thời gian xuống và nhiều thông số khác.

## **10. Đo xung và tín hiệu số**

Trong mạch số, tín hiệu thường không phải dạng sin mà là dạng xung vuông hoặc xung chữ nhật. Khi đo xung, ta cần quan tâm đến các thông số như mức cao, mức thấp, biên độ, chu kỳ, tần số, độ rộng xung và duty cycle.

Duty cycle cho biết xung ở mức cao trong bao nhiêu phần trăm của một chu kỳ. Công thức là:

**Duty cycle = Thời gian mức cao / Chu kỳ × 100%**

Ví dụ, nếu chu kỳ là 10 ms và tín hiệu ở mức cao trong 4 ms, duty cycle là:

Duty cycle = 4 / 10 × 100% = 40%

Thông số này rất quan trọng trong PWM, điều khiển động cơ, điều khiển độ sáng LED và nhiều ứng dụng nhúng.

## **11. Logic probe và logic pulser**

Logic probe là thiết bị dùng để kiểm tra trạng thái logic trong mạch số. Nó cho biết một điểm trong mạch đang ở mức logic 0, logic 1 hoặc có xung. Thiết bị này rất hữu ích khi kiểm tra các mạch TTL, CMOS, flip-flop, bộ đếm hoặc mạch điều khiển số.

Logic probe thường có dạng bút đo với đầu nhọn để chạm vào chân IC hoặc điểm tín hiệu. Dây nguồn của logic probe thường được nối với nguồn và ground của mạch cần kiểm tra. Khi đầu đo chạm vào một điểm, đèn hoặc âm báo trên thiết bị sẽ cho biết trạng thái logic.

Logic pulser thì có chức năng khác. Nó tạo ra các xung logic để đưa vào mạch, giúp kiểm tra phản ứng của mạch. Ví dụ, nếu muốn kiểm tra một flip-flop có đổi trạng thái khi nhận xung clock hay không, ta có thể dùng logic pulser để tạo xung và dùng logic probe để kiểm tra đầu ra.

Khi dùng logic probe và logic pulser, cần chọn đúng loại logic tương thích với mạch, ví dụ TTL hoặc CMOS. Nếu dùng sai mức điện áp, kết quả có thể không đúng hoặc gây hư hỏng linh kiện.

## **12. Bài thực hành gợi ý**

Bài thực hành của chương này tập trung vào việc phát hiện lỗi trong một nguồn tuyến tính có ổn áp. Mục tiêu là giúp sinh viên biết cách dùng thiết bị đo để kiểm tra từng phần của mạch nguồn.

Một quy trình kiểm tra cơ bản có thể gồm:

- Kiểm tra điện áp đầu vào của nguồn.
- Kiểm tra điện áp sau biến áp nếu có.
- Kiểm tra điện áp sau mạch chỉnh lưu.
- Kiểm tra điện áp sau tụ lọc.
- Kiểm tra điện áp đầu ra của bộ ổn áp.
- Quan sát ripple bằng dao động ký.
- So sánh kết quả đo với giá trị lý thuyết hoặc giá trị mong đợi.

Nếu điện áp đầu ra bằng 0, có thể nguồn chưa cấp, cầu chì đứt, diode chỉnh lưu hỏng hoặc ổn áp lỗi. Nếu điện áp có nhưng ripple lớn, tụ lọc có thể bị hỏng hoặc không đủ giá trị. Nếu điện áp đầu ra thấp hơn bình thường, có thể tải quá nặng hoặc linh kiện ổn áp không hoạt động đúng.

Thông qua bài thực hành này, sinh viên học được cách tìm lỗi theo từng khối thay vì đo ngẫu nhiên. Đây là kỹ năng rất quan trọng trong sửa chữa và kiểm tra mạch.

## **13. Các lỗi thường gặp khi đo**

Khi sử dụng thiết bị đo, sinh viên thường gặp một số lỗi sau:

Thứ nhất, chọn sai chế độ đo. Ví dụ, dùng thang đo dòng để đo điện áp hoặc dùng thang đo điện trở khi mạch vẫn đang cấp nguồn.

Thứ hai, chọn sai thang đo. Nếu thang đo quá thấp, đồng hồ có thể báo quá tải hoặc bị hỏng. Nếu thang đo quá cao, kết quả đọc được có thể thiếu chính xác.

Thứ ba, mắc sai cách đo dòng điện. Dòng điện phải đo bằng cách mắc nối tiếp. Nếu mắc song song vào nguồn, có thể gây chập.

Thứ tư, quên nối mass của dao động ký đúng cách. Kẹp ground của đầu dò dao động ký thường nối với mass của thiết bị và có thể liên quan đến earth ground. Nếu kẹp vào điểm không phù hợp, có thể gây ngắn mạch.

Thứ năm, không tính đến loading effect. Khi đo các mạch trở kháng cao, thiết bị đo có thể làm thay đổi chính tín hiệu cần đo.

Thứ sáu, đọc sai đơn vị. Ví dụ, nhầm mV với V, µA với mA hoặc ms với µs. Trong điện tử, sai đơn vị có thể làm kết quả lệch hàng nghìn lần.

## **14. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Điện trở vào của đồng hồ kim:**Rin = Thang đo điện áp × Chỉ số ohm/volt

**Điện áp đỉnh-đỉnh trên dao động ký:**Vp-p = Số ô dọc × Volts/div

**Chu kỳ tín hiệu:**T = Số ô ngang của một chu kỳ × Time/div

**Tần số tín hiệu:**f = 1 / T

**Duty cycle:**Duty cycle = Thời gian mức cao / Chu kỳ × 100%

Những công thức này cần được dùng cùng với việc đọc đúng thang đo và đổi đơn vị chính xác.

## **15. Kết luận**

Chương 3 giới thiệu các thiết bị đo quan trọng trong thực hành điện – điện tử, bao gồm đồng hồ đo nhiều thang, đồng hồ vạn năng số, dao động ký, logic probe và logic pulser. Mỗi thiết bị có chức năng riêng và phù hợp với từng loại phép đo khác nhau.

Đồng hồ vạn năng phù hợp để đo điện áp, dòng điện, điện trở và kiểm tra linh kiện cơ bản. Dao động ký phù hợp để quan sát dạng sóng thay đổi theo thời gian, đo biên độ, chu kỳ, tần số và xung. Logic probe và logic pulser hữu ích khi kiểm tra mạch số.

Điều quan trọng nhất khi học chương này là phải đo đúng cách và hiểu kết quả đo. Không nên chỉ nhìn con số trên thiết bị, mà cần tự hỏi: giá trị này có hợp lý không, có đúng với lý thuyết không, thiết bị đo có làm ảnh hưởng đến mạch không. Khi sinh viên hình thành được tư duy đo lường đúng, việc học các chương sau và làm thí nghiệm thực tế sẽ hiệu quả hơn rất nhiều.


