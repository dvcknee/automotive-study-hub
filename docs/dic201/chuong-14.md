# Chương 14 — Hệ thống Máy tính & MCU / SoC

<SlideViewer url="https://docs.google.com/presentation/d/1DTc_8rYlOo1xiMVS6qQbiKqMTuP3nkleHe8rh4W39K4/edit?usp=drive_link" title="Slide Chương 14 — Hệ thống Máy tính & MCU / SoC" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Phần 1: Hệ Thống Máy Tính Căn Bản (Slide 1-4)**


**Nghe nè, cơ bản một cái máy tính (Computer System - Slide 2) nó như một cơ thể người vậy đó.**

- **Bộ Ba Quyền Lực (Slide 3): Nó gồm ba phần chính:**
    - **CPU: Thằng này là "Bộ não", chịu trách nhiệm điều khiển và tính toán.**
    - **Memory: Nơi lưu trữ dữ liệu và chương trình.**
    - **Input/Output (I/O) ports: Cổng giao tiếp với thế giới bên ngoài.**
- **Mạng Lưới Giao Thông (Bus - Slide 3): Ba phần này nói chuyện với nhau qua 3 loại Bus (đường truyền): Address bus (chỉ địa chỉ), Data bus (chuyển dữ liệu), và Control bus (gửi tín hiệu điều khiển).**
- **Trọn Gói Hoàn Chỉnh (Slide 4): Để thành một máy tính "đồ sộ" thì phải có thêm các thiết bị ngoại vi như chuột, bàn phím, màn hình... kết nối qua cổng I/O.**

**Phần 2: Giải Quyết Các Vấn Đề Thực Tế (Slide 5-9)**


**Khi nhiều thiết bị cùng dùng chung các đường tín hiệu (Shared Signal Lines - Slide 5), xung đột là điều không tránh khỏi.**

- **Bộ Công Cụ Chống Xung Đột (Slide 5): Để mọi thứ suôn sẻ, người ta dùng:**
    - **Data buffer: Lưu tạm và điều chỉnh dữ liệu khi truyền.**
    - **Address decoder: Xác định thiết bị nào đang được truy cập.**
    - **Wait-state generator: Thêm "thời gian chờ" (Wait States) để CPU chậm lại, đồng bộ với các thiết bị chạy chậm hơn.**
- **Giải Pháp Tri-State Output (Slide 6): Khi nhiều thiết bị nối vào chung một bus, dễ xung đột. Giải pháp là Tri-State Output. Thiết bị nào không dùng thì "ngắt kết nối" (trạng thái High-Z), đảm bảo chỉ có một thiết bị điều khiển bus tại một thời điểm.**
- **Signal Loading (Slide 7): Nếu một ngõ ra (output) tải quá nhiều thiết bị, tín hiệu sẽ bị yếu. Phải dùng Buffer để chia tải và giữ tín hiệu ổn định.**
- **Device Selection (Slide 8): CPU chọn thiết bị (ROM, RAM, I/O) cần giao tiếp bằng cách gửi địa chỉ qua Address Bus. Mỗi thiết bị có chân Chip Select (CS) hoặc Chip Enable (CE). Dùng Decoder/PLD để tạo tín hiệu chọn thiết bị tự động.**
- **System Timing (Slide 9): Phải đảm bảo CPU và ngoại vi đồng bộ thời gian (Synchronous, Asynchronous, Semisynchronous), và dùng Wait States khi cần thiết.**

**Phần 3: Bộ Xử Lý - CPU (Slide 10-16)**


**CPU là trái tim của hệ thống.**

- **4 Thành Phần Lõi (Slide 10):**
    - **ALU: Đơn vị Số học và Logic (thực hiện phép tính).**
    - **Instruction decoder: Giải mã lệnh.**
    - **Register set: Các thanh ghi (lưu dữ liệu tạm).**
    - **Timing/Control unit: Đơn vị điều khiển và tạo xung thời gian.**
- **Chu Trình Sống Của Lệnh (Fetch/Execute cycle - Slide 11-12):**
    - **Fetch (Nạp lệnh): PC gửi địa chỉ, nạp lệnh vào Register.**
    - **Decode (Giải mã): Decoder phân tích lệnh (opcode, operand).**
    - **Execute (Thực thi): CPU thực hiện lệnh.**
- **Tăng Tốc Độ - Pipelining (Slide 13): Kỹ thuật xử lý nhiều lệnh cùng lúc. Chia nhỏ quá trình thành các giai đoạn và xử lý song song.**
- **Kiến Trúc Cũ (Accumulator-based Architecture - Slide 14): ALU xử lý rồi trả kết quả về Accumulator (thanh ghi trung tâm).**

**Phần 4: Các Chế Độ Đánh Địa Chỉ (Slide 17-22)**


**Đây là cách CPU tìm dữ liệu/lệnh trong bộ nhớ. Gồm nhiều kiểu:**

- **I. Inherent Addressing (Slide 18)**
- **II. Immediate Addressing (Slide 19)**
- **III. Direct Addressing (Slide 20)**
- **IV. Indexed Addressing (Slide 21)**
- **V. Relative Addressing (Slide 22)**

***(Phần này hơi khô, em nào muốn tìm hiểu sâu thì xem lại chi tiết sau nha)*****.Phần 5: Các Hoạt Động Đặc Biệt Của Bộ Xử Lý (Slide 23-25)**


**Máy tính xử lý các sự kiện bất ngờ như thế nào?**

- **Polling (Thăm dò - Slide 23): CPU liên tục "hỏi thăm" (kiểm tra) các thiết bị ngoại vi xem có yêu cầu gì không. Cách này hơi tốn thời gian.**
- **Interrupts và Exceptions (Slide 24): Hiệu quả hơn Polling. CPU chỉ tạm dừng công việc khi có sự kiện đặc biệt xảy ra.**
    - **Interrupt: Sự kiện phần cứng.**
    - **Exception: Sự kiện phần mềm.**
- **Direct Memory Access (DMA - Slide 25): Phương pháp truyền dữ liệu lớn giữa các thiết bị mà không cần CPU can thiệp sau khi đã thiết lập ban đầu. Nhanh hơn rất nhiều.**

**Phần 6: Lập Trình và Hệ Thống Nhúng (Slide 27-34)**

- **Các Tầng Ngôn Ngữ Lập Trình (Slide 27):**
    - **Computer Hardware: Tầng thấp nhất, chỉ hiểu 0 và 1.**
    - **Machine Language: Ngôn ngữ nhị phân (0/1).**
    - **Assembly Language: Dùng từ viết tắt (MOV, ADD), cần Assembler dịch.**
    - **High-Level Language: Gần ngôn ngữ con người (C, Python), cần Compiler hoặc Interpreter dịch.**
- **Assemblers (Slide 28) & Compilers (Slide 29):**
    - **Assembler: Chuyển Assembly thành Mã máy.**
    - **Compiler: Chuyển ngôn ngữ bậc cao thành Mã máy (object code).**
- **Microcontrollers (Vi điều khiển - MCU) và Embedded Systems (Hệ thống Nhúng - Slide 30-32):**
    - **Microcontroller: Là máy tính thu nhỏ, tích hợp CPU, ROM (chương trình), RAM (dữ liệu tạm), và Ngoại vi (timer, ADC,...) trên một chip.**
    - **Embedded System: Hệ thống chuyên dụng (ví dụ: máy giặt, điều khiển giao thông), dùng MCU làm bộ não.**
    - **Automated Systems: Hệ thống tự động hoạt động nhờ Sensors (cảm biến) thu thập dữ liệu → MCU/Computer xử lý → điều khiển Actuators (bộ truyền động).**
- **System on Chip (SoC - Slide 33-34): Là cấp độ tích hợp cao hơn nữa. Gần như mọi thành phần chính của một hệ thống (CPU, Memory, I/O, Peripherals) đều nằm gọn trong một chip duy nhất. Giúp thiết bị nhỏ gọn, tiết kiệm điện, và xử lý nhanh.**