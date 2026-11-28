# **CHƯƠNG 14: TRUYỀN TÍN HIỆU CÓ DÂY VÀ KHÔNG DÂY**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Chương 14 giới thiệu các kiến thức cơ bản về truyền thông điện tử, bao gồm cách thông tin được biến đổi thành tín hiệu, truyền qua môi trường, thu nhận lại và giải mã thành thông tin có ý nghĩa. Đây là chương tổng hợp nhiều kiến thức đã học trước đó như tín hiệu AC, tần số, pha, biên độ, mạch khuếch đại, mạch dao động, cảm biến và mạch logic.

Sau khi học xong chương này, sinh viên cần hiểu được các bước cơ bản trong một hệ thống truyền thông: mã hóa, truyền dẫn, thu nhận và giải mã. Sinh viên cũng cần nhận biết được các loại sóng điện từ dùng trong truyền thông như sóng radio, vi ba, hồng ngoại, ánh sáng nhìn thấy, tia tử ngoại, tia X và tia gamma. Ngoài ra, chương này trình bày ba kỹ thuật điều chế quan trọng là AM, FM và PM, cùng khái niệm mã hóa – giải mã tín hiệu.

Có thể xem chương này là cầu nối giữa điện tử cơ bản và các hệ thống truyền thông hiện đại như radio, truyền hình, điện thoại di động, Wi-Fi, Bluetooth, điều khiển từ xa, truyền dữ liệu quang và mạng máy tính.

## **2. Truyền thông điện tử là gì?**

Truyền thông điện tử là quá trình truyền thông tin từ nơi này đến nơi khác bằng tín hiệu điện, tín hiệu điện từ hoặc tín hiệu quang. Thông tin có thể là tiếng nói, hình ảnh, dữ liệu máy tính, tín hiệu cảm biến, lệnh điều khiển hoặc bất kỳ dạng dữ liệu nào cần được gửi đi.

Một hệ thống truyền thông cơ bản gồm bốn bước:

**Mã hóa:** biến thông tin ban đầu thành tín hiệu có thể truyền đi.

**Truyền dẫn:** đưa tín hiệu qua một môi trường truyền, ví dụ dây đồng, cáp quang, sóng radio, Wi-Fi hoặc hồng ngoại.

**Thu nhận:** nhận tín hiệu ở phía bên kia và lọc bớt nhiễu.

**Giải mã:** chuyển tín hiệu nhận được trở lại dạng thông tin mà con người hoặc thiết bị có thể hiểu được.

Ví dụ, khi ta gọi điện thoại, giọng nói được micro biến thành tín hiệu điện. Tín hiệu này được xử lý, mã hóa, điều chế và truyền qua mạng. Ở phía người nghe, tín hiệu được thu lại, giải mã và loa biến nó thành âm thanh.

## **3. Tín hiệu trong truyền thông**

Tín hiệu là dạng biểu diễn vật lý của thông tin. Trong điện tử, tín hiệu thường là điện áp hoặc dòng điện thay đổi theo thời gian. Trong truyền thông không dây, tín hiệu có thể là sóng điện từ lan truyền trong không gian. Trong truyền thông quang, tín hiệu có thể là ánh sáng truyền trong sợi quang.

Tín hiệu có thể là analog hoặc digital.

**Tín hiệu analog** thay đổi liên tục theo thời gian. Ví dụ, tín hiệu âm thanh từ micro là tín hiệu analog vì biên độ thay đổi liên tục theo áp suất âm.

**Tín hiệu digital** chỉ có các mức rời rạc, thường là logic 0 và logic 1. Ví dụ, dữ liệu máy tính, dữ liệu cảm biến số hoặc tín hiệu UART là tín hiệu digital.

Trong thực tế, cả analog và digital đều có thể được truyền bằng dây hoặc không dây. Một tín hiệu digital cũng có thể được điều chế lên sóng mang analog để truyền đi xa hơn.

## **4. Môi trường truyền dẫn**

Tín hiệu cần một môi trường để truyền từ nơi phát đến nơi thu. Một số môi trường phổ biến gồm:

**Dây đồng:** dùng trong truyền điện, điện thoại, mạng Ethernet, tín hiệu điều khiển và các mạch điện tử thông thường. Ưu điểm là đơn giản, rẻ, dễ sử dụng. Nhược điểm là có thể bị nhiễu điện từ và suy hao theo khoảng cách.

**Cáp đồng trục:** dùng cho tín hiệu RF, truyền hình cáp, anten và một số hệ thống đo lường. Cáp đồng trục có lớp chắn giúp giảm nhiễu tốt hơn dây thường.

**Cáp quang:** truyền tín hiệu bằng ánh sáng trong sợi quang. Ưu điểm là băng thông rất cao, suy hao thấp, ít bị nhiễu điện từ và truyền được khoảng cách xa. Nhược điểm là thiết bị phát/thu quang và thao tác nối cáp phức tạp hơn.

**Không dây:** dùng sóng điện từ truyền qua không gian, ví dụ radio, Wi-Fi, Bluetooth, 4G, 5G, vệ tinh và radar. Ưu điểm là không cần dây dẫn, phù hợp với thiết bị di động. Nhược điểm là dễ bị suy hao, nhiễu, che chắn, phản xạ và giới hạn băng tần.

**Hồng ngoại:** dùng ánh sáng hồng ngoại để truyền tín hiệu trong khoảng cách ngắn, ví dụ điều khiển TV. Hồng ngoại đơn giản và rẻ nhưng thường cần hướng tương đối thẳng giữa bộ phát và bộ thu.

## **5. Các đại lượng cơ bản của sóng**

Để hiểu truyền thông không dây, cần nắm các đại lượng cơ bản của sóng: bước sóng, biên độ, tần số, vận tốc và pha.

**Bước sóng**, ký hiệu λ, là khoảng cách mà dạng sóng lặp lại trong không gian. Sóng có bước sóng dài thường có tần số thấp, còn sóng có bước sóng ngắn thường có tần số cao.

**Biên độ** là độ lớn cực đại của sóng so với trục cân bằng. Trong tín hiệu điện từ, biên độ có thể liên hệ với độ lớn điện trường hoặc điện áp tín hiệu. Biên độ càng lớn thì tín hiệu thường càng mạnh.

**Tần số**, ký hiệu f, là số chu kỳ sóng trong một giây. Đơn vị là hertz. Tần số càng cao thì số lần dao động trong một giây càng nhiều.

**Vận tốc truyền sóng**, ký hiệu v, là tốc độ lan truyền của sóng trong môi trường. Trong chân không, sóng điện từ truyền với tốc độ ánh sáng. Trong dây dẫn hoặc vật liệu khác, tốc độ truyền có thể thấp hơn.

Mối quan hệ giữa vận tốc, tần số và bước sóng là:

**v = fλ**

Suy ra:

**f = v / λ**

Công thức này cho thấy khi vận tốc truyền sóng không đổi, tần số càng cao thì bước sóng càng ngắn.

## **6. Pha của tín hiệu**

Pha mô tả vị trí tương đối của một sóng trong chu kỳ dao động. Hai tín hiệu cùng tần số có thể cùng pha, lệch pha hoặc ngược pha nhau.

Nếu hai sóng đạt đỉnh cùng thời điểm, chúng được xem là cùng pha. Nếu một sóng đạt đỉnh muộn hơn sóng kia, chúng lệch pha. Nếu một sóng đạt đỉnh dương trong khi sóng kia đạt đỉnh âm, chúng có thể lệch pha 180°.

Pha rất quan trọng trong truyền thông. Một số kỹ thuật điều chế dùng sự thay đổi pha để mang thông tin. Ngoài ra, trong anten, mảng anten, radar và truyền thông số, quan hệ pha ảnh hưởng đến khả năng thu phát, giao thoa và định hướng tín hiệu.

## **7. Nhiễu và tỉ số tín hiệu trên nhiễu**

Khi tín hiệu truyền qua môi trường, nó có thể bị nhiễu. Nhiễu là các thành phần không mong muốn làm sai lệch tín hiệu gốc. Nhiễu có thể đến từ nguồn điện, thiết bị điện tử khác, môi trường, khí quyển, phản xạ tín hiệu hoặc chính linh kiện trong mạch.

Một khái niệm quan trọng là tỉ số tín hiệu trên nhiễu, thường gọi là SNR. SNR càng cao thì tín hiệu càng rõ và dễ giải mã. SNR thấp nghĩa là tín hiệu bị nhiễu mạnh, dễ gây méo tiếng, lỗi bit, mất kết nối hoặc giải mã sai.

Trong hệ thống truyền thông, bộ thu thường phải lọc nhiễu, khuếch đại tín hiệu yếu và chọn đúng dải tần cần nhận. Mục tiêu là khôi phục tín hiệu thông tin càng gần với bản gốc càng tốt.

## **8. Sóng điện từ**

Sóng điện từ là sóng gồm điện trường và từ trường biến thiên, lan truyền trong không gian. Sóng radio, vi ba, hồng ngoại, ánh sáng nhìn thấy, tia tử ngoại, tia X và tia gamma đều là các dạng sóng điện từ, khác nhau chủ yếu ở tần số và bước sóng.

Sóng điện từ có thể truyền thông tin mà không cần dây dẫn. Đây là nền tảng của truyền thông không dây như radio, truyền hình, điện thoại di động, Wi-Fi, Bluetooth, vệ tinh và radar.

Khi tần số tăng, bước sóng giảm. Sóng tần số thấp thường truyền xa hơn và ít phụ thuộc vào đường nhìn thẳng hơn. Sóng tần số cao thường có băng thông lớn hơn nhưng dễ bị cản bởi vật thể, thời tiết hoặc yêu cầu anten định hướng hơn.

## **9. Sóng radio**

Sóng radio được dùng rất rộng rãi trong truyền thông. Các ứng dụng gồm phát thanh, truyền hình, điện thoại di động, Wi-Fi, Bluetooth, bộ đàm, điều khiển từ xa RF và nhiều hệ thống không dây khác.

Ở tần số thấp, sóng radio có thể truyền đi xa, ít phụ thuộc vào đường nhìn thẳng và có thể bao phủ khu vực rộng. Vì vậy, các hệ thống phát thanh tần số thấp hoặc trung bình có thể truyền đến nhiều khu vực.

Ở tần số cao hơn, sóng radio thường có băng thông lớn hơn nhưng phụ thuộc nhiều hơn vào đường truyền trực tiếp. Chúng khó xuyên qua vật cản hơn và bị suy hao nhiều hơn trong một số môi trường.

Việc lựa chọn tần số phụ thuộc vào ứng dụng. Truyền xa cần đặc tính lan truyền tốt, còn truyền dữ liệu tốc độ cao cần băng thông lớn.

## **10. Vi ba**

Vi ba, hay microwaves, là sóng điện từ có tần số cao hơn nhiều so với nhiều dải radio thông thường. Vi ba được dùng trong truyền thông điểm–điểm, liên kết vệ tinh, radar, Wi-Fi, mạng di động và một số hệ thống đo lường.

Ưu điểm của vi ba là có thể mang băng thông lớn, phù hợp truyền dữ liệu tốc độ cao. Do bước sóng ngắn, anten vi ba có thể định hướng tốt, giúp tập trung năng lượng theo một hướng và tái sử dụng tần số ở các khu vực khác nhau.

Tuy nhiên, vi ba thường yêu cầu đường nhìn thẳng giữa bộ phát và bộ thu. Vật cản như nhà cao tầng, đồi núi, cây cối hoặc thời tiết xấu có thể làm tín hiệu suy giảm. Vì vậy, trong các hệ thống vi ba điểm–điểm, anten thường được đặt cao và hướng chính xác về phía nhau.

Radar cũng sử dụng vi ba để phát sóng, nhận tín hiệu phản xạ và xác định vị trí, khoảng cách hoặc tốc độ của vật thể.

## **11. Hồng ngoại**

Hồng ngoại là vùng sóng điện từ có tần số thấp hơn ánh sáng nhìn thấy nhưng cao hơn vi ba. Hồng ngoại được dùng trong các hệ thống truyền thông khoảng cách ngắn, cảm biến và điều khiển từ xa.

Ứng dụng phổ biến nhất là điều khiển TV, máy lạnh hoặc thiết bị gia dụng. Bộ phát dùng LED hồng ngoại để phát tín hiệu, còn bộ thu dùng photodiode hoặc phototransistor để nhận.

Hồng ngoại có ưu điểm là rẻ, đơn giản, ít gây nhiễu RF và phù hợp với khoảng cách ngắn. Tuy nhiên, nó thường cần đường truyền tương đối trực tiếp và dễ bị ảnh hưởng bởi vật cản. Ánh sáng môi trường mạnh cũng có thể gây nhiễu nếu mạch thu không được thiết kế tốt.

Ngoài điều khiển từ xa, hồng ngoại còn được dùng trong cảm biến vật cản, truyền dữ liệu cự ly ngắn, camera nhiệt và một số hệ thống đo lường.

## **12. Ánh sáng nhìn thấy**

Ánh sáng nhìn thấy cũng có thể được dùng để truyền thông tin. Một hướng nghiên cứu và ứng dụng là truyền thông bằng ánh sáng nhìn thấy, trong đó LED chiếu sáng có thể đồng thời truyền dữ liệu bằng cách thay đổi cường độ sáng rất nhanh mà mắt người không nhận ra.

Ưu điểm của truyền thông bằng ánh sáng là băng thông tiềm năng lớn và không dùng phổ radio. Ngoài ra, ánh sáng không xuyên qua tường như sóng radio, nên trong một số trường hợp có thể giúp giới hạn vùng phủ và tăng bảo mật vật lý.

Nhược điểm là cần đường truyền quang tương đối rõ ràng, dễ bị che khuất và phụ thuộc vào điều kiện ánh sáng. Vì vậy, ánh sáng nhìn thấy chưa thay thế các hệ thống RF phổ biến, nhưng có tiềm năng trong một số ứng dụng đặc biệt.

## **13. Tia tử ngoại, tia X và tia gamma**

Tia tử ngoại, tia X và tia gamma nằm ở vùng tần số rất cao của phổ điện từ. Chúng có năng lượng cao hơn ánh sáng nhìn thấy và có thể gây nguy hiểm cho sức khỏe nếu tiếp xúc không kiểm soát.

Do năng lượng cao và yêu cầu an toàn, các loại bức xạ này không được dùng phổ biến cho truyền thông thông thường. Tuy nhiên, chúng có vai trò trong các hệ thống cảm biến, y tế, kiểm tra vật liệu, chụp ảnh, phân tích và một số ứng dụng khoa học.

Trong truyền thông cơ bản, sinh viên chỉ cần nhớ rằng vùng tần số càng cao thì bước sóng càng ngắn, năng lượng photon càng lớn và vấn đề an toàn càng quan trọng.

## **14. Vì sao cần điều chế?**

Trong nhiều trường hợp, thông tin gốc không thể truyền trực tiếp đi xa một cách hiệu quả. Ví dụ, tín hiệu âm thanh có tần số thấp, nếu truyền trực tiếp bằng anten thì anten cần kích thước rất lớn và khả năng phát xạ kém. Vì vậy, ta cần đặt thông tin lên một sóng mang có tần số cao hơn. Quá trình này gọi là điều chế.

Sóng mang là tín hiệu dao động có tần số cao, thường là sóng sin. Thông tin cần truyền sẽ làm thay đổi một đặc tính nào đó của sóng mang. Đặc tính bị thay đổi có thể là biên độ, tần số hoặc pha.

Ba kỹ thuật điều chế cơ bản là:

**AM:** điều chế biên độ.

**FM:** điều chế tần số.

**PM:** điều chế pha.

Điều chế giúp tín hiệu truyền xa hơn, dùng anten hợp lý hơn, cho phép nhiều kênh cùng tồn tại ở các tần số khác nhau và cải thiện khả năng truyền thông trong nhiều môi trường.

## **15. Điều chế biên độ AM**

AM là viết tắt của Amplitude Modulation, nghĩa là điều chế biên độ. Trong AM, biên độ của sóng mang thay đổi theo tín hiệu thông tin, còn tần số sóng mang giữ gần như không đổi.

Có thể hiểu: tín hiệu thông tin được “đặt” vào độ lớn của sóng mang. Đường bao ngoài của sóng AM chứa dạng của tín hiệu thông tin. Vì vậy, khi nhìn dạng sóng AM trên dao động ký, ta có thể thấy biên độ sóng cao tần tăng giảm theo tín hiệu gốc.

Ưu điểm của AM là mạch phát và thu tương đối đơn giản. Máy thu AM có thể dùng mạch tách sóng đường bao để khôi phục tín hiệu âm thanh.

Nhược điểm của AM là dễ bị nhiễu biên độ. Nếu nhiễu làm biên độ tín hiệu thay đổi, máy thu có thể hiểu nhầm đó là thông tin, gây tiếng rè hoặc méo. Ngoài ra, AM không sử dụng công suất hiệu quả bằng một số phương pháp khác vì phần sóng mang không trực tiếp chứa thông tin.

AM từng được dùng rất phổ biến trong phát thanh và vẫn còn giá trị trong một số hệ thống truyền thông.

## **16. Điều chế tần số FM**

FM là viết tắt của Frequency Modulation, nghĩa là điều chế tần số. Trong FM, tần số tức thời của sóng mang thay đổi quanh giá trị trung tâm theo tín hiệu thông tin, còn biên độ sóng mang gần như không đổi.

Có thể hiểu: thông tin không nằm ở biên độ mà nằm ở sự thay đổi tần số của sóng mang. Khi tín hiệu thông tin tăng hoặc giảm, tần số sóng mang lệch lên hoặc lệch xuống so với tần số trung tâm.

Ưu điểm lớn của FM là chống nhiễu biên độ tốt hơn AM. Vì thông tin nằm ở tần số, nhiễu làm thay đổi biên độ có thể được hạn chế bằng mạch giới hạn biên độ trong máy thu. Do đó, FM thường cho chất lượng âm thanh tốt hơn trong phát thanh.

Nhược điểm của FM là cần băng thông lớn hơn AM trong nhiều trường hợp và mạch điều chế/giải điều chế có thể phức tạp hơn.

FM được dùng trong phát thanh FM, truyền thông vô tuyến, âm thanh không dây và nhiều hệ thống điều khiển.

## **17. Điều chế pha PM**

PM là viết tắt của Phase Modulation, nghĩa là điều chế pha. Trong PM, pha của sóng mang thay đổi theo tín hiệu thông tin. Điều này có nghĩa là thông tin được mã hóa vào độ lệch pha của sóng mang so với một pha tham chiếu.

PM có liên hệ chặt chẽ với FM vì thay đổi pha theo thời gian cũng liên quan đến thay đổi tần số tức thời. Trong truyền thông số hiện đại, nhiều kỹ thuật điều chế dựa trên pha hoặc kết hợp pha với biên độ, ví dụ PSK hoặc QAM.

Ưu điểm của PM là phù hợp với truyền thông số và có thể đạt hiệu quả phổ tốt trong nhiều hệ thống. Tuy nhiên, để giải mã chính xác thông tin pha, phía thu thường cần đồng bộ thời gian hoặc pha với phía phát. Nếu mất đồng bộ, dữ liệu có thể bị giải mã sai.

Có thể nhớ:

**AM:** thông tin nằm trong biên độ.

**FM:** thông tin nằm trong tần số.

**PM:** thông tin nằm trong pha.

## **18. Mã hóa và giải mã tín hiệu**

Mã hóa là quá trình biến thông tin thành dạng tín hiệu có thể truyền đi. Giải mã là quá trình khôi phục thông tin từ tín hiệu nhận được.

Với tín hiệu đơn giản, quá trình mã hóa có thể rất dễ. Ví dụ, một cảm biến áp suất đóng công tắc khi áp suất vượt ngưỡng. Trạng thái công tắc ON/OFF đã là một dạng mã hóa đơn giản: ON có thể nghĩa là vượt ngưỡng, OFF nghĩa là chưa vượt ngưỡng.

Với hệ thống phức tạp hơn, thông tin cần được mã hóa thành chuỗi bit, đóng gói, thêm kiểm tra lỗi, điều chế lên sóng mang rồi truyền đi. Ở phía thu, hệ thống phải nhận tín hiệu, lọc nhiễu, giải điều chế, kiểm tra lỗi và chuyển dữ liệu về dạng ban đầu.

Mã hóa tốt giúp tín hiệu dễ truyền hơn, chống nhiễu tốt hơn, tiết kiệm băng thông hơn và giảm lỗi khi truyền dữ liệu.

## **19. Truyền thông analog và truyền thông digital**

Truyền thông analog truyền thông tin dưới dạng tín hiệu liên tục. Ví dụ, phát thanh AM hoặc FM truyền âm thanh bằng cách điều chế tín hiệu analog lên sóng mang.

Truyền thông digital truyền thông tin bằng các bit 0 và 1. Dữ liệu digital có thể là văn bản, âm thanh đã số hóa, hình ảnh, video hoặc lệnh điều khiển. Trước khi truyền không dây, dữ liệu digital thường được điều chế thành tín hiệu phù hợp với kênh truyền.

Truyền thông digital có nhiều ưu điểm như dễ mã hóa, dễ nén dữ liệu, dễ phát hiện và sửa lỗi, dễ bảo mật và tương thích với máy tính. Tuy nhiên, nó cần quá trình lấy mẫu, lượng tử hóa, mã hóa và đồng bộ phức tạp hơn.

Trong nhiều hệ thống hiện đại, tín hiệu ban đầu có thể là analog, sau đó được chuyển thành digital bằng ADC, xử lý bằng vi xử lý, rồi điều chế để truyền đi. Ở phía thu, tín hiệu được giải điều chế, giải mã và nếu cần sẽ chuyển lại thành analog bằng DAC.

## **20. Hệ thống truyền thông cơ bản**

Một hệ thống truyền thông cơ bản có thể chia thành khối phát, kênh truyền và khối thu.

**Khối phát** nhận thông tin, mã hóa, điều chế và khuếch đại tín hiệu trước khi đưa ra môi trường truyền. Nếu là truyền không dây, khối phát thường đưa tín hiệu đến anten. Nếu là truyền có dây, nó đưa tín hiệu vào dây dẫn hoặc cáp.

**Kênh truyền** là môi trường mà tín hiệu đi qua. Kênh truyền có thể gây suy hao, nhiễu, méo pha, phản xạ hoặc trễ tín hiệu.

**Khối thu** nhận tín hiệu yếu từ kênh truyền, khuếch đại, lọc, giải điều chế và giải mã để khôi phục thông tin.

Trong thiết kế hệ thống truyền thông, người ta phải quan tâm đến công suất phát, độ nhạy thu, băng thông, tần số làm việc, nhiễu, khoảng cách truyền, anten, môi trường truyền và yêu cầu tốc độ dữ liệu.

## **21. Ví dụ thực tế**

Một hệ thống radio AM nhận âm thanh từ micro. Âm thanh được biến thành tín hiệu điện analog. Tín hiệu này điều chế biên độ của sóng mang RF. Sóng AM được khuếch đại và phát qua anten. Máy thu nhận sóng, chọn đúng tần số, tách đường bao và đưa tín hiệu âm thanh ra loa.

Một hệ thống radio FM cũng bắt đầu từ âm thanh, nhưng thay vì làm thay đổi biên độ sóng mang, nó làm thay đổi tần số sóng mang. Máy thu FM giải điều chế tần số để khôi phục âm thanh.

Một điều khiển TV hồng ngoại mã hóa lệnh bấm thành chuỗi xung. LED hồng ngoại phát các xung ánh sáng theo mã đó. Bộ thu trên TV nhận tín hiệu hồng ngoại, giải mã chuỗi xung và thực hiện lệnh như tăng âm lượng hoặc đổi kênh.

Một mạng Wi-Fi truyền dữ liệu digital bằng sóng radio tần số cao. Dữ liệu được mã hóa, điều chế, phát qua anten, truyền qua không gian và được thiết bị khác thu lại. Hệ thống phải xử lý nhiễu, lỗi bit, bảo mật và nhiều thiết bị cùng dùng chung môi trường không dây.

## **22. Bài thực hành gợi ý**

Bài thực hành của chương này có thể tập trung vào quan sát dạng sóng điều chế AM, FM hoặc mô phỏng quá trình truyền tín hiệu.

Một bài đơn giản là mô phỏng điều chế AM bằng phần mềm hoặc dùng máy phát tín hiệu nếu phòng thí nghiệm có thiết bị phù hợp.

Quy trình gợi ý:

- Tạo một tín hiệu thông tin tần số thấp, ví dụ sóng sin 1 kHz.
- Tạo một sóng mang tần số cao hơn, ví dụ 100 kHz.
- Thực hiện điều chế biên độ để tạo tín hiệu AM.
- Quan sát dạng sóng trên dao động ký hoặc phần mềm mô phỏng.
- Nhận xét đường bao của tín hiệu AM có dạng giống tín hiệu thông tin.
- Thay đổi biên độ tín hiệu thông tin và quan sát mức điều chế thay đổi.
- Nếu có mạch tách sóng, thử giải điều chế để khôi phục tín hiệu ban đầu.

Với FM hoặc PM, sinh viên có thể dùng mô phỏng để quan sát rằng biên độ sóng mang gần như không đổi, nhưng khoảng cách giữa các chu kỳ hoặc pha của sóng thay đổi theo tín hiệu thông tin.

Nếu không có thiết bị điều chế, có thể thực hành bằng cách phân tích các dạng sóng được vẽ sẵn, xác định đâu là AM, đâu là FM, đâu là PM và giải thích thông tin được chứa trong đại lượng nào.

## **23. Lỗi thường gặp khi học chương này**

Khi học truyền thông, sinh viên thường gặp một số nhầm lẫn.

Thứ nhất là nhầm giữa tín hiệu thông tin và sóng mang. Tín hiệu thông tin là dữ liệu cần gửi, còn sóng mang là tín hiệu cao tần dùng để mang thông tin đi xa hơn.

Thứ hai là nhầm AM, FM và PM. AM thay đổi biên độ, FM thay đổi tần số, PM thay đổi pha. Cần nhớ rõ đại lượng nào đang mang thông tin.

Thứ ba là nghĩ rằng tín hiệu digital không cần điều chế. Thực tế, nhiều hệ thống digital không dây vẫn phải điều chế dữ liệu digital lên sóng mang RF.

Thứ tư là bỏ qua nhiễu. Trong hệ thống truyền thông thực tế, tín hiệu luôn bị suy hao và nhiễu. Bộ thu phải lọc, khuếch đại và giải mã trong điều kiện tín hiệu không hoàn hảo.

Thứ năm là không phân biệt tần số và bước sóng. Hai đại lượng này liên hệ với nhau qua công thức v = fλ. Khi tần số tăng thì bước sóng giảm nếu vận tốc truyền không đổi.

Thứ sáu là nghĩ rằng tần số càng cao luôn truyền càng xa. Thực tế, tần số cao thường có băng thông lớn nhưng có thể dễ bị suy hao, cần đường nhìn thẳng hoặc bị vật cản ảnh hưởng nhiều hơn.

## **24. Công thức và quy tắc cần nhớ**

Các công thức và quy tắc quan trọng trong chương này gồm:

**Quan hệ vận tốc, tần số và bước sóng:**v = fλ

**Tần số theo bước sóng:**f = v / λ

**Bước sóng theo tần số:**λ = v / f

**AM:**Thông tin được mã hóa trong biên độ của sóng mang.

**FM:**Thông tin được mã hóa trong sự thay đổi tần số của sóng mang.

**PM:**Thông tin được mã hóa trong sự thay đổi pha của sóng mang.

**Các bước truyền thông cơ bản:**Mã hóa → Truyền dẫn → Thu nhận → Giải mã

**Mục tiêu của bộ thu:**Nhận tín hiệu, lọc nhiễu, cải thiện SNR và khôi phục thông tin.

**Tần số và bước sóng:**Tần số tăng thì bước sóng giảm nếu vận tốc truyền không đổi.

## **25. Kết luận**

Chương 14 giới thiệu nguyên lý cơ bản của truyền tín hiệu có dây và không dây. Một hệ thống truyền thông bắt đầu bằng việc mã hóa thông tin thành tín hiệu, truyền tín hiệu qua môi trường, thu nhận tín hiệu và giải mã để khôi phục thông tin ban đầu.

Sóng điện từ là nền tảng của truyền thông không dây. Tùy tần số và bước sóng, ta có các loại sóng như radio, vi ba, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X và gamma. Mỗi loại có đặc tính truyền dẫn, ưu điểm, nhược điểm và ứng dụng riêng.

Điều chế là kỹ thuật rất quan trọng giúp đưa thông tin lên sóng mang để truyền đi hiệu quả hơn. Ba kỹ thuật cơ bản là AM, FM và PM. AM thay đổi biên độ sóng mang, FM thay đổi tần số sóng mang, còn PM thay đổi pha sóng mang. Các hệ thống truyền thông hiện đại có thể dùng các kỹ thuật phức tạp hơn, nhưng đều dựa trên các ý tưởng nền tảng này.

Khi học chương này, sinh viên cần nhớ ba ý chính: truyền thông là quá trình mã hóa và truyền tín hiệu; sóng điện từ có tần số, bước sóng, biên độ và pha; điều chế giúp mang thông tin đi xa bằng cách thay đổi một đặc tính của sóng mang. Đây là nền tảng để học các môn về truyền thông, mạng không dây, RF, IoT và hệ thống nhúng sau này.


