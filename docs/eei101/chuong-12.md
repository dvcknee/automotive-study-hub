# **CHƯƠNG 12: MẠCH LOGIC**

**EEI101 – Introduction to Electrical-Electronics Engineering**

## **1. Mục tiêu của chương**

Chương 12 giới thiệu nền tảng của mạch logic, hay còn gọi là mạch số. Nếu các chương trước chủ yếu làm việc với tín hiệu tương tự có giá trị thay đổi liên tục, thì chương này tập trung vào tín hiệu số chỉ có hai trạng thái cơ bản: logic 0 và logic 1.

Sau khi học xong chương này, sinh viên cần hiểu được các cổng logic cơ bản như AND, OR, NOT, NAND, NOR, XOR; biết đọc bảng chân trị; biết viết biểu thức Boolean đơn giản; hiểu cách ghép các cổng logic để tạo mạch tổ hợp; làm quen với bistable, R-S latch, D-type, J-K bistable, bộ chia tần, thanh ghi dịch và bộ đếm. Ngoài ra, sinh viên cũng cần biết hai họ IC logic phổ biến là TTL và CMOS, cùng khái niệm noise margin trong mạch số.

Mạch logic là nền tảng của máy tính, vi điều khiển, mạch điều khiển số, bộ đếm, bộ nhớ, hệ thống nhúng và hầu hết thiết bị điện tử hiện đại.

## **2. Tín hiệu logic là gì?**

Trong mạch số, tín hiệu thường được biểu diễn bằng hai mức: logic 0 và logic 1. Hai mức này không nhất thiết đúng bằng 0 V và 5 V tuyệt đối, mà là các khoảng điện áp được quy định bởi họ logic.

Ví dụ, trong một hệ thống 5 V, logic 0 có thể là điện áp gần 0 V, còn logic 1 có thể là điện áp gần 5 V. Trong hệ thống 3,3 V, logic 1 có thể gần 3,3 V. Điều quan trọng là mạch phải nhận biết rõ mức nào là 0 và mức nào là 1.

Tín hiệu logic được dùng để biểu diễn trạng thái đúng/sai, bật/tắt, có/không, cao/thấp. Ví dụ, một công tắc đóng có thể được xem là logic 1, công tắc mở là logic 0. Một cảm biến phát hiện vật có thể xuất logic 1, không phát hiện vật xuất logic 0.

Có thể hiểu đơn giản:

**Logic 0:** trạng thái thấp, sai, tắt hoặc không có điều kiện.**Logic 1:** trạng thái cao, đúng, bật hoặc có điều kiện.

Trong mạch số, ta không quan tâm quá nhiều đến mọi giá trị liên tục của điện áp, mà chủ yếu quan tâm nó thuộc vùng logic 0 hay logic 1.

## **3. Cổng logic**

Cổng logic là mạch điện tử thực hiện các phép toán logic cơ bản. Các cổng logic là khối xây dựng nền tảng của hệ thống số. Khi ghép nhiều cổng logic lại, ta có thể tạo ra mạch điều khiển, mạch tính toán, bộ nhớ, bộ đếm và các hệ thống phức tạp.

Các cổng logic thường gặp gồm:

- Buffer.
- NOT.
- AND.
- OR.
- NAND.
- NOR.
- XOR.
- XNOR.

Mỗi cổng logic có ký hiệu, bảng chân trị và biểu thức Boolean riêng. Bảng chân trị cho biết đầu ra của cổng ứng với mọi tổ hợp đầu vào có thể.

## **4. Buffer**

Buffer là cổng logic không làm thay đổi trạng thái logic của tín hiệu. Nếu đầu vào là 1 thì đầu ra là 1. Nếu đầu vào là 0 thì đầu ra là 0.

Biểu thức Boolean:

**Y = X**

Bảng chân trị:

| **X** | **Y** |
| :---: | :---: |
| 0 | 0 |
| 1 | 1 |

Thoạt nhìn buffer có vẻ không cần thiết vì đầu ra giống đầu vào. Tuy nhiên, trong thực tế buffer rất hữu ích. Nó có thể dùng để tăng khả năng cấp dòng, cách ly hai phần mạch, chuẩn hóa mức logic hoặc giúp tín hiệu đi xa hơn mà không bị suy giảm quá nhiều.

## **5. Cổng NOT**

Cổng NOT, còn gọi là inverter, tạo đầu ra ngược lại với đầu vào. Nếu đầu vào là 0 thì đầu ra là 1. Nếu đầu vào là 1 thì đầu ra là 0.

Biểu thức Boolean:

**Y = X̅**

Bảng chân trị:

| **X** | **Y** |
| :---: | :---: |
| 0 | 1 |
| 1 | 0 |

Cổng NOT rất quan trọng vì nó tạo phép phủ định logic. Một ví dụ thực tế là đèn đường tự động dùng cảm biến ánh sáng. Khi trời sáng, cảm biến có tín hiệu “có ánh sáng”, đèn tắt. Khi trời tối, tín hiệu ánh sáng mất đi, đèn bật. Hành vi này có thể xem tương tự một phép NOT.

## **6. Cổng AND**

Cổng AND chỉ cho đầu ra bằng 1 khi tất cả các đầu vào đều bằng 1. Nếu chỉ cần một đầu vào bằng 0, đầu ra sẽ bằng 0.

Với hai đầu vào A và B, biểu thức Boolean là:

**Y = A · B**

Bảng chân trị:

| **A** | **B** | **Y** |
| :---: | :---: | :---: |
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Có thể hiểu cổng AND giống điều kiện “và”. Ví dụ, một hệ thống chiếu sáng thông minh chỉ bật đèn khi trời tối và có người chuyển động. Nếu thiếu một trong hai điều kiện, đèn không bật.

Trong thực tế, AND được dùng khi một hành động chỉ xảy ra nếu tất cả điều kiện yêu cầu đều đúng.

## **7. Cổng OR**

Cổng OR cho đầu ra bằng 1 khi có ít nhất một đầu vào bằng 1. Chỉ khi tất cả đầu vào đều bằng 0 thì đầu ra mới bằng 0.

Với hai đầu vào A và B, biểu thức Boolean là:

**Y = A + B**

Bảng chân trị:

| **A** | **B** | **Y** |
| :---: | :---: | :---: |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

Có thể hiểu cổng OR giống điều kiện “hoặc”. Ví dụ, một chuông báo có thể kêu nếu cửa bị mở hoặc cảm biến chuyển động phát hiện người. Chỉ cần một điều kiện đúng thì chuông hoạt động.

## **8. Cổng NAND và NOR**

Cổng NAND là cổng AND kết hợp với NOT. Nghĩa là đầu ra của AND được đảo lại.

Biểu thức:

**Y = A · B**

sau đó đảo thành:

**Y = (A · B)̅**

Bảng chân trị NAND:

| **A** | **B** | **Y** |
| :---: | :---: | :---: |
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Cổng NOR là cổng OR kết hợp với NOT.

Biểu thức:

**Y = (A + B)̅**

Bảng chân trị NOR:

| **A** | **B** | **Y** |
| :---: | :---: | :---: |
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 0 |

NAND và NOR rất quan trọng vì chúng là các cổng logic phổ dụng. Điều đó nghĩa là chỉ cần dùng NAND hoặc chỉ cần dùng NOR, ta có thể tạo ra tất cả các hàm logic khác như NOT, AND, OR. Trong thiết kế IC số, NAND và NOR được dùng rất nhiều vì dễ xây dựng bằng transistor.

## **9. Cổng XOR và XNOR**

Cổng XOR, hay exclusive-OR, cho đầu ra bằng 1 khi hai đầu vào khác nhau. Nếu hai đầu vào giống nhau, đầu ra bằng 0.

Biểu thức thường dùng:

**Y = A ⊕ B**

Bảng chân trị XOR:

| **A** | **B** | **Y** |
| :---: | :---: | :---: |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Cổng XOR được dùng nhiều trong mạch cộng nhị phân, kiểm tra chẵn lẻ, so sánh bit, mã hóa và giải mã dữ liệu.

Cổng XNOR là ngược lại với XOR. Nó cho đầu ra bằng 1 khi hai đầu vào giống nhau và bằng 0 khi hai đầu vào khác nhau.

Bảng chân trị XNOR:

| **A** | **B** | **Y** |
| :---: | :---: | :---: |
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Có thể nhớ:

**XOR:** khác nhau thì ra 1.**XNOR:** giống nhau thì ra 1.

## **10. Mạch logic tổ hợp**

Mạch logic tổ hợp là mạch có đầu ra phụ thuộc trực tiếp vào trạng thái hiện tại của các đầu vào. Mạch này không có bộ nhớ, nghĩa là đầu ra không phụ thuộc vào trạng thái trước đó.

Ví dụ, một mạch có ba công tắc A, B, C và một đèn Y. Nếu yêu cầu là “đèn sáng khi A bật và B hoặc C bật”, biểu thức logic là:

**Y = A · (B + C)**

Với biểu thức này, đèn chỉ sáng nếu A = 1 và ít nhất một trong hai công tắc B hoặc C bằng 1.

Ta có thể lập bảng chân trị:

| **A** | **B** | **C** | **Y** |
| :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Từ bảng chân trị, ta có thể thiết kế mạch bằng các cổng AND, OR và NOT. Đây là cách cơ bản để chuyển một yêu cầu thực tế thành mạch logic.

## **11. Mạch majority vote**

Một ví dụ mạch logic tổ hợp là mạch majority vote. Mạch này cho đầu ra bằng 1 khi có từ hai đầu vào trở lên bằng 1. Với ba đầu vào A, B, C, yêu cầu là đầu ra Y = 1 nếu có ít nhất hai trong ba tín hiệu bằng 1.

Các tổ hợp làm Y = 1 là:

- A = 1, B = 1, C = 0
- A = 1, B = 0, C = 1
- A = 0, B = 1, C = 1
- A = 1, B = 1, C = 1

Biểu thức Boolean có thể viết là:

**Y = AB + AC + BC**

Mạch này dùng ba cổng AND để tạo AB, AC, BC, sau đó dùng cổng OR để cộng logic các kết quả lại.

Ý tưởng majority vote rất hữu ích trong các hệ thống cần quyết định theo đa số. Ví dụ, nếu có ba cảm biến cùng kiểm tra một điều kiện, hệ thống có thể chỉ chấp nhận kết quả khi ít nhất hai cảm biến đồng ý, nhằm giảm sai số do một cảm biến bị nhiễu hoặc lỗi.

## **12. Bistable là gì?**

Bistable là mạch có hai trạng thái ổn định. Nó có thể giữ trạng thái logic 0 hoặc logic 1 cho đến khi có tín hiệu điều khiển làm thay đổi trạng thái. Vì có khả năng ghi nhớ trạng thái, bistable là nền tảng của bộ nhớ số.

Khác với mạch tổ hợp, đầu ra của bistable không chỉ phụ thuộc vào đầu vào hiện tại mà còn phụ thuộc vào trạng thái trước đó. Vì vậy, bistable thuộc nhóm mạch tuần tự.

Có thể hiểu đơn giản:

**Mạch tổ hợp:** không nhớ trạng thái cũ.**Bistable:** nhớ trạng thái cho đến khi bị thay đổi.

Bistable là nền tảng của latch, flip-flop, bộ đếm, thanh ghi và bộ nhớ.

## **13. R-S bistable**

R-S bistable là dạng bistable đơn giản nhất. Nó có hai đầu vào chính:

**SET:** đặt đầu ra Q về 1.**RESET:** đặt đầu ra Q về 0.

Mạch có hai đầu ra bổ sung nhau:

**Q** và **Q̅**

Khi SET được kích hoạt, Q = 1 và Q̅ = 0. Khi RESET được kích hoạt, Q = 0 và Q̅ = 1. Nếu không có tín hiệu mới, mạch giữ nguyên trạng thái trước đó.

R-S bistable có thể được tạo bằng hai cổng NAND hoặc hai cổng NOR mắc hồi tiếp chéo. Đây là ví dụ rõ ràng cho thấy hồi tiếp trong mạch số có thể tạo khả năng nhớ.

Tuy nhiên, R-S bistable có một hạn chế. Nếu cả SET và RESET cùng được kích hoạt trong một số cấu hình, trạng thái đầu ra có thể không hợp lệ hoặc không xác định. Vì vậy, trong các mạch thực tế, người ta thường dùng các loại bistable hoàn thiện hơn như D-type hoặc J-K.

## **14. D-type bistable**

D-type bistable, hay D flip-flop, có đầu vào dữ liệu D và đầu vào clock. Tại thời điểm clock tác động, trạng thái tại đầu vào D được chuyển sang đầu ra Q. Sau đó, Q giữ trạng thái đó cho đến lần clock tiếp theo.

D-type rất hữu ích vì nó lưu trữ một bit dữ liệu theo nhịp clock. Nếu ghép nhiều D flip-flop lại, ta có thể tạo thanh ghi lưu nhiều bit.

Ví dụ, một thanh ghi 8 bit có thể gồm 8 D flip-flop. Mỗi flip-flop lưu một bit. Khi có xung clock, toàn bộ 8 bit được ghi đồng thời.

D-type được dùng nhiều trong:

- Thanh ghi.
- Bộ nhớ tạm.
- Đồng bộ tín hiệu.
- Mạch lấy mẫu dữ liệu.
- Hệ thống vi xử lý và vi điều khiển.

## **15. J-K bistable**

J-K bistable là một dạng flip-flop linh hoạt hơn R-S. Nó có hai đầu vào điều khiển J và K, đầu vào clock, và thường có thêm các đầu vào trực tiếp như PRESET và CLEAR.

J-K flip-flop có thể hoạt động theo nhiều chế độ. Khi J = 1 và K = 0, nó set Q = 1. Khi J = 0 và K = 1, nó reset Q = 0. Khi J = 0 và K = 0, nó giữ trạng thái. Khi J = 1 và K = 1, đầu ra đổi trạng thái sau mỗi xung clock.

Chế độ đổi trạng thái này rất quan trọng vì nó cho phép J-K flip-flop hoạt động như một bộ chia tần số. Nếu đầu vào clock có tần số f, đầu ra Q có thể có tần số f/2 khi flip-flop đổi trạng thái ở mỗi xung clock.

Khi ghép nhiều J-K flip-flop, ta có thể tạo bộ đếm nhị phân, bộ chia tần nhiều tầng hoặc mạch tạo chuỗi xung.

## **16. Bộ chia tần và bộ đếm**

Một flip-flop đổi trạng thái theo mỗi xung clock sẽ chia tần số đầu vào cho 2. Nếu ghép hai tầng, tần số có thể chia cho 4. Ghép ba tầng thì chia cho 8. Nói chung, với n tầng flip-flop, ta có thể chia tần số cho:

**2ⁿ**

Ví dụ, nếu clock đầu vào là 1 kHz:

- Sau một tầng: 500 Hz.
- Sau hai tầng: 250 Hz.
- Sau ba tầng: 125 Hz.

Bộ đếm nhị phân cũng dựa trên nguyên lý tương tự. Mỗi flip-flop đại diện cho một bit. Khi xung clock chạy vào, các bit thay đổi theo thứ tự nhị phân: 000, 001, 010, 011, 100,...

Bộ đếm được dùng trong đồng hồ số, bộ định thời, đo tần số, bộ chia clock, mạch điều khiển tuần tự và nhiều hệ thống số khác.

## **17. Thanh ghi dịch**

Thanh ghi dịch là mạch gồm nhiều flip-flop mắc nối tiếp. Dữ liệu được đưa vào một đầu và dịch dần qua từng flip-flop theo mỗi xung clock. Thanh ghi dịch có thể dùng để chuyển đổi dữ liệu nối tiếp sang song song hoặc song song sang nối tiếp.

Ví dụ, trong truyền thông nối tiếp, dữ liệu thường được gửi từng bit một. Nếu muốn xử lý dữ liệu dạng nhiều bit song song, ta có thể dùng thanh ghi dịch để gom các bit nối tiếp thành một từ dữ liệu.

Thanh ghi dịch được dùng trong:

- Giao tiếp nối tiếp.
- Điều khiển LED.
- Mở rộng số chân vi điều khiển.
- Lưu trữ dữ liệu tạm.
- Tạo chuỗi bit hoặc mẫu tín hiệu.

## **18. IC logic số**

Trong thực tế, các cổng logic và flip-flop thường được chế tạo dưới dạng IC. IC logic giúp xây dựng mạch số nhanh, nhỏ gọn và ổn định hơn so với việc lắp từng transistor rời.

Các IC logic có thể chứa nhiều cổng logic trong cùng một chip. Ví dụ, một IC có thể chứa bốn cổng NAND hai đầu vào, bốn cổng NOR hai đầu vào, sáu cổng NOT hoặc hai flip-flop.

Khi sử dụng IC logic, cần đọc datasheet để biết:

- Điện áp nguồn.
- Sơ đồ chân.
- Chức năng từng chân.
- Dòng đầu vào và đầu ra.
- Mức điện áp logic 0 và logic 1.
- Thời gian trễ truyền.
- Công suất tiêu thụ.
- Họ logic như TTL hoặc CMOS.

Việc cắm sai chân nguồn, nối sai đầu vào hoặc vượt quá điện áp cho phép có thể làm hỏng IC.

## **19. TTL và CMOS**

Hai họ logic phổ biến là TTL và CMOS.

TTL là viết tắt của Transistor-Transistor Logic. Họ TTL truyền thống thường dùng nguồn 5 V và được xây dựng chủ yếu bằng transistor lưỡng cực BJT. TTL có tốc độ tương đối tốt nhưng tiêu thụ công suất lớn hơn CMOS trong nhiều trường hợp.

CMOS là viết tắt của Complementary Metal-Oxide-Semiconductor. CMOS dùng cặp transistor MOSFET bổ sung nhau. Ưu điểm lớn của CMOS là tiêu thụ công suất tĩnh rất thấp, điện trở vào cao và có thể hoạt động ở nhiều mức điện áp tùy dòng IC.

Trong các hệ thống hiện đại, CMOS được dùng rất rộng rãi, đặc biệt trong vi xử lý, vi điều khiển, bộ nhớ và IC số mật độ cao. TTL vẫn quan trọng về mặt lịch sử và trong một số hệ thống logic 5 V.

Khi ghép TTL với CMOS hoặc ghép các hệ thống điện áp khác nhau, cần chú ý mức logic có tương thích hay không. Không phải cứ cùng gọi là logic 0 và logic 1 thì điện áp của chúng giống nhau.

## **20. Noise margin**

Noise margin là khả năng chịu nhiễu của mạch logic mà không làm sai trạng thái logic. Trong thực tế, tín hiệu logic có thể bị nhiễu do dây dẫn, chuyển mạch, nguồn không ổn định, tải thay đổi hoặc nhiễu điện từ.

Nếu nhiễu nhỏ hơn noise margin, mạch vẫn nhận đúng logic 0 hoặc logic 1. Nếu nhiễu quá lớn, mạch có thể hiểu nhầm trạng thái, gây lỗi hệ thống.

Có hai loại noise margin:

**Noise margin mức cao:** khoảng an toàn giữa điện áp đầu ra mức cao tối thiểu và điện áp đầu vào mức cao tối thiểu mà cổng sau nhận được.

Công thức thường dùng:

**NMH = VOH(min) - VIH(min)**

**Noise margin mức thấp:** khoảng an toàn giữa điện áp đầu vào mức thấp tối đa và điện áp đầu ra mức thấp tối đa.

Công thức thường dùng:

**NML = VIL(max) - VOL(max)**

Noise margin càng lớn thì mạch càng chống nhiễu tốt. Đây là thông số rất quan trọng khi thiết kế mạch số hoạt động trong môi trường nhiễu hoặc truyền tín hiệu qua dây dài.

## **21. Thời gian trễ truyền**

Trong mạch logic thực tế, đầu ra không thay đổi ngay lập tức khi đầu vào thay đổi. Luôn có một khoảng thời gian trễ nhỏ do transistor bên trong IC cần thời gian chuyển trạng thái. Khoảng thời gian này gọi là propagation delay, hay thời gian trễ truyền.

Nếu mạch chỉ có một vài cổng logic, trễ có thể không đáng kể. Nhưng trong mạch phức tạp có nhiều tầng cổng, tổng trễ có thể ảnh hưởng đến tốc độ hoạt động tối đa.

Ví dụ, trong một mạch tổ hợp nhiều tầng, tín hiệu phải đi qua nhiều cổng trước khi đến đầu ra. Nếu mỗi cổng có trễ vài nanosecond, tổng trễ có thể làm đầu ra ổn định chậm hơn. Trong hệ thống clock nhanh, điều này rất quan trọng.

Vì vậy, khi thiết kế mạch số tốc độ cao, cần quan tâm đến propagation delay, setup time, hold time và timing margin.

## **22. Bài thực hành gợi ý**

Bài thực hành của chương này là khảo sát mạch bistable đơn giản dùng hai cổng NOR mắc hồi tiếp chéo. Mục tiêu là giúp sinh viên hiểu cách mạch số có thể lưu một trạng thái logic.

Các linh kiện có thể dùng gồm:

- Breadboard.
- Nguồn DC 9 V hoặc pin 9 V nếu IC cho phép.
- IC 4001BE gồm bốn cổng NOR CMOS hai đầu vào.
- Hai LED đỏ và xanh để hiển thị trạng thái đầu ra.
- Điện trở hạn dòng LED.
- Điện trở kéo hoặc điện trở điều khiển nút nhấn.
- Dây nối.

Quy trình thực hiện:

- Lắp hai cổng NOR thành mạch R-S bistable.
- Nối LED vào hai đầu ra Q và Q̅ để quan sát trạng thái.
- Cấp nguồn đúng cực cho IC.
- Kích tín hiệu SET và quan sát LED.
- Kích tín hiệu RESET và quan sát LED.
- Không kích đầu vào và quan sát mạch giữ trạng thái trước đó.
- Ghi lại bảng trạng thái của SET, RESET, Q và Q̅.
- Nhận xét vì sao mạch có thể nhớ trạng thái.

Kết quả mong đợi là khi SET được kích, một LED sáng và LED còn lại tắt. Khi RESET được kích, trạng thái đảo lại. Khi không có tín hiệu điều khiển, trạng thái vẫn được giữ nguyên.

Bài thực hành này giúp sinh viên hiểu rõ sự khác nhau giữa mạch tổ hợp và mạch tuần tự. Mạch tổ hợp không nhớ, còn bistable có khả năng nhớ một bit.

## **23. Lỗi thường gặp khi học và lắp mạch logic**

Khi học mạch logic, sinh viên thường gặp một số lỗi.

Thứ nhất là nhầm giữa AND và OR. AND yêu cầu tất cả điều kiện đúng, còn OR chỉ cần ít nhất một điều kiện đúng.

Thứ hai là quên đảo logic khi dùng NOT, NAND hoặc NOR. Nhiều mạch bị sai vì sinh viên chỉ nhìn phần AND/OR mà quên dấu đảo ở đầu ra.

Thứ ba là nhầm XOR với OR. OR cho ra 1 khi ít nhất một đầu vào bằng 1, còn XOR chỉ cho ra 1 khi hai đầu vào khác nhau.

Thứ tư là để đầu vào CMOS bị hở. Đầu vào CMOS có trở kháng rất cao, nếu không nối rõ về 0 hoặc 1 thì có thể trôi mức, gây hoạt động không ổn định. Vì vậy cần dùng điện trở kéo lên hoặc kéo xuống khi cần.

Thứ năm là cấp sai nguồn cho IC logic. Một số IC chỉ dùng 5 V, một số CMOS có dải nguồn rộng hơn. Cần đọc datasheet trước khi cấp nguồn.

Thứ sáu là không nối chung mass giữa các mạch. Nếu hai mạch logic trao đổi tín hiệu nhưng không có chung điểm tham chiếu ground, mức logic có thể không được nhận đúng.

Thứ bảy là không chống dội nút nhấn. Công tắc cơ khí khi đóng mở thường bị bounce, tạo nhiều xung ngắn thay vì một xung sạch. Điều này có thể làm flip-flop hoặc bộ đếm đếm sai.

## **24. Công thức và quy tắc cần nhớ**

Các biểu thức logic quan trọng:

**Buffer:**Y = X

**NOT:**Y = X̅

**AND:**Y = A · B

**OR:**Y = A + B

**NAND:**Y = (A · B)̅

**NOR:**Y = (A + B)̅

**XOR:**Y = A ⊕ B

**Majority vote ba đầu vào:**Y = AB + AC + BC

**Bộ chia tần dùng n flip-flop:**fout = fin / 2ⁿ

**Noise margin mức cao:**NMH = VOH(min) - VIH(min)

**Noise margin mức thấp:**NML = VIL(max) - VOL(max)

Một số quy tắc dễ nhớ:

**AND:** tất cả đúng thì ra 1.**OR:** chỉ cần một đúng thì ra 1.**NOT:** đảo trạng thái.**XOR:** khác nhau thì ra 1.**Bistable:** có khả năng nhớ trạng thái.**Flip-flop:** lưu dữ liệu theo xung clock.**TTL và CMOS:** là hai họ IC logic phổ biến.

## **25. Kết luận**

Chương 12 giới thiệu các khái niệm nền tảng của mạch logic. Trong mạch số, tín hiệu được biểu diễn bằng hai mức logic 0 và 1. Các cổng logic như AND, OR, NOT, NAND, NOR, XOR là các khối cơ bản để xây dựng mạch số.

Mạch logic tổ hợp có đầu ra phụ thuộc trực tiếp vào đầu vào hiện tại. Bảng chân trị và biểu thức Boolean là hai công cụ quan trọng để mô tả và thiết kế mạch tổ hợp. Các ví dụ như mạch điều kiện A và B hoặc C, mạch majority vote cho thấy cách chuyển yêu cầu thực tế thành mạch logic.

Bistable và flip-flop là nền tảng của mạch tuần tự vì chúng có khả năng lưu trạng thái. R-S bistable giúp hiểu nguyên lý nhớ cơ bản, D-type dùng để lưu dữ liệu theo clock, còn J-K bistable có thể dùng làm bộ chia tần, bộ đếm và thanh ghi.

IC logic giúp thực hiện các mạch số một cách gọn gàng và tin cậy. Hai họ logic quan trọng là TTL và CMOS. Khi dùng IC logic, cần chú ý điện áp nguồn, mức logic, noise margin, dòng đầu ra, thời gian trễ và cách xử lý đầu vào.

Khi học chương này, sinh viên cần nắm chắc ba ý chính: cổng logic xử lý trạng thái 0/1; bảng chân trị giúp mô tả hành vi của mạch; bistable và flip-flop tạo khả năng nhớ cho hệ thống số. Đây là nền tảng để học vi điều khiển, mạch số, FPGA, bộ nhớ, bộ đếm và các hệ thống nhúng sau này.


