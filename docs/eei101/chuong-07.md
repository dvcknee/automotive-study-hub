# **CHƯƠNG 7: CHẤT BÁN DẪN**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Chương 7 giới thiệu về chất bán dẫn và các linh kiện bán dẫn cơ bản. Đây là một chương rất quan trọng vì hầu hết mạch điện tử hiện đại đều dựa trên linh kiện bán dẫn. Nếu điện trở, tụ điện và cuộn cảm là các linh kiện thụ động thì diode, transistor và IC là các linh kiện chủ động, có khả năng điều khiển dòng điện, chỉnh lưu, ổn áp, khuếch đại, đóng cắt và xử lý tín hiệu.

Sau khi học xong chương này, sinh viên cần hiểu được bản chất của chất bán dẫn, cách tạo ra vật liệu loại N và loại P, nguyên lý hoạt động của tiếp giáp P-N, đặc tính của diode bán dẫn, zener diode, thyristor, triac và LED. Ngoài ra, sinh viên cần nắm được nguyên lý cơ bản của transistor BJT, transistor hiệu ứng trường FET và khái niệm mạch tích hợp IC.

Chương này là nền tảng để học các chương sau như nguồn điện, mạch khuếch đại, op-amp, dao động, mạch logic và cảm biến.

## **2. Chất bán dẫn là gì?**

Chất bán dẫn là vật liệu có tính dẫn điện nằm giữa chất dẫn điện và chất cách điện. Kim loại như đồng, nhôm dẫn điện rất tốt vì có nhiều electron tự do. Chất cách điện như nhựa, cao su, thủy tinh dẫn điện rất kém vì electron bị giữ chặt trong nguyên tử. Chất bán dẫn nằm ở giữa hai nhóm này: trong điều kiện bình thường nó dẫn điện không tốt bằng kim loại, nhưng khả năng dẫn điện có thể được điều khiển bằng tạp chất, nhiệt độ, ánh sáng hoặc điện trường.

Silicon là vật liệu bán dẫn được sử dụng phổ biến nhất. Một nguyên tử silicon có bốn electron hóa trị ở lớp ngoài cùng. Các nguyên tử silicon liên kết với nhau bằng liên kết cộng hóa trị để tạo thành mạng tinh thể. Trong silicon tinh khiết, các electron bị ràng buộc trong mạng tinh thể nên vật liệu gần giống như chất cách điện.

Điểm đặc biệt của chất bán dẫn là ta có thể thay đổi khả năng dẫn điện của nó bằng cách pha thêm một lượng rất nhỏ tạp chất. Quá trình này gọi là doping. Nhờ doping, ta có thể tạo ra hai loại vật liệu bán dẫn cơ bản: bán dẫn loại N và bán dẫn loại P.

## **3. Bán dẫn loại N và loại P**

Bán dẫn loại N được tạo ra khi pha vào silicon một nguyên tố có năm electron hóa trị, ví dụ như phosphor hoặc arsenic. Vì silicon chỉ cần bốn electron để tạo liên kết cộng hóa trị, electron thứ năm trở thành electron tự do. Electron tự do này có thể tham gia dẫn điện. Vì hạt tải điện chủ yếu là electron mang điện âm nên vật liệu được gọi là loại N.

Bán dẫn loại P được tạo ra khi pha vào silicon một nguyên tố có ba electron hóa trị, ví dụ như boron. Khi nguyên tử này tham gia vào mạng tinh thể silicon, nó thiếu một electron để tạo đủ liên kết. Vị trí thiếu electron này được gọi là lỗ trống. Lỗ trống có thể xem như hạt mang điện dương vì nó có thể di chuyển trong mạng tinh thể khi electron lân cận nhảy vào vị trí trống.

Có thể hiểu đơn giản:

**Loại N:** hạt tải điện chính là electron.**Loại P:** hạt tải điện chính là lỗ trống.

Việc tạo ra vật liệu loại N và loại P là cơ sở để chế tạo diode, transistor, thyristor, triac, LED và các mạch tích hợp.

## **4. Tiếp giáp P-N và diode bán dẫn**

Khi ghép một vùng bán dẫn loại P với một vùng bán dẫn loại N, ta tạo ra một tiếp giáp P-N. Đây là cấu trúc cơ bản của diode bán dẫn. Diode là linh kiện cho dòng điện đi qua dễ dàng theo một chiều và cản dòng điện theo chiều ngược lại.

Diode có hai cực:

**Anode:** cực nối với vùng P.**Cathode:** cực nối với vùng N.

Khi anode dương hơn cathode, diode được phân cực thuận. Khi điện áp thuận đủ lớn, diode bắt đầu dẫn điện. Với diode silicon, điện áp ngưỡng thường xấp xỉ 0,6 V đến 0,7 V.

Khi cathode dương hơn anode, diode được phân cực ngược. Trong điều kiện phân cực ngược thông thường, diode gần như không dẫn điện, chỉ có một dòng rò rất nhỏ. Nếu điện áp ngược vượt quá giới hạn đánh thủng, diode có thể bị hỏng nếu không được thiết kế để làm việc ở vùng này.

Như vậy, diode hoạt động giống như một van một chiều đối với dòng điện. Chính vì đặc tính này, diode được dùng nhiều trong mạch chỉnh lưu, mạch bảo vệ phân cực ngược, mạch kẹp điện áp, mạch tách sóng và mạch logic diode.

## **5. Phân cực thuận và phân cực ngược**

Ở trạng thái phân cực thuận, vùng P được nối với điện áp dương và vùng N được nối với điện áp âm. Điện trường ngoài làm giảm hàng rào thế tại tiếp giáp P-N, cho phép electron và lỗ trống vượt qua vùng tiếp giáp. Khi điện áp thuận đạt đến ngưỡng dẫn, dòng điện tăng nhanh.

Ở trạng thái phân cực ngược, vùng P nối với điện áp âm và vùng N nối với điện áp dương. Điện trường ngoài làm vùng nghèo mở rộng hơn, cản trở sự di chuyển của hạt tải điện. Do đó, gần như không có dòng điện đi qua diode, ngoại trừ dòng rò rất nhỏ.

Cần nhớ:

**Phân cực thuận:** diode dẫn.**Phân cực ngược:** diode gần như không dẫn.

Tuy nhiên, trong thực tế diode không phải linh kiện lý tưởng. Khi dẫn điện, nó vẫn có điện áp rơi thuận. Khi phân cực ngược, nó vẫn có dòng rò. Ngoài ra, diode còn có giới hạn dòng thuận, điện áp ngược cực đại và công suất tiêu tán.

## **6. Đặc tuyến diode**

Đặc tuyến diode biểu diễn mối quan hệ giữa điện áp đặt lên diode và dòng điện chạy qua diode. Ở vùng phân cực thuận, khi điện áp nhỏ hơn điện áp ngưỡng, dòng điện rất nhỏ. Khi điện áp vượt ngưỡng, dòng tăng nhanh.

Với diode silicon, điện áp ngưỡng thường khoảng 0,6 V đến 0,7 V. Với diode germanium, điện áp ngưỡng thấp hơn, thường khoảng 0,2 V đến 0,3 V.

Ở vùng phân cực ngược, dòng điện gần như bằng 0 cho đến khi điện áp ngược đạt đến vùng đánh thủng. Nếu diode thông thường bị đánh thủng bởi điện áp ngược lớn, nó có thể hỏng. Tuy nhiên, với diode zener, vùng đánh thủng được khai thác có kiểm soát để tạo điện áp ổn định.

Khi phân tích mạch cơ bản, ta thường dùng mô hình gần đúng của diode silicon: diode dẫn khi điện áp thuận khoảng 0,7 V và không dẫn khi phân cực ngược.

## **7. Các loại diode**

Diode có nhiều loại khác nhau, tùy theo mục đích sử dụng.

Diode tín hiệu thường dùng trong các mạch xử lý tín hiệu nhỏ, mạch tách sóng, mạch logic hoặc mạch chuyển mạch tốc độ cao. Loại diode này thường có dòng làm việc nhỏ nhưng đáp ứng nhanh.

Diode chỉnh lưu được dùng để biến đổi điện áp AC thành DC trong mạch nguồn. Diode chỉnh lưu thường chịu được dòng điện lớn và điện áp ngược cao hơn diode tín hiệu.

Zener diode được thiết kế để làm việc ở vùng đánh thủng ngược. Khi điện áp ngược đạt đến điện áp zener, diode duy trì điện áp gần như ổn định. Vì vậy, zener diode thường dùng trong mạch ổn áp, mạch tham chiếu điện áp hoặc mạch bảo vệ quá áp.

Diode biến dung, hay varicap, có điện dung tiếp giáp thay đổi theo điện áp phân cực ngược. Loại diode này thường dùng trong mạch điều chỉnh tần số, mạch cộng hưởng điều khiển bằng điện áp và các hệ thống RF.

LED là diode phát quang. Khi phân cực thuận, LED phát ra ánh sáng. LED thường được dùng làm đèn báo, hiển thị trạng thái, chiếu sáng công suất thấp hoặc truyền tín hiệu quang.

## **8. Zener diode**

Zener diode là diode được pha tạp mạnh để có điện áp đánh thủng ngược xác định và ổn định. Khác với diode thường, zener diode được thiết kế để làm việc an toàn trong vùng đánh thủng nếu dòng điện được giới hạn đúng cách.

Khi mắc zener diode phân cực ngược, nếu điện áp chưa đạt đến điện áp zener, dòng điện qua diode rất nhỏ. Khi điện áp đạt đến điện áp zener, dòng điện tăng mạnh nhưng điện áp trên diode gần như giữ ổn định.

Ví dụ, một zener diode 5,1 V có thể được dùng để tạo điện áp tham chiếu khoảng 5,1 V. Tuy nhiên, luôn cần có điện trở nối tiếp để giới hạn dòng qua zener. Nếu không có điện trở hạn dòng, dòng qua zener có thể quá lớn và làm hỏng diode.

Ứng dụng chính của zener diode gồm:

- Ổn áp đơn giản.
- Tạo điện áp tham chiếu.
- Bảo vệ mạch khỏi quá áp.
- Giới hạn biên độ tín hiệu.

## **9. Thyristor**

Thyristor, còn gọi là SCR, là linh kiện bán dẫn có ba cực: anode, cathode và gate. Nó được dùng nhiều trong điều khiển công suất, đặc biệt là điều khiển tải AC hoặc DC công suất lớn.

Thyristor có tính chất giống một công tắc điện tử. Ban đầu, dù được phân cực thuận, thyristor chưa chắc dẫn điện. Khi có xung kích vào cực gate, thyristor chuyển sang trạng thái dẫn. Sau khi đã dẫn, thyristor tiếp tục dẫn ngay cả khi tín hiệu gate mất đi. Nó chỉ tắt khi dòng điện qua nó giảm xuống dưới một giá trị nhất định, thường gọi là dòng duy trì.

Tính chất này gọi là latch-on, hay tự giữ trạng thái dẫn.

Thyristor được dùng trong các mạch điều khiển công suất như điều khiển tốc độ động cơ, điều chỉnh độ sáng đèn, mạch chỉnh lưu điều khiển và các hệ thống công nghiệp.

## **10. Triac**

Triac có thể xem là linh kiện phát triển từ thyristor nhưng có khả năng dẫn điện theo cả hai chiều. Vì vậy, triac đặc biệt phù hợp với mạch AC, nơi dòng điện đổi chiều liên tục.

Triac có ba cực chính:

**MT1:** main terminal 1.**MT2:** main terminal 2.**Gate:** cực điều khiển.

Khi được kích bằng tín hiệu gate phù hợp, triac có thể dẫn trong cả nửa chu kỳ dương và nửa chu kỳ âm của điện áp AC. Nhờ đó, nó được dùng phổ biến trong các mạch điều khiển công suất AC như dimmer đèn, điều khiển tốc độ quạt, điều khiển nhiệt và rơ-le bán dẫn.

Cần chú ý rằng khi điều khiển tải AC bằng triac, vấn đề cách ly và an toàn điện rất quan trọng. Trong thực tế, triac thường được điều khiển thông qua opto-triac để cách ly mạch điều khiển điện áp thấp khỏi điện lưới.

## **11. LED**

LED là viết tắt của Light Emitting Diode, nghĩa là diode phát quang. Khi LED được phân cực thuận, electron và lỗ trống tái hợp trong vùng tiếp giáp và phát ra năng lượng dưới dạng ánh sáng.

LED có nhiều ưu điểm so với bóng đèn sợi đốt nhỏ: tiêu thụ ít điện hơn, tuổi thọ cao hơn, kích thước nhỏ, phản ứng nhanh và dễ điều khiển bằng mạch điện tử.

Một LED thông thường thường hoạt động với dòng khoảng 5 mA đến 20 mA. Điện áp thuận của LED phụ thuộc vào màu sắc và vật liệu chế tạo. Ví dụ, LED đỏ thường có điện áp thuận thấp hơn LED xanh dương hoặc LED trắng.

Khi mắc LED với nguồn điện, gần như luôn cần điện trở hạn dòng. Công thức tính điện trở hạn dòng là:

**R = (Vs - Vf) / If**

Trong đó:

R là điện trở hạn dòng.Vs là điện áp nguồn.Vf là điện áp thuận của LED.If là dòng mong muốn qua LED.

Ví dụ, nếu nguồn là 5 V, LED có Vf = 2 V và muốn dòng 10 mA, điện trở cần dùng là:

R = (5 - 2) / 0,01 = 300 Ω

Có thể chọn giá trị chuẩn gần nhất như 330 Ω để đảm bảo dòng không quá lớn.

## **12. Transistor BJT**

BJT là viết tắt của Bipolar Junction Transistor, nghĩa là transistor lưỡng cực. Gọi là “lưỡng cực” vì quá trình dẫn điện có sự tham gia của cả electron và lỗ trống.

BJT có ba cực:

**Base:** cực gốc.**Collector:** cực góp.**Emitter:** cực phát.

Có hai loại BJT chính:

**NPN:** gồm hai vùng N kẹp giữa một vùng P.**PNP:** gồm hai vùng P kẹp giữa một vùng N.

Trong mạch cơ bản, BJT có thể hoạt động như một công tắc hoặc một phần tử khuếch đại. Ý tưởng quan trọng là một dòng nhỏ ở cực base có thể điều khiển dòng lớn hơn nhiều giữa collector và emitter.

Với transistor NPN làm việc ở chế độ khuếch đại thông thường, tiếp giáp base-emitter được phân cực thuận, còn tiếp giáp collector-base được phân cực ngược. Khi điện áp base-emitter của transistor silicon khoảng 0,6 V đến 0,7 V, transistor bắt đầu dẫn đáng kể.

## **13. Dòng điện trong BJT và hệ số khuếch đại dòng**

Trong BJT, dòng emitter bằng tổng dòng base và dòng collector:

**IE = IB + IC**

Trong đó:

IE là dòng emitter.IB là dòng base.IC là dòng collector.

Vì dòng base thường nhỏ hơn nhiều so với dòng collector, nên dòng emitter thường gần bằng dòng collector.

Hệ số khuếch đại dòng ở chế độ cực phát chung được ký hiệu là hFE hoặc β. Công thức là:

**hFE = IC / IB**

Ví dụ, nếu IC = 30 mA và IB = 600 µA:

Đổi IB = 600 µA = 0,6 mA

hFE = 30 / 0,6 = 50

Điều này nghĩa là dòng collector lớn gấp 50 lần dòng base.

Hệ số hFE cho biết khả năng khuếch đại dòng của transistor. Tuy nhiên, hFE không phải giá trị cố định tuyệt đối. Nó có thể thay đổi theo loại transistor, nhiệt độ, dòng làm việc và sai số sản xuất. Vì vậy, khi thiết kế mạch thực tế, không nên phụ thuộc quá chính xác vào một giá trị hFE duy nhất.

## **14. BJT dùng làm công tắc**

Một ứng dụng rất phổ biến của BJT là làm công tắc điện tử. Với transistor NPN, emitter thường nối mass, tải đặt ở collector, và base nhận tín hiệu điều khiển qua điện trở hạn dòng.

Khi base không được cấp dòng, transistor tắt, dòng collector gần như bằng 0, tải không hoạt động. Khi base được cấp đủ dòng, transistor dẫn bão hòa, dòng chạy qua tải và tải hoạt động.

BJT làm công tắc được dùng để điều khiển LED, relay, buzzer, motor nhỏ hoặc các tải mà vi điều khiển không thể cấp dòng trực tiếp.

Khi điều khiển tải cảm như relay hoặc motor, cần mắc diode bảo vệ song song với cuộn dây để triệt điện áp ngược sinh ra khi ngắt dòng. Nếu không, xung điện áp cao có thể làm hỏng transistor.

## **15. BJT dùng làm khuếch đại**

Ngoài vai trò công tắc, BJT còn được dùng làm phần tử khuếch đại tín hiệu. Trong mạch khuếch đại, một thay đổi nhỏ ở dòng base hoặc điện áp base-emitter có thể tạo ra thay đổi lớn hơn ở dòng collector và điện áp đầu ra.

Cấu hình khuếch đại phổ biến là cực phát chung, hay common-emitter. Trong cấu hình này, emitter là điểm chung của đầu vào và đầu ra. Tín hiệu đầu vào đưa vào base, còn tín hiệu đầu ra lấy ở collector.

Mạch common-emitter có khả năng khuếch đại điện áp tốt nhưng thường đảo pha tín hiệu đầu ra 180° so với đầu vào. Nội dung này sẽ được học kỹ hơn ở chương khuếch đại.

## **16. Transistor hiệu ứng trường FET**

FET là viết tắt của Field Effect Transistor, nghĩa là transistor hiệu ứng trường. Khác với BJT được điều khiển chủ yếu bằng dòng base, FET được điều khiển bằng điện áp đặt ở cực gate. Đây là điểm khác biệt rất quan trọng.

FET có ba cực chính:

**Gate:** cực cổng.**Source:** cực nguồn.**Drain:** cực máng.

Dòng điện chính chạy trong kênh giữa drain và source. Điện áp đặt ở gate điều khiển độ rộng hiệu dụng của kênh dẫn, từ đó điều khiển dòng drain.

Có hai nhóm FET cơ bản:

**JFET:** transistor hiệu ứng trường tiếp giáp.**IGFET hoặc MOSFET:** transistor hiệu ứng trường có cực gate cách điện.

Với JFET, tiếp giáp gate-source thường được phân cực ngược. Do đó, dòng gate rất nhỏ và trở kháng vào của JFET rất cao. Với MOSFET, gate được cách điện khỏi kênh dẫn bằng một lớp oxide mỏng, nên dòng gate lý tưởng gần như bằng 0.

## **17. Đặc tuyến của FET**

Đặc tuyến của FET thường biểu diễn mối quan hệ giữa dòng drain ID và các điện áp điều khiển như VGS hoặc VDS.

Với JFET kênh N, khi VGS = 0, dòng drain có thể đạt giá trị lớn nhất trong điều kiện nhất định. Khi VGS trở nên âm hơn, kênh dẫn bị thu hẹp, dòng drain giảm. Đến một giá trị VGS nhất định, kênh gần như bị khóa và dòng drain gần bằng 0. Điểm này gọi là ngắt.

Đặc tuyến ID theo VDS của FET thường có vùng mà dòng ID gần như không đổi dù VDS thay đổi khá nhiều. Vì vậy, FET có thể được dùng như một nguồn dòng hoặc phần tử khuếch đại.

Ưu điểm của FET là trở kháng vào rất cao, tiêu thụ dòng điều khiển nhỏ và thích hợp với các mạch tín hiệu yếu, mạch khuếch đại đầu vào, mạch chuyển mạch và mạch tích hợp.

## **18. So sánh BJT và FET**

BJT và FET đều là transistor, nhưng nguyên lý điều khiển khác nhau.

BJT là linh kiện điều khiển bằng dòng. Một dòng base nhỏ điều khiển dòng collector lớn hơn. BJT thường có khả năng khuếch đại tốt và được dùng nhiều trong mạch tương tự, mạch khuếch đại và mạch công tắc.

FET là linh kiện điều khiển bằng điện áp. Điện áp gate-source điều khiển dòng drain-source. Vì gate gần như không tiêu thụ dòng, FET có trở kháng vào rất cao.

Có thể nhớ ngắn gọn:

**BJT:** điều khiển bằng dòng base.**FET:** điều khiển bằng điện áp gate.

Trong các mạch hiện đại, MOSFET được dùng rất rộng rãi, đặc biệt trong mạch số, vi xử lý, nguồn xung và điều khiển công suất. BJT vẫn được dùng nhiều trong mạch khuếch đại, mạch điều khiển đơn giản và các ứng dụng tuyến tính.

## **19. Mạch tích hợp IC**

IC là viết tắt của Integrated Circuit, nghĩa là mạch tích hợp. Thay vì ghép từng linh kiện rời như transistor, diode và điện trở trên bo mạch, IC tích hợp rất nhiều linh kiện trên một chip silicon nhỏ.

Một IC có thể chứa vài chục, vài nghìn hoặc hàng trăm nghìn linh kiện chủ động. Với công nghệ hiện đại, số lượng transistor trong một chip có thể còn lớn hơn rất nhiều.

IC có nhiều ưu điểm:

- Kích thước nhỏ.
- Tiêu thụ công suất thấp hơn so với mạch rời tương đương.
- Độ tin cậy cao.
- Giá thành thấp khi sản xuất hàng loạt.
- Tốc độ làm việc cao.
- Dễ thiết kế hệ thống phức tạp.

IC có thể chia thành nhiều nhóm. IC tuyến tính hoặc IC tương tự dùng để xử lý tín hiệu liên tục, ví dụ op-amp, ổn áp, mạch khuếch đại. IC số dùng để xử lý tín hiệu logic 0 và 1, ví dụ cổng logic, flip-flop, bộ đếm, vi điều khiển. Một số IC nằm giữa tương tự và số, ví dụ ADC, DAC và timer.

## **20. Các dạng vỏ IC**

IC có nhiều dạng vỏ khác nhau tùy theo cách lắp ráp và ứng dụng. Một dạng phổ biến trong học tập là DIL hoặc DIP, tức dạng hai hàng chân song song. Loại này dễ cắm lên breadboard hoặc socket, thường có số chân như 8, 14, 16, 28 hoặc 40 chân.

Ngoài DIP, còn có các dạng vỏ khác như flat package, SIL, QIL và nhiều dạng linh kiện dán bề mặt. Linh kiện dán bề mặt có kích thước nhỏ, phù hợp với sản xuất hiện đại nhưng khó hàn thủ công hơn so với DIP.

Khi dùng IC, sinh viên cần chú ý:

- Xác định đúng chân số 1.
- Đọc datasheet để biết chức năng từng chân.
- Cấp đúng điện áp nguồn.
- Không vượt quá dòng và điện áp cho phép.
- Tránh cắm ngược IC.
- Với IC nhạy cảm, cần tránh tĩnh điện.

Datasheet là tài liệu bắt buộc khi làm việc với IC. Không nên đoán chức năng chân IC chỉ dựa vào hình dáng bên ngoài.

## **21. Bài thực hành gợi ý**

Bài thực hành của chương này có thể tập trung vào việc khảo sát đặc tuyến truyền đạt và hệ số khuếch đại dòng của transistor BJT NPN.

Mục tiêu là đo mối quan hệ giữa dòng base IB và dòng collector IC, sau đó tính hệ số hFE của transistor.

Quy trình thực hiện có thể gồm:

- Lắp mạch kiểm tra transistor NPN theo sơ đồ thí nghiệm.
- Đặt nguồn cấp phù hợp cho mạch collector và mạch base.
- Thay đổi dòng base bằng cách điều chỉnh điện trở hoặc điện áp điều khiển.
- Đo dòng base IB và dòng collector IC tương ứng.
- Ghi kết quả vào bảng.
- Vẽ đồ thị IC theo IB.
- Tính hFE bằng công thức hFE = IC / IB.
- So sánh hFE của các transistor khác nhau.

Kết quả mong đợi là khi IB tăng, IC cũng tăng gần tuyến tính trong vùng hoạt động phù hợp. Tuy nhiên, khi transistor rơi vào vùng bão hòa, IC không còn tăng tỉ lệ với IB nữa vì bị giới hạn bởi nguồn và tải.

Bài thực hành này giúp sinh viên hiểu rõ hơn ý nghĩa của transistor như một linh kiện điều khiển dòng và khuếch đại dòng.

## **22. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Dòng điện trong BJT:**IE = IB + IC

**Hệ số khuếch đại dòng cực phát chung:**hFE = IC / IB

**Điện trở hạn dòng cho LED:**R = (Vs - Vf) / If

**Công suất tiêu tán trên linh kiện:**P = V × I

**Điện trở động gần đúng của diode tại một điểm làm việc:**r = ΔV / ΔI

Các công thức này cần được dùng kèm với việc đổi đơn vị chính xác. Ví dụ, 600 µA phải đổi thành 0,0006 A hoặc 0,6 mA trước khi tính toán với dòng mA.

## **23. Kết luận**

Chương 7 giới thiệu nền tảng của linh kiện bán dẫn. Chất bán dẫn có thể được điều chỉnh khả năng dẫn điện bằng cách pha tạp để tạo ra vật liệu loại N và loại P. Khi ghép hai loại vật liệu này, ta có tiếp giáp P-N, là cơ sở của diode.

Diode cho dòng điện đi qua chủ yếu theo một chiều và được dùng trong chỉnh lưu, bảo vệ, ổn áp, phát sáng và điều khiển tín hiệu. Zener diode khai thác vùng đánh thủng ngược để ổn định điện áp. Thyristor và triac hoạt động như công tắc bán dẫn trong các mạch điều khiển công suất. LED biến năng lượng điện thành ánh sáng và được dùng rất phổ biến trong hiển thị.

BJT và FET là hai nhóm transistor quan trọng. BJT được điều khiển bằng dòng base và có khả năng khuếch đại dòng. FET được điều khiển bằng điện áp gate và có trở kháng vào cao. Các transistor này là nền tảng của mạch khuếch đại, mạch chuyển mạch, mạch logic và rất nhiều hệ thống điện tử hiện đại.

Cuối cùng, IC tích hợp nhiều linh kiện bán dẫn trên một chip nhỏ, giúp mạch điện tử trở nên nhỏ gọn, rẻ, nhanh và đáng tin cậy hơn. Hiểu chương này sẽ giúp sinh viên học tốt các chương tiếp theo về nguồn điện, khuếch đại, op-amp, dao động, logic và cảm biến.


