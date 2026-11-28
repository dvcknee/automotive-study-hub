# **CHƯƠNG 11: MẠCH DAO ĐỘNG**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Mạch dao động là mạch có khả năng tạo ra tín hiệu biến thiên theo thời gian mà không cần tín hiệu AC đưa vào từ bên ngoài. Nói cách khác, mạch dao động có thể biến năng lượng từ nguồn DC thành tín hiệu AC ở đầu ra. Tín hiệu đầu ra có thể là sóng sin, sóng vuông, xung chữ nhật, sóng tam giác hoặc các dạng sóng khác tùy theo cấu trúc mạch.

Chương 11 giúp sinh viên hiểu nguyên lý cơ bản của mạch tạo sóng và mạch dao động, đặc biệt là vai trò của hồi tiếp dương. Sau khi học xong chương này, sinh viên cần nắm được điều kiện để một mạch có thể tự dao động, biết một số mạch dao động sin như bộ dao động C–R ladder và Wien bridge, hiểu nguyên lý mạch đa hài astable dùng transistor BJT, đồng thời biết cách tính chu kỳ và tần số của mạch tạo xung cơ bản.

Đây là chương rất quan trọng vì mạch dao động xuất hiện trong rất nhiều thiết bị điện tử: đồng hồ số, vi điều khiển, máy phát tín hiệu, mạch radio, mạch truyền thông, bộ tạo xung clock, còi báo động, mạch PWM và các hệ thống điều khiển.

## **2. Mạch dao động là gì?**

Mạch dao động là mạch tạo ra tín hiệu lặp lại theo thời gian. Khác với mạch khuếch đại thông thường cần có tín hiệu đầu vào, mạch dao động chỉ cần nguồn DC và các linh kiện phù hợp là có thể tạo tín hiệu AC ở đầu ra.

Có thể hiểu đơn giản:

**Mạch khuếch đại:** cần tín hiệu vào, tạo tín hiệu ra lớn hơn.**Mạch dao động:** không cần tín hiệu AC vào, tự tạo tín hiệu AC ra.

Tuy nhiên, mạch dao động vẫn cần nguồn DC. Nguồn DC cung cấp năng lượng để bù lại tổn hao trong mạch. Nếu không có nguồn cấp, dao động sẽ mất dần do điện trở và tổn hao linh kiện.

Một mạch dao động thường gồm hai phần chính:

**Phần khuếch đại:** cung cấp gain để bù lại năng lượng mất mát.**Mạng hồi tiếp hoặc mạng chọn tần số:** đưa một phần tín hiệu đầu ra quay lại đầu vào và quyết định tần số dao động.

Nếu hồi tiếp đúng pha và gain đủ lớn, mạch có thể tự dao động liên tục.

## **3. Hồi tiếp dương**

Trong các chương trước, sinh viên đã học hồi tiếp âm trong mạch khuếch đại và op-amp. Hồi tiếp âm lấy một phần tín hiệu đầu ra đưa về đầu vào theo chiều làm giảm sai lệch, giúp mạch ổn định hơn.

Ngược lại, hồi tiếp dương đưa tín hiệu đầu ra quay lại đầu vào theo chiều làm tăng hoặc củng cố tín hiệu ban đầu. Nếu tín hiệu hồi tiếp cùng pha với tín hiệu đầu vào, nó sẽ làm tín hiệu trong mạch tăng lên. Đây chính là nguyên lý nền tảng của mạch dao động.

Có thể hình dung: ban đầu trong mạch luôn có một nhiễu rất nhỏ do nhiệt, do nguồn cấp hoặc do linh kiện. Nếu mạch có hồi tiếp dương đúng điều kiện, nhiễu nhỏ này sẽ được khuếch đại và đưa quay lại đầu vào cùng pha. Sau nhiều vòng lặp, tín hiệu tăng lên và hình thành dao động ổn định.

Tuy nhiên, nếu hồi tiếp dương quá mạnh, tín hiệu có thể tăng đến mức bão hòa và bị méo. Vì vậy, mạch dao động thực tế thường cần cơ chế ổn định biên độ để giữ tín hiệu đầu ra không tăng vô hạn.

## **4. Điều kiện để mạch dao động**

Một mạch muốn tự dao động cần thỏa hai điều kiện cơ bản, thường gọi là điều kiện Barkhausen.

**Điều kiện pha:** tín hiệu hồi tiếp phải cùng pha với tín hiệu ban đầu. Nói cách khác, tổng độ lệch pha quanh vòng hồi tiếp phải bằng 0° hoặc 360°.

**Điều kiện biên độ:** gain vòng lặp phải đủ lớn để bù tổn hao trong mạch. Gain vòng lặp là tích giữa gain của bộ khuếch đại và hệ số hồi tiếp.

Nếu gọi A là gain của bộ khuếch đại và β là hệ số hồi tiếp, thì gain vòng lặp là:

**Loop gain = Aβ**

Để dao động bắt đầu, thường cần:

**Aβ > 1**

Khi dao động đã ổn định, biên độ không tăng mãi mà được giới hạn bởi đặc tính phi tuyến hoặc mạch ổn định biên độ. Lúc này điều kiện duy trì dao động gần đúng là:

**Aβ = 1**

Nếu Aβ nhỏ hơn 1, tín hiệu sẽ giảm dần và dao động tắt. Nếu Aβ quá lớn, tín hiệu sẽ tăng nhanh và dễ bị méo hoặc bão hòa.

Vì vậy, một mạch dao động tốt cần vừa đủ gain, đúng pha và có cơ chế ổn định biên độ.

## **5. Tần số dao động**

Tần số dao động là số chu kỳ tín hiệu được tạo ra trong một giây. Đơn vị là hertz, ký hiệu Hz. Mạch dao động có thể tạo tần số thấp như vài hertz cho đèn nhấp nháy, vài trăm hertz đến vài kilohertz cho âm thanh, hoặc hàng megahertz trong mạch radio và vi xử lý.

Tần số dao động thường được quyết định bởi mạng RC, LC hoặc thạch anh.

**Mạng RC** dùng điện trở và tụ điện. Loại này thường dùng cho tần số thấp đến trung bình, dễ thiết kế, phù hợp với mạch tạo sóng âm tần hoặc tạo xung.

**Mạng LC** dùng cuộn cảm và tụ điện. Loại này thường dùng ở tần số cao hơn, đặc biệt trong mạch RF, radio và mạch cộng hưởng.

**Thạch anh** dùng hiệu ứng áp điện để tạo dao động có độ ổn định cao. Loại này thường dùng làm clock cho vi điều khiển, đồng hồ số và thiết bị truyền thông.

Trong chương này, trọng tâm là mạch dao động RC và mạch đa hài astable.

## **6. Bộ dao động sin**

Bộ dao động sin là mạch tạo tín hiệu đầu ra có dạng gần giống sóng sin. Sóng sin rất quan trọng trong điện tử vì nó là dạng tín hiệu cơ bản trong phân tích AC, âm thanh, truyền thông và đo lường.

Một bộ dao động sin thường cần:

- Một bộ khuếch đại.
- Một mạng hồi tiếp chọn tần số.
- Hồi tiếp dương tại tần số mong muốn.
- Cơ chế giới hạn hoặc ổn định biên độ.

Mạng chọn tần số có nhiệm vụ chỉ cho một tần số nhất định được hồi tiếp đúng pha và đủ biên độ. Các tần số khác không thỏa điều kiện dao động nên bị suy giảm.

Hai mạch dao động sin RC thường gặp là:

**Bộ dao động C–R ladder**, còn gọi là RC phase-shift oscillator.**Bộ dao động Wien bridge.**

## **7. Bộ dao động C–R ladder**

Bộ dao động C–R ladder thường dùng một bộ khuếch đại đảo pha và một mạng RC nhiều tầng để tạo thêm độ lệch pha cần thiết. Với một transistor common-emitter hoặc một tầng khuếch đại đảo, tín hiệu đầu ra thường bị đảo pha 180° so với đầu vào. Để hồi tiếp dương, mạng hồi tiếp cần tạo thêm 180° nữa. Khi tổng độ lệch pha là 360°, tín hiệu hồi tiếp trở lại cùng pha với tín hiệu ban đầu.

Một mạch C–R ladder ba tầng có thể tạo ra độ lệch pha xấp xỉ 180° tại một tần số nhất định. Tần số này là tần số dao động của mạch.

Công thức gần đúng của bộ dao động RC ba tầng là:

**f = 1 / (2πRC√6)**

Trong đó:

f là tần số dao động.R là điện trở trong các tầng RC.C là tụ điện trong các tầng RC.

Từ công thức có thể thấy: nếu R hoặc C tăng thì tần số dao động giảm. Nếu R hoặc C giảm thì tần số dao động tăng.

Ví dụ, nếu C = 10 nF và R = 10 kΩ:

f = 1 / (2π × 10 kΩ × 10 nF × √6)

Đổi đơn vị:

R = 10.000 ΩC = 10 nF = 10 × 10⁻⁹ F

Tần số tính được xấp xỉ vài trăm hertz. Đây là dải phù hợp cho các mạch âm tần hoặc thí nghiệm tạo sóng.

Ưu điểm của mạch C–R ladder là không cần cuộn cảm, dễ xây dựng bằng điện trở, tụ điện và transistor hoặc op-amp. Nhược điểm là độ ổn định tần số không cao bằng thạch anh và biên độ có thể phụ thuộc vào đặc tính linh kiện.

## **8. Bộ dao động Wien bridge**

Bộ dao động Wien bridge là một mạch dao động sin rất phổ biến, đặc biệt trong các máy phát tín hiệu âm tần. Mạch này dùng một mạng cầu Wien gồm điện trở và tụ điện để tạo hồi tiếp chọn tần số.

Với điều kiện cân bằng thường gặp:

**R = R1 = R2C = C1 = C2**

Tần số dao động của bộ dao động Wien bridge là:

**f = 1 / (2πRC)**

Trong đó:

f là tần số dao động.R là giá trị điện trở.C là giá trị tụ điện.

Ví dụ, nếu muốn tạo tín hiệu 400 Hz và chọn C = 22 nF, ta có thể tính R:

**R = 1 / (2πfC)**

Thay số:

R = 1 / (2π × 400 × 22 × 10⁻⁹)

R xấp xỉ 18 kΩ.

Trong thực tế có thể dùng biến trở đôi để thay đổi đồng thời hai điện trở R1 và R2, từ đó điều chỉnh tần số dao động. Nếu muốn thay đổi nhiều dải tần, có thể chuyển đổi các giá trị tụ điện.

Ưu điểm của Wien bridge oscillator là tạo sóng sin khá tốt, dễ điều chỉnh tần số và phù hợp với dải âm tần. Tuy nhiên, mạch cần kiểm soát gain cẩn thận. Nếu gain quá thấp, mạch không dao động. Nếu gain quá cao, tín hiệu bị méo. Một số mạch Wien bridge dùng bóng đèn nhỏ, diode hoặc mạch tự động điều chỉnh gain để ổn định biên độ.

## **9. Mạch đa hài**

Mạch đa hài, hay multivibrator, là nhóm mạch tạo xung hoặc tín hiệu dạng chữ nhật. Khác với bộ dao động sin, mạch đa hài thường tạo ra tín hiệu chuyển đổi giữa hai mức điện áp, ví dụ mức cao và mức thấp.

Có ba loại mạch đa hài chính:

**Astable multivibrator:** không có trạng thái ổn định. Mạch tự chuyển qua lại giữa hai trạng thái và tạo ra chuỗi xung liên tục. Vì vậy, nó còn gọi là mạch tự dao động hoặc free-running multivibrator.

**Monostable multivibrator:** có một trạng thái ổn định. Khi nhận xung kích, mạch chuyển sang trạng thái tạm thời trong một khoảng thời gian rồi quay về trạng thái ban đầu. Vì vậy, nó còn gọi là mạch one-shot.

**Bistable multivibrator:** có hai trạng thái ổn định. Mạch chỉ đổi trạng thái khi có xung kích. Flip-flop là một ví dụ của mạch bistable.

Trong chương này, trọng tâm là astable multivibrator vì nó là mạch tạo xung vuông cơ bản.

## **10. Astable multivibrator dùng BJT**

Astable multivibrator dùng BJT thường gồm hai transistor mắc hồi tiếp chéo qua các tụ điện. Hai transistor không dẫn cùng lúc theo cách cân bằng tuyệt đối. Do sai số linh kiện hoặc nhiễu ban đầu, một transistor sẽ dẫn trước transistor còn lại.

Giả sử transistor thứ hai dẫn bão hòa trước. Khi nó dẫn, điện áp collector của nó giảm nhanh. Sự thay đổi này được truyền qua tụ điện sang base của transistor thứ nhất, làm transistor thứ nhất bị khóa. Sau đó tụ điện bắt đầu nạp qua điện trở, làm điện áp base thay đổi dần. Khi điện áp đạt đến mức đủ để transistor thứ nhất dẫn, trạng thái mạch đảo lại: transistor thứ nhất dẫn và transistor thứ hai bị khóa.

Quá trình này lặp đi lặp lại liên tục, tạo ra tín hiệu xung ở collector của mỗi transistor. Hai đầu ra thường có pha ngược nhau: khi một bên ở mức cao thì bên còn lại ở mức thấp.

Mạch astable là ví dụ rất tốt để hiểu vai trò của tụ điện trong việc tạo trễ thời gian. Tụ không cho điện áp thay đổi tức thời, nên quá trình nạp xả của tụ quyết định thời gian mỗi transistor dẫn hoặc tắt.

## **11. Chu kỳ và tần số của astable multivibrator**

Với mạch astable BJT, thời gian đầu ra ở mức cao và mức thấp phụ thuộc vào các hằng số thời gian RC.

Các công thức gần đúng thường dùng là:

**T1 = 0,7C2R4**

**T2 = 0,7C1R3**

Trong đó T1 và T2 là hai khoảng thời gian tương ứng với hai trạng thái của mạch.

Chu kỳ toàn phần của tín hiệu đầu ra là:

**T = T1 + T2**

Hay:

**T = 0,7(C2R4 + C1R3)**

Tần số đầu ra là:

**f = 1 / T**

Nếu muốn tạo sóng vuông đối xứng, ta chọn:

**R3 = R4 = R**

**C1 = C2 = C**

Khi đó:

**T = 1,4RC**

Và:

**f = 1 / (1,4RC)**

Công thức này rất quan trọng vì nó cho phép thiết kế tần số xung bằng cách chọn điện trở và tụ điện.

Ví dụ, nếu muốn tạo sóng vuông 1 kHz và chọn C1 = C2 = 10 nF, ta có:

T = 1 / f = 1 / 1000 = 1 ms

Vì:

T = 1,4RC

Suy ra:

R = T / (1,4C)

Thay số:

R = 1 ms / (1,4 × 10 nF)

R ≈ 71,4 kΩ

Trong thực tế có thể chọn giá trị chuẩn gần đó, ví dụ 68 kΩ hoặc 75 kΩ, tùy yêu cầu chính xác.

## **12. Astable oscillator dùng op-amp**

Ngoài transistor BJT, op-amp cũng có thể được dùng để tạo mạch dao động astable. Mạch astable dùng op-amp thường dựa trên nguyên lý nạp và xả tụ điện kết hợp với so sánh ngưỡng.

Trong mạch này, op-amp thường hoạt động như một comparator có hồi tiếp dương. Hồi tiếp dương tạo ra hai ngưỡng chuyển mạch. Tụ điện nạp hoặc xả qua điện trở cho đến khi điện áp trên tụ vượt qua một ngưỡng, đầu ra op-amp đổi trạng thái. Sau đó tụ bắt đầu nạp hoặc xả theo chiều ngược lại cho đến khi vượt ngưỡng còn lại. Quá trình này lặp lại liên tục và tạo ra xung vuông ở đầu ra.

Mạch astable op-amp có thể tạo ra:

- Sóng vuông ở đầu ra comparator.
- Sóng tam giác hoặc dạng gần răng cưa trên tụ điện.

Ứng dụng của mạch này gồm tạo xung clock đơn giản, tạo tín hiệu kiểm tra, tạo âm thanh, tạo nhấp nháy LED hoặc làm cơ sở cho mạch PWM.

## **13. Ổn định biên độ trong mạch dao động**

Một vấn đề quan trọng trong mạch dao động là biên độ đầu ra. Nếu gain vòng lặp nhỏ hơn 1, dao động không thể duy trì. Nếu gain vòng lặp lớn hơn nhiều, biên độ sẽ tăng đến khi phần tử khuếch đại bị bão hòa, làm tín hiệu bị méo.

Vì vậy, nhiều mạch dao động cần cơ chế ổn định biên độ. Với mạch Wien bridge, có thể dùng diode, bóng đèn nhỏ, thermistor hoặc mạch điều khiển tự động để điều chỉnh gain. Khi biên độ nhỏ, gain tăng để dao động khởi động. Khi biên độ quá lớn, gain giảm để tránh méo.

Trong các mạch tạo xung astable, bão hòa không phải lúc nào cũng là vấn đề xấu vì mục tiêu là tạo sóng vuông. Tuy nhiên, nếu cần xung có tần số ổn định và cạnh rõ, vẫn phải quan tâm đến tốc độ chuyển mạch, nguồn cấp, ngưỡng logic và đặc tính tụ điện.

## **14. So sánh bộ dao động sin và mạch tạo xung**

Bộ dao động sin và mạch tạo xung đều là mạch dao động, nhưng mục đích và dạng tín hiệu khác nhau.

Bộ dao động sin tạo ra tín hiệu mượt, gần hình sin. Nó thường dùng trong âm thanh, truyền thông, máy phát tín hiệu và mạch RF. Với loại này, méo dạng sóng cần được giảm càng nhiều càng tốt.

Mạch tạo xung hoặc astable tạo tín hiệu chuyển đổi giữa hai mức. Nó thường dùng làm clock, tạo xung điều khiển, nhấp nháy LED, còi báo, PWM hoặc mạch logic. Với loại này, dạng sóng vuông rõ ràng thường quan trọng hơn độ méo hài.

Có thể nhớ:

**Dao động sin:** cần dạng sóng sạch, dùng cho tín hiệu analog.**Dao động xung:** cần mức cao/thấp rõ, dùng cho điều khiển và digital.

## **15. Ứng dụng của mạch dao động**

Mạch dao động có rất nhiều ứng dụng thực tế.

Trong mạch số, bộ dao động tạo xung clock cho vi điều khiển, bộ đếm, flip-flop và các hệ thống logic tuần tự. Không có clock, nhiều hệ thống số không thể hoạt động theo trình tự.

Trong mạch âm thanh, dao động có thể tạo âm báo, còi, tín hiệu kiểm tra hoặc sóng âm tần.

Trong truyền thông, bộ dao động tạo sóng mang cho máy phát và dao động nội cho máy thu. Tần số dao động phải ổn định để truyền và nhận tín hiệu đúng.

Trong mạch đo lường, bộ dao động dùng trong máy phát tín hiệu, máy đo tần số, thiết bị kiểm tra và các hệ thống cảm biến.

Trong nguồn xung, mạch dao động tạo tín hiệu đóng cắt transistor công suất. Tần số đóng cắt ảnh hưởng đến kích thước cuộn cảm, tụ điện, hiệu suất và nhiễu của nguồn.

Trong ứng dụng đơn giản, mạch astable có thể dùng để làm LED nhấp nháy, còi báo động, bộ tạo xung thử mạch hoặc mạch tạo xung reset.

## **16. Những lỗi thường gặp khi học và lắp mạch dao động**

Khi học mạch dao động, sinh viên thường gặp một số lỗi.

Lỗi thứ nhất là nhầm hồi tiếp dương với hồi tiếp âm. Mạch dao động cần hồi tiếp dương đúng pha, còn hồi tiếp âm thường làm mạch ổn định và không tự dao động.

Lỗi thứ hai là gain không đủ. Nếu gain vòng lặp nhỏ hơn tổn hao mạng hồi tiếp, mạch sẽ không dao động. Với một số mạch RC phase-shift, bộ khuếch đại phải có gain đủ lớn mới khởi động được.

Lỗi thứ ba là chọn sai giá trị R hoặc C. Vì tần số phụ thuộc trực tiếp vào RC, chỉ cần nhầm đơn vị nF thành µF hoặc kΩ thành Ω là tần số sai rất lớn.

Lỗi thứ tư là bỏ qua nguồn cấp và giới hạn đầu ra. Mạch dùng op-amp hoặc transistor cần được cấp nguồn đúng. Nếu nguồn thấp hoặc mắc sai cực, mạch không dao động.

Lỗi thứ năm là dùng tụ điện sai loại hoặc sai cực. Trong mạch tần số cao hoặc mạch cần ổn định, loại tụ có ảnh hưởng đáng kể. Với tụ phân cực, mắc ngược có thể làm tụ hỏng.

Lỗi thứ sáu là đo sai bằng dao động ký. Cần đặt time/div và volts/div phù hợp, nối ground đúng, chọn chế độ trigger hợp lý để dạng sóng đứng yên trên màn hình.

## **17. Bài thực hành gợi ý**

Bài thực hành của chương này là khảo sát một mạch astable oscillator dùng op-amp hoặc transistor.

Quy trình thực hiện có thể gồm:

- Lắp mạch astable theo sơ đồ thí nghiệm.
- Kiểm tra nguồn cấp cho op-amp hoặc transistor.
- Dùng dao động ký đo điện áp đầu ra.
- Ghi lại dạng sóng đầu ra: sóng vuông, xung chữ nhật hoặc dạng khác.
- Đo chu kỳ T bằng dao động ký.
- Tính tần số bằng công thức f = 1/T.
- Thay đổi giá trị R hoặc C trong mạch.
- Quan sát chu kỳ và tần số thay đổi.
- So sánh kết quả đo với công thức lý thuyết.
- Vẽ lại dạng sóng đầu ra vào báo cáo.

Nếu dùng mạch astable BJT đối xứng, sinh viên có thể so sánh tần số đo được với công thức:

**T = 1,4RC**

**f = 1 / (1,4RC)**

Khi tăng R hoặc C, chu kỳ tăng và tần số giảm. Khi giảm R hoặc C, chu kỳ giảm và tần số tăng.

Bài thực hành này giúp sinh viên thấy rõ rằng mạch dao động không phải là “tự sinh năng lượng”, mà là dùng nguồn DC kết hợp với hồi tiếp và quá trình nạp xả tụ để tạo tín hiệu lặp lại.

## **18. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Gain vòng lặp:**Loop gain = Aβ

**Điều kiện dao động ban đầu:**Aβ > 1

**Điều kiện duy trì dao động lý tưởng:**Aβ = 1

**Tần số bộ dao động C–R ladder ba tầng:**f = 1 / (2πRC√6)

**Tần số bộ dao động Wien bridge:**f = 1 / (2πRC)

**Thời gian mức cao của astable BJT:**T1 = 0,7C2R4

**Thời gian mức thấp của astable BJT:**T2 = 0,7C1R3

**Chu kỳ astable BJT:**T = 0,7(C2R4 + C1R3)

**Chu kỳ astable đối xứng:**T = 1,4RC

**Tần số tín hiệu:**f = 1 / T

## **19. Kết luận**

Chương 11 giới thiệu mạch dao động, một nhóm mạch có khả năng biến nguồn DC thành tín hiệu AC hoặc xung lặp lại. Nguyên lý quan trọng nhất của mạch dao động là hồi tiếp dương. Khi tín hiệu hồi tiếp quay lại đầu vào cùng pha và gain vòng lặp đủ lớn, mạch có thể tự tạo dao động.

Bộ dao động sin như C–R ladder và Wien bridge dùng mạng RC để chọn tần số dao động. C–R ladder dựa trên dịch pha qua nhiều tầng RC, còn Wien bridge dùng mạng cầu RC để tạo hồi tiếp chọn tần số. Các mạch này thường dùng để tạo tín hiệu sin trong dải âm tần hoặc thí nghiệm.

Mạch đa hài astable tạo xung vuông hoặc xung chữ nhật bằng cách hai trạng thái thay phiên nhau liên tục. Thời gian mỗi trạng thái phụ thuộc vào quá trình nạp xả tụ qua điện trở. Vì vậy, chu kỳ và tần số của mạch có thể thiết kế bằng cách chọn R và C.

Khi học chương này, sinh viên cần nhớ ba ý chính: mạch dao động cần hồi tiếp dương đúng pha; tần số dao động thường do mạng RC, LC hoặc thạch anh quyết định; với mạch astable, chu kỳ chủ yếu phụ thuộc vào hằng số thời gian RC. Nắm chắc các ý này sẽ giúp sinh viên hiểu các mạch tạo xung, mạch clock, mạch âm báo, mạch truyền thông và nguồn xung ở các chương hoặc môn học sau.


