# **CHƯƠNG 13: CẢM BIẾN VÀ GIAO TIẾP**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Chương 13 giới thiệu về cảm biến, bộ chuyển đổi năng lượng và cách giao tiếp tín hiệu giữa thế giới vật lý với mạch điện tử. Trong thực tế, rất nhiều hệ thống điện tử không chỉ xử lý tín hiệu có sẵn mà còn phải đo các đại lượng bên ngoài như nhiệt độ, ánh sáng, áp suất, khoảng cách, tốc độ, vị trí hoặc chuyển động. Để làm được điều đó, hệ thống cần cảm biến.

Sau khi học xong chương này, sinh viên cần hiểu được cấu trúc cơ bản của hệ thống đo lường và hệ thống điều khiển, phân biệt được transducer và sensor, biết các loại cảm biến analog và digital, hiểu cách giao tiếp công tắc với cổng vào số, biết hiện tượng dội phím và cách khử dội, hiểu mạch phát hiện ngưỡng, đồng thời biết cách điều khiển các tải đầu ra như LED, relay, motor và tải nối với điện lưới.

Chương này rất quan trọng vì nó kết nối kiến thức điện tử với ứng dụng thực tế. Một hệ thống điều khiển nhiệt độ, robot, hệ thống báo cháy, đèn tự động, máy đo, thiết bị IoT hoặc hệ thống nhúng đều cần cảm biến và mạch giao tiếp phù hợp.

## **2. Hệ thống đo lường**

Một hệ thống đo lường có nhiệm vụ nhận một đại lượng vật lý từ môi trường và biến đổi nó thành tín hiệu điện để có thể xử lý, hiển thị hoặc lưu trữ. Đại lượng vật lý có thể là nhiệt độ, ánh sáng, áp suất, độ ẩm, vận tốc, vị trí hoặc lực.

Cấu trúc cơ bản của một hệ thống đo lường gồm:

**Đại lượng vật lý cần đo** → **cảm biến** → **mạch điều hòa tín hiệu** → **mạch xử lý hoặc hiển thị**

Ví dụ, trong một hệ thống đo nhiệt độ, nhiệt độ môi trường tác động lên cảm biến nhiệt. Cảm biến tạo ra điện áp, dòng điện hoặc thay đổi điện trở tương ứng với nhiệt độ. Sau đó, tín hiệu này có thể được khuếch đại, lọc nhiễu, chuyển đổi mức điện áp rồi đưa vào vi điều khiển hoặc đồng hồ hiển thị.

Cần chú ý rằng tín hiệu từ cảm biến không phải lúc nào cũng lý tưởng. Nó có thể yếu, nhiễu, phi tuyến hoặc không nằm trong dải điện áp phù hợp với mạch xử lý. Vì vậy, mạch điều hòa tín hiệu là phần rất quan trọng.

## **3. Hệ thống điều khiển**

Hệ thống điều khiển không chỉ đo đại lượng vật lý mà còn dùng kết quả đo để điều chỉnh một thiết bị đầu ra. Một hệ thống điều khiển thường có hồi tiếp âm để giữ đại lượng đầu ra gần với giá trị mong muốn.

Ví dụ, trong hệ thống điều khiển nhiệt độ, người dùng đặt nhiệt độ mong muốn. Cảm biến đo nhiệt độ thực tế. Bộ điều khiển so sánh nhiệt độ đo được với nhiệt độ đặt. Nếu nhiệt độ thấp hơn yêu cầu, bộ điều khiển bật bộ gia nhiệt. Nếu nhiệt độ cao hơn yêu cầu, bộ điều khiển tắt hoặc giảm công suất gia nhiệt.

Cấu trúc cơ bản của hệ thống điều khiển gồm:

**Giá trị đặt** → **bộ so sánh** → **bộ điều khiển/khuếch đại công suất** → **đối tượng điều khiển** → **cảm biến hồi tiếp**

Trong hệ thống này, cảm biến đóng vai trò quan trọng vì nó cung cấp thông tin về trạng thái thực tế. Nếu cảm biến sai hoặc nhiễu, hệ thống điều khiển có thể hoạt động sai.

## **4. Transducer là gì?**

Transducer là bộ chuyển đổi năng lượng từ dạng này sang dạng khác. Trong điện tử, transducer thường biến đổi đại lượng không điện thành tín hiệu điện, hoặc biến tín hiệu điện thành đại lượng vật lý.

Ví dụ:

**Microphone** là transducer đầu vào. Nó biến đổi dao động âm thanh thành tín hiệu điện.

**Loudspeaker** là transducer đầu ra. Nó biến đổi tín hiệu điện thành âm thanh.

**Thermocouple** biến đổi chênh lệch nhiệt độ thành sức điện động.

**Potentiometer** có thể biến đổi vị trí góc hoặc vị trí tuyến tính thành điện áp.

**Servo motor** biến đổi tín hiệu điều khiển điện thành chuyển động cơ học.

Như vậy, transducer là khái niệm rộng. Sensor là một loại transducer dùng để cảm nhận đại lượng vật lý và tạo tín hiệu đầu vào cho hệ thống.

## **5. Sensor là gì?**

Sensor, hay cảm biến, là thiết bị phát hiện một đại lượng vật lý và tạo ra tín hiệu điện tương ứng. Cảm biến là thành phần đầu vào quan trọng trong các hệ thống đo lường, điều khiển và tự động hóa.

Một số loại cảm biến thường gặp gồm:

**Cảm biến nhiệt độ:** đo sự thay đổi nhiệt độ.

**Cảm biến ánh sáng:** phát hiện cường độ sáng.

**Cảm biến áp suất:** đo áp suất khí hoặc chất lỏng.

**Cảm biến khoảng cách:** đo khoảng cách đến vật thể.

**Cảm biến tốc độ:** đo tốc độ chuyển động.

**Cảm biến gia tốc:** đo gia tốc hoặc rung động.

**Cảm biến tiệm cận:** phát hiện có hoặc không có vật thể gần đó.

Cảm biến giúp hệ thống điện tử “nhận biết” môi trường xung quanh. Nếu không có cảm biến, mạch điện tử chỉ xử lý tín hiệu bên trong mà không biết trạng thái thực tế bên ngoài.

## **6. Cảm biến chủ động và cảm biến thụ động**

Cảm biến có thể được chia thành cảm biến chủ động và cảm biến thụ động.

**Cảm biến chủ động** có thể tự tạo ra điện áp hoặc dòng điện khi chịu tác động của đại lượng vật lý. Ví dụ, thermocouple có thể tạo ra sức điện động khi có chênh lệch nhiệt độ giữa hai mối nối.

**Cảm biến thụ động** không tự tạo ra tín hiệu điện hoàn chỉnh, mà cần nguồn cấp bên ngoài. Đại lượng vật lý làm thay đổi một thông số điện như điện trở, điện dung hoặc điện cảm. Ví dụ, LDR thay đổi điện trở theo ánh sáng; thermistor thay đổi điện trở theo nhiệt độ; potentiometer thay đổi điện áp ra theo vị trí.

Có thể nhớ:

**Cảm biến chủ động:** tự sinh tín hiệu điện.**Cảm biến thụ động:** cần nguồn ngoài và làm thay đổi thông số điện.

Trong thực tế, dù cảm biến chủ động có thể tạo tín hiệu, tín hiệu đó thường vẫn rất nhỏ nên cần mạch khuếch đại hoặc điều hòa tín hiệu.

## **7. Cảm biến analog và digital**

Cảm biến cũng có thể chia thành cảm biến analog và cảm biến digital.

**Cảm biến analog** tạo tín hiệu thay đổi liên tục theo đại lượng đo. Ví dụ, cảm biến nhiệt có thể tạo điện áp tăng dần khi nhiệt độ tăng. Cảm biến ánh sáng có thể thay đổi điện trở hoặc điện áp theo mức sáng. Tín hiệu analog thường cần được đưa vào ADC nếu muốn xử lý bằng vi điều khiển.

**Cảm biến digital** tạo tín hiệu rời rạc, thường chỉ có hai trạng thái như ON/OFF, logic 1/logic 0. Ví dụ, công tắc hành trình, cảm biến tiệm cận dạng số, cảm biến mức nước dạng phao có thể chỉ báo có hoặc không có vật.

Cảm biến analog cho nhiều thông tin hơn vì giá trị thay đổi liên tục. Cảm biến digital đơn giản hơn vì chỉ cần đọc trạng thái logic. Việc chọn loại nào phụ thuộc vào yêu cầu hệ thống.

Ví dụ, nếu chỉ cần biết “nhiệt độ đã vượt quá 50°C chưa”, ta có thể dùng mạch phát hiện ngưỡng và xuất tín hiệu digital. Nếu cần biết chính xác nhiệt độ là 37°C, 38°C hay 39°C, ta cần cảm biến analog hoặc cảm biến số có giao tiếp dữ liệu.

## **8. Mạch điều hòa tín hiệu**

Tín hiệu từ cảm biến thường không thể đưa trực tiếp vào mạch xử lý. Mạch điều hòa tín hiệu dùng để biến đổi tín hiệu cảm biến thành dạng phù hợp hơn.

Các nhiệm vụ của mạch điều hòa tín hiệu gồm:

- Khuếch đại tín hiệu yếu.
- Lọc nhiễu.
- Dịch mức điện áp.
- Chuyển đổi dòng thành điện áp.
- Tuyến tính hóa đặc tuyến cảm biến.
- Bảo vệ đầu vào mạch xử lý.
- Chuyển đổi analog sang digital hoặc tạo tín hiệu ngưỡng.

Ví dụ, một thermocouple có thể chỉ tạo ra điện áp vài millivolt. Tín hiệu này cần được khuếch đại trước khi đưa vào ADC. Một cảm biến dòng có thể xuất dòng 4–20 mA, cần điện trở chuyển đổi dòng thành điện áp. Một LDR thay đổi điện trở nên thường được mắc thành mạch chia áp để tạo điện áp thay đổi theo ánh sáng.

Mạch điều hòa tín hiệu quyết định rất nhiều đến độ chính xác và độ ổn định của hệ thống đo.

## **9. Giao tiếp công tắc với cổng vào số**

Công tắc là một dạng cảm biến digital đơn giản. Nó chỉ có hai trạng thái: mở hoặc đóng. Tuy nhiên, để đưa trạng thái công tắc vào mạch logic hoặc vi điều khiển, cần có cách mắc phù hợp.

Một cách thông dụng là dùng điện trở kéo lên, gọi là pull-up resistor. Khi công tắc mở, đầu vào được kéo lên mức logic 1. Khi công tắc đóng xuống mass, đầu vào trở thành logic 0.

Ngược lại, có thể dùng điện trở kéo xuống, gọi là pull-down resistor. Khi công tắc mở, đầu vào ở logic 0. Khi công tắc đóng lên nguồn dương, đầu vào thành logic 1.

Điện trở kéo rất quan trọng vì nó đảm bảo đầu vào luôn có trạng thái xác định. Nếu để đầu vào hở, đặc biệt với CMOS hoặc vi điều khiển, điện áp có thể trôi không ổn định và mạch đọc sai trạng thái.

Có thể nhớ:

**Pull-up:** mặc định là 1, nhấn công tắc có thể về 0.**Pull-down:** mặc định là 0, nhấn công tắc có thể lên 1.

## **10. DIL switch và cấu hình hệ thống**

DIL switch là nhóm công tắc nhỏ thường được đóng gói thành nhiều vị trí trên cùng một linh kiện. Nó thường dùng để cấu hình chế độ hoạt động của mạch.

Ví dụ, một thiết bị có thể dùng DIL switch để chọn địa chỉ, chọn tốc độ truyền, chọn chế độ test hoặc chọn một tham số hệ thống. Các công tắc này thường không thay đổi liên tục trong quá trình hoạt động, mà được thiết lập một lần khi lắp đặt hoặc cấu hình.

Khi giao tiếp DIL switch với cổng vào số, cũng cần dùng pull-up hoặc pull-down để đảm bảo mỗi vị trí công tắc tương ứng với logic 0 hoặc logic 1 rõ ràng.

## **11. Hiện tượng dội phím**

Khi một công tắc cơ khí đóng hoặc mở, tiếp điểm bên trong không chuyển trạng thái sạch ngay lập tức. Nó có thể va chạm và bật nảy nhiều lần trong vài mili giây. Hiện tượng này gọi là switch bounce, hay dội phím.

Đối với người dùng, một lần nhấn nút chỉ là một hành động. Nhưng đối với mạch số hoặc vi điều khiển tốc độ cao, một lần nhấn có thể bị đọc thành nhiều xung liên tiếp. Điều này làm bộ đếm đếm sai, flip-flop đổi trạng thái nhiều lần hoặc hệ thống nhận nhiều lệnh thay vì một lệnh.

Ví dụ, nếu một nút nhấn dùng để tăng biến đếm, sinh viên có thể nhấn một lần nhưng biến đếm tăng 2, 3 hoặc nhiều lần. Nguyên nhân thường là do chưa khử dội.

## **12. Khử dội công tắc**

Khử dội, hay debouncing, là kỹ thuật làm cho tín hiệu từ công tắc trở nên ổn định hơn trước khi đưa vào mạch logic.

Có hai cách chính:

**Khử dội bằng phần cứng:** dùng điện trở, tụ điện, cổng logic NAND/NOR, Schmitt trigger hoặc R-S latch để lọc hoặc ổn định tín hiệu công tắc.

**Khử dội bằng phần mềm:** vi điều khiển đọc công tắc, sau đó chờ một khoảng thời gian ngắn, ví dụ 10 ms đến 50 ms, rồi kiểm tra lại. Nếu trạng thái vẫn giữ nguyên thì mới chấp nhận là một lần nhấn hợp lệ.

Trong mạch số thuần, khử dội bằng phần cứng giúp tạo tín hiệu sạch trước khi đưa vào clock của flip-flop hoặc bộ đếm. Trong hệ thống dùng vi điều khiển, khử dội bằng phần mềm thường linh hoạt và tiết kiệm linh kiện hơn.

Một mạch debounce đơn giản có thể dùng điện trở và tụ điện để tạo trễ khoảng 1 ms, giúp tiếp điểm có thời gian ổn định trước khi đầu vào logic thay đổi.

## **13. Touch switch và latching action**

Ngoài công tắc cơ khí thông thường, hệ thống có thể dùng công tắc cảm ứng chạm. Một mạch touch-operated switch có thể phát hiện khi tay người chạm vào một điểm dẫn điện, sau đó tạo tín hiệu logic để điều khiển mạch.

Một số mạch touch switch có thể dùng IC CMOS như 4011 gồm các cổng NAND. Do đầu vào CMOS có trở kháng cao, nó có thể phát hiện thay đổi rất nhỏ khi người chạm vào điện cực.

Trong một số ứng dụng, chỉ nhấn nút một lần nhưng cần đầu ra giữ trạng thái bật cho đến lần nhấn tiếp theo hoặc cho đến khi reset. Đây gọi là latching action. Có thể tạo chức năng này bằng một flip-flop, ví dụ dùng JK bistable. Tín hiệu từ nút nhấn sau khi debounce được đưa vào clock của flip-flop để đổi trạng thái đầu ra.

Ứng dụng thực tế là nút bật/tắt mềm: nhấn một lần bật thiết bị, nhấn lần nữa tắt thiết bị.

## **14. Thermocouple**

Thermocouple là cảm biến nhiệt độ gồm hai kim loại khác nhau nối với nhau tạo thành một mối nối. Khi có chênh lệch nhiệt độ giữa mối đo và mối tham chiếu, thermocouple tạo ra một sức điện động nhỏ.

Mối đo thường được gọi là hot junction vì nó thường đặt ở vị trí có nhiệt độ cần đo. Mối tham chiếu dùng để so sánh nhiệt độ. Điện áp tạo ra bởi thermocouple phụ thuộc vào chênh lệch nhiệt độ giữa hai mối nối.

Thermocouple có ưu điểm là đo được dải nhiệt độ rất rộng, có thể dùng trong môi trường nhiệt độ cao, lò nung, động cơ, hệ thống công nghiệp và đo nhiệt khắc nghiệt.

Nhược điểm là tín hiệu điện áp rất nhỏ, thường cần khuếch đại chính xác và bù mối nối lạnh. Nếu không bù đúng nhiệt độ tham chiếu, kết quả đo sẽ sai.

## **15. Cảm biến nhiệt bán dẫn**

Cảm biến nhiệt bán dẫn là loại cảm biến tạo tín hiệu điện liên quan đến nhiệt độ dựa trên đặc tính của linh kiện bán dẫn. Một ví dụ trong bài thực hành của chương là AD590.

AD590 là cảm biến nhiệt có dòng điện đầu ra tỉ lệ với nhiệt độ tuyệt đối. Khi nhiệt độ thay đổi, dòng điện qua cảm biến thay đổi theo. Dòng này có thể được chuyển thành điện áp bằng điện trở hoặc mạch khuếch đại phù hợp, sau đó đưa đến mạch đo hoặc ADC.

Ưu điểm của cảm biến nhiệt bán dẫn là dễ giao tiếp với mạch điện tử, tuyến tính khá tốt trong dải nhất định và thuận tiện cho các ứng dụng đo nhiệt độ thông thường.

Tuy nhiên, cảm biến bán dẫn thường không chịu được nhiệt độ quá cao như thermocouple. Vì vậy, cần chọn loại cảm biến theo dải nhiệt độ và môi trường sử dụng.

## **16. Cảm biến ánh sáng**

Cảm biến ánh sáng dùng để phát hiện mức sáng hoặc cường độ ánh sáng. Một số linh kiện thường gặp là LDR, photodiode và phototransistor.

**LDR** là điện trở phụ thuộc ánh sáng. Khi ánh sáng thay đổi, điện trở của LDR thay đổi. LDR thường được mắc với một điện trở khác thành mạch chia áp để tạo điện áp thay đổi theo ánh sáng.

**Photodiode** là diode nhạy sáng. Khi có ánh sáng chiếu vào, nó tạo dòng điện hoặc thay đổi dòng phân cực tùy chế độ mắc. Photodiode có tốc độ đáp ứng nhanh hơn LDR, phù hợp với các ứng dụng truyền thông quang hoặc phát hiện ánh sáng nhanh.

**Phototransistor** giống transistor nhạy sáng. Ánh sáng đóng vai trò như tín hiệu điều khiển, làm thay đổi dòng collector. Nó thường có độ nhạy cao hơn photodiode nhưng tốc độ có thể thấp hơn.

Cảm biến ánh sáng được dùng trong đèn tự động, cảm biến vật cản, đo cường độ sáng, bộ thu hồng ngoại, máy quét và nhiều hệ thống điều khiển.

## **17. Phát hiện ngưỡng**

Trong nhiều hệ thống, ta không cần biết chính xác giá trị analog của cảm biến, mà chỉ cần biết đại lượng đó đã vượt qua một mức ngưỡng hay chưa. Ví dụ:

- Trời đã tối đủ để bật đèn chưa?
- Nhiệt độ đã vượt quá giới hạn chưa?
- Áp suất đã quá cao chưa?
- Mức nước đã đạt giới hạn chưa?

Mạch phát hiện ngưỡng dùng để chuyển tín hiệu analog thành tín hiệu logic. Thường nó dùng comparator để so sánh điện áp cảm biến với điện áp tham chiếu.

Nếu điện áp cảm biến lớn hơn ngưỡng, đầu ra comparator chuyển sang một mức logic. Nếu điện áp cảm biến nhỏ hơn ngưỡng, đầu ra chuyển sang mức còn lại.

Ví dụ, với cảm biến ánh sáng LDR, điện áp trên mạch chia áp thay đổi theo ánh sáng. Comparator so sánh điện áp đó với ngưỡng đặt bằng biến trở. Khi ánh sáng thấp hơn mức đặt, đầu ra có thể chuyển sang logic 1 để bật đèn.

Mạch phát hiện ngưỡng rất quan trọng vì nó cho phép kết nối cảm biến analog với mạch logic hoặc cổng vào số của vi điều khiển.

## **18. LED indicator**

LED là thiết bị đầu ra đơn giản và rất phổ biến. Nó dùng để hiển thị trạng thái như nguồn đang bật, lỗi hệ thống, tín hiệu đang hoạt động hoặc trạng thái logic.

LED đáng tin cậy hơn và tiêu thụ ít công suất hơn bóng đèn sợi đốt nhỏ. Một LED đỏ thông thường có thể cần khoảng 10 mA để sáng rõ. Tuy nhiên, không phải cổng logic hoặc chân vi điều khiển nào cũng cấp được dòng đủ lớn.

Khi mắc LED, luôn cần điện trở hạn dòng. Công thức tính điện trở là:

**R = (Vs - Vf) / If**

Trong đó:

Vs là điện áp nguồn hoặc điện áp mức cao.Vf là điện áp thuận của LED.If là dòng mong muốn qua LED.

Nếu chân I/O không đủ dòng để cấp trực tiếp cho LED, có thể dùng transistor phụ trợ. Khi đó chân logic chỉ cần cấp dòng nhỏ vào base hoặc gate, còn transistor chịu dòng chính qua LED.

## **19. Điều khiển tải dòng lớn**

Cổng logic hoặc chân vi điều khiển thường chỉ cấp được dòng nhỏ, ví dụ vài mA đến vài chục mA. Vì vậy, không thể nối trực tiếp các tải như relay, motor, bóng đèn công suất, còi lớn hoặc cuộn dây vào chân logic.

Để điều khiển tải dòng lớn, cần dùng mạch driver. Một số linh kiện driver phổ biến:

**Transistor NPN:** dùng cho relay nhỏ, LED dòng lớn, buzzer hoặc tải DC công suất thấp.

**Darlington transistor:** dùng khi cần hệ số khuếch đại dòng cao hơn, phù hợp với relay hoặc tải dòng lớn hơn.

**Power MOSFET:** phù hợp cho tải DC dòng lớn, hiệu suất cao, điều khiển bằng điện áp gate.

**Relay:** dùng để cách ly và đóng cắt tải lớn hoặc tải AC/DC khác mức điện áp.

Khi điều khiển tải cảm như relay hoặc motor, cần mắc diode dập xung ngược song song với cuộn dây. Khi ngắt dòng, cuộn cảm tạo điện áp ngược lớn. Diode bảo vệ giúp dòng xả qua diode thay vì phá hỏng transistor.

## **20. Điều khiển motor**

Motor là tải cảm và thường tiêu thụ dòng lớn hơn nhiều so với khả năng của cổng logic. Vì vậy, để điều khiển motor cần mạch driver phù hợp.

Nếu chỉ cần bật/tắt motor DC một chiều, có thể dùng transistor công suất hoặc MOSFET mắc kiểu low-side switch. Motor nối với nguồn dương, đầu còn lại nối với transistor xuống mass. Khi transistor dẫn, motor quay. Khi transistor tắt, motor dừng.

Nếu muốn điều khiển chiều quay motor DC, cần dùng mạch cầu H. Mạch cầu H cho phép đảo chiều dòng qua motor, từ đó đảo chiều quay.

Nếu muốn điều khiển tốc độ motor, có thể dùng PWM. Vi điều khiển tạo xung PWM điều khiển transistor hoặc MOSFET. Duty cycle càng lớn thì điện áp trung bình trên motor càng cao và motor quay nhanh hơn.

Khi điều khiển motor, cần chú ý dòng khởi động có thể lớn hơn dòng chạy ổn định. Vì vậy, transistor hoặc MOSFET phải chọn đủ dòng và có tản nhiệt nếu cần.

## **21. Điều khiển tải nối với điện lưới**

Tải nối với điện lưới như đèn AC, heater, quạt AC hoặc thiết bị công suất cần cách ly và bảo vệ cẩn thận. Không nên nối trực tiếp mạch logic điện áp thấp với điện lưới.

Một giải pháp phổ biến là dùng solid state relay, viết tắt SSR. SSR là relay bán dẫn, thường có cách ly quang giữa đầu vào điều khiển và đầu ra công suất. Đầu vào SSR có thể được điều khiển bằng dòng nhỏ từ nguồn 5 V, còn đầu ra có thể đóng cắt tải AC dòng lớn tùy loại.

Ưu điểm của SSR gồm:

- Không có tiếp điểm cơ khí nên bền hơn relay cơ.
- Chuyển mạch êm, không gây tiếng click.
- Cách ly tốt giữa mạch điều khiển và mạch công suất.
- Dễ giao tiếp với vi điều khiển hoặc cổng logic nếu đủ dòng điều khiển.

Khi điều khiển tải cảm bằng SSR hoặc triac, cần dùng snubber network để giảm xung điện áp và nhiễu khi đóng cắt. Snubber thường gồm điện trở và tụ điện mắc phù hợp để hấp thụ xung quá độ.

Với điện lưới, an toàn là ưu tiên hàng đầu. Cần đảm bảo cách ly, khoảng cách điện, cầu chì, vỏ bảo vệ và tuân thủ quy định an toàn.

## **22. Audible output**

Ngoài LED, hệ thống điện tử còn có thể dùng đầu ra âm thanh như buzzer, loa nhỏ hoặc còi báo. Audible output giúp cảnh báo người dùng khi có lỗi, hết pin, vượt ngưỡng nhiệt độ, phát hiện vật thể hoặc hoàn thành một thao tác.

Buzzer có thể là loại active hoặc passive. Buzzer active chỉ cần cấp điện áp DC là phát âm vì bên trong đã có mạch dao động. Buzzer passive cần tín hiệu dao động từ mạch ngoài hoặc vi điều khiển.

Nếu buzzer hoặc loa cần dòng lớn, cũng cần dùng transistor driver tương tự như điều khiển LED công suất hoặc relay.

## **23. Bài thực hành gợi ý với AD590**

Bài thực hành của chương này là khảo sát cảm biến nhiệt bán dẫn AD590 và mạch giao tiếp/điều hòa tín hiệu của nó.

Mục tiêu là hiểu cách cảm biến nhiệt tạo tín hiệu điện, cách mạch điều hòa biến tín hiệu đó thành điện áp đo được và cách biểu diễn quan hệ giữa nhiệt độ với tín hiệu đầu ra.

Quy trình thực hiện có thể gồm:

- Lắp mạch cảm biến nhiệt AD590 theo sơ đồ thí nghiệm.
- Cấp nguồn đúng cho mạch.
- Đo điện áp hoặc dòng điện đầu ra ở nhiệt độ phòng.
- Thay đổi nhiệt độ tác động lên cảm biến, ví dụ dùng tay làm ấm hoặc nguồn nhiệt an toàn.
- Ghi lại giá trị đầu ra tại các mức nhiệt khác nhau.
- Vẽ đồ thị điện áp đầu ra theo nhiệt độ.
- Nhận xét độ tuyến tính của cảm biến.
- Xác định độ nhạy gần đúng của mạch, ví dụ bao nhiêu mV/°C.
- So sánh kết quả đo với lý thuyết hoặc datasheet nếu có.

Bài thực hành này giúp sinh viên hiểu rằng cảm biến không chỉ là linh kiện “đọc giá trị”, mà cần cả mạch giao tiếp phù hợp để biến đại lượng vật lý thành tín hiệu điện có thể đo và xử lý.

## **24. Lỗi thường gặp khi dùng cảm biến và giao tiếp**

Khi làm việc với cảm biến, sinh viên thường gặp một số lỗi phổ biến.

Thứ nhất là không cấp nguồn đúng cho cảm biến. Một số cảm biến cần nguồn riêng, nếu cấp sai điện áp có thể không hoạt động hoặc bị hỏng.

Thứ hai là nối sai cực hoặc sai chân tín hiệu. Cần đọc datasheet để xác định chân nguồn, ground và output.

Thứ ba là quên điện trở kéo lên hoặc kéo xuống cho công tắc. Khi đầu vào bị hở, tín hiệu có thể trôi và đọc sai.

Thứ tư là không khử dội nút nhấn. Một lần nhấn có thể bị đọc thành nhiều lần.

Thứ năm là đưa tín hiệu analog vượt quá dải cho phép của ADC hoặc vi điều khiển. Ví dụ, chân ADC chỉ chịu 0–3,3 V nhưng cảm biến hoặc mạch khuếch đại xuất 5 V.

Thứ sáu là không dùng driver cho tải dòng lớn. Nối trực tiếp motor, relay hoặc LED công suất vào chân logic có thể làm hỏng IC hoặc vi điều khiển.

Thứ bảy là không bảo vệ khi điều khiển tải cảm. Relay và motor cần diode dập xung hoặc mạch bảo vệ phù hợp.

Thứ tám là thiếu cách ly khi điều khiển điện lưới. Điện lưới nguy hiểm, cần dùng relay, SSR, opto-isolator và thiết kế an toàn.

## **25. Công thức và quy tắc cần nhớ**

Các công thức và quy tắc quan trọng trong chương này gồm:

**Điện trở hạn dòng LED:**R = (Vs - Vf) / If

**Mạch chia áp cảm biến điện trở:**Vout = Vin × R2 / (R1 + R2)

**Nguyên lý phát hiện ngưỡng:**Nếu Vsensor > Vref thì đầu ra đổi trạng thái.Nếu Vsensor < Vref thì đầu ra giữ hoặc đổi về trạng thái còn lại.

**Pull-up:**Công tắc mở → đầu vào logic 1.Công tắc đóng xuống mass → đầu vào logic 0.

**Pull-down:**Công tắc mở → đầu vào logic 0.Công tắc đóng lên nguồn → đầu vào logic 1.

**Cảm biến analog:**Tín hiệu thay đổi liên tục.

**Cảm biến digital:**Tín hiệu có các trạng thái rời rạc như 0/1 hoặc ON/OFF.

**Tải cảm như relay, motor:**Cần diode bảo vệ hoặc mạch dập xung.

**Tải dòng lớn:**Không điều khiển trực tiếp bằng cổng logic; cần transistor, MOSFET, relay hoặc driver.

## **26. Kết luận**

Chương 13 giới thiệu cách các hệ thống điện tử giao tiếp với thế giới bên ngoài thông qua cảm biến và mạch đầu ra. Cảm biến biến đổi đại lượng vật lý như nhiệt độ, ánh sáng, áp suất, vị trí hoặc chuyển động thành tín hiệu điện. Tín hiệu này có thể là analog hoặc digital, có thể mạnh hoặc yếu, tuyến tính hoặc phi tuyến, sạch hoặc nhiễu. Vì vậy, mạch điều hòa tín hiệu đóng vai trò rất quan trọng.

Transducer là khái niệm rộng hơn cảm biến, dùng để chỉ thiết bị chuyển đổi năng lượng từ dạng này sang dạng khác. Microphone, loudspeaker, thermocouple, potentiometer, encoder và motor đều có thể xem là transducer trong các ngữ cảnh khác nhau.

Khi giao tiếp công tắc với mạch số, cần dùng pull-up hoặc pull-down để tạo mức logic xác định. Do công tắc cơ khí có hiện tượng dội phím, cần dùng debounce bằng phần cứng hoặc phần mềm để tránh đọc sai. Với cảm biến analog, nếu chỉ cần biết vượt ngưỡng hay chưa, có thể dùng comparator để tạo tín hiệu logic.

Ở phía đầu ra, LED, buzzer, relay, motor và tải AC đều cần mạch driver phù hợp. Cổng logic hoặc vi điều khiển chỉ cấp được dòng nhỏ nên không được điều khiển trực tiếp tải lớn. Với tải cảm, cần bảo vệ chống xung điện áp ngược. Với tải điện lưới, cần cách ly và đảm bảo an toàn.

Khi học chương này, sinh viên cần nhớ ba ý chính: cảm biến biến đổi đại lượng vật lý thành tín hiệu điện; mạch giao tiếp giúp tín hiệu phù hợp với hệ thống xử lý; đầu ra công suất cần driver và bảo vệ phù hợp. Đây là nền tảng quan trọng cho hệ thống nhúng, tự động hóa, IoT, robot và thiết bị đo lường.


