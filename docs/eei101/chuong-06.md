# **CHƯƠNG 6: ĐIỆN ÁP VÀ DÒNG ĐIỆN XOAY CHIỀU**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Ở các chương trước, sinh viên đã học về điện áp, dòng điện, điện trở, tụ điện, cuộn cảm và các mạch một chiều. Tuy nhiên, trong thực tế, rất nhiều hệ thống điện – điện tử làm việc với tín hiệu thay đổi theo thời gian. Ví dụ: điện lưới, tín hiệu âm thanh, tín hiệu radio, tín hiệu clock, tín hiệu truyền thông và tín hiệu cảm biến đều có thể xem là tín hiệu xoay chiều hoặc tín hiệu biến thiên.

Chương 6 tập trung vào điện áp và dòng điện xoay chiều, thường gọi là AC. Sau khi học xong chương này, sinh viên cần phân biệt được AC và DC, hiểu các dạng sóng điện cơ bản, biết khái niệm tần số, chu kỳ, giá trị đỉnh, đỉnh-đỉnh, trung bình và hiệu dụng RMS. Ngoài ra, chương này còn giới thiệu điện kháng của tụ điện và cuộn cảm, trở kháng, hệ số công suất, cộng hưởng trong mạch L–C và L–C–R, hệ số phẩm chất Q và nguyên lý cơ bản của máy biến áp.

Đây là chương nền tảng để học các nội dung sau như mạch lọc, mạch nguồn, mạch khuếch đại, mạch dao động và truyền thông tín hiệu.

## **2. Dòng điện một chiều và dòng điện xoay chiều**

Dòng điện một chiều, hay DC, là dòng điện có chiều không đổi theo thời gian. Ví dụ quen thuộc là dòng điện từ pin hoặc acquy. Trong mạch DC lý tưởng, cực dương và cực âm của nguồn không đổi, vì vậy dòng điện quy ước luôn đi theo một chiều cố định.

Ngược lại, dòng điện xoay chiều, hay AC, là dòng điện có chiều thay đổi liên tục theo thời gian. Điện áp tạo ra dòng AC cũng thay đổi cực tính, lúc dương, lúc âm. Điện lưới dân dụng là ví dụ phổ biến nhất của AC.

Một tín hiệu AC không nhất thiết phải là sóng sin hoàn hảo. Nó có thể là sóng vuông, sóng tam giác, sóng răng cưa, xung hoặc dạng bất kỳ thay đổi theo thời gian. Tuy nhiên, sóng sin là dạng cơ bản nhất và thường được dùng để phân tích mạch AC vì nhiều tín hiệu phức tạp có thể được phân tích thành tổng các sóng sin.

Có thể hiểu đơn giản:

**DC:** dòng điện chạy một chiều ổn định.**AC:** dòng điện đổi chiều hoặc biến thiên theo thời gian.

## **3. Các dạng sóng điện thường gặp**

Dạng sóng là đồ thị mô tả sự thay đổi của điện áp hoặc dòng điện theo thời gian. Trong điện tử, một số dạng sóng thường gặp gồm:

Sóng sin là dạng sóng mượt, tuần hoàn và rất quan trọng trong mạch AC. Điện lưới và nhiều tín hiệu truyền thông có thể được biểu diễn bằng sóng sin.

Sóng vuông là dạng sóng chuyển đổi nhanh giữa hai mức điện áp, thường dùng trong mạch số, xung clock và điều khiển PWM.

Sóng tam giác có điện áp tăng tuyến tính rồi giảm tuyến tính, thường gặp trong mạch tạo sóng và điều chế.

Sóng răng cưa có điện áp tăng hoặc giảm tuyến tính rồi nhảy đột ngột về mức ban đầu, thường dùng trong mạch quét hoặc tạo dạng sóng.

Xung là tín hiệu tồn tại trong một khoảng thời gian ngắn, thường dùng để kích hoạt, đồng bộ hoặc truyền dữ liệu.

Việc nhận biết dạng sóng rất quan trọng khi dùng dao động ký. Nếu chỉ dùng đồng hồ đo thông thường, ta có thể chỉ thấy một giá trị điện áp, nhưng không biết tín hiệu thực sự có dạng như thế nào.

## **4. Tần số và chu kỳ**

Tần số là số chu kỳ của tín hiệu lặp lại trong một giây. Đơn vị của tần số là hertz, ký hiệu Hz. Nếu một tín hiệu có tần số 400 Hz, nghĩa là trong một giây tín hiệu lặp lại 400 chu kỳ.

Chu kỳ là thời gian để tín hiệu hoàn thành một vòng lặp đầy đủ. Ký hiệu thường dùng là T. Mối quan hệ giữa tần số và chu kỳ là:

**f = 1 / T**

và:

**T = 1 / f**

Trong đó f là tần số, đơn vị Hz; T là chu kỳ, đơn vị giây.

Ví dụ, nếu một tín hiệu có tần số 50 Hz thì chu kỳ của nó là:

T = 1 / 50 = 0,02 s = 20 ms

Điện lưới ở nhiều quốc gia có tần số 50 Hz, nghĩa là điện áp xoay chiều hoàn thành một chu kỳ trong 20 ms.

Nếu một tín hiệu có chu kỳ 2,5 ms, tần số của nó là:

f = 1 / 0,0025 = 400 Hz

Khi đo bằng dao động ký, ta thường đo chu kỳ trên trục thời gian trước, sau đó tính tần số.

## **5. Biểu thức của sóng sin**

Một điện áp xoay chiều hình sin có thể được biểu diễn bằng công thức:

**v = Vmax sin(2πft)**

Trong đó:

v là điện áp tức thời tại thời điểm t.Vmax là điện áp cực đại, hay giá trị đỉnh.f là tần số của tín hiệu.t là thời gian.2πf là tần số góc, thường ký hiệu là ω.

Công thức trên cho thấy điện áp không cố định mà thay đổi theo thời gian. Tại một số thời điểm, điện áp bằng 0. Tại một số thời điểm khác, điện áp đạt giá trị dương cực đại hoặc âm cực đại.

Ví dụ, nếu sóng sin có Vmax = 20 V và f = 50 Hz, ta có thể tính điện áp tức thời tại từng thời điểm bằng cách thay t vào công thức. Khi t thay đổi, giá trị sin thay đổi, làm điện áp thay đổi theo dạng sóng sin.

## **6. Giá trị đỉnh, đỉnh-đỉnh, trung bình và RMS**

Khi học AC, sinh viên cần phân biệt nhiều loại giá trị điện áp hoặc dòng điện khác nhau.

Giá trị đỉnh, hay peak value, là giá trị lớn nhất mà tín hiệu đạt được so với mức 0. Với sóng sin đối xứng, tín hiệu có đỉnh dương và đỉnh âm.

Giá trị đỉnh-đỉnh, hay peak-to-peak, là khoảng chênh lệch giữa đỉnh dương lớn nhất và đỉnh âm nhỏ nhất. Với sóng sin đối xứng:

**Vp-p = 2Vmax**

Ví dụ, nếu sóng sin có giá trị đỉnh là 10 V, thì giá trị đỉnh-đỉnh là 20 V.

Giá trị trung bình là giá trị trung bình của tín hiệu trong một khoảng thời gian. Với sóng sin đối xứng trong một chu kỳ đầy đủ, giá trị trung bình bằng 0 vì nửa chu kỳ dương và nửa chu kỳ âm triệt tiêu nhau. Tuy nhiên, nếu xét sóng đã chỉnh lưu, giá trị trung bình không còn bằng 0.

Giá trị hiệu dụng, hay RMS, là giá trị quan trọng nhất trong mạch AC. RMS cho biết giá trị DC tương đương tạo ra cùng mức công suất nhiệt trên một điện trở. Với sóng sin:

**Vrms = Vmax / √2**

Hay gần đúng:

**Vrms = 0,707Vmax**

Ngược lại:

**Vmax = 1,414Vrms**

Ví dụ, điện lưới 220 V thường là giá trị RMS, không phải giá trị đỉnh. Giá trị đỉnh của điện lưới 220 V là:

Vmax = 1,414 × 220 ≈ 311 V

Điều này rất quan trọng khi thiết kế mạch nguồn vì tụ lọc sau chỉnh lưu có thể nạp gần tới giá trị đỉnh, không phải giá trị RMS.

## **7. Điện kháng**

Trong mạch DC, điện trở là đại lượng cản trở dòng điện. Trong mạch AC, tụ điện và cuộn cảm cũng cản trở dòng điện, nhưng sự cản trở này phụ thuộc vào tần số. Đại lượng đó gọi là điện kháng, ký hiệu X, đơn vị là ohm.

Điện kháng khác điện trở ở điểm: điện trở lý tưởng không phụ thuộc tần số, còn điện kháng thay đổi khi tần số thay đổi.

Có hai loại điện kháng quan trọng:

**Điện kháng dung:** do tụ điện tạo ra.**Điện kháng cảm:** do cuộn cảm tạo ra.

Điện kháng là khái niệm trung tâm khi phân tích mạch AC, mạch lọc, mạch cộng hưởng và mạch nguồn.

## **8. Điện kháng dung**

Tụ điện có khả năng cho tín hiệu AC đi qua tốt hơn ở tần số cao và cản tín hiệu mạnh hơn ở tần số thấp. Điện kháng của tụ điện được gọi là điện kháng dung, ký hiệu Xc.

Công thức:

**Xc = 1 / (2πfC)**

Trong đó:

Xc là điện kháng dung, đơn vị Ω.f là tần số, đơn vị Hz.C là điện dung, đơn vị F.

Từ công thức có thể thấy: khi tần số tăng, Xc giảm. Khi điện dung tăng, Xc cũng giảm. Nghĩa là tụ điện lớn hoặc tín hiệu tần số cao sẽ dễ đi qua tụ hơn.

Ở tần số rất thấp hoặc DC, f gần bằng 0 nên Xc rất lớn. Vì vậy, tụ điện chặn dòng DC trong trạng thái ổn định. Ở tần số cao, Xc nhỏ nên tụ có thể dẫn tín hiệu AC tốt hơn.

Đây là lý do tụ điện thường dùng để ghép tín hiệu AC giữa các tầng khuếch đại, đồng thời chặn thành phần DC. Tụ cũng được dùng để lọc nhiễu cao tần xuống mass trong mạch nguồn.

Trong mạch tụ thuần, dòng điện sớm pha hơn điện áp 90°. Câu dễ nhớ là:

**Trong tụ điện, dòng điện sớm pha điện áp.**

## **9. Điện kháng cảm**

Cuộn cảm có tính chất ngược lại với tụ điện. Cuộn cảm cho dòng DC đi qua dễ dàng hơn, nhưng cản tín hiệu AC, đặc biệt là tín hiệu tần số cao. Điện kháng của cuộn cảm gọi là điện kháng cảm, ký hiệu XL.

Công thức:

**XL = 2πfL**

Trong đó:

XL là điện kháng cảm, đơn vị Ω.f là tần số, đơn vị Hz.L là điện cảm, đơn vị H.

Từ công thức có thể thấy: khi tần số tăng, XL tăng. Khi điện cảm tăng, XL cũng tăng. Nghĩa là cuộn cảm cản mạnh hơn đối với tín hiệu tần số cao.

Ở DC, f = 0 nên XL = 0. Vì vậy, cuộn cảm lý tưởng gần như là dây dẫn đối với dòng DC ở trạng thái ổn định. Nhưng với tín hiệu thay đổi nhanh, cuộn cảm tạo ra điện áp cảm ứng chống lại sự thay đổi dòng điện.

Trong mạch cuộn cảm thuần, điện áp sớm pha hơn dòng điện 90°. Câu dễ nhớ là:

**Trong cuộn cảm, dòng điện trễ pha so với điện áp.**

## **10. Trở kháng**

Trong mạch AC, khi mạch có điện trở, tụ điện và cuộn cảm, sự cản trở tổng hợp đối với dòng điện được gọi là trở kháng, ký hiệu Z. Đơn vị của trở kháng cũng là ohm.

Trở kháng bao gồm cả thành phần điện trở R và thành phần điện kháng X. Với mạch R và X mắc nối tiếp, độ lớn trở kháng thường được tính bằng:

**Z = √(R² + X²)**

Nếu mạch có cả cuộn cảm và tụ điện, điện kháng tổng có thể viết là:

**X = XL - Xc**

Khi XL lớn hơn Xc, mạch có tính cảm. Khi Xc lớn hơn XL, mạch có tính dung. Khi XL bằng Xc, điện kháng tổng bằng 0 và mạch rơi vào trạng thái cộng hưởng.

Trở kháng rất quan trọng vì nó quyết định dòng điện trong mạch AC:

**I = V / Z**

Công thức này giống định luật Ohm nhưng dùng Z thay cho R. Vì vậy, có thể xem trở kháng là “điện trở tổng quát” của mạch AC.

## **11. Hệ số công suất**

Trong mạch DC, công suất thường tính bằng:

**P = V × I**

Nhưng trong mạch AC có tụ điện hoặc cuộn cảm, điện áp và dòng điện có thể lệch pha nhau. Khi đó, không phải toàn bộ tích V × I đều chuyển thành công suất thực tiêu thụ. Vì vậy, cần dùng khái niệm hệ số công suất.

Hệ số công suất, hay power factor, được định nghĩa là cos của góc lệch pha giữa điện áp và dòng điện:

**Power factor = cosφ**

Công suất thực trong mạch AC là:

**P = Vrms × Irms × cosφ**

Trong đó:

P là công suất thực, đơn vị W.Vrms là điện áp hiệu dụng.Irms là dòng điện hiệu dụng.cosφ là hệ số công suất.

Nếu mạch thuần trở, điện áp và dòng điện cùng pha, φ = 0 nên cosφ = 1. Khi đó công suất thực đạt giá trị lớn nhất:

**P = Vrms × Irms**

Nếu mạch có tính cảm hoặc tính dung mạnh, điện áp và dòng điện lệch pha nhiều hơn, hệ số công suất nhỏ hơn. Khi hệ số công suất thấp, dòng điện trong mạch có thể lớn nhưng công suất thực sử dụng lại không cao. Điều này gây tổn hao trên dây dẫn và làm giảm hiệu quả hệ thống điện.

Trong thực tế công nghiệp, người ta thường cải thiện hệ số công suất bằng cách dùng tụ bù cho tải cảm như động cơ.

## **12. Mạch L–C**

Mạch L–C gồm một cuộn cảm và một tụ điện. Đây là mạch có khả năng trao đổi năng lượng giữa điện trường của tụ và từ trường của cuộn cảm.

Khi tụ điện được nạp rồi nối với cuộn cảm, tụ bắt đầu xả qua cuộn cảm. Dòng điện tạo ra từ trường trong cuộn cảm. Sau đó, năng lượng trong cuộn cảm lại nạp ngược về tụ. Quá trình này có thể tạo ra dao động điện.

Mạch L–C là nền tảng của mạch cộng hưởng, mạch chọn tần số, mạch dao động và mạch RF. Trong lý tưởng, nếu không có tổn hao, năng lượng sẽ dao động qua lại mãi giữa tụ và cuộn cảm. Trong thực tế, điện trở và tổn hao làm dao động giảm dần nếu không có nguồn bù năng lượng.

Tần số cộng hưởng của mạch L–C được tính bằng:

**f0 = 1 / (2π√LC)**

Trong đó:

f0 là tần số cộng hưởng.L là điện cảm.C là điện dung.

Công thức này cho thấy nếu L hoặc C tăng thì tần số cộng hưởng giảm. Nếu L hoặc C giảm thì tần số cộng hưởng tăng.

## **13. Mạch L–C–R và hiện tượng cộng hưởng**

Mạch L–C–R gồm điện trở, cuộn cảm và tụ điện. Điện trở đại diện cho tổn hao năng lượng trong mạch. Mạch L–C–R có thể mắc nối tiếp hoặc song song.

Trong mạch L–C–R nối tiếp, tại tần số cộng hưởng, điện kháng cảm và điện kháng dung triệt tiêu nhau:

**XL = Xc**

Khi đó, điện kháng tổng bằng 0 và trở kháng của mạch chỉ còn gần bằng R. Vì trở kháng nhỏ nhất nên dòng điện đạt cực đại. Mạch nối tiếp cộng hưởng thường được gọi là mạch chọn hoặc mạch acceptor vì nó cho dòng lớn tại tần số cộng hưởng.

Trong mạch L–C–R song song, tại tần số cộng hưởng, trở kháng của mạch đạt giá trị rất lớn. Dòng lấy từ nguồn có thể nhỏ nhất. Mạch song song cộng hưởng thường được gọi là mạch rejector vì nó có thể chặn hoặc suy giảm mạnh tín hiệu tại tần số cộng hưởng.

Cộng hưởng là hiện tượng rất quan trọng trong điện tử. Nó được dùng trong radio để chọn đúng tần số đài, trong mạch lọc để chọn hoặc loại bỏ một dải tần, trong mạch dao động để tạo tín hiệu ở một tần số xác định.

## **14. Hệ số phẩm chất Q**

Hệ số phẩm chất Q cho biết độ “sắc” của một mạch cộng hưởng. Mạch có Q cao sẽ có đáp ứng rất nhọn, nghĩa là nó chọn lọc tần số rất tốt nhưng băng thông hẹp. Mạch có Q thấp sẽ có đáp ứng rộng hơn, chọn lọc kém hơn nhưng băng thông lớn hơn.

Có thể hiểu:

**Q cao:** chọn tần số chính xác, băng thông hẹp.**Q thấp:** đáp ứng rộng, băng thông lớn, ít chọn lọc.

Trong các mạch radio, Q cao giúp tách một kênh tần số khỏi các kênh lân cận. Trong một số mạch lọc âm thanh, Q quá cao có thể làm đáp ứng quá nhọn và gây méo đặc tính mong muốn, nên cần chọn Q phù hợp.

Q phụ thuộc vào điện cảm, điện dung, điện trở tổn hao và cách mạch được ghép với tải. Trong thực tế, mọi cuộn cảm đều có điện trở dây quấn và tổn hao lõi, vì vậy Q không thể vô hạn.

## **15. Máy biến áp**

Máy biến áp là linh kiện dùng để truyền năng lượng AC từ mạch này sang mạch khác thông qua từ trường. Máy biến áp thường gồm hai cuộn dây: cuộn sơ cấp và cuộn thứ cấp, được quấn trên cùng một lõi từ.

Khi dòng AC chạy qua cuộn sơ cấp, nó tạo ra từ thông biến thiên trong lõi. Từ thông này móc vòng qua cuộn thứ cấp và cảm ứng ra điện áp ở cuộn thứ cấp. Nếu số vòng dây thứ cấp lớn hơn số vòng sơ cấp, máy biến áp tăng áp. Nếu số vòng thứ cấp nhỏ hơn số vòng sơ cấp, máy biến áp hạ áp.

Tỉ số điện áp lý tưởng của máy biến áp phụ thuộc vào tỉ số vòng dây:

**Vs / Vp = Ns / Np**

Trong đó:

Vp là điện áp sơ cấp.Vs là điện áp thứ cấp.Np là số vòng dây sơ cấp.Ns là số vòng dây thứ cấp.

Nếu Ns lớn hơn Np, Vs lớn hơn Vp, máy biến áp tăng áp. Nếu Ns nhỏ hơn Np, Vs nhỏ hơn Vp, máy biến áp hạ áp.

Máy biến áp là linh kiện thụ động nên không thể tự tăng công suất. Nếu điện áp thứ cấp tăng thì dòng thứ cấp sẽ giảm tương ứng. Trong máy biến áp lý tưởng:

**Pp ≈ Ps**

Hay:

**VpIp ≈ VsIs**

Trong thực tế, công suất ra luôn nhỏ hơn công suất vào do có tổn hao trong dây quấn, lõi từ và hiện tượng rò từ.

## **16. Ứng dụng của máy biến áp**

Máy biến áp có nhiều ứng dụng quan trọng.

Trong nguồn điện, máy biến áp dùng để hạ điện áp lưới xuống mức phù hợp trước khi chỉnh lưu và lọc thành điện áp DC.

Trong truyền tải điện năng, máy biến áp dùng để tăng điện áp lên cao nhằm giảm dòng điện trên đường dây, từ đó giảm tổn hao công suất. Sau đó, điện áp được hạ xuống trước khi cấp cho người dùng.

Trong mạch âm thanh, máy biến áp có thể dùng để ghép tín hiệu và phối hợp trở kháng giữa các tầng mạch.

Trong an toàn điện, máy biến áp cách ly giúp tách mạch đầu ra khỏi điện lưới trực tiếp, giảm nguy cơ điện giật và bảo vệ thiết bị.

Khi chọn máy biến áp, cần quan tâm đến điện áp sơ cấp, điện áp thứ cấp, dòng điện định mức, công suất VA, tần số làm việc, kích thước lõi và khả năng cách điện.

## **17. Bài thực hành gợi ý**

Bài thực hành của chương này có thể tập trung vào khảo sát điện kháng trong mạch AC.

Sinh viên có thể thực hiện ba phần:

Phần thứ nhất là khảo sát điện kháng dung. Lắp mạch gồm nguồn AC, tụ điện và thiết bị đo. Thay đổi tần số nguồn rồi quan sát dòng điện hoặc điện áp trên tụ. Theo lý thuyết, khi tần số tăng thì Xc giảm, dòng qua tụ tăng.

Phần thứ hai là khảo sát điện kháng cảm. Lắp mạch gồm nguồn AC, cuộn cảm và thiết bị đo. Thay đổi tần số nguồn rồi quan sát dòng điện. Theo lý thuyết, khi tần số tăng thì XL tăng, dòng qua cuộn cảm giảm.

Phần thứ ba là khảo sát mạch cộng hưởng L–C–R. Thay đổi tần số nguồn và ghi lại dòng điện hoặc điện áp đầu ra. Tại tần số cộng hưởng, mạch sẽ có đáp ứng đặc biệt: với mạch nối tiếp, dòng điện đạt cực đại; với mạch song song, dòng nguồn có thể đạt cực tiểu.

Sau thực hành, sinh viên nên so sánh kết quả đo với các công thức:

**Xc = 1 / (2πfC)XL = 2πfLf0 = 1 / (2π√LC)**

Việc so sánh này giúp sinh viên hiểu rằng tụ điện và cuộn cảm không chỉ là linh kiện lưu trữ năng lượng, mà còn có vai trò quyết định trong các mạch phụ thuộc tần số.

## **18. Công thức cần nhớ**

Các công thức quan trọng trong chương này gồm:

**Chu kỳ và tần số:**f = 1 / TT = 1 / f

**Sóng sin:**v = Vmax sin(2πft)

**Giá trị RMS của sóng sin:**Vrms = Vmax / √2Vrms = 0,707VmaxVmax = 1,414Vrms

**Giá trị đỉnh-đỉnh:**Vp-p = 2Vmax

**Điện kháng dung:**Xc = 1 / (2πfC)

**Điện kháng cảm:**XL = 2πfL

**Trở kháng mạch AC:**Z = √(R² + X²)

**Điện kháng tổng trong mạch có L và C:**X = XL - Xc

**Dòng điện trong mạch AC:**I = V / Z

**Hệ số công suất:**Power factor = cosφ

**Công suất thực AC:**P = Vrms × Irms × cosφ

**Tần số cộng hưởng:**f0 = 1 / (2π√LC)

**Tỉ số máy biến áp:**Vs / Vp = Ns / Np

**Công suất máy biến áp lý tưởng:**VpIp ≈ VsIs

## **19. Kết luận**

Chương 6 mở rộng kiến thức từ mạch một chiều sang mạch xoay chiều. Trong mạch AC, điện áp và dòng điện không chỉ có độ lớn mà còn có tần số, pha và dạng sóng. Vì vậy, ngoài định luật Ohm, sinh viên cần hiểu thêm các khái niệm như giá trị RMS, điện kháng, trở kháng và hệ số công suất.

Tụ điện và cuộn cảm có vai trò đặc biệt trong mạch AC vì khả năng cản dòng của chúng phụ thuộc vào tần số. Tụ điện có điện kháng giảm khi tần số tăng, còn cuộn cảm có điện kháng tăng khi tần số tăng. Sự kết hợp giữa L và C tạo nên hiện tượng cộng hưởng, nền tảng của mạch lọc, mạch chọn tần số và mạch dao động.

Máy biến áp là ứng dụng quan trọng của hiện tượng cảm ứng điện từ trong mạch AC. Nó cho phép tăng áp, hạ áp, cách ly và ghép tín hiệu giữa các mạch.

Khi học chương này, sinh viên nên chú ý ba ý chính: AC là tín hiệu thay đổi theo thời gian; tụ và cuộn cảm phản ứng khác nhau theo tần số; cộng hưởng xảy ra khi điện kháng cảm và điện kháng dung cân bằng nhau. Nắm chắc các ý này sẽ giúp sinh viên học tốt mạch nguồn, mạch khuếch đại, mạch lọc và truyền thông tín hiệu ở các chương sau.


