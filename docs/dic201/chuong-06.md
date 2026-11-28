# Chương 6 — Các Mạch Logic Tổ hợp Cơ bản

<SlideViewer url="https://docs.google.com/presentation/d/1l7FjeF2dusPwj89UaMeqMmSgeVk0fbQThbsxfVDgzAo/edit?usp=drive_link" title="Slide Chương 6 — Các Mạch Logic Tổ hợp Cơ bản" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Chào các em, chúng ta sẽ cùng ôn tập lại chương 6: Các Mạch Logic Tổ Hợp Cơ Bản. Đây là chương rất quan trọng trong hệ thống số.I. Mạch Cộng (Adders) – 6.1, 6.2, 6.3**


**Mạch cộng là bộ phận cốt lõi để thực hiện phép toán số học:**

- **Mạch Cộng Bán Phần (Half Adder): Nhận hai bit đầu vào và cho ra hai bit đầu ra: Tổng (Sum) và Bit nhớ (Carry). Nó chỉ cộng hai bit đơn lẻ.**
- **Mạch Cộng Đầy Đủ (Full Adder): Khác với Half Adder, Full Adder có thêm đầu vào là một bit nhớ từ phép cộng trước đó.**
- **Mạch Cộng Song Song (Parallel Binary Adders): Đây là cách chúng ta cộng hai số nhị phân có nhiều bit, bằng cách kết nối hai hoặc nhiều mạch cộng đầy đủ với nhau. Ví dụ: mạch cộng song song 4 bit để cộng hai số 4 bit.**
- **Các Loại Truyền Sóng:**
    - **Ripple Carry Adder: Nối tiếp các Full Adder, bit nhớ truyền tuần tự từ giai đoạn này sang giai đoạn khác.**
    - **Look-Ahead Carry Adder: Mạch này được thiết kế để tính toán tất cả các bit nhớ cùng một lúc bằng các công thức logic, giúp tăng tốc độ xử lý so với Ripple Carry.**

**II. Bộ So Sánh (Comparators) – 6.4**


**Bộ so sánh dùng để so sánh hai giá trị nhị phân A và B để xác định mối quan hệ giữa chúng (A=B, A>B, A&lt;B).**

- **Phân loại theo chức năng:**
    - **Equality Comparator: Chỉ kiểm tra xem A có bằng B hay không.**
    - **Magnitude/Inequality Comparator: Kiểm tra các mối quan hệ lớn hơn, nhỏ hơn hoặc không bằng nhau.**
- **Ví dụ: Bộ so sánh 1 bit sử dụng cổng XNOR để kiểm tra sự bằng nhau.**

**III. Mạch Giải Mã và Mã Hóa (Decoders & Encoders) – 6.5, 6.6**


**Hai mạch này thực hiện chức năng ngược nhau:**

- **Mạch Giải Mã (Decoders): Nhận một mã nhị phân ở đầu vào và kích hoạt duy nhất một đầu ra tương ứng với mã đó. Ví dụ, một mạch giải mã 4-bit sẽ có $2^4 = 16$ đầu ra.**
- **Mạch Mã Hóa (Encoders): Nhận tín hiệu từ nhiều đường đầu vào và chuyển đổi thành một mã nhị phân (ít đường hơn) ở đầu ra. Ví dụ: Decimal-to-BCD Encoder.**

**IV. Bộ Chuyển Đổi Mã (Code Converters) – 6.7**


**Đây là các mạch dùng để chuyển đổi giữa các loại mã nhị phân:**

- **Chuyển đổi BCD sang Nhị phân và ngược lại.**
- **Chuyển đổi Nhị phân sang Mã Gray và ngược lại. Mã Gray có đặc điểm là hai mã liên tiếp chỉ khác nhau đúng một bit.**

**V. Bộ Ghép Kênh và Tách Kênh (Multiplexers & Demultiplexers) – 6.8, 6.9**

- **Bộ Ghép Kênh (Multiplexers/MUX): Còn gọi là Bộ Chọn Dữ Liệu. Nó cho phép chọn và định tuyến dữ liệu từ nhiều nguồn đầu vào vào một đường truyền đầu ra duy nhất, dựa trên các đường chọn (Select lines).**
- **Bộ Tách Kênh (Demultiplexers/DEMUX): Chức năng ngược lại với MUX. Nó lấy thông tin kỹ thuật số từ một đường truyền đầu vào và phân phối đến một trong nhiều đường truyền ra, tùy thuộc vào các đường chọn.**

**Chương này slide khá khó đọc các bạn có thể xem bản gốc trên canva nhé** [**https://www.canva.com/design/DAGRuKhqsc4/XBhdDG8gnXxaHDZwGgPrSw/edit?utm\_content=DAGRuKhqsc4&utm\_campaign=designshare&utm\_medium=link2&utm\_source=sharebutton**](https://www.canva.com/design/DAGRuKhqsc4/XBhdDG8gnXxaHDZwGgPrSw/edit?utm_content=DAGRuKhqsc4&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton)