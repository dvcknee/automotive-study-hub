# Chương 7 — Latch, Flip-Flop & Oneshot

<SlideViewer url="https://docs.google.com/presentation/d/1Ym3DXoVpreFSi-zJxSgKxL7KG688xrpAqXt-w1fySSU/edit?usp=drive_link" title="Slide Chương 7 — Latch, Flip-Flop & Oneshot" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

Chương 7: Xử Lý và Điều Khiển Dữ Liệu (Data Processing and Control), tập trung vào các mạch cơ bản là Latch, Flip-Flop và Oneshot – nền tảng của mọi hệ thống số hiện đại.1. LATCHES (Mạch Chốt)


**Khái niệm cơ bản:**

- **Latch** là mạch lưu trữ tạm thời, có khả năng giữ ở hai trạng thái ổn định (0 hoặc 1).
- Điểm đặc trưng là Latch hoạt động theo mức logic (level-triggered), tức là trạng thái đầu ra sẽ thay đổi ngay khi đầu vào thay đổi, miễn là ngõ cho phép (Enable) đang mở.

**Các loại Latch chính:**

- **Latch S-R:** Là loại cơ bản nhất, dùng để đặt (Set) đầu ra Q=1 hoặc xóa (Reset) đầu ra Q=0.
- **Gated S-R Latch:** Được thêm ngõ điều khiển EN (Enable) để kiểm soát thời điểm Latch được phép thay đổi trạng thái, giúp chống nhiễu hiệu quả hơn.
- **D Latch (Data Latch):** Dùng để lưu trữ giá trị của tín hiệu D khi ngõ Enable (EN) bằng 1, và giữ nguyên trạng thái cũ khi EN bằng 0.

**Ứng dụng thực tế:**

- Một ứng dụng quan trọng của Latch là **Chống dội tiếp điểm (Contact-Bounce Eliminator)**, giúp loại bỏ nhiễu khi nhấn nút cơ học.

2. FLIP-FLOPS (Mạch Lật)


**Khái niệm và Đặc điểm:**

- **Flip-flop** là các mạch lật **đồng bộ (synchronous)**, còn được gọi là mạch dao động đa hài hai trạng thái ổn định.
- Khác với Latch, đầu ra của Flip-flop chỉ thay đổi trạng thái tại một thời điểm xác định (cạnh lên hoặc cạnh xuống) của xung nhịp (Clock – CLK).
- **Flip-flop kích cạnh (edge-triggered):** Chỉ nhạy với tín hiệu ngõ vào tại đúng thời điểm chuyển trạng thái này của xung clock.

**Các loại Flip-Flop thường gặp:**

- **D Flip-Flop:** Là phần tử kích cạnh, lưu giữ giá trị ngõ vào D (data) tại đúng thời điểm cạnh kích hoạt của xung clock.
- **J-K Flip-Flop:** Các ngõ vào J và K là các ngõ vào đồng bộ, với chế độ **Toggle** (J=K=1) cho phép lật trạng thái Q tại mỗi xung clock.

**Đặc tuyến hoạt động (Operating Characteristics):**

- **Thời gian trễ lan truyền (Propagation Delay):** Là khoảng thời gian từ khi tín hiệu đầu vào (Clock/Preset/Clear) thay đổi đến khi đầu ra có sự thay đổi tương ứng (tPLH và tPHL).
- **Setup Time ($t\_S$):** Khoảng thời gian tối thiểu dữ liệu đầu vào phải ổn định **trước** cạnh kích hoạt của Clock.
- **Hold Time ($t\_H$):** Khoảng thời gian tối thiểu dữ liệu đầu vào phải được giữ ổn định **sau** cạnh kích hoạt của Clock.

**Ứng dụng quan trọng:**

- **Lưu trữ dữ liệu song song.**
- **Chia tần số:** Đầu ra Q của Flip-flop sẽ dao động với tần số bằng một nửa tần số xung CLK đầu vào.
- **Đếm:** Nhiều Flip-flop ghép lại có thể đếm xung Clock (Bộ đếm).

3. ONESHOTS (Mạch Tạo Xung Đơn)


**Khái niệm:**

- **Oneshot** (hay Multivibrator đơn ổn) chỉ có **một trạng thái ổn định**.
- Khi có tín hiệu kích hoạt (Trigger), mạch chuyển sang trạng thái không ổn định trong một khoảng thời gian ($t\_w$) rồi tự động trở về trạng thái ổn định ban đầu, tạo ra một xung đơn có độ rộng xác định.

**Phân loại:**

- **Non-retriggerable (Không tái kích hoạt):** Khi mạch đang ở trạng thái không ổn định (Q=1), nó sẽ bỏ qua mọi tín hiệu Trigger tiếp theo cho đến khi xung kết thúc.
- **Retriggerable (Tái kích hoạt):** Nếu có thêm tín hiệu Trigger trong khi xung đang hoạt động (Q=1), độ rộng xung sẽ được kéo dài thêm một khoảng $t\_w$.

**Công thức độ rộng xung:**

- Độ rộng xung ($t\_w$) được xác định bởi công thức chung là $t\_w = KRC$ và có thể được thiết lập bằng các linh kiện điện trở/tụ điện ngoài.
- IC **555 Timer** là một ví dụ phổ biến có thể cấu hình ở chế độ Oneshot không tái kích hoạt.

4. Mạch Dao Động Đa Hài Tự Do (Astable Multivibrator)

- Đây là loại mạch **tự dao động**, không có trạng thái ổn định nào.
- Nó liên tục chuyển qua lại giữa 2 trạng thái, tạo ra chuỗi **sóng vuông** liên tục.
- Chính vì vậy, mạch đa hài tự do còn được gọi là **bộ tạo xung** (Clock Generator).