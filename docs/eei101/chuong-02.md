# **CHƯƠNG 2: MÔ PHỎNG MẠCH ĐIỆN**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Trong kỹ thuật điện – điện tử, trước khi chế tạo một mạch thật, kỹ sư thường cần kiểm tra xem mạch có hoạt động đúng như mong muốn hay không. Việc lắp mạch trực tiếp trên breadboard hoặc PCB có thể tốn thời gian, chi phí và dễ gặp lỗi do linh kiện, dây nối hoặc thao tác đo đạc. Vì vậy, mô phỏng mạch điện là một công cụ rất quan trọng.

Chương 2 giới thiệu vai trò của phần mềm mô phỏng mạch điện, đặc biệt là các phần mềm dựa trên SPICE. Sau khi học xong chương này, sinh viên cần hiểu mô phỏng mạch dùng để làm gì, biết một số dạng phân tích cơ bản như phân tích DC, AC, quá độ, nhiễu, nhiệt độ, hiểu khái niệm netlist và mô hình linh kiện, đồng thời làm quen với mô phỏng logic và mô phỏng mạch hỗn hợp tương tự – số.

Mục tiêu chính của chương không phải là biến sinh viên thành chuyên gia phần mềm mô phỏng ngay lập tức, mà giúp sinh viên biết cách sử dụng mô phỏng như một công cụ hỗ trợ tư duy mạch điện. Khi biết mô phỏng, sinh viên có thể kiểm tra nhanh một ý tưởng, quan sát dạng sóng, đo điện áp – dòng điện, thay đổi giá trị linh kiện và so sánh kết quả với lý thuyết.

## **2. Mô phỏng mạch điện là gì?**

Mô phỏng mạch điện là quá trình sử dụng phần mềm máy tính để xây dựng một mạch điện ảo, sau đó tính toán và dự đoán hoạt động của mạch đó. Thay vì phải nối dây thật, ta có thể kéo thả linh kiện trên phần mềm, nối các điểm mạch, đặt nguồn điện, thêm thiết bị đo rồi chạy mô phỏng.

Ví dụ, nếu muốn kiểm tra một mạch phân áp gồm hai điện trở, ta có thể tạo mạch trong phần mềm, đặt nguồn DC 10 V, chọn giá trị điện trở, sau đó đo điện áp đầu ra. Nếu muốn thay đổi R1 hoặc R2, ta chỉ cần sửa giá trị trong phần mềm thay vì thay linh kiện thật. Điều này giúp quá trình học và thiết kế nhanh hơn rất nhiều.

Một trong những hệ mô phỏng nổi tiếng nhất là SPICE. SPICE là nền tảng được dùng rộng rãi để phân tích mạch điện tử. Nhiều phần mềm hiện nay như Multisim, LTspice, PSpice hoặc các công cụ mô phỏng online đều dựa trên ý tưởng tương tự SPICE. Các phần mềm này có thể phân tích mạch tương tự, mạch số và cả mạch hỗn hợp.

Tuy nhiên, cần nhớ rằng mô phỏng không thay thế hoàn toàn thực nghiệm. Mạch thật có thể bị ảnh hưởng bởi sai số linh kiện, nhiệt độ, nhiễu, dây dẫn, tiếp xúc kém hoặc giới hạn thực tế của thiết bị đo. Vì vậy, mô phỏng giúp ta dự đoán và hiểu mạch, còn đo thực tế giúp xác nhận kết quả.

## **3. Các loại phân tích trong mô phỏng mạch**

Các phần mềm mô phỏng hiện đại thường hỗ trợ nhiều dạng phân tích khác nhau. Mỗi dạng phân tích có mục đích riêng. Khi sử dụng phần mềm, sinh viên cần chọn đúng loại phân tích theo câu hỏi mình muốn trả lời.

### **3.1. Phân tích DC**

Phân tích DC dùng để xác định điện áp và dòng điện một chiều tại các điểm trong mạch khi mạch đã đạt trạng thái ổn định. Đây là loại phân tích rất thường dùng trong các mạch nguồn, mạch phân cực transistor, mạch điện trở và mạch khuếch đại ở trạng thái tĩnh.

Ví dụ, với một mạch dùng nguồn 12 V và các điện trở, phân tích DC sẽ cho biết điện áp tại từng nút, dòng điện qua từng nhánh và công suất tiêu thụ trên linh kiện. Trong mạch transistor, phân tích DC giúp xác định điểm làm việc Q-point, tức trạng thái hoạt động ban đầu của transistor khi chưa có tín hiệu AC đưa vào.

### **3.2. Phân tích AC tín hiệu nhỏ**

Phân tích AC tín hiệu nhỏ dùng để xem mạch phản ứng như thế nào với tín hiệu xoay chiều nhỏ ở các tần số khác nhau. Loại phân tích này rất quan trọng khi nghiên cứu mạch khuếch đại, mạch lọc, mạch cộng hưởng và đáp ứng tần số.

Kết quả thường được biểu diễn dưới dạng đồ thị biên độ và pha theo tần số. Từ đó, ta có thể biết mạch khuếch đại tốt ở dải tần nào, suy giảm ở tần số nào, tần số cắt là bao nhiêu và băng thông của mạch rộng hay hẹp.

Ví dụ, với một mạch lọc thông thấp, phân tích AC sẽ cho thấy ở tần số thấp tín hiệu đi qua tốt, còn ở tần số cao tín hiệu bị suy giảm. Đây là cách rất trực quan để hiểu nguyên lý lọc tín hiệu.

### **3.3. Phân tích quá độ**

Phân tích quá độ, hay transient analysis, dùng để quan sát sự thay đổi của điện áp và dòng điện theo thời gian. Đây là loại phân tích rất phù hợp khi muốn xem dạng sóng tín hiệu.

Ví dụ, khi cấp một xung vuông vào mạch RC, phân tích quá độ sẽ cho thấy điện áp trên tụ điện tăng dần khi nạp và giảm dần khi xả. Khi mô phỏng mạch dao động, phân tích quá độ cho phép quan sát dạng sóng sin, vuông hoặc tam giác theo thời gian. Khi kiểm tra mạch số, phân tích quá độ giúp quan sát các mức logic thay đổi theo xung clock.

Nói đơn giản, nếu phân tích DC trả lời câu hỏi “điện áp ổn định bằng bao nhiêu”, thì phân tích quá độ trả lời câu hỏi “điện áp thay đổi theo thời gian như thế nào”.

### **3.4. Phân tích pole-zero**

Phân tích pole-zero dùng để xác định các cực và zero của hàm truyền mạch. Đây là nội dung mang tính lý thuyết hơn, thường liên quan đến hệ thống tuyến tính, mạch lọc, mạch khuếch đại và điều khiển. Thông qua vị trí cực và zero, ta có thể đánh giá tính ổn định, đáp ứng tần số và đặc tính động học của mạch.

Đối với sinh viên mới học, chỉ cần hiểu rằng phân tích pole-zero giúp phần mềm mô tả sâu hơn về hành vi tần số và tính ổn định của mạch.

### **3.5. Phân tích méo tín hiệu nhỏ**

Phân tích méo tín hiệu nhỏ dùng để đánh giá mức độ biến dạng của tín hiệu khi đi qua mạch. Trong thực tế, mạch khuếch đại không phải lúc nào cũng khuếch đại tín hiệu một cách hoàn toàn tuyến tính. Khi tín hiệu bị méo, dạng sóng đầu ra sẽ không còn giống dạng sóng đầu vào.

Phân tích này thường dùng trong các mạch âm thanh, mạch RF và mạch khuếch đại chính xác. Nếu mạch có độ méo lớn, chất lượng tín hiệu đầu ra sẽ giảm.

### **3.6. Phân tích độ nhạy**

Phân tích độ nhạy giúp xác định linh kiện nào ảnh hưởng nhiều nhất đến kết quả hoạt động của mạch. Trong thực tế, linh kiện luôn có sai số. Ví dụ, điện trở ghi 1 kΩ nhưng có thể sai số ±5%, tụ điện cũng có dung sai nhất định.

Nếu một mạch rất nhạy với giá trị của một điện trở nào đó, chỉ cần điện trở sai lệch nhỏ cũng có thể làm kết quả thay đổi lớn. Nhờ phân tích độ nhạy, người thiết kế biết nên chọn linh kiện chính xác hơn ở vị trí nào và vị trí nào có thể dùng linh kiện thông thường.

### **3.7. Phân tích nhiễu**

Phân tích nhiễu dùng để ước lượng ảnh hưởng của nhiễu điện trong mạch. Nhiễu có thể xuất hiện do điện trở, transistor, op-amp hoặc môi trường xung quanh. Trong các mạch khuếch đại tín hiệu nhỏ, nhiễu là vấn đề rất quan trọng vì tín hiệu cần đo có thể rất yếu.

Ví dụ, trong mạch cảm biến nhiệt độ, tín hiệu đầu ra của cảm biến có thể chỉ vài millivolt. Nếu nhiễu quá lớn, kết quả đo sẽ không chính xác. Phân tích nhiễu giúp đánh giá xem mạch có phù hợp với ứng dụng đo tín hiệu nhỏ hay không.

### **3.8. Phân tích nhiệt**

Phân tích nhiệt xem xét ảnh hưởng của nhiệt độ đến mạch. Nhiều linh kiện điện tử thay đổi đặc tính khi nhiệt độ thay đổi. Điện trở có hệ số nhiệt, diode và transistor cũng bị ảnh hưởng bởi nhiệt độ.

Trong thực tế, một mạch hoạt động tốt ở nhiệt độ phòng chưa chắc hoạt động ổn định trong môi trường nóng. Vì vậy, phân tích nhiệt giúp kiểm tra độ tin cậy của mạch trong các điều kiện khác nhau.

## **4. Netlist và mô hình linh kiện**

Trong phần mềm mô phỏng, một mạch có thể được biểu diễn bằng sơ đồ hình ảnh hoặc bằng một danh sách mô tả kết nối gọi là netlist. Netlist là dạng văn bản liệt kê các linh kiện, nút nối và giá trị của chúng. Mỗi dòng trong netlist thường mô tả một phần tử của mạch.

Ví dụ, một dòng mô tả điện trở có thể cho biết tên điện trở, hai nút mà nó nối vào và giá trị điện trở. Một dòng mô tả nguồn điện có thể cho biết tên nguồn, cực dương, cực âm và giá trị điện áp. Với transistor, netlist cần cho biết các chân kết nối và mô hình transistor được sử dụng.

Netlist rất quan trọng vì phần mềm mô phỏng không “hiểu” mạch giống con người nhìn sơ đồ. Phần mềm cần một mô tả chính xác về các nút điện và các phần tử nối giữa các nút đó. Từ netlist, chương trình sẽ lập hệ phương trình và tính toán điện áp, dòng điện trong mạch.

Bên cạnh netlist, mô hình linh kiện cũng là yếu tố rất quan trọng. Mô hình linh kiện là tập hợp các thông số toán học mô tả hành vi của linh kiện. Với điện trở lý tưởng, mô hình rất đơn giản vì chỉ cần giá trị R. Nhưng với diode, transistor hoặc op-amp, mô hình phức tạp hơn nhiều vì phải mô tả đặc tính phi tuyến, điện dung ký sinh, dòng rò, hệ số khuếch đại và giới hạn hoạt động.

Vì vậy, kết quả mô phỏng phụ thuộc nhiều vào chất lượng mô hình linh kiện. Nếu mô hình quá lý tưởng, kết quả mô phỏng có thể đẹp hơn thực tế. Nếu mô hình gần với linh kiện thật, kết quả sẽ đáng tin cậy hơn.

## **5. Mô phỏng logic và mạch hỗn hợp**

Ngoài mạch tương tự như mạch khuếch đại, mạch lọc hoặc mạch nguồn, các phần mềm mô phỏng hiện đại còn có thể phân tích mạch logic. Mạch logic là mạch làm việc với các mức 0 và 1, thường gặp trong điện tử số.

Ví dụ, ta có thể mô phỏng cổng AND, OR, NOT, NAND, NOR, flip-flop hoặc bộ đếm. Khi mô phỏng, phần mềm có thể hiển thị dạng sóng logic theo thời gian, giúp ta kiểm tra xem đầu ra có đúng bảng chân trị hay không.

Một số mạch thực tế là mạch hỗn hợp, tức là có cả phần tương tự và phần số. Ví dụ, một hệ thống cảm biến có thể gồm cảm biến analog, mạch khuếch đại, bộ so sánh, vi điều khiển và LED hiển thị. Trong trường hợp này, mô phỏng mixed-mode rất hữu ích vì cho phép kiểm tra sự tương tác giữa tín hiệu analog và tín hiệu digital.

Mô phỏng logic giúp sinh viên hiểu rõ hơn sự thay đổi trạng thái theo thời gian. Thay vì chỉ nhìn bảng chân trị, sinh viên có thể quan sát xung clock, độ trễ, trạng thái đầu vào và đầu ra trên cùng một đồ thị.

## **6. Lợi ích của mô phỏng mạch điện**

Mô phỏng mạch điện có nhiều lợi ích trong học tập và thiết kế.

Thứ nhất, mô phỏng giúp tiết kiệm thời gian. Sinh viên có thể thử nhiều cấu hình mạch trong thời gian ngắn mà không cần lắp đi lắp lại.

Thứ hai, mô phỏng giúp giảm chi phí. Không cần mua đầy đủ linh kiện ngay từ đầu, đặc biệt là các linh kiện đắt tiền hoặc khó kiếm.

Thứ ba, mô phỏng giúp quan sát những đại lượng khó đo trong thực tế. Trong mạch thật, việc đo dòng điện từng nhánh hoặc điện áp tại nhiều điểm cùng lúc có thể khó khăn. Trong phần mềm, ta có thể đặt nhiều đầu đo và quan sát dễ dàng.

Thứ tư, mô phỏng giúp học lý thuyết tốt hơn. Khi thay đổi giá trị điện trở, tụ điện, nguồn hoặc tần số, sinh viên có thể thấy ngay kết quả thay đổi. Điều này giúp liên hệ công thức với hành vi thực tế của mạch.

Cuối cùng, mô phỏng giúp phát hiện lỗi trước khi chế tạo. Nếu mạch không hoạt động trong phần mềm, khả năng cao khi lắp thật cũng sẽ gặp vấn đề. Nhờ đó, người thiết kế có thể sửa lỗi sớm.

## **7. Hạn chế của mô phỏng**

Mặc dù rất hữu ích, mô phỏng vẫn có giới hạn. Kết quả mô phỏng phụ thuộc vào mô hình linh kiện, điều kiện mô phỏng và cách người dùng thiết lập mạch. Nếu chọn sai mô hình, nối sai nút hoặc đặt sai thông số, kết quả sẽ không chính xác.

Ngoài ra, phần mềm có thể bỏ qua một số yếu tố thực tế như điện trở dây dẫn, nhiễu môi trường, tiếp xúc không tốt, sai số linh kiện, nhiệt độ thay đổi hoặc giới hạn của nguồn cấp. Trong mạch tần số cao, bố trí dây và layout PCB cũng ảnh hưởng lớn, nhưng mô phỏng cơ bản có thể chưa phản ánh đầy đủ.

Vì vậy, sinh viên nên xem mô phỏng là bước kiểm tra và học tập, không phải bằng chứng tuyệt đối. Một quy trình đúng thường là: tính toán lý thuyết, mô phỏng, lắp mạch thực tế, đo đạc và so sánh kết quả.

## **8. Bài thực hành gợi ý với Multisim**

Một bài thực hành cơ bản trong chương này là sử dụng Multisim online để mô phỏng mối quan hệ giữa điện trở trong mạch và dòng điện chạy qua mạch.

Sinh viên có thể tạo một mạch đơn giản gồm nguồn DC, điện trở và ampe kế. Sau đó thay đổi giá trị điện trở và ghi lại dòng điện tương ứng. Theo định luật Ohm, khi điện áp không đổi, dòng điện sẽ giảm nếu điện trở tăng.

Quy trình thực hiện có thể gồm các bước sau:

- Tạo mạch gồm nguồn DC, điện trở và ampe kế.
- Đặt điện áp nguồn, ví dụ 10 V.
- Chọn giá trị điện trở ban đầu, ví dụ 100 Ω.
- Chạy mô phỏng và ghi lại dòng điện.
- Thay đổi điện trở thành 200 Ω, 500 Ω, 1 kΩ.
- Ghi lại kết quả và so sánh với công thức I = V/R.
- Vẽ đồ thị dòng điện theo điện trở.

Kết quả dự kiến là điện trở càng lớn thì dòng điện càng nhỏ. Đây là cách dùng mô phỏng để kiểm chứng lại kiến thức đã học ở Chương 1.

Ở mức nâng cao hơn, sinh viên có thể dựng một mạch phức tạp hơn trong phần mềm SPICE, chạy phân tích DC và ghi lại điện áp tại các nút trong bảng kết quả. Sau đó, sinh viên cần kiểm tra xem các giá trị mô phỏng có phù hợp với tính toán lý thuyết hay không.

## **9. Những lỗi thường gặp khi mô phỏng**

Khi mới học mô phỏng mạch, sinh viên thường gặp một số lỗi cơ bản.

Lỗi phổ biến nhất là quên nối mass hoặc ground. Trong nhiều phần mềm mô phỏng, mạch phải có điểm tham chiếu 0 V thì chương trình mới tính toán được. Nếu không có ground, mô phỏng có thể báo lỗi.

Lỗi thứ hai là nối sai cực nguồn hoặc sai chân linh kiện. Ví dụ, diode bị mắc ngược, transistor nối sai chân base – collector – emitter hoặc op-amp thiếu nguồn cấp.

Lỗi thứ ba là chọn sai loại phân tích. Nếu muốn xem dạng sóng theo thời gian nhưng lại chạy phân tích DC, ta sẽ không thấy được đáp ứng quá độ. Nếu muốn xem đáp ứng tần số nhưng không chạy AC analysis, kết quả cũng không đúng mục tiêu.

Lỗi thứ tư là đặt giá trị linh kiện sai đơn vị. Ví dụ, nhầm 1 kΩ thành 1 Ω, nhầm 1 µF thành 1 F, hoặc nhầm mA với A. Những lỗi này có thể làm kết quả sai rất lớn.

Lỗi thứ năm là tin tuyệt đối vào kết quả mô phỏng mà không kiểm tra lại bằng lý thuyết. Mô phỏng chỉ đáng tin khi mạch được nhập đúng, mô hình đúng và điều kiện phân tích phù hợp.

## **10. Kết luận**

Chương 2 giới thiệu mô phỏng mạch điện như một công cụ quan trọng trong học tập và thiết kế điện – điện tử. Thông qua mô phỏng, sinh viên có thể xây dựng mạch ảo, đo điện áp – dòng điện, quan sát dạng sóng, kiểm tra đáp ứng tần số và đánh giá hoạt động của mạch trước khi lắp thật.

Các loại phân tích quan trọng gồm phân tích DC, AC tín hiệu nhỏ, phân tích quá độ, phân tích nhiễu, phân tích nhiệt và phân tích độ nhạy. Ngoài ra, sinh viên cần hiểu vai trò của netlist và mô hình linh kiện, vì đây là nền tảng để phần mềm mô phỏng tính toán hoạt động của mạch.

Điều quan trọng nhất là phải sử dụng mô phỏng một cách có tư duy. Không nên chỉ bấm chạy phần mềm và chép kết quả, mà cần đặt câu hỏi: kết quả này có hợp lý không, có đúng với định luật Ohm hoặc lý thuyết mạch không, nếu thay đổi linh kiện thì mạch thay đổi như thế nào. Khi kết hợp tốt giữa lý thuyết, mô phỏng và thực nghiệm, sinh viên sẽ hiểu mạch điện sâu hơn và làm việc hiệu quả hơn trong các môn học sau.


