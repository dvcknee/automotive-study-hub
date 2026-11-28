# **CHƯƠNG 5: MẠCH ĐIỆN MỘT CHIỀU**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Chương 5 trình bày các định luật và định lý quan trọng dùng để phân tích mạch điện một chiều. Sau khi học xong chương này, sinh viên cần hiểu và vận dụng được định luật dòng điện Kirchhoff, định luật điện áp Kirchhoff, mạch chia áp, mạch chia dòng, cầu Wheatstone, định lý Thévenin và định lý Norton. Ngoài ra, chương này cũng giới thiệu các mạch C–R và L–R, đặc biệt là quá trình nạp – xả của tụ điện và sự tăng – giảm dòng điện trong cuộn cảm.

Nếu ở các chương trước sinh viên đã học về linh kiện đơn lẻ như điện trở, tụ điện, cuộn cảm thì chương này bắt đầu đưa các linh kiện đó vào mạng mạch thực tế hơn. Khi mạch có nhiều nhánh, nhiều nguồn và nhiều linh kiện, ta không thể chỉ dùng một công thức đơn giản mà cần có phương pháp phân tích rõ ràng.

Trọng tâm của chương là giúp sinh viên biết cách nhìn một mạch điện, xác định dòng điện, điện áp, nút, nhánh và vòng kín, sau đó chọn công cụ phân tích phù hợp.

## **2. Khái niệm mạch điện một chiều**

Mạch điện một chiều là mạch được cấp bởi nguồn DC, trong đó điện áp và dòng điện có chiều không đổi theo thời gian trong điều kiện ổn định. Nguồn DC có thể là pin, acquy, bộ nguồn phòng thí nghiệm hoặc nguồn chỉnh lưu đã được lọc.

Trong mạch DC đơn giản, điện trở là linh kiện phổ biến nhất và định luật Ohm thường được dùng để tính dòng điện hoặc điện áp. Tuy nhiên, khi mạch có nhiều nhánh, nhiều điện trở hoặc nhiều nguồn, ta cần thêm các định luật tổng quát hơn. Hai định luật quan trọng nhất là định luật dòng điện Kirchhoff và định luật điện áp Kirchhoff.

Mạch DC cũng có thể chứa tụ điện và cuộn cảm. Với nguồn DC ở trạng thái xác lập, tụ điện thường được xem như hở mạch, còn cuộn cảm lý tưởng thường được xem như dây dẫn. Tuy nhiên, trong quá trình vừa đóng hoặc ngắt mạch, tụ và cuộn cảm có đáp ứng theo thời gian. Đây là nội dung quan trọng của các mạch C–R và L–R.

## **3. Định luật dòng điện Kirchhoff**

Định luật dòng điện Kirchhoff, thường gọi là KCL, phát biểu rằng tổng đại số các dòng điện tại một nút trong mạch bằng 0.

Nói dễ hiểu hơn: tại một điểm nối trong mạch, tổng dòng điện đi vào nút bằng tổng dòng điện đi ra khỏi nút.

Công thức tổng quát:

**ΣI = 0**

Hoặc có thể viết:

**Tổng dòng vào = Tổng dòng ra**

Ví dụ, nếu tại một nút có dòng I1 và I2 đi vào, dòng I3 đi ra thì:

**I1 + I2 = I3**

Định luật này dựa trên nguyên lý bảo toàn điện tích. Điện tích không tự nhiên sinh ra hoặc mất đi tại một nút mạch. Vì vậy, nếu có bao nhiêu dòng điện đi vào thì phải có bấy nhiêu dòng điện đi ra.

KCL rất hữu ích khi phân tích mạch có nhiều nhánh song song. Khi gặp một nút có nhiều dòng điện, sinh viên nên vẽ mũi tên dòng điện, chọn chiều giả định rồi lập phương trình. Nếu kết quả dòng điện âm, điều đó chỉ có nghĩa là chiều thực tế ngược với chiều đã giả định ban đầu.

## **4. Định luật điện áp Kirchhoff**

Định luật điện áp Kirchhoff, thường gọi là KVL, phát biểu rằng tổng đại số các điện áp trong một vòng kín bằng 0.

Công thức tổng quát:

**ΣV = 0**

Nói cách khác, trong một vòng kín của mạch, tổng điện áp tăng bằng tổng điện áp giảm.

Ví dụ, với một mạch gồm nguồn E và hai điện trở R1, R2 mắc nối tiếp, điện áp nguồn sẽ bằng tổng điện áp rơi trên hai điện trở:

**E = V1 + V2**

Định luật này dựa trên nguyên lý bảo toàn năng lượng. Khi một điện tích đi hết một vòng kín và quay lại điểm ban đầu, tổng năng lượng mà nó nhận được từ nguồn phải bằng tổng năng lượng tiêu hao trên các linh kiện.

KVL rất quan trọng khi phân tích mạch vòng. Khi áp dụng, sinh viên nên chọn một chiều đi vòng, ví dụ chiều kim đồng hồ, sau đó lần lượt cộng hoặc trừ điện áp tùy theo cực tính gặp phải. Điều quan trọng là phải nhất quán trong quy ước dấu.

## **5. Kết hợp định luật Ohm với Kirchhoff**

Trong thực tế, KCL và KVL thường được dùng cùng với định luật Ohm.

Định luật Ohm:

**V = I × R**

Khi biết dòng điện qua điện trở, ta tính được điện áp trên điện trở. Khi biết điện áp trên điện trở, ta tính được dòng điện. Còn KCL và KVL giúp tạo ra các phương trình liên hệ giữa các dòng và áp trong toàn mạch.

Ví dụ, trong mạch nối tiếp, dòng điện qua các điện trở là như nhau. Dùng KVL, ta có thể viết:

**E = IR1 + IR2 + IR3**

Từ đó:

**I = E / (R1 + R2 + R3)**

Trong mạch song song, điện áp trên các nhánh là như nhau. Dùng KCL, ta có:

**I = I1 + I2 + I3**

Trong đó:

**I1 = V/R1, I2 = V/R2, I3 = V/R3**

Như vậy, phân tích mạch DC thường là sự kết hợp giữa định luật Ohm, KCL và KVL.

## **6. Mạch chia áp**

Mạch chia áp là mạch dùng để tạo ra một điện áp nhỏ hơn từ một điện áp lớn hơn. Mạch chia áp cơ bản gồm hai điện trở mắc nối tiếp với nguồn DC. Điện áp đầu ra thường lấy trên một trong hai điện trở.

Với mạch gồm R1 và R2 mắc nối tiếp, điện áp nguồn là Vin, điện áp đầu ra lấy trên R2 là Vout. Khi không có tải mắc vào đầu ra, ta có công thức:

**Vout = Vin × R2 / (R1 + R2)**

Công thức này cho thấy điện áp đầu ra phụ thuộc vào tỉ lệ giữa R2 và tổng điện trở. Nếu R2 lớn hơn so với R1, Vout sẽ gần Vin hơn. Nếu R2 nhỏ, Vout sẽ nhỏ hơn.

Mạch chia áp được dùng rất nhiều trong điện tử, ví dụ:

- Tạo điện áp tham chiếu.
- Giảm điện áp đưa vào chân ADC của vi điều khiển.
- Phân cực transistor.
- Tạo mức điện áp trung gian.
- Đọc cảm biến dạng biến trở.

Tuy nhiên, mạch chia áp lý tưởng chỉ đúng khi đầu ra không bị tải hoặc tải có điện trở rất lớn. Nếu nối một tải có điện trở nhỏ vào đầu ra, tải sẽ mắc song song với R2, làm thay đổi điện trở tương đương và làm điện áp đầu ra giảm. Đây gọi là mạch chia áp có tải.

Vì vậy, khi dùng mạch chia áp trong thực tế, cần đảm bảo điện trở tải đủ lớn so với các điện trở chia áp, hoặc phải dùng tầng đệm như op-amp voltage follower để tránh làm sai điện áp đầu ra.

## **7. Mạch chia dòng**

Mạch chia dòng dùng để phân chia dòng điện vào các nhánh song song. Trong mạch song song, điện áp trên các nhánh bằng nhau, còn dòng điện qua mỗi nhánh phụ thuộc vào điện trở của nhánh đó.

Nhánh có điện trở nhỏ hơn sẽ có dòng điện lớn hơn. Nhánh có điện trở lớn hơn sẽ có dòng điện nhỏ hơn.

Với hai điện trở R1 và R2 mắc song song, dòng tổng là I. Dòng qua R1 có thể tính bằng:

**I1 = I × R2 / (R1 + R2)**

Dòng qua R2 là:

**I2 = I × R1 / (R1 + R2)**

Cần chú ý rằng dòng qua một nhánh tỉ lệ với điện trở của nhánh còn lại. Đây là điểm sinh viên hay nhầm. Lý do là nhánh có điện trở nhỏ hơn sẽ nhận dòng lớn hơn.

Mạch chia dòng được ứng dụng trong các mạch đo dòng, mở rộng thang đo của ampe kế, hoặc phân phối dòng trong các nhánh tải. Một ví dụ phổ biến là dùng điện trở shunt song song với cơ cấu đo để phần lớn dòng điện đi qua shunt, chỉ một phần nhỏ đi qua đồng hồ.

## **8. Cầu Wheatstone**

Cầu Wheatstone là một mạch rất quan trọng trong đo lường điện tử. Nó thường được dùng để đo điện trở chưa biết hoặc phát hiện sự thay đổi nhỏ của điện trở. Mạch gồm bốn điện trở mắc thành dạng cầu, với nguồn cấp nối vào hai đầu đối diện và thiết bị đo nối giữa hai điểm giữa của cầu.

Cầu được gọi là cân bằng khi điện áp giữa hai điểm đo bằng 0. Khi đó không có dòng điện chạy qua thiết bị đo ở nhánh giữa.

Điều kiện cân bằng của cầu Wheatstone là:

**R1 / R2 = R3 / R4**

Hoặc có thể viết:

**R1 × R4 = R2 × R3**

Nếu một trong các điện trở là điện trở chưa biết, ta có thể điều chỉnh một điện trở khác cho đến khi cầu cân bằng, sau đó tính được giá trị điện trở chưa biết.

Cầu Wheatstone được dùng nhiều trong cảm biến vì nhiều cảm biến hoạt động dựa trên sự thay đổi điện trở. Ví dụ, strain gauge thay đổi điện trở khi bị kéo hoặc nén; cảm biến nhiệt điện trở thay đổi điện trở theo nhiệt độ. Khi đưa các cảm biến này vào cầu Wheatstone, sự thay đổi điện trở nhỏ có thể được chuyển thành sự thay đổi điện áp để dễ đo hơn.

Ưu điểm của cầu Wheatstone là độ nhạy cao và phù hợp với đo lường chính xác. Tuy nhiên, để đo tốt, mạch cần nguồn ổn định và thiết bị đo có độ nhạy phù hợp.

## **9. Định lý Thévenin**

Định lý Thévenin cho phép thay thế một mạng mạch phức tạp bằng một mạch tương đương đơn giản gồm một nguồn điện áp lý tưởng Vth nối tiếp với một điện trở Rth.

Mạch tương đương Thévenin có dạng:

**Nguồn Vth nối tiếp điện trở Rth**

Ý nghĩa của định lý này là: đối với một tải nối vào hai đầu ra của mạng mạch, ta không cần phân tích toàn bộ mạch phức tạp mỗi lần. Ta chỉ cần tìm mạch tương đương nhìn từ hai đầu tải, sau đó tính dòng và áp trên tải dễ dàng hơn.

Các bước tìm mạch Thévenin thường là:

- Tháo tải ra khỏi hai đầu cần xét.
- Tính điện áp hở mạch tại hai đầu đó. Điện áp này là Vth.
- Tắt các nguồn độc lập trong mạch để tìm Rth. Nguồn áp lý tưởng được thay bằng ngắn mạch, nguồn dòng lý tưởng được thay bằng hở mạch.
- Vẽ mạch tương đương gồm Vth nối tiếp Rth.
- Gắn tải vào mạch tương đương và tính toán.

Ví dụ, nếu đã tìm được Vth = 10 V và Rth = 2 kΩ, khi mắc tải RL = 3 kΩ, dòng qua tải là:

**I = Vth / (Rth + RL)**

**I = 10 / (2000 + 3000) = 0,002 A = 2 mA**

Định lý Thévenin rất hữu ích khi phân tích mạch có tải thay đổi. Thay vì tính lại toàn bộ mạng mạch mỗi lần đổi tải, ta chỉ cần dùng mạch tương đương.

## **10. Định lý Norton**

Định lý Norton là một cách khác để đơn giản hóa mạng mạch. Theo định lý Norton, một mạng mạch phức tạp có thể được thay bằng một nguồn dòng lý tưởng In song song với một điện trở Rn.

Mạch Norton có dạng:

**Nguồn dòng In song song điện trở Rn**

Định lý Norton tương đương với định lý Thévenin. Hai dạng này có thể chuyển đổi qua lại bằng công thức:

**Vth = In × Rn**

**In = Vth / Rth**

**Rth = Rn**

Norton thường thuận tiện khi mạch có nhiều nhánh song song hoặc khi muốn tính dòng qua tải. Còn Thévenin thường trực quan hơn khi mạch được xem như một nguồn điện áp cấp cho tải.

Việc hiểu cả Thévenin và Norton giúp sinh viên linh hoạt hơn khi phân tích mạch. Một mạch có thể khó nếu nhìn theo dạng nguồn áp, nhưng lại đơn giản hơn nếu đổi sang dạng nguồn dòng.

## **11. Mạch C–R và quá trình nạp tụ**

Mạch C–R gồm một điện trở và một tụ điện. Khi tụ điện được nạp qua điện trở từ nguồn DC, điện áp trên tụ không tăng ngay lên giá trị nguồn mà tăng dần theo dạng hàm mũ.

Ban đầu, khi tụ chưa có điện tích, điện áp trên tụ bằng 0. Dòng nạp lúc này lớn nhất. Sau đó, điện áp trên tụ tăng dần, dòng nạp giảm dần. Khi tụ gần nạp đầy, dòng điện gần như bằng 0 và điện áp trên tụ gần bằng điện áp nguồn.

Hằng số thời gian của mạch C–R là:

**τ = R × C**

Trong đó τ tính bằng giây nếu R tính bằng ohm và C tính bằng farad.

Sau khoảng một hằng số thời gian, điện áp trên tụ đạt khoảng 63% giá trị cuối. Sau khoảng năm hằng số thời gian, tụ thường được xem là gần như nạp đầy.

Mạch nạp tụ được dùng trong các mạch định thời, mạch tạo trễ, mạch reset, mạch lọc và nhiều ứng dụng điều khiển.

## **12. Quá trình xả tụ**

Khi một tụ đã được nạp điện rồi cho xả qua điện trở, điện áp trên tụ giảm dần theo dạng hàm mũ. Ban đầu điện áp giảm nhanh, sau đó giảm chậm dần.

Cũng giống quá trình nạp, tốc độ xả phụ thuộc vào hằng số thời gian:

**τ = R × C**

R càng lớn hoặc C càng lớn thì tụ xả càng chậm. R càng nhỏ hoặc C càng nhỏ thì tụ xả càng nhanh.

Trong thực tế, tụ điện lớn trong mạch nguồn có thể giữ điện áp khá lâu sau khi tắt nguồn. Vì vậy, khi sửa mạch nguồn, cần cẩn thận vì tụ có thể vẫn còn điện tích. Một số mạch dùng điện trở xả để làm tụ mất điện áp sau khi tắt nguồn.

## **13. Mạch C–R tạo dạng xung**

Mạch C–R không chỉ dùng để nạp và xả tụ mà còn dùng để tạo dạng xung. Hai dạng quan trọng là mạch tích phân và mạch vi phân.

Mạch tích phân C–R có xu hướng làm mượt tín hiệu đầu vào. Khi đưa xung vuông vào, đầu ra có thể trở thành dạng tăng giảm chậm hơn do tụ nạp và xả qua điện trở. Mạch này được dùng trong lọc tín hiệu và tạo dạng sóng.

Mạch vi phân C–R phản ứng mạnh với sự thay đổi nhanh của tín hiệu. Khi đưa xung vuông vào, đầu ra có thể xuất hiện các xung nhọn tại cạnh lên và cạnh xuống. Mạch này hữu ích trong phát hiện cạnh xung hoặc tạo xung ngắn.

Nói đơn giản:

**Mạch tích phân làm tín hiệu thay đổi chậm hơn.Mạch vi phân nhấn mạnh sự thay đổi đột ngột của tín hiệu.**

## **14. Mạch L–R**

Mạch L–R gồm một cuộn cảm và một điện trở. Khác với tụ điện chống lại sự thay đổi điện áp, cuộn cảm chống lại sự thay đổi dòng điện.

Khi cấp nguồn DC cho mạch L–R, dòng điện qua cuộn cảm không tăng ngay lập tức mà tăng dần theo thời gian. Ban đầu, cuộn cảm sinh ra điện áp cảm ứng chống lại sự tăng dòng. Sau đó dòng tăng dần cho đến giá trị ổn định.

Hằng số thời gian của mạch L–R là:

**τ = L / R**

Trong đó L là điện cảm, R là điện trở.

Khi ngắt nguồn, dòng điện qua cuộn cảm cũng không thể giảm về 0 ngay lập tức. Cuộn cảm có xu hướng duy trì dòng điện, có thể tạo ra điện áp cảm ứng lớn. Đây là lý do trong các mạch điều khiển relay hoặc motor, người ta thường mắc diode bảo vệ để triệt xung điện áp ngược.

Mạch L–R được dùng trong các ứng dụng định thời, tạo dạng xung, lọc và điều khiển tải cảm.

## **15. Bài thực hành gợi ý**

Bài thực hành của chương này là khảo sát quá trình nạp và xả của tụ điện. Một mạch đơn giản gồm nguồn DC, điện trở R = 100 kΩ và tụ điện C = 1000 µF có thể được dùng để quan sát điện áp trên tụ theo thời gian.

Quy trình thực hiện:

- Lắp mạch nạp tụ gồm nguồn DC, điện trở và tụ điện.
- Đo điện áp trên tụ tại các thời điểm khác nhau.
- Ghi kết quả vào bảng.
- Vẽ đồ thị điện áp tụ theo thời gian.
- So sánh đồ thị thực tế với dạng tăng hàm mũ.
- Sau đó chuyển sang mạch xả tụ.
- Đo điện áp tụ trong quá trình xả.
- Vẽ đồ thị điện áp giảm theo thời gian.

Với R = 100 kΩ và C = 1000 µF:

**τ = R × C = 100000 × 0,001 = 100 s**

Điều này có nghĩa là sau khoảng 100 giây, tụ đạt khoảng 63% điện áp cuối khi nạp. Sau khoảng 5τ, tức khoảng 500 giây, tụ có thể xem là gần nạp đầy.

Bài thực hành này giúp sinh viên thấy rõ rằng tụ điện không nạp hoặc xả tức thời. Điện áp trên tụ thay đổi có quy luật theo thời gian.

## **16. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Định luật dòng điện Kirchhoff:**ΣI = 0Tổng dòng vào = Tổng dòng ra

**Định luật điện áp Kirchhoff:**ΣV = 0Tổng điện áp tăng = Tổng điện áp giảm

**Định luật Ohm:**V = I × R

**Mạch chia áp không tải:**Vout = Vin × R2 / (R1 + R2)

**Mạch chia dòng hai nhánh:**I1 = I × R2 / (R1 + R2)I2 = I × R1 / (R1 + R2)

**Cầu Wheatstone cân bằng:**R1 / R2 = R3 / R4hoặcR1 × R4 = R2 × R3

**Chuyển đổi Thévenin – Norton:**Vth = In × RnIn = Vth / RthRth = Rn

**Hằng số thời gian mạch C–R:**τ = R × C

**Hằng số thời gian mạch L–R:**τ = L / R

## **17. Kết luận**

Chương 5 là một chương rất quan trọng vì nó cung cấp các công cụ phân tích mạch DC. Định luật Kirchhoff giúp sinh viên lập phương trình dòng điện và điện áp trong mạch nhiều nhánh. Mạch chia áp và chia dòng giúp hiểu cách phân bố điện áp, dòng điện trong các mạch cơ bản. Cầu Wheatstone là nền tảng của nhiều hệ thống đo lường chính xác. Định lý Thévenin và Norton giúp biến mạch phức tạp thành mạch tương đương đơn giản để tính toán dễ hơn.

Phần mạch C–R và L–R giúp sinh viên hiểu rằng khi có tụ điện hoặc cuộn cảm, mạch không phải lúc nào cũng thay đổi tức thời. Tụ điện làm điện áp thay đổi dần, còn cuộn cảm làm dòng điện thay đổi dần. Đây là nền tảng để học mạch lọc, mạch định thời, mạch tạo xung, nguồn xung và các hệ thống điện tử thực tế.

Khi học chương này, sinh viên nên luyện tập bằng cách tự vẽ chiều dòng điện, chọn vòng kín, lập phương trình và kiểm tra lại kết quả bằng định luật Ohm. Nếu nắm chắc chương 5, việc học các chương sau như mạch AC, nguồn điện, khuếch đại và op-amp sẽ dễ dàng hơn rất nhiều.


