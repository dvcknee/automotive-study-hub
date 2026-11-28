# Chương 10 — Logic Khả trình (SPLD / CPLD / FPGA)

<SlideViewer url="https://docs.google.com/presentation/d/15MLILZ8jZNokrVrLSm-dyHTsOoNdTqg1PAwr9xw0aX8/edit?slide=id.p1#slide=id.p1" title="Slide Chương 10 — Logic Khả trình (SPLD / CPLD / FPGA)" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Bài giảng hôm nay của chúng ta sẽ đi sâu vào Logic Khả Trình (Programmable Logic), bao gồm các thiết bị từ cơ bản đến phức tạp nhất hiện nay như SPLD, CPLD và FPGA.**


**Chúng ta sẽ cùng nhau điểm qua các nội dung chính trong chương này:**

**10.1 Thiết bị Logic Khả Trình Đơn giản (SPLDs)**


**SPLD là nền tảng cơ bản nhất. Trong đó có hai loại chính:**

- **PAL (Programmable Array Logic):**
    - **Đặc điểm: Chỉ có thể lập trình một lần (one-time programmable - OTP) do sử dụng cầu chì (fuse).**
    - **Cấu trúc: Mảng AND có thể lập trình và mảng OR cố định, tạo thành kiến trúc tổng-của-tích (Sum-of-Products - SOP).**
- **GAL (Generic Array Logic):**
    - **Đặc điểm: Có thể xóa và lập trình lại nhiều lần (reprogrammable) nhờ sử dụng bộ nhớ EEPROM (Electrically Erasable Programmable Read-Only Memory) thay cho cầu chì.**
    - **Cấu trúc: Tương tự PAL: Mảng AND khả trình và mảng OR cố định.**

**Cấu trúc Chi tiết:**

- **Mảng khả trình là lưới các hàng và cột giao nhau tại các cell (liên kết cầu chì).**
    - **Hàng: Nối với đầu vào cổng AND.**
    - **Cột: Nối với biến đầu vào hoặc phần bù của nó.**
- **Ký hiệu Giản lược: Trong tài liệu kỹ thuật, người ta dùng ký hiệu giản lược để đơn giản hóa sơ đồ phức tạp.**
    - **Đầu vào thường được đệm (buffered) để tránh quá tải.**
    - **Kết nối cố định (fixed) được biểu diễn bằng dấu chấm.**
    - **Liên kết khả trình: Dấu X màu đỏ là cầu chì còn nguyên; Không có X là cầu chì bị đứt.**
- **Các loại thông dụng:**
    - **16V8: Tối đa 16 đầu vào và 8 đầu ra khả trình.**
    - **22V10: Tối đa 22 đầu vào và 10 đầu ra khả trình.**

**Macrocell:**

- **Là khối logic đầu ra cơ bản trong PAL/GAL.**
- **Thành phần: Gồm cổng OR, và phần mạch logic đầu ra đi kèm. Trong GAL, macrocell thường có thể lập trình lại.**
- **Chế độ Cấu hình:**
    - **Logic Tổ hợp (Combinational logic): Chỉ xử lý logic tức thời.**
    - **Logic Tuần tự (Registered logic): Có thêm flip-flop để tạo chức năng tuần tự (bộ nhớ tạm thời).**

**10.2 Thiết bị Logic Khả Trình Phức tạp (CPLDs)**

- **Định nghĩa: CPLD là sự kết hợp của nhiều SPLD (PAL hoặc GAL) trong một chip duy nhất, nhằm tăng dung lượng và xử lý các thiết kế logic lớn hơn.**
- **Cấu trúc:**
    - **LAB (Logic Array Block): Chính là mỗi khối SPLD bên trong CPLD (còn gọi là function block/logic block).**
    - **PIA (Programmable Interconnect Array): Là phần liên kết khả trình giữa các LABs.**
- **Độ phức tạp: CPLD có từ 2 đến 16 LABs, mỗi LAB có khoảng 16 macrocell, và có từ 44 đến 208 chân.**
- **Mạch mở rộng (Expander Terms): Để một macrocell có thể tạo ra nhiều product terms hơn mức cho phép (ví dụ, hơn 5 product terms):**
    - **Shared Expander Terms (Tích mở rộng chia sẻ): Mượn một tích bổ sung từ macrocell khác, kết hợp ở mảng AND để tăng số lượng product terms trong biểu thức SOP.**
    - **Parallel Expanders (Mạch mở rộng song song): Nối song song (OR) các product terms chưa dùng từ các macrocell lân cận với đầu ra của macrocell hiện tại.**

**PLA so với PAL:**

- **PAL: Mảng AND khả trình → Mảng OR cố định.**
- **PLA (Programmable Logic Array): Cả mảng AND và OR đều khả trình. PLA linh hoạt hơn PAL trong việc tạo biểu thức logic.**

**10.3 Chế độ Macrocell (Macrocell Modes)**


**Macrocell trong CPLD có hai chế độ hoạt động cơ bản:**

- **Chế độ Tổ hợp (Combinational Mode): Tín hiệu logic được đưa thẳng ra I/O, bỏ qua Flip-Flop.**
- **Chế độ Tuần tự (Registered Mode): Dữ liệu logic phải đi qua Flip-Flop (ô nhớ 1 bit) để lưu trạng thái trước khi đi ra ngoài.**

**Các thành phần quan trọng trong Macrocell CPLD:**

- **Product-Term Selection Matrix: Khối cổng logic tạo ra các biểu thức logic cơ bản (phần tính toán).**
- **MUX (Bộ chọn đường tín hiệu - Multiplexer): Giúp quyết định tín hiệu sẽ đi theo hướng nào (ví dụ, qua Flip-Flop hay ra thẳng I/O) dựa trên chân điều khiển SELECT.**

**10.4 Mảng Cổng Khả Trình Trường (FPGAs)**

- **Định nghĩa: FPGA (Field-Programmable Gate Array) là mạch logic khả trình hiện đại, cho phép lập trình lại cấu trúc phần cứng bên trong để thực hiện bất kỳ hàm logic nào.**
- **Cấu trúc:**
    - **CLB (Configurable Logic Block): Khối logic cấu hình được, là đơn vị cơ bản nhất trong FPGA.**
    - **I/O Blocks: Khối nhập/xuất tín hiệu.**
    - **Programmable Interconnect: Đường kết nối lập trình được giữa các CLB và I/O blocks.**
- **Thành phần CLB:**
    - **Logic Modules (LM): Khối nhỏ hơn thực hiện phép logic cơ bản.**
    - **LUT (Look-Up Table): Là một bảng nhớ nhỏ dùng để lưu kết quả logic. Khi chạy, FPGA chỉ cần đọc ô nhớ tương ứng với tổ hợp đầu vào, thay vì phải tính toán lại, giúp tốc độ xử lý nhanh và linh hoạt.**
- **FPGA dựa trên SRAM:**
    - **Ưu điểm: Nhanh, có thể lập trình lại nhiều lần.**
    - **Hạn chế: Bị mất dữ liệu khi tắt nguồn, do đó mỗi lần bật nguồn, FPGA phải được nạp lại cấu hình (bitstream) từ bộ nhớ ngoài.**
- **FPGA Cores và Embedded Functions: FPGA có thể chứa sẵn các lõi phần cứng (cores) được lập trình sẵn như:**
    - **Embedded Memory Blocks: Bộ nhớ trong chip (như RAM) để lưu dữ liệu tạm.**
    - **Embedded DSP Blocks: Khối tính toán tốc độ cao, chuyên xử lý tín hiệu.**
    - **Cores: Các khối CPU hay DSP chạy rất nhanh, giống như chip chuyên dụng.**

**10.5 Phần mềm Logic Lập trình được (Design Flow)**


**Đây là quy trình 6 bước để thiết kế và nạp chương trình cho CPLD/FPGA:**

- **Design Entry (Vẽ Bản Thiết Kế):**
    - **Schematic: Vẽ sơ đồ mạch, nối các cổng logic.**
    - **HDL (Hardware Description Language): Dùng ngôn ngữ lập trình (như VHDL, Verilog) để mô tả chức năng của mạch.**
- **Functional Simulation (Mô Phỏng Chức Năng): Chạy thử thiết kế để kiểm tra logic có đúng hay không (ví dụ: xem dạng sóng tín hiệu).**
- **Synthesis (Tổng Hợp): Phần mềm tự động dịch bản thiết kế (Schematic/HDL) thành một mạng lưới các cổng logic cơ bản.**
- **Implementation (Hiện Thực Hóa): Phần mềm sắp xếp (Place) và nối dây (Route) các cổng logic đó vào vị trí cụ thể trên chip FPGA thật.**
- **Timing Simulation (Mô Phỏng Thời Gian): Kiểm tra tốc độ của mạch. Vì dây dẫn vật lý có độ trễ, bước này kiểm tra mạch có chạy kịp xung clock hay không.**
- **Device Programming (Nạp Chương Trình): Bước cuối cùng, xuất ra file bitstream (chuỗi bit 0 và 1) và dùng mạch nạp để tải file này vào chip vật lý.**

**10.6 Logic Quét Ranh giới (Boundary Scan Logic)**

- **Mục đích: Là một hệ thống kiểm tra và chẩn đoán lỗi trong chip và trên bo mạch.**
- **Cổng TAP (Test Access Port): Là cửa ngõ giao tiếp với hệ thống test, gồm 4 chân chính:**
    - **TDI (Test Data In): Dữ liệu test đi vào.**
    - **TDO (Test Data Out): Kết quả test đi ra.**
    - **TCK (Test Clock): Xung nhịp đồng bộ.**
    - **TMS (Test Mode Select): Tín hiệu chọn chế độ test.**
- **Hoạt động: Tại mỗi chân I/O của chip, người ta đặt một Tế bào Quét Ranh giới (BSC). Các tế bào này (về cơ bản là Flip-Flop) được nối nối tiếp với nhau thành một chuỗi dài, cho phép chuỗi hóa dữ liệu test qua từng chân I/O.**
- **Ứng dụng: Có thể nối chuỗi (daisy-chain) nhiều con chip với nhau để kiểm tra toàn bộ bo mạch.**