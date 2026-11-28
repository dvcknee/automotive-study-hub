# **CHƯƠNG 1: CƠ SỞ ĐIỆN HỌC**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Chương 1 cung cấp những kiến thức nền tảng nhất của điện – điện tử. Sau khi học xong chương này, sinh viên cần nắm được các đơn vị cơ bản trong hệ SI, nhận biết các đại lượng điện thường gặp, hiểu mối quan hệ giữa điện áp, dòng điện và điện trở, biết sử dụng định luật Ohm để tính toán mạch đơn giản, đồng thời làm quen với khái niệm điện trường, từ trường và sơ đồ mạch điện.

Đây là chương rất quan trọng vì các chương sau như linh kiện thụ động, mạch DC, mạch AC, bán dẫn, khuếch đại và op-amp đều dựa trên những khái niệm cơ bản này. Nếu hiểu rõ chương 1, sinh viên sẽ dễ dàng hơn khi phân tích mạch và đọc các tài liệu kỹ thuật điện – điện tử.

## **2. Các đơn vị cơ bản và đại lượng điện**

Trong kỹ thuật điện – điện tử, các đại lượng thường được đo theo hệ đơn vị quốc tế SI. Một số đơn vị cơ bản gồm ampere (A), mét (m), kilogram (kg), kelvin (K), giây (s), mol và candela. Từ các đơn vị cơ bản này, ta có các đơn vị dẫn xuất dùng trong điện học như volt, ohm, watt, farad, henry, hertz, tesla và weber.

Một số đại lượng điện quan trọng cần nhớ:

| **Đại lượng** | **Ký hiệu** | **Đơn vị** |
| :---: | :---: | :---: |
| Dòng điện | I | ampere (A) |
| Điện áp | V | volt (V) |
| Điện trở | R | ohm (Ω) |
| Điện tích | Q | coulomb (C) |
| Công suất | P | watt (W) |
| Tần số | f | hertz (Hz) |
| Điện dung | C | farad (F) |
| Điện cảm | L | henry (H) |
| Từ thông | Φ | weber (Wb) |
| Mật độ từ thông | B | tesla (T) |

Ngoài ra, trong tính toán điện tử ta thường gặp các bội số và ước số như kilo (k = 10³), mega (M = 10⁶), milli (m = 10⁻³), micro (µ = 10⁻⁶), nano (n = 10⁻⁹), pico (p = 10⁻¹²). Ví dụ: 1 kΩ = 1000 Ω, 1 mA = 0,001 A, 1 µF = 0,000001 F.

## **3. Dòng điện, chất dẫn điện, chất cách điện và điện áp**

Dòng điện là sự chuyển động có hướng của các hạt mang điện. Trong kim loại, hạt mang điện chủ yếu là electron mang điện tích âm. Electron nằm xung quanh hạt nhân nguyên tử và chịu lực hút từ hạt nhân mang điện tích dương. Khi có tác động của nguồn điện, các electron tự do có thể dịch chuyển, tạo nên dòng điện.

Vật liệu dẫn điện là vật liệu có các electron lớp ngoài cùng dễ tách khỏi nguyên tử và có thể di chuyển tương đối tự do. Vì vậy, kim loại như đồng, nhôm thường được dùng làm dây dẫn. Ngược lại, chất cách điện có electron liên kết chặt với nguyên tử, khó di chuyển, nên không cho dòng điện đi qua dễ dàng. Nhựa, cao su, thủy tinh là các ví dụ điển hình của chất cách điện.

Điện áp, hay sức điện động trong nguồn điện, là khả năng tạo ra sự dịch chuyển điện tích trong mạch. Có thể hiểu đơn giản: điện áp là “lực đẩy” làm cho dòng điện chạy qua mạch. Điện áp được đo bằng volt (V). Pin, acquy hoặc nguồn DC tạo ra điện áp một chiều, khiến dòng điện trong mạch có xu hướng chạy theo một chiều ổn định.

Cần phân biệt giữa chiều dòng điện quy ước và chiều chuyển động của electron. Dòng điện quy ước được xem là đi từ cực dương sang cực âm, trong khi electron thực tế di chuyển từ cực âm sang cực dương. Trong phân tích mạch điện, ta thường sử dụng chiều dòng điện quy ước.

## **4. Điện trở và định luật Ohm**

Điện trở là đại lượng biểu thị sự cản trở dòng điện của một vật dẫn. Điện trở càng lớn thì dòng điện chạy qua càng nhỏ nếu điện áp không đổi. Đơn vị của điện trở là ohm, ký hiệu Ω.

Mối quan hệ giữa điện áp, dòng điện và điện trở được biểu diễn bằng định luật Ohm:

**V = I × R**

Trong đó:V là điện áp, đơn vị volt (V).I là dòng điện, đơn vị ampere (A).R là điện trở, đơn vị ohm (Ω).

Từ công thức chính, ta có thể biến đổi thành:

**I = V / R**

**R = V / I**

Ví dụ: Nếu đặt điện áp 12 V lên một điện trở 6 Ω, dòng điện chạy qua điện trở là:

I = V / R = 12 / 6 = 2 A

Như vậy, dòng điện trong mạch là 2 ampere.

Công suất điện cũng là đại lượng quan trọng, cho biết tốc độ tiêu thụ hoặc chuyển đổi năng lượng điện. Công thức cơ bản của công suất là:

**P = V × I**

Kết hợp với định luật Ohm, ta có thêm:

**P = I² × R**

**P = V² / R**

Ví dụ: Một điện trở 10 Ω có dòng điện 2 A chạy qua. Công suất tiêu thụ là:

P = I² × R = 2² × 10 = 40 W

Điều này có nghĩa là điện trở đó chuyển hóa năng lượng điện thành nhiệt với công suất 40 watt.

Ngoài ra, điện trở của một dây dẫn còn phụ thuộc vào vật liệu, chiều dài và tiết diện dây. Công thức tính điện trở dây dẫn là:

**R = ρ × l / A**

Trong đó:ρ là điện trở suất của vật liệu, đơn vị Ω·m.l là chiều dài dây dẫn, đơn vị m.A là diện tích tiết diện ngang, đơn vị m².

Dây càng dài thì điện trở càng lớn. Dây có tiết diện càng lớn thì điện trở càng nhỏ. Vì vậy, dây điện công suất lớn thường có lõi to để giảm điện trở và giảm tổn hao nhiệt.

## **5. Điện trường**

Điện trường là vùng không gian xung quanh điện tích, nơi một điện tích khác đặt vào sẽ chịu lực điện. Điện trường không nhìn thấy bằng mắt thường, nhưng có thể biểu diễn bằng các đường sức điện. Quy ước đường sức điện cho biết hướng tác dụng lực lên điện tích dương.

Giữa hai điện tích trái dấu, các đường sức điện đi từ điện tích dương sang điện tích âm. Với hai điện tích cùng dấu, chúng đẩy nhau nên các đường sức có xu hướng tách xa nhau. Khái niệm này giúp ta hiểu rõ hơn nguyên lý hoạt động của tụ điện, cảm biến điện dung và nhiều linh kiện điện tử khác.

Cường độ điện trường được xác định bằng công thức:

**E = V / d**

Trong đó:E là cường độ điện trường, đơn vị V/m.V là hiệu điện thế giữa hai điểm, đơn vị V.d là khoảng cách giữa hai điểm hoặc hai bản dẫn, đơn vị m.

Công thức này cho thấy nếu điện áp càng lớn hoặc khoảng cách càng nhỏ thì điện trường càng mạnh.

## **6. Từ trường**

Từ trường xuất hiện xung quanh nam châm hoặc dây dẫn có dòng điện chạy qua. Khi dòng điện chạy trong một dây dẫn thẳng, xung quanh dây sẽ xuất hiện các đường sức từ có dạng vòng tròn bao quanh dây. Chiều của từ trường có thể xác định bằng quy tắc bàn tay phải: nếu ngón cái chỉ theo chiều dòng điện thì các ngón còn lại cho biết chiều đường sức từ.

Nếu cuộn dây thành nhiều vòng, từ trường ở giữa cuộn dây sẽ mạnh hơn. Một cuộn dây có dòng điện chạy qua có thể tạo ra từ trường giống như nam châm. Đây là nguyên lý cơ bản của nam châm điện, rơ-le, động cơ điện, máy biến áp và cuộn cảm.

Mật độ từ thông B biểu thị mức độ mạnh yếu của từ trường tại một điểm. Một công thức thường dùng là:

**B = Φ / A**

Trong đó:B là mật độ từ thông, đơn vị tesla (T).Φ là từ thông, đơn vị weber (Wb).A là diện tích vùng từ trường đi qua, đơn vị m².

Đối với dây dẫn có dòng điện, từ trường tỉ lệ thuận với dòng điện và tỉ lệ nghịch với khoảng cách đến dây dẫn. Điều này có nghĩa là dòng điện càng lớn thì từ trường càng mạnh; càng ra xa dây dẫn thì từ trường càng yếu.

Vật liệu từ cũng ảnh hưởng đến khả năng dẫn từ thông. Một số vật liệu như sắt, thép, ferrite có khả năng dẫn từ tốt, thường được dùng làm lõi trong máy biến áp và cuộn cảm. Khả năng hỗ trợ từ thông của vật liệu được gọi là độ từ thẩm.

## **7. Sơ đồ mạch điện**

Sơ đồ mạch điện là bản vẽ biểu diễn mạch bằng các ký hiệu tiêu chuẩn. Nó không nhất thiết mô tả đúng vị trí vật lý của linh kiện ngoài đời, mà thể hiện mối liên hệ điện giữa các linh kiện. Vì vậy, khi học điện – điện tử, sinh viên cần biết đọc các ký hiệu như nguồn điện, điện trở, công tắc, dây nối, tụ điện, cuộn cảm, diode, transistor và điểm nối đất.

Thông thường, tín hiệu hoặc đầu vào của mạch được đặt bên trái, đầu ra đặt bên phải. Nguồn dương thường đặt ở phía trên và mass hoặc ground đặt ở phía dưới. Tuy nhiên, với các mạch phức tạp, cách bố trí có thể thay đổi để sơ đồ dễ đọc hơn.

Việc đọc được sơ đồ mạch là kỹ năng bắt buộc. Khi nhìn vào một sơ đồ, sinh viên cần xác định được nguồn cấp, đường đi của dòng điện, các linh kiện chính, điểm đo điện áp và chức năng tổng quát của mạch.

## **8. Bài thực hành gợi ý**

Bài thực hành của chương này nhằm kiểm tra mối quan hệ giữa điện trở và dòng điện trong mạch. Sinh viên có thể lắp một mạch đơn giản gồm nguồn DC, điện trở và ampe kế. Sau đó thay đổi giá trị điện trở và đo dòng điện chạy qua mạch.

Theo định luật Ohm, nếu điện áp nguồn giữ nguyên thì khi điện trở tăng, dòng điện sẽ giảm. Khi điện trở giảm, dòng điện sẽ tăng. Kết quả đo có thể được ghi vào bảng, sau đó vẽ đồ thị để quan sát mối quan hệ giữa R và I.

Ví dụ, với nguồn 10 V:

| **Điện trở R** | **Dòng điện I = V/R** |
| :---: | :---: |
| 100 Ω | 0,1 A |
| 200 Ω | 0,05 A |
| 500 Ω | 0,02 A |
| 1000 Ω | 0,01 A |

Từ bảng trên có thể thấy dòng điện tỉ lệ nghịch với điện trở. Đây là minh chứng trực tiếp cho định luật Ohm.

## **9. Công thức cần nhớ**

Các công thức quan trọng trong chương 1 gồm:

**Định luật Ohm:**V = I × R

**Điện trở dây dẫn:**R = ρ × l / A

**Điện tích, dòng điện và thời gian:**Q = I × t

**Công suất điện:**P = V × IP = I² × RP = V² / R

**Cường độ điện trường:**E = V / d

**Mật độ từ thông:**B = Φ / A

Các công thức này là nền tảng để học các chương tiếp theo. Khi làm bài tập, sinh viên nên viết rõ đại lượng đã biết, đổi đơn vị về hệ chuẩn, chọn công thức phù hợp rồi mới thay số. Đây là cách tránh sai sót khi tính toán mạch điện.

## **10. Kết luận**

Chương 1 giới thiệu các khái niệm cơ bản nhất của điện học: đơn vị đo, dòng điện, điện áp, điện trở, công suất, điện trường, từ trường và sơ đồ mạch. Trọng tâm của chương là hiểu được định luật Ohm và biết áp dụng vào các mạch đơn giản.

Sinh viên không nên học thuộc máy móc các công thức mà cần hiểu ý nghĩa vật lý của chúng. Điện áp là nguyên nhân thúc đẩy dòng điện, điện trở là yếu tố cản trở dòng điện, còn công suất cho biết mức tiêu thụ năng lượng. Khi nắm chắc những ý này, việc học các mạch phức tạp hơn sẽ dễ dàng và logic hơn.


