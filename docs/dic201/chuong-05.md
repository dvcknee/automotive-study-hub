# Chương 5 — Phân tích Mạch Logic Tổ hợp

<SlideViewer url="https://docs.google.com/presentation/d/1bxeM8g5GQNnDWt-115nM7v8b1ow024GXkYYxWGDwqOQ/edit?usp=drive_link" title="Slide Chương 5 — Phân tích Mạch Logic Tổ hợp" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Chào các em, hôm nay chúng ta sẽ cùng nhau đi sâu vào một chủ đề rất quan trọng trong điện tử số, đó là Phân Tích Mạch Logic Tổ Hợp (Combinational Logic Analysis). Đây là nền tảng để hiểu cách các thiết bị điện tử thực hiện các phép toán và xử lý dữ liệu.**


**Mục tiêu chính của chương này là giúp các em:**

- **Phân tích được các mạch tổ hợp cơ bản như AND-OR, XOR, XNOR.**
- **Thiết kế mạch trực tiếp từ bảng chân trị hoặc biểu thức logic.**
- **Hiểu về tính chất phổ dụng của cổng NAND và NOR.**
- **Biểu diễn mạch logic bằng ngôn ngữ mô tả phần cứng VHDL.**

**1. Các Mạch Logic Tổ Hợp Cơ Bản (5.1)**


**Mạch logic tổ hợp là mạch mà ngõ ra tại bất kỳ thời điểm nào chỉ phụ thuộc vào các ngõ vào tại chính thời điểm đó.**

- **Mạch AND-OR: Là sự kết hợp cơ bản, bao gồm các cổng AND nối đầu ra với một cổng OR. Nó dùng để thực hiện biểu thức dạng Tổng các Tích (SOP).**
- **Mạch AND-OR-Invert (AOI): Khi ta thêm một phép đảo (Invert) vào đầu ra của mạch AND-OR, ta được AOI. Đầu ra của mạch AOI chỉ ở mức THẤP (0) khi ít nhất một hạng tử AND có ngõ ra mức CAO (1).**
- **Logic Exclusive-OR (XOR): Đầu ra chỉ ở mức CAO (1) khi hai đầu vào có mức logic ngược nhau.**
- **Logic Exclusive-NOR (XNOR): Ngược lại với XOR, đầu ra chỉ ở mức CAO (1) khi hai đầu vào có mức logic giống nhau (cùng mức CAO hoặc cùng mức THẤP).**

**2. Triển Khai Mạch Logic Tổ Hợp (5.2)**


**Để thiết kế một mạch logic, chúng ta có thể bắt đầu từ một biểu thức Boolean hoặc từ một bảng chân trị.**

- **Từ Biểu Thức Boolean: Ví dụ, một biểu thức như $X = (A \cdot B) + (C \cdot D \cdot E)$ cho thấy chúng ta cần hai cổng AND (một cổng 2 ngõ vào, một cổng 3 ngõ vào) và một cổng OR để tổng hợp kết quả.**
- **Từ Bảng Chân Trị: Nếu chúng ta có bảng chân trị, trước tiên ta phải viết biểu thức SOP (Tổng các Tích) bằng cách OR các tích thức (minterms) tại đó ngõ ra $X=1$. Sau đó, dùng các phương pháp rút gọn như bản đồ Karnaugh để tối thiểu hóa biểu thức trước khi thiết kế mạch.**

**3. Tính Chất Phổ Dụng của Cổng NAND và NOR (5.3)**


**Đây là một khái niệm rất quan trọng: cổng NAND và cổng NOR được gọi là Universal Logic Element (Phần tử Logic Phổ Dụng) vì chỉ cần dùng một loại cổng duy nhất (hoặc NAND, hoặc NOR) là ta có thể thực hiện được tất cả các chức năng logic cơ bản khác (NOT, AND, OR).**

- **Sử dụng Cổng NAND:**
    - **NOT: 1 cổng NAND (nối chung hai ngõ vào).**
    - **AND: 2 cổng NAND (1 NAND tạo ra $\overline{A \cdot B}$, cổng NAND thứ 2 đảo lại kết quả).**
    - **OR: 3 cổng NAND (2 cổng đầu dùng làm Inverter cho A, B, cổng cuối thực hiện phép NAND với $\overline{A}$ và $\overline{B}$).**
- **Sử dụng Cổng NOR: Tương tự, ta có thể dùng 1 cổng NOR cho NOT, 2 cổng NOR cho OR, và 3 cổng NOR cho AND.**

**4. Mạch Logic Tổ Hợp dùng Cổng NAND và NOR (5.4)**


**Khi thiết kế chỉ dùng NAND hoặc NOR, chúng ta sử dụng Định lý DeMorgan và Ký hiệu Dual Symbols để giúp sơ đồ mạch dễ hiểu hơn:**

- **Logic NAND: Một cổng NAND có thể được biểu diễn bằng ký hiệu NAND thông thường, hoặc bằng ký hiệu Negative-OR (cổng OR có các bong bóng đảo ở ngõ vào).**
- **Logic NOR: Một cổng NOR có thể được biểu diễn bằng ký hiệu NOR thông thường, hoặc bằng ký hiệu Negative-AND (cổng AND có các bong bóng đảo ở ngõ vào).**

**Việc sử dụng dual symbols giúp chúng ta trực quan hóa và đơn giản hóa mạch mà không cần chuyển đổi biểu thức Boolean quá nhiều.5. Hoạt động của Dạng Sóng Xung (5.5)**


**Nguyên tắc hoạt động của các cổng logic không thay đổi, bất kể tín hiệu đầu vào là dạng mức hằng hay dạng xung. Bảng chân lý (truth table) của cổng luôn đúng. Điều quan trọng là phải theo dõi mối quan hệ thời gian giữa các ngõ vào để xác định chính xác ngõ ra ở từng thời điểm.6. Triển Khai Mạch Logic Tổ Hợp bằng VHDL (5.6)**


**Cuối cùng, trong thực tế, các em sẽ dùng ngôn ngữ mô tả phần cứng (Hardware Description Language - HDL) như VHDL để thiết kế mạch.**

- **Tiếp cận Cấu trúc (Structural Approach): Trong VHDL, chúng ta có thể mô tả mạch bằng cách xem nó như một tập hợp các thành phần (component) được kết nối với nhau bằng các dây nối (signal).**
- **Component: Là cách để định nghĩa sẵn một hàm logic (có thể là một cổng, hoặc một khối mạch phức tạp hơn) để có thể tái sử dụng.**
- **Signal: Giống như các "dây nối" ảo, dùng để truyền tín hiệu giữa các component hoặc giữa component với ngõ vào/ra của mạch.**
- **Để sử dụng, các em khai báo component, định nghĩa signal, và sau đó thực hiện khởi tạo component (component instantiation) để tạo ra các "bản sao" của cổng logic và nối chúng lại.**