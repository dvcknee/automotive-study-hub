# Chương 13 — Truyền Dữ liệu (Data Transmission)

<SlideViewer url="https://docs.google.com/presentation/d/1rfT43q7FedH1OWy0rk5TVf_4yVgnD8F62TYZA1KsKK4/edit?usp=drive_link" title="Slide Chương 13 — Truyền Dữ liệu (Data Transmission)" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Chương 13 - Truyền Dữ Liệu** (Data Transmission).

**Phần 1: Môi Trường Truyền Dữ Liệu (Slides 2-8)**


Các em hình dung môi trường truyền dữ liệu chính là con đường vật lý hoặc phi vật lý để dữ liệu di chuyển từ người gửi đến người nhận. Nó quyết định tốc độ, khoảng cách và độ tin cậy của việc truyền thông. Chúng ta chia thành hai nhóm lớn:**1. Môi Trường Có Dây (Slides 3-6)**

- **Cáp Đồng Trục (Coaxial Cable):** Gồm dây dẫn trung tâm, lớp điện môi, lớp chắn kim loại và vỏ bảo vệ. Lớp chắn kim loại giúp chống nhiễu điện từ rất tốt.
- **Cáp Xoắn Đôi (Twisted Pair Cable):** Hai dây dẫn được xoắn lại với nhau. Việc xoắn giúp triệt tiêu nhiễu (noise) do nhiễu tác động lên cả hai dây như nhau, sau đó bộ thu sẽ loại bỏ phần nhiễu chung này.
- **Cáp Quang (Optical Fiber Cable):** Đây là công nghệ hiện đại nhất, truyền tín hiệu dưới dạng xung ánh sáng qua lõi thủy tinh (Core). Lớp phản xạ (Cladding) bao quanh giúp ánh sáng không bị thất thoát, đảm bảo tốc độ cực cao và khoảng cách truyền rất xa.

**2. Môi Trường Không Dây (Slides 7-8)**

- Dữ liệu được truyền bằng sóng điện từ (như sóng radio, sóng vi ba) mà không cần dây dẫn vật lý.
- Chúng ta phân loại theo cách sóng lan truyền:
    - **Sóng Mặt Đất:** Lan dọc theo bề mặt Trái Đất, có thể vượt chướng ngại vật.
    - **Sóng Phản Xạ Tầng Điện Ly:** Sóng được phản xạ giữa tầng điện ly và mặt đất, cho phép truyền đi hàng ngàn km (truyền qua đường chân trời).
    - **Sóng Tầm Nhìn Thẳng:** Yêu cầu đường truyền trực tiếp giữa hai ăng-ten, thường dùng cho sóng vi ba và tần số cao.

**Phần 2: Phương Thức và Chế Độ Truyền (Slides 9-14)1. Phương Thức Truyền:**

- **Truyền Nối Tiếp (Serial):** Dữ liệu được truyền từng bit một trên một đường tín hiệu duy nhất. Tuy chậm hơn, nhưng tiết kiệm dây dẫn.
    - **Truyền Không Đồng Bộ (Asynchronous):** Người gửi và người nhận không dùng chung xung nhịp. Dữ liệu được đóng gói thành các gói nhỏ với **Start bit** và **Stop bit** để đánh dấu bắt đầu và kết thúc gói.
    - **Truyền Đồng Bộ (Synchronous):** Người gửi và người nhận dùng chung xung nhịp (clock) và gửi dữ liệu liên tục theo **khung (frame)**. Loại bỏ bit Start/Stop, giúp tăng hiệu suất truyền.
- **Truyền Song Song (Parallel):** Nhiều bit được truyền đồng thời trên nhiều đường dây riêng biệt cùng lúc. Nhanh nhưng tốn dây.

**2. Chế Độ Truyền (Slides 14):**

- **Truyền Một Chiều (Simplex):** Dữ liệu chỉ truyền theo một hướng duy nhất (ví dụ: phát thanh).
- **Truyền Hai Chiều Luân Phiên (Half-Duplex):** Truyền hai chiều, nhưng không cùng lúc (ví dụ: bộ đàm).
- **Truyền Hai Chiều Đồng Thời (Full-Duplex):** Truyền hai chiều cùng một lúc (ví dụ: điện thoại).

**Phần 3: Điều Chế Tín Hiệu (Slides 15-24)**


Đây là quá trình thay đổi đặc tính của sóng mang (carrier wave) dựa trên dữ liệu muốn truyền.**1. Điều Chế Analog bằng Dữ Liệu Số (Digital-to-Analog) (Slides 15-20)**


Chúng ta dùng dữ liệu số (chuỗi 0 và 1) để thay đổi sóng mang analog (sóng sin):

- **ASK (Amplitude-Shift Keying):** Thay đổi **biên độ** (độ lớn) của sóng mang.
- **FSK (Frequency-Shift Keying):** Thay đổi **tần số** của sóng mang.
- **PSK (Phase-Shift Keying):** Thay đổi **pha** (góc) của sóng mang.
- **QAM (Quadrature Amplitude Modulation):** Kết hợp thay đổi cả **biên độ và pha**, cho phép mã hóa nhiều bit hơn trên mỗi lần thay đổi trạng thái, tăng tốc độ truyền.

**2. Điều Chế Số bằng Tín Hiệu Tương Tự (Analog-to-Digital) (Slides 21-24)**

- **PCM (Pulse Code Modulation):** Là phương pháp cơ bản chuyển đổi tín hiệu analog (liên tục) sang dạng số (digital) bằng 3 bước: Lấy mẫu (Sampling), Lượng tử hóa (Quantization) và Mã hóa (Encoding). Đây là nền tảng của số hóa âm thanh, hình ảnh.
- Các phương pháp khác như **PAM** (điều chế biên độ xung), **PWM** (điều chế độ rộng xung), **PPM** (điều chế vị trí xung) cũng là các kỹ thuật biến đổi để chuẩn bị tín hiệu trước khi truyền.

**Phần 4: Ghép Kênh (Multiplexing) (Slides 27-38)**


Ghép kênh là kỹ thuật cho phép nhiều nguồn dữ liệu cùng chia sẻ một kênh truyền chung, tối ưu hóa việc sử dụng băng thông.**1. TDM (Time-Division Multiplexing - Ghép kênh theo Thời gian) (Slides 27-35)**

- Mỗi nguồn dữ liệu được cấp một **khe thời gian (time slot)** riêng biệt trên kênh chung để truyền dữ liệu **luân phiên**.
- **Bit-Interleaved TDM:** Ghép từng bit của mỗi nguồn theo thứ tự xen kẽ.
- **Byte-Interleaved TDM:** Ghép từng byte của mỗi nguồn theo thứ tự xen kẽ.
- **TDM Đồng Bộ (Synchronous):** Cấp slot cố định, ngay cả khi nguồn đó không có dữ liệu, dẫn đến lãng phí băng thông.
- **TDM Thống Kê (Statistical):** Chỉ cấp slot cho nguồn nào đang có dữ liệu, tối ưu hóa hiệu suất truyền.

**2. FDM (Frequency-Division Multiplexing - Ghép kênh theo Tần số) (Slides 36-38)**

- Mỗi nguồn dữ liệu được điều chế lên một tần số sóng mang riêng biệt, tạo ra các tín hiệu chiếm **băng tần (bandwidth)** khác nhau.
- Tất cả các tín hiệu được cộng lại và truyền đồng thời qua kênh chung. Tại đầu thu, bộ lọc dải thông (Bandpass filter) sẽ tách từng tín hiệu theo tần số của nó.
- Khoảng trống giữa các băng tần gọi là **Guard band**, giúp tránh chồng lấn phổ tín hiệu.

**Phần 5: Bus Giao Tiếp (Slides 39-58)**


Bus là đường kết nối cho phép hai hoặc nhiều thiết bị giao tiếp với nhau, thường là để truyền dữ liệu.

- **Bus Single-Ended:** Chỉ có một dây tín hiệu so với dây mass (ground). Nhược điểm là dễ bị nhiễu.
- **Bus Vi Sai (Differential Bus):** Gồm hai dây song song (tín hiệu gốc và tín hiệu đảo ngược). Bộ thu lấy hiệu điện thế giữa hai dây, giúp **chống nhiễu cực tốt** và truyền được xa hơn, tốc độ cao hơn.

Các loại Bus quan trọng:

- **PCIe (PCI-Express Lane Configuration):** Là bus hiện đại, sử dụng cấu hình **điểm-điểm (point-to-point)**, mỗi thiết bị có kênh truyền riêng (lane) nối trực tiếp, dùng truyền **nối tiếp tốc độ cao**.
- **USB (Universal Serial Bus):** Bus nối tiếp tiêu chuẩn, hỗ trợ cắm nóng (hot swapping) và có thể kết nối tối đa 127 thiết bị thông qua Hub. Phiên bản 3.0 (SuperSpeed) truyền full-duplex với tốc độ rất cao.
- **Bus CAN (Controller Area Network):** Bus nối tiếp vi sai dùng chủ yếu trong ô tô và công nghiệp, nổi bật với cơ chế ưu tiên thông điệp (arbitration field) để thông điệp quan trọng được truyền trước.
- **I²C và SPI:** Các bus nối tiếp nội bộ tốc độ cao, dùng để giao tiếp giữa các IC trên bo mạch.