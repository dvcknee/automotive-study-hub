# Chương 15 — Công nghệ IC (CMOS / TTL)

<SlideViewer url="https://docs.google.com/presentation/d/1I_fnuom4SIp9-XYTXHFvtDIbDXNWqLGtVp9v9RvwFcY/edit?usp=drive_link" title="Slide Chương 15 — Công nghệ IC (CMOS / TTL)" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Bài này tập trung vào các công nghệ tạo ra cổng logic số, chủ yếu là CMOS, và các khái niệm cơ bản để đánh giá hoạt động của chúng.**

**CHƯƠNG 15: CÔNG NGHỆ MẠCH TÍCH HỢP**

**1. Đặc tính và Thông số Vận hành Cơ bản (Mục 15.1)**


**Phần này giúp em hiểu cách các mạch số nhận và truyền tín hiệu điện:**

- **Tín hiệu Logic: Trong mạch số, tín hiệu được biểu diễn bằng hai mức điện áp: HIGH (Logic 1) và LOW (Logic 0).**
- **Mức Điện áp Hợp lệ: Để một cổng logic hoạt động tin cậy, điện áp đầu vào phải nằm trong vùng hợp lệ:**
    - **$V\_{IH}$ (Voltage Input High): Mức điện áp đầu vào tối thiểu để mạch công nhận là Logic HIGH.**
    - **$V\_{IL}$ (Voltage Input Low): Mức điện áp đầu vào tối đa để mạch công nhận là Logic LOW.**
    - **Quan trọng: Điện áp nằm trong vùng “Unacceptable” sẽ khiến mạch hiểu sai giá trị logic hoặc hoạt động không ổn định.**
- **Nhiễu (Noise) và Khả năng Chống Nhiễu:**
    - **Nhiễu: Các xung điện áp không mong muốn cộng thêm vào tín hiệu logic ban đầu.**
    - **Lề Nhiễu (Noise Margin): Đây là biên độ an toàn của mạch, cho biết khả năng mạch có thể chịu được nhiễu. Giá trị Lề Nhiễu càng lớn, mạch càng ổn định.**
        - **Lề Nhiễu Mức HIGH ($V\_{NH}$): Khả năng chống nhiễu khi tín hiệu đầu vào đang ở mức HIGH.**
        - **Lề Nhiễu Mức LOW ($V\_{NL}$): Khả năng chống nhiễu khi tín hiệu đầu vào đang ở mức LOW.**
- **Công suất Tiêu tán Tĩnh ($P\_D$): Là năng lượng trung bình mà một cổng logic tiêu thụ từ nguồn cấp điện khi nó ở trạng thái ổn định (tĩnh).**

**2. Mạch CMOS (Mục 15.2)**


**CMOS (Complementary Metal-Oxide Semiconductor) là công nghệ chủ đạo hiện nay, nổi tiếng vì tiêu thụ năng lượng thấp.**

- **Thành phần cơ bản: MOSFET**
    - **Định nghĩa: Là Transistor hiệu ứng trường, được dùng làm công tắc chủ động trong mạch CMOS.**
    - **Vai trò: Hoạt động như công tắc Mở (Open) hoặc Đóng (Closed) tùy thuộc vào điện áp áp vào cực Gate (G).**
    - **MOSFET có hai loại: N-channel (NMOS) và P-channel (PMOS).**
- **Các Cổng Logic CMOS cơ bản:**
    - **CMOS Inverter (Cổng NOT): Sử dụng hai MOSFET hoạt động bổ sung nhau.**
        - **$Q\_1$ (PMOS) làm Transistor Kéo Lên (Pull-up) nối với nguồn $V\_{DD}$.**
        - **$Q\_2$ (NMOS) làm Transistor Kéo Xuống (Pull-down) nối với đất (GND).**
        - **Khi một transistor ON, transistor kia OFF để đảm bảo đầu ra rõ ràng và tiết kiệm năng lượng.**
    - **CMOS NAND Gate:**
        - **Mạng Kéo Lên (PMOS): Mắc song song.**
        - **Mạng Kéo Xuống (NMOS): Mắc nối tiếp.**
        - **Đầu ra chỉ LOW khi cả hai đầu vào đều HIGH.**
    - **CMOS NOR Gate:**
        - **Mạng Kéo Lên (PMOS): Mắc nối tiếp.**
        - **Mạng Kéo Xuống (NMOS): Mắc song song.**
- **Các Cổng Đặc biệt:**
    - **Open-Drain Gates: Cực Drain của transistor đầu ra được để hở, phải có điện trở kéo lên ($R\_p$) bên ngoài nối với $V\_{DD}$.**
    - **Tri-state CMOS Gates: Có thêm trạng thái thứ ba là trạng thái trở kháng cao (High-Z), khiến đầu ra bị ngắt kết nối với cả $V\_{DD}$ và GND, hoạt động như mạch hở.**
- **Phòng ngừa khi Xử lý CMOS:**
    - **Cảnh báo ESD: Thiết bị CMOS rất dễ bị hỏng vĩnh viễn do Phóng điện Tĩnh điện (ESD). Điện áp tĩnh dù nhỏ cũng có thể phá hủy lớp oxit mỏng cách ly cực Gate.**
    - **Biện pháp: Phải dùng dây đeo cổ tay chống tĩnh điện và các túi đựng chuyên dụng.**

**3. Lưu ý Thực tế khi sử dụng TTL (Mục 15.4)**

- **Kết nối Ngõ ra Totem-pole:**
    - **Tuyệt đối không được nối trực tiếp hai ngõ ra Totem-pole với nhau.**
    - **Lý do: Nếu một ngõ ra ở HIGH và ngõ ra kia ở LOW, sẽ tạo ra một ngắn mạch chạy từ $V\_{CC}$ xuống GND, gây dòng điện lớn và dễ làm hỏng transistor hoặc IC.**