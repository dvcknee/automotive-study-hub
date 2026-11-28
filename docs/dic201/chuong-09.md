# Chương 9 — Bộ đếm (Counters)

<SlideViewer url="https://docs.google.com/presentation/d/1mEwX453vZjD7gQdiWrm05SL3OdaiWnq7_iX9dXsX3AQ/edit?usp=drive_link" title="Slide Chương 9 — Bộ đếm (Counters)" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Chương 9: Bộ Đếm (Counters)** – một trong những mạch logic tuần tự cơ bản và quan trọng nhất trong kỹ thuật số

.**9.1. Máy Trạng Thái Hữu Hạn (FSMs)**


Bộ đếm về bản chất là một loại máy trạng thái. **FSM (Finite State Machine)** là mô hình toán học mô tả hành vi của một hệ thống số, trong đó mạch sẽ chuyển đổi giữa các trạng thái khác nhau theo từng xung nhịp (clock).

- Mỗi trạng thái được lưu trong các flip-flop.
- Đầu ra của mạch phụ thuộc vào trạng thái hiện tại và đầu vào.

Có hai loại FSM chính:

- **Moore Machine:** Đầu ra chỉ phụ thuộc vào trạng thái hiện tại.
- **Mealy Machine:** Đầu ra phụ thuộc vào trạng thái hiện tại và cả đầu vào.

**9.2. Bộ Đếm Không Đồng Bộ (Asynchronous Counters)**


Trong mạch này, chỉ flip-flop đầu tiên nhận xung clock chính. Đầu ra của flip-flop đầu tiên sẽ là clock cho flip-flop thứ hai, tạo ra hiệu ứng **gợn sóng (ripple)** khi tín hiệu đếm lan truyền dần qua từng tầng.

- **Hoạt động:** Trong bộ đếm 2-bit, mỗi khi xung clock đến, Q₀ đổi trạng thái. Khi Q₀ chuyển từ 1 về 0, nó kích hoạt flip-flop thứ hai, làm Q₁ thay đổi.
- **Bộ đếm 3-bit:** Có 8 trạng thái (từ 000 đến 111), đếm từ 0 đến 7.
- **Nhược điểm chính: Độ trễ lan truyền (Propagation Delay):** Vì mỗi flip-flop phải chờ tín hiệu từ flip-flop trước, tổng thời gian trễ sẽ tăng khi số tầng tăng, khiến mạch hoạt động không chính xác ở tần số cao.

Bộ đếm này có thể được điều chỉnh để tạo thành **Asynchronous Decade Counter (BCD)**, đếm từ 0 đến 9 rồi quay lại 0, thường dùng trong hiển thị số thập phân.**9.3. Bộ Đếm Đồng Bộ (Synchronous Counters)**


Đây là giải pháp khắc phục nhược điểm của bộ đếm không đồng bộ!

- **Đặc điểm:** Tất cả flip-flop nhận **cùng một xung clock**.
- **Ưu điểm:** Mỗi flip-flop thay đổi trạng thái đồng thời, giúp **loại bỏ trễ lan truyền**. Tốc độ đếm cao và chính xác hơn.
- **Nguyên lý hoạt động:** Đầu vào J, K (hoặc T, D) của từng flip-flop được điều khiển bằng cổng logic dựa trên trạng thái của các flip-flop trước.
    - FF0 (bit thấp nhất) đổi trạng thái mỗi xung clock.
    - FF1 đổi trạng thái khi FF0 = 1.
    - FF2 đổi trạng thái khi FF0 = 1 và FF1 = 1, v.v.

**9.4. Bộ Đếm Đồng Bộ Tăng/Giảm (Up/Down Synchronous Counters)**


Đây là bộ đếm đồng bộ có khả năng đếm tăng và đếm giảm, được điều khiển bằng chân UP/DOWN.

- **UP/DOWN = 1:** Đếm tăng (0 → 1 → 2 → …).
- **UP/DOWN = 0:** Đếm giảm (… → 2 → 1 → 0).
- **Hoạt động:** Các cổng logic điều khiển J/K dựa trên hướng đếm. Có thể đổi hướng đếm bất cứ lúc nào.

**9.5. Thiết Kế Bộ Đếm Đồng Bộ (Design of Synchronous Counters)**


Quy trình thiết kế bao gồm 6 bước sau:

- **Vẽ Sơ đồ Trạng thái (State Diagram):** Thể hiện sự thay đổi trạng thái (số nhị phân) sau mỗi xung đồng hồ.
- **Lập Bảng Trạng thái Kế tiếp (Next-State Table):** Liệt kê trạng thái hiện tại và trạng thái tiếp theo.
- **Tạo Bảng Chuyển đổi Flip-Flop:** Xác định đầu vào cần thiết của flip-flop (JK, D,...) để chuyển đổi trạng thái.
- **Dùng K-map để Rút gọn:** Rút gọn các biểu thức logic.
- **Viết Biểu thức Logic cho Đầu vào:** Viết biểu thức cho J và K của mỗi flip-flop.
- **Kết nối Mạch Hoàn chỉnh**.

**9.6. Bộ Đếm Mắc Nối Tầng (Cascaded Counters)**


Để đếm số lượng bit lớn hơn, ta mắc nối tiếp các bộ đếm nhỏ:

- **(a) Nối tầng Bất Đồng Bộ (Asynchronous Cascading):** Đầu ra của bộ đếm trước là xung nhịp cho bộ đếm sau. Dễ thiết kế nhưng có tổng độ trễ lan truyền.
- **(b) Nối tầng Đồng Bộ (Synchronous Cascading):** Tất cả counters nhận chung một clock.
    - Sử dụng tín hiệu **CTEN (Count Enable)** để cho phép đếm.
    - Sử dụng tín hiệu **TC (Terminal Count)** (đã đếm hết) để kích hoạt CTEN của tầng kế tiếp.
    - **Ưu điểm:** Tốc độ cao, không có ripple delay.
- **Tính toán Môđun (Modulus):** Tổng môđun bằng tích môđun của các tầng (MODULUS(TOTAL) = M₁ x M₂ x M₃ x ...).

**9.7. Giải Mã Bộ Đếm (Counter Decoding)**


**Counter decoding** là quá trình nhận biết hoặc kích hoạt một trạng thái cụ thể của bộ đếm, thường dùng để kích hoạt sự kiện, tạo xung ngắn, hoặc điều khiển tuần tự.

- **Giải mã trạng thái:** Dùng cổng AND để nhận biết khi bộ đếm đạt một giá trị cụ thể (ví dụ: Q₂Q₁Q₀ = 110).
- **Lỗi Giải Mã (Decoding Glitches):** Các xung ngắn không mong muốn xuất hiện khi bộ đếm chuyển trạng thái do các bit không thay đổi cùng lúc (trễ lan truyền).
    - **Khắc phục:** Dùng synchronous counter và mạch lọc.

**9.8. Ứng Dụng Bộ Đếm (Counter Applications)**


Bộ đếm có rất nhiều ứng dụng thực tế:

- **Điều khiển Bãi đỗ xe (Automobile Parking Control):** Dùng bộ đếm tăng/giảm để theo dõi số lượng xe vào/ra. Khi đạt giới hạn, mạch giải mã kích hoạt đèn "FULL".
- **Đồng hồ Số (A Digital Clock):** Gồm các bộ đếm mắc nối tầng cho giây (0-59), phút (0-59), và giờ (0-23 hoặc 0-12).
- **Chuyển đổi Dữ liệu Song song sang Nối tiếp (Parallel-to-Serial Data Conversion):** Bộ đếm giải mã để chọn lần lượt từng bit từ thanh ghi song song xuất ra đường truyền.

**9.9. Ký Hiệu Logic với Ký Hiệu Phụ Thuộc (Dependency Notation)**


Phần này giúp chúng ta đọc các ký hiệu logic của IC (vi mạch) đếm tiêu chuẩn như 74HC163.

- **Các chân điều khiển chính:** CLR (reset), LOAD (nạp dữ liệu), ENT & ENP (cho phép đếm).
- **Ứng dụng của 74HC163:** Bộ đếm nhị phân hoặc BCD, bộ chia tần số, tạo địa chỉ tuần tự, và có thể nối tầng.