# **Chapter 9: Transfer Function — Hàm truyền**

## **The Laplace Transform (Biến đổi Laplace)**

Biến đổi Laplace chuyển phương trình vi phân theo thời gian thành phương trình đại số theo , giúp ghép các phần tử dễ dàng. Phân tích giả thiết hệ **tuyến tính** (đáp ứng với tổng đầu vào bằng tổng các đáp ứng). Quy tắc dùng:


Khi có đạo hàm thì phải biết điều kiện đầu; với điều kiện đầu bằng 0, đạo hàm chỉ là nhân với .

## **Transfer Function (Hàm truyền)**

*The transfer function*  *is the ratio of the Laplace transform of the output to that of the input, with all initial conditions zero.*


Hàm truyền mở rộng khái niệm độ lợi sang miền : trong sơ đồ khối, nó là một hệ số nhân. Ví dụ mạch RC với : , nên


Phương trình vi phân bậc một cho hàm truyền chỉ có  bậc một.

## **Transfer Functions of Common Elements (Hàm truyền của các phần tử thường gặp)**

Hộp số:  (tỉ số truyền). Bộ khuếch đại: . Potentiometer:  (tỉ số chia áp). Tachogenerator: . Mạch phần ứng động cơ DC (điện áp sang dòng, tỉ lệ mô-men): . Bộ chấp hành thủy lực điều khiển bằng van: . Hệ sưởi (công suất sang nhiệt độ): . Tốc độ sang dịch chuyển (tích phân): . Mức chất lỏng (lưu lượng vào sang chiều cao): .

Ví dụ hệ điều khiển tốc độ: khuếch đại vi sai , mạch phần ứng , hộp số , tachogenerator  ở đường phản hồi.

## **Series and Feedback Systems (Hệ nối tiếp và phản hồi)**


Với phản hồi âm: sai lệch  và . Ví dụ: , :


## **Block Manipulation (Biến đổi sơ đồ khối)**

Sơ đồ khối phức tạp có thể được dời, gộp, tách khối mà vẫn giữ nguyên hàm truyền tổng: gộp các khối nối tiếp (nhân), các khối song song (cộng), thay vòng phản hồi bằng khối tương đương ; khi dời điểm cộng hoặc điểm rẽ nhánh qua một khối phải thêm khối bù tương ứng. Mục tiêu là đưa về một khối duy nhất.

## **Multiple Inputs (Nhiều đầu vào)**

Với hệ tuyến tính, dùng **nguyên lý xếp chồng**: cho mọi đầu vào bằng 0 trừ một, tìm đầu ra do đầu vào đó; lặp lại cho từng đầu vào; cộng đại số các đầu ra. Ví dụ hệ có đầu vào  và nhiễu : đặt  để tìm , đặt  để tìm , rồi . Khi tính với nhiễu, cần xác định lại đường thuận (từ điểm nhiễu đến đầu ra) và dấu của vòng phản hồi nhìn từ điểm đó.

## **Sensitivity (Độ nhạy)**

Với hệ phản hồi âm, nếu  thì


Hệ ít nhạy với thay đổi ở đường thuận  nhưng nhạy với thay đổi ở đường phản hồi : tăng  thêm 10% làm độ lợi tổng giảm khoảng 10%. Độ nhạy theo :


 càng lớn thì độ nhạy với  càng nhỏ. Ứng dụng: bộ khuếch đại op-amp có phản hồi, độ lợi tổng do mạch phản hồi quyết định, gần như không phụ thuộc độ lợi op-amp vốn thay đổi nhiều.

## **Key Distinctions (Điểm dễ nhầm)**

**Hàm truyền và phương trình vi phân:** hàm truyền chỉ định nghĩa với điều kiện đầu bằng 0 và cho hệ tuyến tính.

**Hàm truyền vòng hở và vòng kín:** vòng hở là ; vòng kín là .

**Nhạy với  và với :** phản hồi âm với  lớn làm hệ ít nhạy với  nhưng gần như nhạy hoàn toàn với , nên phần tử đo ở đường phản hồi phải chính xác.



