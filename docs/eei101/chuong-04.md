# **CHƯƠNG 4: LINH KIỆN THỤ ĐỘNG**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Trong mạch điện – điện tử, linh kiện được chia thành hai nhóm lớn: linh kiện thụ động và linh kiện chủ động. Linh kiện chủ động như transistor, diode, IC có khả năng điều khiển dòng điện hoặc khuếch đại tín hiệu. Ngược lại, linh kiện thụ động không tự khuếch đại tín hiệu và thường dùng để cản dòng, tích trữ năng lượng hoặc tạo đặc tính lọc trong mạch.

Chương 4 tập trung vào ba loại linh kiện thụ động cơ bản nhất: điện trở, tụ điện và cuộn cảm. Đây là những linh kiện xuất hiện gần như trong mọi mạch điện tử, từ mạch nguồn, mạch khuếch đại, mạch lọc, mạch dao động cho đến mạch số.

Sau khi học xong chương này, sinh viên cần nhận biết được các loại điện trở, tụ điện, cuộn cảm; hiểu đặc tính và ứng dụng của từng loại; biết tính toán giá trị tương đương khi mắc nối tiếp hoặc song song; đồng thời hiểu được vai trò của các linh kiện này trong mạch thực tế.

## **2. Khái niệm linh kiện thụ động**

Linh kiện thụ động là linh kiện không tạo ra năng lượng mới và không khuếch đại tín hiệu. Chúng chỉ tiêu thụ, tích trữ hoặc trao đổi năng lượng trong mạch.

Ba linh kiện thụ động quan trọng nhất là:

**Điện trở:** cản trở dòng điện và biến năng lượng điện thành nhiệt.

**Tụ điện:** tích trữ năng lượng dưới dạng điện trường.

**Cuộn cảm:** tích trữ năng lượng dưới dạng từ trường.

Mặc dù có cấu tạo đơn giản, các linh kiện này quyết định rất nhiều đến hoạt động của mạch. Ví dụ, điện trở dùng để giới hạn dòng cho LED, chia điện áp hoặc tạo phân cực cho transistor. Tụ điện dùng để lọc nguồn, ghép tín hiệu, khử nhiễu hoặc tạo mạch định thời. Cuộn cảm dùng trong mạch lọc, nguồn xung, mạch cộng hưởng và máy biến áp.

## **3. Điện trở**

Điện trở là linh kiện dùng để hạn chế dòng điện chạy trong mạch. Đại lượng đặc trưng của điện trở là điện trở R, đơn vị là ohm, ký hiệu Ω. Theo định luật Ohm:

**V = I × R**

Trong đó V là điện áp trên điện trở, I là dòng điện chạy qua điện trở và R là giá trị điện trở.

Nếu điện áp đặt vào không đổi, điện trở càng lớn thì dòng điện càng nhỏ. Ngược lại, điện trở càng nhỏ thì dòng điện càng lớn. Đây là nguyên lý rất quan trọng khi thiết kế mạch bảo vệ, mạch chia áp và mạch giới hạn dòng.

Ví dụ, nếu một LED cần dòng 10 mA và nguồn cấp là 5 V, ta thường phải mắc thêm điện trở nối tiếp để tránh dòng quá lớn làm hỏng LED.

## **4. Ký hiệu màu và giá trị điện trở**

Nhiều điện trở có giá trị được biểu diễn bằng các vạch màu trên thân linh kiện. Với điện trở 4 vạch hoặc 5 vạch, các vạch màu lần lượt biểu diễn chữ số có nghĩa, hệ số nhân và sai số.

Ví dụ với điện trở 5 vạch:

- Vạch 1: chữ số thứ nhất.
- Vạch 2: chữ số thứ hai.
- Vạch 3: chữ số thứ ba.
- Vạch 4: hệ số nhân.
- Vạch 5: sai số.

Sai số cho biết giá trị thực tế của điện trở có thể lệch bao nhiêu phần trăm so với giá trị ghi trên thân. Ví dụ, điện trở 1 kΩ sai số ±5% có thể có giá trị thực tế từ 950 Ω đến 1050 Ω.

Trong thực tế, khi mạch yêu cầu độ chính xác cao, ta cần chọn điện trở có sai số nhỏ như ±1% hoặc ±0,1%. Với các mạch thông thường, điện trở ±5% hoặc ±10% có thể đã đủ.

## **5. Các loại điện trở thường gặp**

Điện trở có nhiều loại khác nhau tùy theo vật liệu, công suất, độ chính xác và mục đích sử dụng.

Điện trở carbon thường rẻ, dễ sử dụng, phù hợp với các mạch cơ bản nhưng độ chính xác và độ ổn định không cao bằng một số loại khác.

Điện trở film kim loại có độ chính xác tốt hơn, nhiễu thấp hơn và thường dùng trong các mạch yêu cầu ổn định.

Điện trở dây quấn có khả năng chịu công suất lớn, thường dùng trong mạch công suất hoặc mạch cần tản nhiệt nhiều.

Biến trở là loại điện trở có thể thay đổi giá trị. Nó thường được dùng để chỉnh âm lượng, chỉnh độ sáng, điều chỉnh mức điện áp hoặc hiệu chỉnh mạch. Biến trở có thể là loại xoay, loại trượt hoặc loại preset nhỏ dùng để chỉnh một lần trong mạch.

Ngoài ra còn có các điện trở phụ thuộc môi trường như LDR và VDR. LDR là điện trở phụ thuộc ánh sáng, giá trị điện trở thay đổi theo cường độ sáng. VDR là điện trở phụ thuộc điện áp, thường dùng để bảo vệ mạch khỏi quá áp.

## **6. Điện trở mắc nối tiếp và song song**

Khi các điện trở mắc nối tiếp, dòng điện đi qua tất cả các điện trở là như nhau. Điện trở tương đương bằng tổng các điện trở thành phần:

**R = R1 + R2 + R3 + … + Rn**

Ví dụ, ba điện trở 22 Ω, 47 Ω và 33 Ω mắc nối tiếp thì điện trở tương đương là:

R = 22 + 47 + 33 = 102 Ω

Khi các điện trở mắc song song, điện áp trên các điện trở là như nhau. Công thức tính điện trở tương đương là:

**1/R = 1/R1 + 1/R2 + 1/R3 + … + 1/Rn**

Với hai điện trở mắc song song, có thể dùng công thức rút gọn:

**R = R1R2 / (R1 + R2)**

Điện trở tương đương khi mắc song song luôn nhỏ hơn điện trở nhỏ nhất trong nhóm. Điều này cần nhớ để tránh nhầm lẫn khi tính toán.

## **7. Ảnh hưởng của nhiệt độ đến điện trở**

Giá trị điện trở có thể thay đổi khi nhiệt độ thay đổi. Với dây dẫn kim loại, khi nhiệt độ tăng, điện trở thường tăng. Nguyên nhân là các nguyên tử trong vật liệu dao động mạnh hơn, làm electron khó di chuyển hơn.

Công thức gần đúng thường dùng là:

**Rt = R0(1 + αt)**

Trong đó Rt là điện trở ở nhiệt độ t, R0 là điện trở tại 0°C và α là hệ số nhiệt của vật liệu.

Trong các mạch chính xác, sự thay đổi điện trở theo nhiệt độ có thể gây sai số. Vì vậy, người thiết kế phải chọn loại điện trở có hệ số nhiệt nhỏ hoặc dùng mạch bù nhiệt.

## **8. Tụ điện**

Tụ điện là linh kiện có khả năng tích trữ điện tích. Tụ điện thường gồm hai bản dẫn đặt gần nhau và được ngăn cách bởi một lớp điện môi. Khi đặt điện áp lên hai bản tụ, một bản tích điện dương và bản còn lại tích điện âm. Năng lượng được lưu trữ trong điện trường giữa hai bản tụ.

Đại lượng đặc trưng của tụ điện là điện dung C, đơn vị là farad, ký hiệu F. Công thức định nghĩa điện dung là:

**C = Q / V**

Trong đó C là điện dung, Q là điện tích được lưu trữ và V là điện áp trên tụ.

Tụ điện có điện dung càng lớn thì khả năng tích trữ điện tích càng nhiều ở cùng một mức điện áp.

Đối với tụ điện bản song song, điện dung phụ thuộc vào diện tích bản cực, khoảng cách giữa hai bản và vật liệu điện môi:

**C = ε0εrA / d**

Trong đó A là diện tích bản cực, d là khoảng cách giữa hai bản, ε0 là hằng số điện môi của chân không và εr là hằng số điện môi tương đối của vật liệu cách điện.

Từ công thức này có thể thấy: bản cực càng lớn thì điện dung càng lớn; khoảng cách giữa hai bản càng nhỏ thì điện dung càng lớn; vật liệu điện môi tốt hơn cũng làm điện dung tăng.

## **9. Quá trình nạp và xả của tụ điện**

Khi tụ điện được nối với nguồn DC qua điện trở, tụ không nạp đầy ngay lập tức mà điện áp trên tụ tăng dần theo thời gian. Khi tụ được nối với tải, tụ cũng không mất điện áp ngay lập tức mà xả dần.

Đặc tính nạp – xả này làm cho tụ điện rất hữu ích trong các mạch định thời, mạch lọc và mạch tạo trễ. Trong mạch nguồn, tụ điện thường được dùng để làm phẳng điện áp sau chỉnh lưu. Khi điện áp nguồn tăng, tụ nạp điện; khi điện áp nguồn giảm, tụ xả để duy trì điện áp cho tải.

Một khái niệm quan trọng khi học tụ điện là hằng số thời gian:

**τ = R × C**

Trong đó τ là hằng số thời gian, R là điện trở trong mạch và C là điện dung. Hằng số thời gian càng lớn thì tụ nạp và xả càng chậm.

## **10. Các loại tụ điện thường gặp**

Tụ điện có nhiều loại khác nhau, mỗi loại phù hợp với một ứng dụng riêng.

Tụ ceramic thường có giá trị nhỏ, giá rẻ, dùng tốt ở tần số cao và hay dùng để lọc nhiễu hoặc decoupling gần IC.

Tụ điện phân có điện dung lớn, thường dùng trong mạch nguồn để lọc điện áp. Tuy nhiên, tụ điện phân có phân cực, nghĩa là phải mắc đúng cực dương và cực âm. Nếu mắc ngược, tụ có thể hỏng hoặc nổ.

Tụ polyester thường dùng cho các ứng dụng thông thường, có độ ổn định khá tốt.

Tụ mica có độ ổn định cao, sai số nhỏ, thường dùng trong mạch cộng hưởng hoặc mạch dao động.

Tụ polystyrene cũng có độ ổn định tốt và dùng trong các mạch cần độ chính xác.

Khi chọn tụ điện, cần quan tâm đến điện dung, điện áp chịu đựng, sai số, loại tụ, nhiệt độ làm việc và có phân cực hay không.

## **11. Tụ điện mắc nối tiếp và song song**

Cách tính tụ điện tương đương khác với điện trở.

Khi các tụ điện mắc song song, điện dung tương đương bằng tổng các điện dung:

**C = C1 + C2 + C3 + … + Cn**

Cách mắc song song làm tăng điện dung tổng, vì diện tích bản cực tương đương tăng lên.

Khi các tụ điện mắc nối tiếp, công thức là:

**1/C = 1/C1 + 1/C2 + 1/C3 + … + 1/Cn**

Với hai tụ mắc nối tiếp:

**C = C1C2 / (C1 + C2)**

Điện dung tương đương khi mắc nối tiếp luôn nhỏ hơn tụ nhỏ nhất trong nhóm. Cách mắc nối tiếp thường được dùng khi muốn tăng điện áp chịu đựng tổng của bộ tụ, nhưng cần chú ý phân bố điện áp trên từng tụ.

## **12. Cuộn cảm**

Cuộn cảm là linh kiện có khả năng tích trữ năng lượng dưới dạng từ trường. Cuộn cảm thường được tạo bằng cách quấn dây dẫn thành nhiều vòng quanh lõi không khí, lõi sắt hoặc lõi ferrite.

Đại lượng đặc trưng của cuộn cảm là điện cảm L, đơn vị là henry, ký hiệu H. Cuộn cảm có tính chất chống lại sự thay đổi của dòng điện. Khi dòng điện qua cuộn cảm thay đổi, cuộn cảm sinh ra một điện áp cảm ứng chống lại sự thay đổi đó.

Công thức cơ bản của điện áp trên cuộn cảm là:

**v = L × di/dt**

Trong đó v là điện áp cảm ứng, L là điện cảm và di/dt là tốc độ thay đổi dòng điện theo thời gian.

Nếu dòng điện thay đổi càng nhanh, điện áp cảm ứng càng lớn. Đây là lý do cuộn cảm rất quan trọng trong mạch nguồn xung, mạch lọc và các mạch làm việc với tín hiệu biến thiên.

## **13. Năng lượng trong cuộn cảm**

Cuộn cảm lưu trữ năng lượng trong từ trường. Năng lượng lưu trữ trong cuộn cảm được tính theo công thức:

**W = 1/2 × L × I²**

Trong đó W là năng lượng, đơn vị joule; L là điện cảm, đơn vị henry; I là dòng điện qua cuộn cảm, đơn vị ampere.

Công thức này cho thấy năng lượng tăng theo bình phương dòng điện. Nếu dòng điện tăng gấp đôi, năng lượng trong cuộn cảm tăng gấp bốn lần.

Tính chất tích trữ năng lượng này được ứng dụng trong nguồn xung. Cuộn cảm có thể nạp năng lượng trong một khoảng thời gian rồi xả năng lượng sang tải trong khoảng thời gian khác.

## **14. Điện cảm và cấu tạo vật lý**

Giá trị điện cảm phụ thuộc vào số vòng dây, kích thước cuộn dây, diện tích lõi, chiều dài đường từ và vật liệu lõi.

Một công thức gần đúng cho cuộn cảm là:

**L = μ0μrN²A / l**

Trong đó L là điện cảm, μ0 là độ từ thẩm của chân không, μr là độ từ thẩm tương đối của lõi, N là số vòng dây, A là diện tích tiết diện lõi và l là chiều dài trung bình của đường từ.

Từ công thức này có thể thấy: số vòng dây càng nhiều thì điện cảm càng lớn; lõi có độ từ thẩm càng cao thì điện cảm càng lớn; diện tích lõi càng lớn thì điện cảm càng lớn.

Trong thực tế, cuộn cảm có thể có lõi không khí, lõi sắt, lõi ferrite hoặc lõi bột sắt. Lõi ferrite thường dùng trong mạch tần số cao và nguồn xung vì tổn hao thấp ở tần số cao.

## **15. Cuộn cảm mắc nối tiếp và song song**

Khi các cuộn cảm mắc nối tiếp và không có hiện tượng hỗ cảm đáng kể, điện cảm tương đương bằng tổng các điện cảm:

**L = L1 + L2 + L3 + … + Ln**

Khi các cuộn cảm mắc song song, công thức là:

**1/L = 1/L1 + 1/L2 + 1/L3 + … + 1/Ln**

Với hai cuộn cảm song song:

**L = L1L2 / (L1 + L2)**

Cách tính này giống với điện trở, nhưng ngược với tụ điện. Tuy nhiên, trong thực tế, nếu các cuộn cảm đặt gần nhau, từ trường của chúng có thể ảnh hưởng lẫn nhau, làm kết quả khác với tính toán lý tưởng.

## **16. So sánh điện trở, tụ điện và cuộn cảm**

Điện trở, tụ điện và cuộn cảm đều là linh kiện thụ động nhưng vai trò của chúng khác nhau.

Điện trở tiêu thụ năng lượng và biến năng lượng điện thành nhiệt. Nó dùng để hạn dòng, chia áp, tạo phân cực và đặt mức tín hiệu.

Tụ điện lưu trữ năng lượng trong điện trường. Nó dùng để lọc nguồn, ghép tín hiệu AC, khử nhiễu, tạo mạch định thời và tham gia mạch cộng hưởng.

Cuộn cảm lưu trữ năng lượng trong từ trường. Nó dùng trong mạch lọc, nguồn xung, mạch cộng hưởng, mạch RF và máy biến áp.

Một cách dễ nhớ là:

**Điện trở cản dòng.Tụ điện chống lại sự thay đổi điện áp.Cuộn cảm chống lại sự thay đổi dòng điện.**

Câu cuối rất quan trọng. Tụ điện không cho điện áp thay đổi đột ngột, còn cuộn cảm không cho dòng điện thay đổi đột ngột.

## **17. Ứng dụng thực tế**

Trong mạch nguồn DC, điện trở có thể dùng để xả tụ hoặc hạn dòng, tụ điện dùng để lọc ripple, còn cuộn cảm dùng trong các bộ lọc hoặc nguồn xung.

Trong mạch âm thanh, tụ điện thường dùng để ghép tín hiệu giữa các tầng khuếch đại, chặn thành phần DC và cho tín hiệu AC đi qua. Điện trở dùng để đặt hệ số khuếch đại hoặc phân cực transistor.

Trong mạch RF hoặc mạch dao động, tụ điện và cuộn cảm có thể kết hợp tạo thành mạch cộng hưởng LC. Mạch này có thể chọn lọc một tần số nhất định, rất quan trọng trong radio, truyền thông và mạch lọc.

Trong mạch số, tụ nhỏ thường được đặt gần chân nguồn của IC để khử nhiễu. Đây gọi là tụ decoupling. Nếu thiếu tụ này, mạch số có thể hoạt động không ổn định do xung dòng gây sụt áp nguồn cục bộ.

## **18. Bài thực hành gợi ý**

Bài thực hành của chương này có thể tập trung vào việc kiểm tra điện trở tương đương của các mạng điện trở nối tiếp và song song.

Sinh viên có thể chuẩn bị một số điện trở khác nhau, ví dụ 100 Ω, 220 Ω, 330 Ω và 1 kΩ. Sau đó thực hiện các bước:

- Đo từng điện trở riêng bằng đồng hồ vạn năng.
- Mắc hai hoặc ba điện trở nối tiếp rồi đo điện trở tương đương.
- Mắc hai hoặc ba điện trở song song rồi đo điện trở tương đương.
- Tính toán lý thuyết bằng công thức.
- So sánh kết quả đo với kết quả tính toán.
- Nhận xét sai số do dung sai linh kiện và sai số thiết bị đo.

Kết quả mong đợi là điện trở nối tiếp có giá trị tương đương lớn hơn từng điện trở riêng lẻ, còn điện trở song song có giá trị tương đương nhỏ hơn điện trở nhỏ nhất trong nhóm.

Với tụ điện và cuộn cảm, sinh viên có thể thực hành tương tự nếu có đồng hồ LCR. Nếu không có, có thể dùng mô phỏng để kiểm tra cách mắc nối tiếp/song song và quan sát ảnh hưởng của chúng trong mạch RC hoặc RL.

## **19. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Điện trở nối tiếp:**R = R1 + R2 + R3 + … + Rn

**Điện trở song song:**1/R = 1/R1 + 1/R2 + 1/R3 + … + 1/Rn

**Điện trở phụ thuộc nhiệt độ:**Rt = R0(1 + αt)

**Điện dung:**C = Q / V

**Tụ bản song song:**C = ε0εrA / d

**Tụ song song:**C = C1 + C2 + C3 + … + Cn

**Tụ nối tiếp:**1/C = 1/C1 + 1/C2 + 1/C3 + … + 1/Cn

**Hằng số thời gian RC:**τ = R × C

**Điện áp trên cuộn cảm:**v = L × di/dt

**Năng lượng trong cuộn cảm:**W = 1/2 × L × I²

**Cuộn cảm nối tiếp:**L = L1 + L2 + L3 + … + Ln

**Cuộn cảm song song:**1/L = 1/L1 + 1/L2 + 1/L3 + … + 1/Ln

## **20. Kết luận**

Chương 4 giới thiệu ba linh kiện thụ động cơ bản nhất trong điện – điện tử: điện trở, tụ điện và cuộn cảm. Đây là những linh kiện tưởng đơn giản nhưng giữ vai trò nền tảng trong hầu hết các mạch điện.

Điện trở dùng để kiểm soát dòng điện và điện áp. Tụ điện dùng để tích trữ điện tích, lọc nguồn, ghép tín hiệu và tạo trễ. Cuộn cảm dùng để tích trữ năng lượng từ trường, chống lại sự thay đổi dòng điện và tạo mạch lọc hoặc cộng hưởng.

Khi học chương này, sinh viên cần nắm chắc cách tính giá trị tương đương khi mắc nối tiếp và song song. Đồng thời, cần hiểu ý nghĩa vật lý của từng linh kiện thay vì chỉ học thuộc công thức. Nếu hiểu rõ điện trở, tụ điện và cuộn cảm, sinh viên sẽ có nền tảng tốt để học mạch DC, mạch AC, nguồn điện, khuếch đại, dao động và các hệ thống điện tử phức tạp hơn.


