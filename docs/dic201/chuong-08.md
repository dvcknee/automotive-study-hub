# Chương 8 — Thanh ghi Dịch (Shift Register)

<SlideViewer url="https://docs.google.com/presentation/d/19oNBIaLlltEj_bmIYKjpOsMyN5r-5WJdmIj26rfuIxY/edit?usp=drive_link" title="Slide Chương 8 — Thanh ghi Dịch (Shift Register)" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Bài học của chúng ta sẽ tập trung vào một thành phần rất quan trọng trong hệ thống số, đó là Thanh ghi Dịch (Shift Register) và các ứng dụng của nó.I. Giới Thiệu về Thanh Ghi Dịch (Shift Register)**


**Thanh ghi dịch là một mạch được xây dựng từ nhiều flip-flop, hoạt động như những ô nhớ tạm.**

- **Chức năng cốt lõi: Lưu trữ dữ liệu và có khả năng dịch chuyển (shift) dữ liệu từ flip-flop này sang flip-flop khác khi có xung clock.**
- **Khả năng dịch chuyển này (Shift capability) cho phép thanh ghi hoạt động ở nhiều chế độ: nối tiếp, song song, hoặc thậm chí là xoay vòng.**

**II. Phân Loại Thanh Ghi Dịch theo Đầu Vào/Đầu Ra**


**Dựa trên cách thức nạp và xuất dữ liệu, chúng ta có 4 loại chính:**

- **Serial In/Serial Out (SISO): Dữ liệu vào từng bit một (nối tiếp) và xuất ra cũng từng bit một (nối tiếp).**
- **Serial In/Parallel Out (SIPO): Dữ liệu được nạp nối tiếp nhưng đầu ra của mỗi flip-flop có thể được truy cập đồng thời (song song).**
- **Parallel In/Serial Out (PISO): Dữ liệu được nạp đồng thời (song song) vào các flip-flop, nhưng sau đó sẽ được dịch chuyển và xuất ra từng bit một (nối tiếp).**
- **Parallel In/Parallel Out (PIPO): Dữ liệu được nhập đồng thời và xuất hiện ngay lập tức trên các đầu ra song song.**
- **Ngoài ra còn có Bidirectional Shift Registers, cho phép dữ liệu dịch chuyển sang cả trái hoặc phải.**

**III. Các Ứng Dụng Quan Trọng**


**Thanh ghi dịch có nhiều ứng dụng thực tế, điển hình là:1. Bộ Đếm Thanh Ghi Dịch (Shift Register Counters)**

- **Johnson Counter: Đầu ra bù (complement) của flip-flop cuối cùng được nối ngược lại đầu vào D của flip-flop đầu tiên.**
    - **Với $n$ flip-flop, mạch tạo ra $2 \times n$ trạng thái hợp lệ.**
- **Ring Counter (Bộ đếm vòng): Đầu ra của flip-flop cuối cùng được nối trực tiếp trở lại đầu vào của flip-flop đầu tiên, tạo thành một vòng kín.**
    - **Với $n$ flip-flop, mạch tạo ra $n$ trạng thái hợp lệ.**

**2. Tạo Độ Trễ Thời Gian (Time Delay)**

- **Sử dụng thanh ghi Serial-In/Serial-Out.**
- **Dữ liệu đầu vào sẽ xuất hiện ở đầu ra sau một khoảng thời gian trễ ($t\_d$).**
- **Công thức tính thời gian trễ là: $t\_d = n \times T\_{CLK}$ (trong đó $n$ là số flip-flop, $T\_{CLK}$ là chu kỳ xung clock).**

**3. Bộ Chuyển Đổi Dữ Liệu Nối Tiếp-Song Song (Serial-to-Parallel Data Converter)**

- **Mạch này nhận dữ liệu nối tiếp (từng bit) và chuyển thành dữ liệu song song (nhiều bit đồng thời) để các mạch khác dễ xử lý hơn.**
- **Quá trình này thường sử dụng hai thanh ghi dịch và một bộ điều khiển xung clock/bộ đếm để xác định khi nào đủ bit được nạp.**

**4. Giao Thức UART và Mã Hóa Bàn Phím**

- **UART (Universal Asynchronous Receiver/Transmitter) sử dụng thanh ghi dịch để chuyển đổi dữ liệu song song từ vi xử lý thành nối tiếp để truyền ra ngoài và ngược lại.**
- **Mã hóa bàn phím cũng sử dụng thanh ghi dịch để quét tuần tự từng hàng, sau đó mã hóa vị trí phím được nhấn để gửi về CPU.**