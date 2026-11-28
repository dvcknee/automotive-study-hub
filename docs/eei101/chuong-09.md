# **CHƯƠNG 9: MẠCH KHUẾCH ĐẠI**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Trong điện tử, mạch khuếch đại là một trong những mạch quan trọng nhất. Nhiệm vụ chính của mạch khuếch đại là nhận một tín hiệu nhỏ ở đầu vào và tạo ra tín hiệu lớn hơn ở đầu ra. Tín hiệu được khuếch đại có thể là điện áp, dòng điện hoặc công suất.

Chương 9 giúp sinh viên hiểu các khái niệm cơ bản về mạch khuếch đại, các loại mạch khuếch đại thường gặp, hệ số khuếch đại, điện trở vào, điện trở ra, đáp ứng tần số, băng thông, lệch pha và hồi tiếp âm. Ngoài ra, chương này cũng giới thiệu các cấu hình khuếch đại transistor như common-emitter, common-collector, common-base, common-source, common-drain và common-gate.

Sau khi học xong chương này, sinh viên cần biết cách nhận dạng một mạch khuếch đại, hiểu ý nghĩa của gain, biết vì sao cần phân cực transistor, hiểu vai trò của hồi tiếp âm và biết các yếu tố ảnh hưởng đến hiệu năng của mạch khuếch đại thực tế.

## **2. Mạch khuếch đại là gì?**

Mạch khuếch đại là mạch dùng để làm tăng biên độ của tín hiệu. Ví dụ, tín hiệu từ micro thường rất nhỏ, chỉ vài millivolt. Nếu muốn đưa tín hiệu này ra loa, ta cần khuếch đại nó lên mức đủ lớn. Tương tự, tín hiệu từ cảm biến có thể rất yếu, cần được khuếch đại trước khi đưa vào bộ xử lý hoặc ADC.

Một mạch khuếch đại thường có ba phần cơ bản:

**Đầu vào:** nơi nhận tín hiệu cần khuếch đại.**Mạch khuếch đại:** thường dùng transistor, FET, op-amp hoặc IC khuếch đại.**Đầu ra:** nơi lấy tín hiệu đã được khuếch đại.

Cần chú ý rằng mạch khuếch đại không tự tạo ra năng lượng. Năng lượng ở tín hiệu đầu ra lớn hơn là do mạch lấy năng lượng từ nguồn cấp DC. Tín hiệu đầu vào chỉ đóng vai trò điều khiển quá trình biến đổi năng lượng từ nguồn cấp sang tín hiệu đầu ra.

Có thể hiểu đơn giản:

**Tín hiệu nhỏ điều khiển nguồn DC để tạo ra tín hiệu lớn hơn ở đầu ra.**

## **3. Các loại mạch khuếch đại**

Mạch khuếch đại có thể được phân loại theo nhiều cách khác nhau.

Theo cách ghép tín hiệu, có mạch khuếch đại ghép AC và mạch khuếch đại ghép DC. Mạch ghép AC dùng tụ điện để truyền tín hiệu xoay chiều giữa các tầng, đồng thời chặn thành phần DC. Mạch ghép DC truyền cả thành phần DC và AC, thường dùng trong các hệ thống đo lường hoặc mạch khuếch đại cần xử lý tín hiệu thay đổi chậm.

Theo mức tín hiệu, có mạch khuếch đại tín hiệu nhỏ và mạch khuếch đại tín hiệu lớn. Mạch khuếch đại tín hiệu nhỏ xử lý các tín hiệu có biên độ thấp, thường dùng ở tầng đầu vào. Mạch khuếch đại tín hiệu lớn hoặc khuếch đại công suất dùng để cấp năng lượng cho tải như loa, động cơ nhỏ hoặc anten.

Theo dải tần, có khuếch đại âm tần, khuếch đại băng rộng, khuếch đại tần số radio và khuếch đại nhiễu thấp. Khuếch đại âm tần làm việc trong dải nghe được, thường khoảng 20 Hz đến 20 kHz. Khuếch đại RF làm việc ở tần số cao, dùng trong truyền thông vô tuyến. Khuếch đại nhiễu thấp dùng khi tín hiệu đầu vào rất yếu, ví dụ trong máy thu radio hoặc cảm biến chính xác.

## **4. Hệ số khuếch đại**

Một trong những thông số quan trọng nhất của mạch khuếch đại là hệ số khuếch đại, thường gọi là gain. Gain cho biết tín hiệu đầu ra lớn hơn tín hiệu đầu vào bao nhiêu lần.

Có ba loại gain thường gặp:

**Hệ số khuếch đại điện áp:**Av = Vout / Vin

**Hệ số khuếch đại dòng điện:**Ai = Iout / Iin

**Hệ số khuếch đại công suất:**Ap = Pout / Pin

Ví dụ, nếu một mạch có Vin = 20 mV và Vout = 2 V, hệ số khuếch đại điện áp là:

Av = 2 / 0,02 = 100

Điều này nghĩa là điện áp đầu ra lớn gấp 100 lần điện áp đầu vào.

Gain có thể được biểu diễn dưới dạng tỉ số hoặc decibel. Với khuếch đại điện áp:

Av(dB) = 20log(Av)

Với khuếch đại công suất:

Ap(dB) = 10log(Ap)

Decibel thường được dùng trong mạch âm thanh, truyền thông và đáp ứng tần số vì nó giúp biểu diễn các giá trị rất lớn hoặc rất nhỏ một cách thuận tiện hơn.

## **5. Lớp hoạt động của mạch khuếch đại**

Mạch khuếch đại có thể được phân loại theo lớp hoạt động, hay class of operation. Lớp hoạt động cho biết transistor dẫn trong bao nhiêu phần của chu kỳ tín hiệu.

**Class A:** transistor dẫn trong toàn bộ chu kỳ tín hiệu. Mạch Class A có độ tuyến tính tốt, méo thấp, nhưng hiệu suất thấp vì transistor luôn tiêu thụ dòng ngay cả khi không có tín hiệu. Loại này thường dùng trong mạch tín hiệu nhỏ hoặc mạch yêu cầu chất lượng cao.

**Class B:** mỗi transistor chỉ dẫn trong nửa chu kỳ. Thường dùng hai transistor bổ sung nhau để khuếch đại hai nửa chu kỳ của tín hiệu. Class B có hiệu suất cao hơn Class A nhưng dễ bị méo chéo tại vùng chuyển tiếp giữa hai nửa chu kỳ.

**Class AB:** là sự kết hợp giữa Class A và Class B. Transistor được phân cực nhẹ để giảm méo chéo nhưng vẫn giữ hiệu suất khá tốt. Class AB rất phổ biến trong khuếch đại công suất âm thanh.

**Class C:** transistor dẫn trong thời gian nhỏ hơn nửa chu kỳ. Mạch này có hiệu suất cao nhưng méo lớn, thường không dùng cho âm thanh tuyến tính mà dùng trong các mạch RF có mạch cộng hưởng để khôi phục dạng sóng.

Có thể nhớ ngắn gọn:

**Class A:** tuyến tính tốt, hiệu suất thấp.**Class B:** hiệu suất cao hơn, có thể méo chéo.**Class AB:** cân bằng giữa chất lượng và hiệu suất.**Class C:** hiệu suất cao, dùng nhiều trong RF.

## **6. Điện trở vào và điện trở ra**

Điện trở vào là điện trở nhìn từ đầu vào của mạch khuếch đại. Nó cho biết mạch khuếch đại “tải” nguồn tín hiệu mạnh hay nhẹ. Công thức cơ bản:

Rin = Vin / Iin

Một mạch khuếch đại lý tưởng nên có điện trở vào cao để không lấy quá nhiều dòng từ nguồn tín hiệu. Nếu điện trở vào quá thấp, nó có thể làm sụt tín hiệu đầu vào, đặc biệt khi nguồn tín hiệu có điện trở trong lớn.

Điện trở ra là điện trở nhìn từ đầu ra của mạch khuếch đại. Nó cho biết khả năng mạch cấp tín hiệu cho tải. Một mạch khuếch đại lý tưởng nên có điện trở ra thấp để điện áp đầu ra ít bị thay đổi khi tải thay đổi.

Công thức định nghĩa gần đúng:

Rout = Vopen-circuit / Ishort-circuit

Trong thực tế, không phải lúc nào cũng đo trực tiếp theo cách này vì đo ngắn mạch có thể làm hỏng mạch. Tuy nhiên, khái niệm này giúp sinh viên hiểu rằng đầu ra của mạch khuếch đại không phải nguồn điện áp lý tưởng.

Một mạch tốt thường có:

**Điện trở vào cao.Điện trở ra thấp.**

Điều này giúp nhận tín hiệu tốt từ tầng trước và truyền tín hiệu tốt sang tầng sau.

## **7. Đáp ứng tần số**

Đáp ứng tần số cho biết hệ số khuếch đại thay đổi như thế nào khi tần số tín hiệu thay đổi. Một mạch khuếch đại thực tế không khuếch đại mọi tần số như nhau. Thường có một dải tần ở giữa mà gain gần như ổn định, gọi là mid-band. Ở tần số thấp hoặc tần số cao, gain có thể giảm.

Nguyên nhân gain giảm ở tần số thấp thường do các tụ ghép, tụ bypass hoặc tụ trong mạch không còn hoạt động như ngắn mạch đối với tín hiệu. Ở tần số cao, gain giảm do điện dung ký sinh của transistor, dây dẫn và linh kiện, cũng như giới hạn tốc độ của phần tử khuếch đại.

Đáp ứng tần số thường được vẽ trên trục tần số theo thang logarithm. Đồ thị này giúp xác định mạch hoạt động tốt trong dải tần nào.

Ví dụ, một mạch khuếch đại âm thanh cần có đáp ứng tốt trong dải khoảng 20 Hz đến 20 kHz. Nếu mạch suy giảm mạnh ở tần số thấp, âm trầm sẽ yếu. Nếu suy giảm ở tần số cao, âm cao sẽ mất chi tiết.

## **8. Băng thông**

Băng thông là khoảng tần số mà mạch khuếch đại còn hoạt động hiệu quả. Thông thường, băng thông được tính bằng hiệu giữa tần số cắt trên và tần số cắt dưới:

Bandwidth = f2 - f1

Trong đó:

f1 là tần số cắt dưới.f2 là tần số cắt trên.

Tần số cắt thường được xác định tại điểm gain giảm 3 dB so với gain ở vùng mid-band. Điểm -3 dB tương ứng với công suất giảm còn một nửa so với giá trị mid-band.

Băng thông cần đủ rộng để truyền được toàn bộ dải tần của tín hiệu. Nếu băng thông hẹp hơn tín hiệu cần xử lý, đầu ra sẽ bị méo hoặc mất thông tin.

Ví dụ, với âm thanh, nếu mạch chỉ khuếch đại tốt từ 300 Hz đến 3 kHz, nó có thể phù hợp cho thoại nhưng không đủ tốt cho nhạc chất lượng cao. Với tín hiệu số xung nhanh, băng thông càng quan trọng vì cạnh xung cần thành phần tần số cao để giữ dạng sắc nét.

## **9. Lệch pha**

Lệch pha là góc lệch giữa tín hiệu đầu vào và tín hiệu đầu ra, tính bằng độ. Trong nhiều mạch khuếch đại transistor một tầng, tín hiệu đầu ra có thể đảo pha 180° so với đầu vào hoặc không đảo pha tùy cấu hình.

Ví dụ, mạch common-emitter thường đảo pha 180°. Khi tín hiệu đầu vào tăng, dòng collector tăng, làm điện áp collector giảm, nên tín hiệu đầu ra giảm. Vì vậy, đầu ra ngược pha với đầu vào.

Ngược lại, mạch emitter follower thường không đảo pha. Tín hiệu đầu ra đi theo tín hiệu đầu vào nhưng biên độ điện áp không khuếch đại nhiều.

Lệch pha rất quan trọng khi ghép nhiều tầng khuếch đại, khi dùng hồi tiếp hoặc khi thiết kế mạch dao động. Nếu pha không đúng, hồi tiếp âm có thể trở thành hồi tiếp dương ở một số tần số, gây dao động không mong muốn.

## **10. Hồi tiếp âm**

Hồi tiếp âm là kỹ thuật lấy một phần tín hiệu đầu ra đưa ngược về đầu vào theo chiều làm giảm tín hiệu điều khiển. Mặc dù hồi tiếp âm làm giảm gain tổng thể, nhưng nó mang lại nhiều lợi ích quan trọng.

Các lợi ích chính của hồi tiếp âm gồm:

- Ổn định hệ số khuếch đại.
- Giảm méo tín hiệu.
- Mở rộng băng thông.
- Cải thiện đáp ứng tần số.
- Giảm ảnh hưởng của sai số linh kiện.
- Có thể điều chỉnh điện trở vào và điện trở ra theo hướng mong muốn.

Trong mạch khuếch đại thực tế, hồi tiếp âm được dùng rất rộng rãi. Một mạch không hồi tiếp có thể có gain cao nhưng không ổn định, phụ thuộc nhiều vào transistor và nhiệt độ. Khi thêm hồi tiếp âm, gain có thể giảm xuống nhưng dễ kiểm soát hơn.

Tích số giữa hệ số hồi tiếp và gain hở vòng thường được gọi là loop gain. Loop gain càng lớn thì tác dụng ổn định của hồi tiếp càng mạnh, miễn là mạch vẫn ổn định và không bị dao động.

Có thể nhớ:

**Hồi tiếp âm giảm gain nhưng làm mạch ổn định và chất lượng hơn.**

## **11. Các cấu hình khuếch đại transistor**

Transistor có thể được mắc theo nhiều cấu hình khác nhau. Mỗi cấu hình có đặc điểm riêng về gain điện áp, gain dòng, điện trở vào, điện trở ra và pha tín hiệu.

### **11.1. Common-emitter**

Common-emitter là cấu hình khuếch đại BJT rất phổ biến. Tín hiệu vào đưa vào base, tín hiệu ra lấy ở collector, emitter là điểm chung. Mạch này có thể khuếch đại điện áp và dòng điện, nên thường dùng làm tầng khuếch đại tín hiệu nhỏ.

Đặc điểm quan trọng của common-emitter là tín hiệu đầu ra đảo pha 180° so với đầu vào. Mạch này có gain điện áp khá lớn nhưng cần phân cực cẩn thận để transistor làm việc trong vùng tuyến tính.

### **11.2. Common-collector**

Common-collector còn gọi là emitter follower. Tín hiệu vào đưa vào base, tín hiệu ra lấy ở emitter, collector là điểm chung với nguồn. Mạch này có gain điện áp xấp xỉ 1, nhưng có điện trở vào cao và điện trở ra thấp.

Vì vậy, emitter follower thường được dùng làm tầng đệm. Nó không làm tăng điện áp nhiều nhưng giúp ghép giữa nguồn tín hiệu yếu và tải có điện trở thấp.

### **11.3. Common-base**

Common-base có base là điểm chung. Tín hiệu vào đưa vào emitter, tín hiệu ra lấy ở collector. Cấu hình này có điện trở vào thấp, điện trở ra cao và không đảo pha tín hiệu. Common-base ít gặp hơn trong mạch cơ bản nhưng hữu ích ở tần số cao.

### **11.4. Common-source**

Common-source là cấu hình FET tương tự common-emitter của BJT. Tín hiệu vào đưa vào gate, tín hiệu ra lấy ở drain, source là điểm chung. Mạch này có thể khuếch đại điện áp và thường đảo pha tín hiệu.

### **11.5. Common-drain**

Common-drain còn gọi là source follower. Nó tương tự emitter follower ở BJT. Mạch có gain điện áp gần bằng 1, điện trở vào rất cao và điện trở ra thấp. Nó thường dùng làm tầng đệm trong mạch dùng FET.

### **11.6. Common-gate**

Common-gate có gate là điểm chung, tín hiệu vào đưa vào source và đầu ra lấy ở drain. Cấu hình này có điện trở vào thấp và có thể dùng trong một số mạch tần số cao.

## **12. Mạch tương đương của mạch khuếch đại**

Để phân tích mạch khuếch đại dễ hơn, ta có thể thay mạch phức tạp bằng một mô hình tương đương. Một mô hình đơn giản gồm:

- Điện trở vào Rin ở đầu vào.
- Nguồn điện áp phụ thuộc Av × Vin ở đầu ra.
- Điện trở ra Rout nối tiếp với nguồn đầu ra.

Mô hình này giúp ta tập trung vào hành vi của mạch mà không cần quan tâm quá nhiều đến cấu trúc bên trong. Khi ghép nhiều tầng khuếch đại, mô hình tương đương giúp tính ảnh hưởng tải giữa các tầng.

Ví dụ, nếu tầng sau có điện trở vào thấp, nó có thể làm tải nặng tầng trước, làm giảm gain thực tế. Vì vậy, khi thiết kế nhiều tầng, không thể chỉ nhân gain lý tưởng của từng tầng mà phải xét cả trở kháng vào và ra.

## **13. Tham số h của transistor**

Trong phân tích transistor BJT tín hiệu nhỏ, người ta có thể dùng tham số h, hay hybrid parameters. Đây là các thông số mô tả quan hệ giữa điện áp và dòng điện ở đầu vào và đầu ra của transistor trong một cấu hình nhất định, thường là common-emitter.

Một số tham số thường gặp:

**hie:** điện trở vào của transistor ở cấu hình common-emitter.**hfe:** hệ số khuếch đại dòng tín hiệu nhỏ.**hre:** hệ số hồi tiếp điện áp ngược.**hoe:** điện dẫn ra.

Trong các phân tích đơn giản, hre và hoe đôi khi được bỏ qua để làm bài toán dễ hơn. Khi đó, có thể tính gần đúng gain điện áp dựa trên hfe, điện trở tải và điện trở vào.

Mặc dù ngày nay phần mềm mô phỏng có thể phân tích mạch rất nhanh, việc hiểu mô hình tham số h vẫn giúp sinh viên biết transistor hoạt động như một phần tử khuếch đại tín hiệu nhỏ.

## **14. Phân cực transistor**

Để transistor khuếch đại tín hiệu tuyến tính, nó phải được đặt ở một điểm làm việc DC phù hợp trước khi đưa tín hiệu AC vào. Quá trình này gọi là phân cực, hay bias.

Nếu transistor không được phân cực đúng, tín hiệu đầu ra có thể bị méo. Ví dụ, nếu điểm làm việc quá gần vùng ngắt, một phần tín hiệu sẽ bị cắt mất. Nếu quá gần vùng bão hòa, tín hiệu cũng bị méo ở phía còn lại.

Điểm làm việc tĩnh thường gọi là Q-point. Đây là giá trị dòng và áp của transistor khi không có tín hiệu đầu vào. Trong mạch common-emitter Class A, Q-point thường được đặt sao cho tín hiệu có thể dao động lên xuống tương đối cân đối mà không bị cắt.

Một mạch phân cực tốt cần ổn định trước thay đổi của nhiệt độ, sai số transistor và nguồn cấp. Vì hFE của transistor thay đổi khá nhiều giữa các linh kiện, mạch phân cực không nên phụ thuộc quá mạnh vào hFE. Hồi tiếp âm DC thường được dùng để làm điểm làm việc ổn định hơn.

## **15. Đường tải và dự đoán hiệu năng**

Đường tải là công cụ đồ họa dùng để phân tích transistor trong mạch khuếch đại. Đường tải thể hiện quan hệ giữa điện áp collector-emitter và dòng collector do nguồn cấp và điện trở tải quyết định.

Trên đặc tuyến transistor, giao điểm giữa đường tải và đặc tuyến ứng với điều kiện phân cực sẽ cho ta điểm làm việc Q. Khi tín hiệu đầu vào thay đổi, điểm làm việc dao động quanh Q-point theo đường tải.

Nếu Q-point đặt ở giữa vùng tuyến tính, tín hiệu đầu ra có thể dao động tương đối đối xứng. Nếu Q-point đặt quá gần ngắt hoặc bão hòa, tín hiệu đầu ra dễ bị clipping.

Đường tải giúp sinh viên hiểu trực quan vì sao cùng một transistor nhưng cách chọn điện trở, nguồn cấp và phân cực khác nhau sẽ tạo ra khả năng khuếch đại khác nhau.

## **16. Mạch khuếch đại thực tế**

Một mạch khuếch đại common-emitter thực tế thường có các thành phần sau:

- Điện trở phân cực base.
- Điện trở collector.
- Điện trở emitter để ổn định dòng.
- Tụ ghép đầu vào.
- Tụ ghép đầu ra.
- Tụ bypass emitter nếu cần tăng gain AC.
- Nguồn cấp DC.

Tụ ghép đầu vào giúp đưa tín hiệu AC vào transistor nhưng chặn thành phần DC từ nguồn tín hiệu. Tụ ghép đầu ra giúp truyền tín hiệu AC sang tải hoặc tầng sau nhưng không làm thay đổi điểm phân cực DC. Điện trở emitter tạo hồi tiếp âm DC, giúp ổn định điểm làm việc.

Nếu mắc thêm tụ bypass song song với điện trở emitter, tín hiệu AC có thể bỏ qua điện trở emitter, làm gain AC tăng lên. Tuy nhiên, tụ này cũng ảnh hưởng đến đáp ứng tần số thấp của mạch.

Emitter follower là một mạch thực tế khác. Nó thường dùng làm tầng đệm vì có điện trở vào cao và điện trở ra thấp. Mạch này hữu ích khi muốn tránh làm tải tầng trước hoặc muốn cấp tín hiệu cho tải nhỏ hơn.

## **17. Mạch khuếch đại nhiều tầng**

Một tầng khuếch đại đôi khi không đủ gain, vì vậy người ta ghép nhiều tầng lại với nhau. Mạch khuếch đại nhiều tầng có thể dùng ghép R–C, ghép trực tiếp, ghép biến áp hoặc ghép bằng các kỹ thuật khác.

Trong mạch khuếch đại R–C nhiều tầng, tụ điện được dùng để truyền tín hiệu AC từ tầng này sang tầng tiếp theo, đồng thời cách ly điện áp DC giữa các tầng. Mỗi tầng có điểm phân cực riêng, giúp thiết kế dễ hơn.

Gain tổng của mạch nhiều tầng gần bằng tích gain của từng tầng nếu ảnh hưởng tải giữa các tầng nhỏ:

Av(total) = Av1 × Av2 × Av3 × …

Tuy nhiên, trong thực tế, tầng sau có thể làm tải tầng trước, làm gain giảm. Ngoài ra, mỗi tụ ghép và điện dung ký sinh đều ảnh hưởng đến đáp ứng tần số tổng. Vì vậy, mạch càng nhiều tầng thì việc ổn định, chống nhiễu và kiểm soát băng thông càng quan trọng.

## **18. Mạch khuếch đại công suất**

Mạch khuếch đại công suất dùng để cấp công suất đủ lớn cho tải, ví dụ loa. Khác với mạch khuếch đại tín hiệu nhỏ, mạch công suất cần quan tâm nhiều đến hiệu suất, dòng tải, nhiệt độ, méo hài và bảo vệ linh kiện.

Một cấu trúc phổ biến là tầng ra bổ sung dùng hai transistor NPN và PNP hoặc cặp transistor bổ sung tương đương. Một transistor xử lý nửa chu kỳ dương, transistor còn lại xử lý nửa chu kỳ âm. Cách này thường dùng trong mạch Class B hoặc Class AB.

Class AB được dùng nhiều trong khuếch đại âm thanh vì giảm được méo chéo so với Class B nhưng vẫn có hiệu suất tốt hơn Class A. Để hoạt động ổn định, mạch cần có phân cực phù hợp cho cặp transistor đầu ra và thường cần tản nhiệt.

Trong mạch công suất, cần chú ý:

- Công suất tải.
- Trở kháng loa.
- Công suất tiêu tán của transistor.
- Tản nhiệt.
- Méo hài tổng THD.
- Đáp ứng tần số.
- Bảo vệ quá dòng và quá nhiệt.

## **19. Bài thực hành gợi ý**

Bài thực hành của chương này là đo hệ số khuếch đại điện áp và đáp ứng tần số thấp của một mạch common-emitter đơn giản.

Quy trình thực hiện có thể gồm:

- Lắp mạch khuếch đại common-emitter theo sơ đồ thí nghiệm.
- Cấp nguồn DC và kiểm tra điểm phân cực.
- Đưa tín hiệu sin nhỏ vào đầu vào bằng máy phát tín hiệu.
- Dùng dao động ký đo điện áp đầu vào Vin.
- Dùng dao động ký đo điện áp đầu ra Vout.
- Tính hệ số khuếch đại Av = Vout / Vin.
- Thay đổi tần số tín hiệu đầu vào từ thấp lên cao.
- Ghi lại Vout ở từng tần số.
- Vẽ đồ thị gain theo tần số.
- Xác định vùng mid-band và tần số cắt thấp.

Khi đo, cần đảm bảo tín hiệu đầu vào không quá lớn để tránh làm transistor bị bão hòa hoặc ngắt trong một phần chu kỳ. Nếu đầu ra bị méo hoặc bị cắt đỉnh, cần giảm biên độ đầu vào.

Bài thực hành này giúp sinh viên hiểu rằng gain của mạch khuếch đại không cố định ở mọi tần số. Nó phụ thuộc vào linh kiện, tụ ghép, điểm phân cực và tải.

## **20. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Hệ số khuếch đại điện áp:**Av = Vout / Vin

**Hệ số khuếch đại dòng điện:**Ai = Iout / Iin

**Hệ số khuếch đại công suất:**Ap = Pout / Pin

**Gain điện áp theo dB:**Av(dB) = 20log(Av)

**Gain công suất theo dB:**Ap(dB) = 10log(Ap)

**Điện trở vào:**Rin = Vin / Iin

**Băng thông:**Bandwidth = f2 - f1

**Gain tổng nhiều tầng:**Av(total) = Av1 × Av2 × Av3 × …

**Công suất đầu ra gần đúng trên tải thuần trở:**Pout = Vrms² / RL

**Công suất tiêu tán trên transistor:**P = VCE × IC

## **21. Kết luận**

Chương 9 giới thiệu nền tảng của mạch khuếch đại. Mạch khuếch đại dùng tín hiệu nhỏ ở đầu vào để điều khiển năng lượng từ nguồn cấp, tạo ra tín hiệu lớn hơn ở đầu ra. Hệ số khuếch đại có thể là gain điện áp, gain dòng hoặc gain công suất.

Các thông số quan trọng của mạch khuếch đại gồm gain, điện trở vào, điện trở ra, đáp ứng tần số, băng thông và lệch pha. Một mạch khuếch đại tốt không chỉ có gain cao mà còn phải ổn định, ít méo, có băng thông phù hợp và phối hợp tốt với nguồn tín hiệu cũng như tải.

Hồi tiếp âm là kỹ thuật rất quan trọng trong mạch khuếch đại thực tế. Nó làm giảm gain nhưng giúp ổn định mạch, giảm méo và mở rộng băng thông. Phân cực transistor cũng rất quan trọng vì nó quyết định transistor có khuếch đại tuyến tính hay không.

Khi học chương này, sinh viên cần nắm chắc ba ý chính: mạch khuếch đại cần nguồn DC để tạo năng lượng đầu ra; transistor phải được phân cực đúng để khuếch đại tuyến tính; gain thực tế phụ thuộc vào tần số, tải, hồi tiếp và cấu hình mạch. Đây là nền tảng để học tiếp op-amp, dao động, mạch lọc và các hệ thống xử lý tín hiệu.


