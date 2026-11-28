# **CHƯƠNG 8: NGUỒN ĐIỆN VÀ BỘ NGUỒN**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Trong các mạch điện tử, nguồn điện là phần rất quan trọng. Một mạch khuếch đại, mạch logic, cảm biến, vi điều khiển hay op-amp đều cần nguồn cấp ổn định để hoạt động đúng. Nếu nguồn không ổn định, điện áp bị sụt, nhiễu hoặc ripple lớn thì toàn bộ mạch có thể hoạt động sai, đo sai hoặc thậm chí bị hỏng.

Chương 8 trình bày cách tạo ra nguồn DC từ nguồn AC. Sau khi học xong chương này, sinh viên cần hiểu nguyên lý của mạch chỉnh lưu, biết vai trò của tụ lọc và mạch làm phẳng nguồn, hiểu cách ổn định điện áp đầu ra và nhận biết một số mạch nguồn thực tế như nguồn dùng zener, nguồn dùng transistor, nguồn dùng IC ổn áp và nguồn xung.

Nói đơn giản, chương này trả lời câu hỏi: làm thế nào để biến điện áp xoay chiều từ biến áp hoặc điện lưới thành điện áp một chiều ổn định dùng cho mạch điện tử.

## **2. Cấu trúc cơ bản của một bộ nguồn DC**

Một bộ nguồn DC tuyến tính cơ bản thường gồm bốn khối chính:

**Biến áp hạ áp**Biến áp dùng để giảm điện áp AC cao xuống mức thấp hơn, phù hợp với mạch điện tử. Ví dụ, từ điện áp lưới 220 V AC có thể hạ xuống 12 V AC hoặc 9 V AC. Biến áp cũng có thể giúp cách ly mạch điện tử khỏi điện lưới, tăng độ an toàn khi sử dụng.

**Mạch chỉnh lưu**Mạch chỉnh lưu dùng diode để biến đổi điện áp AC thành điện áp DC dạng xung. Sau chỉnh lưu, dòng điện chỉ còn đi theo một chiều, nhưng điện áp vẫn còn nhấp nhô chứ chưa phẳng hoàn toàn.

**Mạch lọc hoặc làm phẳng**Sau chỉnh lưu, điện áp đầu ra vẫn có ripple. Tụ điện lớn, cuộn cảm hoặc mạch R–C/L–C có thể được dùng để làm giảm ripple, giúp điện áp gần với DC hơn.

**Mạch ổn áp**Mạch ổn áp giữ điện áp đầu ra gần như không đổi dù điện áp đầu vào hoặc dòng tải thay đổi. Mạch ổn áp có thể dùng diode zener, transistor nối tiếp, IC ổn áp ba chân hoặc mạch nguồn xung.

Quy trình tổng quát có thể nhớ như sau:

**AC cao áp → biến áp hạ áp → chỉnh lưu → lọc → ổn áp → DC ổn định**

Đây là cấu trúc nền tảng của rất nhiều bộ nguồn tuyến tính.

## **3. Mạch chỉnh lưu là gì?**

Chỉnh lưu là quá trình biến đổi dòng điện xoay chiều AC thành dòng điện một chiều DC. Linh kiện thường dùng để chỉnh lưu là diode bán dẫn. Diode chỉ cho dòng điện đi qua chủ yếu theo một chiều nên rất phù hợp để biến AC thành DC dạng xung.

Trong mạch chỉnh lưu, diode được mắc sao cho chỉ các nửa chu kỳ có chiều phù hợp mới đi qua tải. Có nhiều kiểu chỉnh lưu, trong đó quan trọng nhất là:

- Chỉnh lưu nửa chu kỳ.
- Chỉnh lưu toàn chu kỳ dùng biến áp có điểm giữa.
- Chỉnh lưu cầu dùng bốn diode.

Mỗi kiểu chỉnh lưu có ưu điểm và nhược điểm riêng. Chỉnh lưu nửa chu kỳ đơn giản nhưng hiệu quả thấp. Chỉnh lưu toàn chu kỳ và chỉnh lưu cầu cho điện áp DC tốt hơn, ripple có tần số cao hơn nên dễ lọc hơn.

## **4. Chỉnh lưu nửa chu kỳ**

Mạch chỉnh lưu nửa chu kỳ là mạch chỉnh lưu đơn giản nhất. Nó chỉ dùng một diode nối tiếp với tải. Khi nửa chu kỳ AC làm diode phân cực thuận, diode dẫn và dòng điện chạy qua tải. Khi nửa chu kỳ còn lại làm diode phân cực ngược, diode không dẫn và dòng qua tải gần như bằng 0.

Kết quả là điện áp trên tải chỉ xuất hiện trong một nửa chu kỳ của tín hiệu AC. Vì vậy gọi là chỉnh lưu nửa chu kỳ.

Ưu điểm của mạch này là đơn giản, ít linh kiện, dễ hiểu và dễ lắp. Tuy nhiên, nhược điểm là hiệu suất thấp, điện áp đầu ra không liên tục và ripple lớn. Vì chỉ dùng một nửa năng lượng của tín hiệu AC nên mạch này ít được dùng trong các bộ nguồn yêu cầu chất lượng cao.

Nếu điện áp thứ cấp của biến áp là Vrms, giá trị đỉnh gần đúng là:

**Vpk = 1,414 × Vrms**

Với diode silicon, điện áp đỉnh trên tải xấp xỉ:

**Vout(pk) = Vpk - Vd**

Trong đó Vd thường khoảng 0,6 V đến 0,7 V đối với diode silicon.

Ví dụ, nếu biến áp cho điện áp thứ cấp 5 V RMS, giá trị đỉnh là:

Vpk = 1,414 × 5 = 7,07 V

Nếu trừ sụt áp diode khoảng 0,6 V, điện áp đỉnh trên tải là:

Vout(pk) = 7,07 - 0,6 = 6,47 V

## **5. Tụ lọc và mạch reservoir capacitor**

Sau chỉnh lưu, điện áp đầu ra vẫn là DC dạng xung, chưa phải điện áp phẳng. Để làm phẳng điện áp này, ta thường mắc một tụ điện lớn song song với tải. Tụ này thường gọi là tụ lọc hoặc reservoir capacitor.

Nguyên lý hoạt động như sau: khi điện áp chỉnh lưu tăng lên gần giá trị đỉnh, tụ điện nạp điện. Khi điện áp chỉnh lưu giảm xuống, tụ không xả ngay lập tức mà xả dần qua tải, giúp duy trì điện áp đầu ra trong khoảng giữa hai đỉnh sóng.

Nhờ đó, điện áp trên tải trở nên phẳng hơn. Tuy nhiên, tụ không thể loại bỏ ripple hoàn toàn. Nếu tải tiêu thụ dòng lớn, tụ xả nhanh hơn, ripple sẽ lớn hơn. Nếu tụ có điện dung lớn, tụ xả chậm hơn, ripple sẽ nhỏ hơn.

Có thể nhớ:

**Tụ lọc càng lớn → ripple càng nhỏ.Dòng tải càng lớn → ripple càng lớn.Tần số ripple càng cao → dễ lọc hơn.**

Tụ lọc là linh kiện rất quan trọng trong mạch nguồn. Trong bộ nguồn tuyến tính, tụ điện phân có điện dung lớn thường được dùng sau cầu diode để làm phẳng điện áp.

## **6. Ripple trong nguồn DC**

Ripple là thành phần dao động còn sót lại trên điện áp DC sau chỉnh lưu và lọc. Lý tưởng thì nguồn DC phải là đường thẳng ổn định, nhưng thực tế sau chỉnh lưu luôn còn gợn sóng nhỏ.

Ripple quá lớn có thể gây nhiều vấn đề. Trong mạch khuếch đại âm thanh, ripple có thể tạo tiếng ù. Trong mạch số, ripple có thể gây reset, lỗi logic hoặc hoạt động không ổn định. Trong mạch đo lường, ripple làm kết quả đo bị nhiễu.

Tần số ripple phụ thuộc vào kiểu chỉnh lưu. Với chỉnh lưu nửa chu kỳ, tần số ripple bằng tần số nguồn AC. Nếu nguồn là 50 Hz thì ripple cũng là 50 Hz.

Với chỉnh lưu toàn chu kỳ hoặc chỉnh lưu cầu, cả hai nửa chu kỳ đều được sử dụng, nên tần số ripple gấp đôi tần số nguồn. Nếu nguồn là 50 Hz thì ripple là 100 Hz. Vì ripple có tần số cao hơn nên dễ lọc hơn so với chỉnh lưu nửa chu kỳ.

## **7. Mạch lọc R–C và L–C**

Ngoài tụ lọc song song với tải, một số mạch nguồn còn dùng các bộ lọc bổ sung để giảm ripple mạnh hơn.

Mạch lọc R–C gồm một điện trở nối tiếp và một tụ điện mắc song song với đầu ra. Tụ có điện kháng nhỏ đối với ripple, nên thành phần ripple dễ đi xuống mass qua tụ. Điện trở nối tiếp kết hợp với tụ tạo thành mạch lọc thông thấp, cho DC đi qua nhưng làm suy giảm thành phần AC ripple.

Nhược điểm của mạch R–C là điện trở nối tiếp gây sụt áp và tổn hao công suất, đặc biệt khi dòng tải lớn. Vì vậy, mạch R–C thường phù hợp với tải nhỏ hoặc các tầng tín hiệu tiêu thụ ít dòng.

Mạch lọc L–C dùng cuộn cảm nối tiếp và tụ điện song song với tải. Ở tần số ripple, cuộn cảm có điện kháng lớn nên cản ripple, còn tụ điện có điện kháng nhỏ nên đưa ripple xuống mass. Kết hợp này giúp làm giảm ripple hiệu quả hơn mà ít gây sụt áp DC hơn so với dùng điện trở.

Tuy nhiên, cuộn cảm thường lớn, nặng và đắt hơn điện trở. Vì vậy, mạch L–C thường dùng trong các nguồn yêu cầu lọc tốt hoặc dòng tải lớn.

## **8. Chỉnh lưu toàn chu kỳ dùng biến áp có điểm giữa**

Chỉnh lưu toàn chu kỳ dùng biến áp có điểm giữa cần hai diode và một cuộn thứ cấp biến áp có điểm giữa. Trong nửa chu kỳ thứ nhất, một diode dẫn. Trong nửa chu kỳ thứ hai, diode còn lại dẫn. Dòng điện qua tải luôn theo cùng một chiều.

Ưu điểm của chỉnh lưu toàn chu kỳ là sử dụng cả hai nửa chu kỳ của điện áp AC, nên hiệu quả tốt hơn chỉnh lưu nửa chu kỳ. Tần số ripple cũng gấp đôi tần số nguồn, giúp lọc dễ hơn.

Nhược điểm là cần biến áp có điểm giữa. Ngoài ra, mỗi nửa cuộn thứ cấp chỉ làm việc trong một nửa chu kỳ nên việc sử dụng cuộn dây chưa tối ưu bằng chỉnh lưu cầu trong nhiều ứng dụng.

Mạch này vẫn rất hữu ích để học nguyên lý chỉnh lưu toàn chu kỳ và từng được dùng nhiều trong các bộ nguồn tuyến tính truyền thống.

## **9. Chỉnh lưu cầu**

Chỉnh lưu cầu là kiểu chỉnh lưu rất phổ biến. Mạch dùng bốn diode mắc thành cầu. Trong nửa chu kỳ dương, hai diode dẫn và hai diode còn lại khóa. Trong nửa chu kỳ âm, cặp diode còn lại dẫn. Nhờ cách mắc này, dòng điện qua tải luôn có cùng chiều.

Ưu điểm của chỉnh lưu cầu là không cần biến áp có điểm giữa và sử dụng được toàn bộ cuộn thứ cấp trong cả hai nửa chu kỳ. Đây là lý do chỉnh lưu cầu được dùng rất nhiều trong các bộ nguồn AC–DC.

Nhược điểm là trong mỗi nửa chu kỳ, dòng điện đi qua hai diode, nên điện áp bị sụt qua hai diode. Với diode silicon, tổng sụt áp khoảng:

**2Vd ≈ 1,2 V đến 1,4 V**

Vì vậy, điện áp đỉnh sau chỉnh lưu cầu xấp xỉ:

**Vout(pk) = Vpk - 2Vd**

Nếu điện áp thứ cấp thấp, sụt áp qua hai diode là yếu tố cần quan tâm. Ví dụ với nguồn 5 V hoặc 6 V AC, mất khoảng 1,2 V trên diode là khá đáng kể. Trong các mạch cần hiệu suất cao, có thể dùng diode Schottky hoặc chỉnh lưu đồng bộ để giảm tổn hao.

## **10. Mạch ổn áp**

Sau khi chỉnh lưu và lọc, điện áp DC vẫn có thể thay đổi do điện áp lưới dao động, tải thay đổi hoặc ripple còn sót lại. Mạch ổn áp dùng để giữ điện áp đầu ra gần như không đổi.

Một bộ ổn áp tốt cần đáp ứng hai yêu cầu:

**Ổn định theo điện áp vào:** khi điện áp đầu vào thay đổi, điện áp đầu ra vẫn gần như không đổi.

**Ổn định theo tải:** khi dòng tải thay đổi, điện áp đầu ra vẫn không bị sụt quá nhiều.

Có nhiều cách ổn áp. Các cách phổ biến gồm:

- Ổn áp dùng diode zener.
- Ổn áp dùng transistor nối tiếp.
- Ổn áp dùng IC ba chân như 7805, 7812.
- Ổn áp dùng mạch nguồn xung.

Mỗi loại có ưu điểm riêng. Zener đơn giản nhưng chỉ phù hợp với tải nhỏ. Transistor nối tiếp cho dòng lớn hơn. IC ổn áp dễ dùng và ổn định tốt. Nguồn xung có hiệu suất cao hơn nhưng phức tạp hơn.

## **11. Ổn áp zener**

Mạch ổn áp zener là mạch ổn áp đơn giản. Zener diode được mắc phân cực ngược song song với tải. Một điện trở nối tiếp được dùng để hạn dòng từ nguồn vào.

Khi điện áp đầu vào đủ lớn, zener làm việc trong vùng đánh thủng ngược và giữ điện áp trên tải xấp xỉ bằng điện áp zener.

Công thức dòng qua điện trở nối tiếp là:

**Is = (Vin - Vz) / Rs**

Dòng tải là:

**IL = Vz / RL**

Dòng qua zener là:

**Iz = Is - IL**

Cần đảm bảo dòng zener đủ lớn để diode duy trì vùng ổn áp, nhưng không vượt quá công suất cho phép. Công suất zener là:

**Pz = Vz × Iz**

Ví dụ, nếu dùng zener 5 V công suất cực đại 500 mW, dòng zener cực đại xấp xỉ:

Iz(max) = 0,5 / 5 = 0,1 A = 100 mA

Trong thực tế, cần chọn điện trở sao cho zener không bị quá dòng khi tải nhẹ hoặc không tải, đồng thời vẫn đủ dòng khi tải nặng.

Ổn áp zener phù hợp với các mạch dòng nhỏ, mạch tạo điện áp tham chiếu và mạch bảo vệ quá áp đơn giản.

## **12. Ổn áp dùng transistor**

Để cấp dòng lớn hơn, có thể dùng transistor làm phần tử nối tiếp trong mạch ổn áp. Trong mạch này, zener có thể tạo điện áp tham chiếu, còn transistor chịu phần lớn dòng tải.

Transistor hoạt động như một phần tử điều chỉnh dòng. Khi điện áp đầu ra có xu hướng giảm, transistor dẫn mạnh hơn để cấp thêm dòng cho tải. Khi điện áp đầu ra có xu hướng tăng, transistor dẫn yếu hơn để kéo điện áp về mức ổn định.

Ưu điểm của mạch ổn áp transistor là cấp được dòng lớn hơn so với zener đơn thuần. Tuy nhiên, transistor sẽ tiêu tán công suất dưới dạng nhiệt. Công suất tiêu tán gần đúng là:

**P = (Vin - Vout) × Iout**

Nếu Vin cao hơn Vout nhiều và dòng tải lớn, transistor sẽ rất nóng. Khi đó cần dùng tản nhiệt.

Mạch ổn áp transistor là bước trung gian quan trọng trước khi học các bộ ổn áp tích hợp và các mạch nguồn tuyến tính thực tế.

## **13. IC ổn áp ba chân**

IC ổn áp ba chân là giải pháp rất phổ biến để tạo nguồn DC ổn định. Ví dụ quen thuộc là họ 78xx cho điện áp dương cố định như 7805, 7809, 7812 và họ 79xx cho điện áp âm.

Một IC 7805 có ba chân: input, ground và output. Khi điện áp đầu vào đủ cao, IC cho đầu ra ổn định 5 V. Tương tự, 7812 cho đầu ra 12 V.

Ưu điểm của IC ổn áp là dễ dùng, ít linh kiện ngoài, có khả năng bảo vệ quá nhiệt và quá dòng trong nhiều loại IC. Thường chỉ cần thêm tụ điện ở đầu vào và đầu ra để ổn định và giảm nhiễu.

Tuy nhiên, IC ổn áp tuyến tính cũng tiêu tán công suất dưới dạng nhiệt giống transistor nối tiếp. Công suất mất mát là:

**P = (Vin - Vout) × Iout**

Ví dụ, nếu dùng 7805 với Vin = 12 V, Vout = 5 V và dòng tải 0,5 A:

P = (12 - 5) × 0,5 = 3,5 W

Công suất 3,5 W là khá lớn, IC có thể nóng và cần tản nhiệt. Vì vậy, với dòng tải lớn hoặc chênh lệch điện áp lớn, nguồn xung thường hiệu quả hơn.

## **14. Điện trở đầu ra và độ ổn áp**

Một bộ nguồn lý tưởng có điện áp đầu ra không đổi dù dòng tải thay đổi. Tuy nhiên, bộ nguồn thực tế luôn có điện trở đầu ra nhất định. Khi dòng tải tăng, điện áp đầu ra có thể giảm.

Điện trở đầu ra có thể được xác định gần đúng bằng:

**Rout = ΔVout / ΔIout**

Trong đó ΔVout là sự thay đổi điện áp đầu ra khi dòng tải thay đổi ΔIout.

Điện trở đầu ra càng nhỏ thì bộ nguồn càng tốt, vì điện áp đầu ra ít bị thay đổi khi tải thay đổi.

Độ ổn áp của nguồn thường dùng để đánh giá khả năng giữ điện áp đầu ra. Một cách biểu diễn phổ biến là:

**Voltage regulation = (Vno-load - Vfull-load) / Vfull-load × 100%**

Trong đó:

Vno-load là điện áp khi không tải.Vfull-load là điện áp khi tải đầy.

Độ ổn áp càng nhỏ thì bộ nguồn càng ổn định. Ví dụ, nếu điện áp không tải là 5,1 V và điện áp đầy tải là 5,0 V, độ thay đổi là nhỏ. Nếu không tải 6 V nhưng đầy tải còn 4,8 V thì nguồn ổn áp kém.

## **15. Mạch nguồn thực tế**

Trong thực tế, một bộ nguồn DC đơn giản có thể gồm biến áp, cầu diode, tụ lọc và mạch ổn áp zener. Đây là mạch dễ hiểu, phù hợp để học nguyên lý nhưng chỉ cấp được dòng nhỏ.

Một mạch tốt hơn có thể dùng transistor nối tiếp để tăng khả năng cấp dòng. Zener tạo điện áp chuẩn, transistor cấp dòng cho tải. Mạch này phù hợp với tải trung bình nhưng cần chú ý tản nhiệt.

Nguồn điều chỉnh được có thể dùng biến trở hoặc mạch tham chiếu để thay đổi điện áp đầu ra. Loại này thường gặp trong bộ nguồn phòng thí nghiệm, cho phép người dùng chọn điện áp mong muốn.

Nguồn dùng IC ổn áp ba chân như 7805 hoặc 7812 rất phổ biến trong mạch điện tử cơ bản. Nó dễ lắp, ổn định và phù hợp với nhiều ứng dụng nhỏ.

Khi thiết kế nguồn thực tế, cần quan tâm đến:

- Điện áp đầu vào.
- Điện áp đầu ra.
- Dòng tải cực đại.
- Ripple cho phép.
- Công suất tiêu tán.
- Tản nhiệt.
- Bảo vệ quá dòng, quá áp, ngược cực.
- An toàn cách ly nếu liên quan đến điện lưới.

## **16. Mạch nhân áp**

Mạch nhân áp dùng diode và tụ điện để tạo ra điện áp DC cao hơn điện áp đỉnh ban đầu. Các dạng cơ bản gồm mạch nhân đôi điện áp và mạch nhân ba điện áp.

Trong mạch nhân đôi điện áp, các tụ điện được nạp ở các nửa chu kỳ khác nhau của tín hiệu AC, sau đó điện áp trên các tụ được cộng lại để tạo điện áp đầu ra cao hơn. Tương tự, mạch nhân ba hoặc nhân nhiều lần có thể tạo ra điện áp cao hơn nữa.

Mạch nhân áp thường dùng khi cần điện áp cao nhưng dòng tải nhỏ. Ví dụ, trong một số mạch đo, mạch phân cực, mạch cao áp công suất thấp hoặc thiết bị đặc biệt.

Nhược điểm của mạch nhân áp là khả năng cấp dòng kém, điện áp sụt nhiều khi tải tăng và ripple có thể lớn. Vì vậy, nó không phù hợp với tải công suất lớn.

## **17. Nguồn xung**

Nguồn xung, hay switched-mode power supply, là loại bộ nguồn hoạt động bằng cách đóng cắt transistor ở tần số cao. Thay vì tiêu tán phần điện áp dư dưới dạng nhiệt như nguồn tuyến tính, nguồn xung điều khiển năng lượng truyền đến tải theo từng xung.

Nguồn xung có thể dùng để hạ áp, tăng áp hoặc đảo cực điện áp. Một ví dụ phổ biến là bộ chuyển đổi buck, dùng để giảm điện áp DC từ mức cao xuống mức thấp với hiệu suất cao.

Nguyên lý cơ bản của nguồn xung gồm:

- Transistor đóng cắt nhanh.
- Cuộn cảm và tụ điện tích trữ, truyền và làm phẳng năng lượng.
- Diode hoặc transistor đồng bộ tạo đường dòng điện khi khóa chuyển mạch tắt.
- Mạch hồi tiếp đo điện áp đầu ra.
- Bộ điều khiển thay đổi độ rộng xung để giữ điện áp ổn định.

Ưu điểm lớn nhất của nguồn xung là hiệu suất cao. Vì transistor chủ yếu làm việc ở trạng thái đóng hoặc ngắt, tổn hao thấp hơn nhiều so với nguồn tuyến tính. Nguồn xung cũng nhỏ gọn hơn do dùng tần số cao nên biến áp hoặc cuộn cảm có thể nhỏ hơn.

Nhược điểm là mạch phức tạp hơn, có nhiễu chuyển mạch, cần thiết kế layout cẩn thận và có thể gây nhiễu điện từ nếu không lọc tốt.

Ngày nay, nguồn xung được dùng rất rộng rãi trong sạc điện thoại, laptop, TV, máy tính, thiết bị viễn thông, nguồn LED và các hệ thống công nghiệp.

## **18. So sánh nguồn tuyến tính và nguồn xung**

Nguồn tuyến tính có cấu trúc đơn giản, ít nhiễu, dễ thiết kế và phù hợp với mạch analog nhạy cảm. Tuy nhiên, hiệu suất thấp nếu chênh lệch giữa Vin và Vout lớn, đồng thời có thể cần tản nhiệt lớn.

Nguồn xung có hiệu suất cao, kích thước nhỏ, phù hợp với dòng tải lớn và thiết bị hiện đại. Tuy nhiên, nó phức tạp hơn, có nhiễu cao tần và yêu cầu thiết kế cẩn thận hơn.

Có thể nhớ ngắn gọn:

**Nguồn tuyến tính:** đơn giản, ít nhiễu, nhưng nóng và hiệu suất thấp.**Nguồn xung:** hiệu suất cao, nhỏ gọn, nhưng phức tạp và có nhiễu chuyển mạch.

Trong thực tế, nhiều hệ thống kết hợp cả hai. Ví dụ, dùng nguồn xung để hạ áp chính, sau đó dùng ổn áp tuyến tính để tạo nguồn sạch cho mạch analog hoặc ADC.

## **19. Bài thực hành gợi ý**

Bài thực hành của chương này là khảo sát hoạt động của mạch ổn áp đơn giản dùng zener và mạch ổn áp transistor.

Với mạch ổn áp zener, sinh viên có thể thực hiện các bước:

- Lắp mạch gồm nguồn DC, điện trở nối tiếp, zener diode và tải.
- Đo điện áp đầu ra khi chưa mắc tải.
- Mắc các tải khác nhau và đo lại điện áp đầu ra.
- Ghi dòng tải và điện áp đầu ra vào bảng.
- Nhận xét khi tải tăng thì điện áp đầu ra thay đổi như thế nào.
- Tính gần đúng điện trở đầu ra từ độ dốc của đồ thị Vout theo Iout.

Với mạch ổn áp transistor, sinh viên thực hiện tương tự để so sánh với mạch zener đơn giản. Kết quả mong đợi là mạch transistor có khả năng cấp dòng tốt hơn và điện áp đầu ra ổn định hơn trong một dải tải nhất định.

Sau bài thực hành, sinh viên cần trả lời được các câu hỏi:

- Vì sao phải dùng điện trở nối tiếp với zener?
- Khi tải tăng, dòng qua zener thay đổi như thế nào?
- Vì sao transistor giúp tăng khả năng cấp dòng?
- Bộ nguồn nào có điện trở đầu ra nhỏ hơn?
- Vì sao tụ lọc giúp giảm ripple?

## **20. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Giá trị đỉnh từ giá trị RMS:**Vpk = 1,414 × Vrms

**Chỉnh lưu nửa chu kỳ:**Vout(pk) ≈ Vpk - Vd

**Chỉnh lưu cầu:**Vout(pk) ≈ Vpk - 2Vd

**Dòng qua điện trở nối tiếp zener:**Is = (Vin - Vz) / Rs

**Dòng tải:**IL = Vz / RL

**Dòng zener:**Iz = Is - IL

**Công suất zener:**Pz = Vz × Iz

**Công suất tiêu tán trên transistor hoặc IC ổn áp tuyến tính:**P = (Vin - Vout) × Iout

**Điện trở đầu ra của nguồn:**Rout = ΔVout / ΔIout

**Độ ổn áp:**Voltage regulation = (Vno-load - Vfull-load) / Vfull-load × 100%

**Tần số ripple:**Chỉnh lưu nửa chu kỳ: fripple = fnguồnChỉnh lưu toàn chu kỳ hoặc cầu: fripple = 2fnguồn

## **21. Kết luận**

Chương 8 trình bày nguyên lý tạo nguồn DC từ nguồn AC. Một bộ nguồn tuyến tính cơ bản thường gồm biến áp hạ áp, mạch chỉnh lưu, tụ lọc và mạch ổn áp. Mạch chỉnh lưu dùng diode để biến AC thành DC dạng xung. Tụ lọc giúp làm phẳng điện áp và giảm ripple. Mạch ổn áp giữ điện áp đầu ra ổn định khi điện áp vào hoặc tải thay đổi.

Chỉnh lưu nửa chu kỳ đơn giản nhưng ripple lớn và hiệu suất thấp. Chỉnh lưu toàn chu kỳ và chỉnh lưu cầu sử dụng cả hai nửa chu kỳ nên cho điện áp tốt hơn và dễ lọc hơn. Trong thực tế, chỉnh lưu cầu kết hợp với tụ lọc là cấu trúc rất phổ biến.

Mạch ổn áp có thể dùng zener, transistor, IC ổn áp hoặc nguồn xung. Zener đơn giản nhưng chỉ phù hợp tải nhỏ. Transistor và IC ổn áp cấp dòng tốt hơn nhưng có tổn hao nhiệt. Nguồn xung hiệu suất cao và nhỏ gọn hơn, nhưng thiết kế phức tạp và có nhiễu chuyển mạch.

Khi học chương này, sinh viên cần nắm được dòng năng lượng đi qua từng khối của bộ nguồn: từ AC qua biến áp, qua diode chỉnh lưu, qua tụ lọc, qua mạch ổn áp rồi đến tải. Nếu hiểu rõ từng khối, sinh viên sẽ dễ dàng phân tích, thiết kế và sửa lỗi các mạch nguồn trong thực tế.


