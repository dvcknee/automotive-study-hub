# Chương 3 — Cổng Logic & PLD

<SlideViewer url="https://docs.google.com/presentation/d/1AuVrIgISKZt8oz5yxMV-Ju64Y_n9K3S3e_BjlCO7L4M/edit?usp=drive_link" title="Slide Chương 3 — Cổng Logic & PLD" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

Tóm tắt chi tiết hơn về chương này, chúng ta cần nhớ những điểm cốt lõi sau đây nhé:

- **Các Cổng Logic Cơ Bản:** Chúng ta bắt đầu với các "viên gạch" cơ bản là NOT, AND, và OR. Các em nhớ, NOT dùng để đảo ngược tín hiệu, AND chỉ cho kết quả là '1' (HIGH) khi **tất cả** đầu vào đều là '1', còn OR chỉ cần **ít nhất một** đầu vào là '1' là kết quả đã là '1' rồi.
- **Cổng Logic Phổ Quát (NAND và NOR):** Đây là hai cổng rất đặc biệt vì chúng có thể dùng để tạo ra bất kỳ cổng logic nào khác.
    - **NAND** là kết quả của việc đảo ngược AND. Một điểm quan trọng là theo luật De Morgan, cổng NAND còn tương đương với cổng Negative-OR (tức là OR với các đầu vào bị đảo).
    - **NOR** là kết quả của việc đảo ngược OR. Tương đương với cổng Negative-AND (AND với các đầu vào bị đảo). Các em cần hiểu rõ nguyên lý này để phân tích mạch phức tạp hơn.
- **Cổng XOR và XNOR:** Hai cổng này dùng để so sánh. XOR cho kết quả '1' khi các đầu vào **khác nhau**, còn XNOR cho kết quả '1' khi các đầu vào **giống nhau**. Chúng rất hữu ích trong các ứng dụng như bảo mật và kiểm tra lỗi.
- **Logic Khả Lập trình (PLD):** Thay vì dùng các IC logic cố định, PLD (như SPLD, CPLD, FPGA) cho phép chúng ta tự "vẽ" chức năng logic mà mình muốn. Cấu trúc cốt lõi của chúng thường là một **mảng AND khả lập trình** và sau đó là các cổng OR.
- **Công nghệ Liên kết và Lập trình:** Có nhiều cách để tạo ra các liên kết lập trình trong PLD, từ loại chỉ lập trình được một lần như Fuse/Antifuse, cho đến loại có thể xóa/lập trình lại nhiều lần như EPROM, Flash và SRAM. Với các thiết bị hiện đại hơn, chúng ta còn có thể **lập trình trực tiếp trên bo mạch** (In-System Programming) thông qua chuẩn giao tiếp JTAG.
- **Thiết kế Logic:** Để "nói" cho chip PLD biết chúng ta muốn chức năng gì, chúng ta có thể dùng **Ngôn ngữ Mô tả Phần cứng (HDL)** như VHDL hoặc Verilog, hoặc đơn giản hơn là vẽ sơ đồ mạch (Graphic entry) cho các mạch nhỏ.
- **Xử lý Sự cố (Troubleshooting):** Khi mạch gặp lỗi, các em cần nhớ hai loại lỗi phổ biến nhất là **hở (Open)** và **ngắn mạch (Short)** ở đầu vào hoặc đầu ra. Khi kiểm tra, luôn bắt đầu bằng **kiểm tra trực quan** (xem mối hàn, dây có đứt không) trước, sau đó mới dùng máy hiện sóng để kiểm tra tín hiệu.

Tóm lại, chương này giúp các em nắm được từ nguyên lý cổng logic cơ bản đến cách chúng được ứng dụng trong các thiết bị hiện đại như PLD và cách khắc phục sự cố khi làm việc với chúng.