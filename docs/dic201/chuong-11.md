# Chương 11 — Bộ nhớ Bán dẫn (RAM / ROM / Flash)

<SlideViewer url="https://docs.google.com/presentation/d/16WevaUmrfkygFkeK1o2UDxz9fEU81T6rMKTcdmbGDe4/edit?usp=drive_link" title="Slide Chương 11 — Bộ nhớ Bán dẫn (RAM / ROM / Flash)" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**CHƯƠNG 11: LƯU TRỮ DỮ LIỆU  Khái Niệm Cơ Bản về Bộ Nhớ Bán Dẫn (11-1)**

- **Bộ nhớ** là nơi lưu trữ dữ liệu, yêu cầu tốc độ và độ trễ rất khắt khe.
- **Đơn vị bộ nhớ:**
    - **Bit** (nhỏ nhất: 0 hoặc 1).
    - **Nibble** (4 bit).
    - **Byte** (8 bit) – đơn vị phổ biến để xử lý dữ liệu.
    - **Word** (từ) – một nhóm bit/byte được xem như một thực thể đơn lẻ (thường là 2 byte hay 16 bit trong Assembly).
- **Mảng Bộ Nhớ & Địa chỉ:** Mỗi phần tử lưu trữ là một **ô (cell)**. Vị trí của dữ liệu trong mảng bộ nhớ được gọi là **Địa chỉ**. Trong máy tính cá nhân, bộ nhớ được tổ chức theo byte, nghĩa là đơn vị nhỏ nhất có thể định địa chỉ là 8 bit.
- **Hoạt động cơ bản:**
    - **Ghi (Write):** Ghi đè dữ liệu mới vào địa chỉ đã chọn.
    - **Đọc (Read):** Đọc không phá hủy (dữ liệu vẫn còn nguyên tại địa chỉ đó).

**II. Bộ Nhớ Truy Cập Ngẫu Nhiên (RAM) (11-2)**

- **Khái niệm:** RAM là bộ nhớ đọc/ghi, dữ liệu có thể được truy cập ở bất kỳ địa chỉ nào. RAM là bộ nhớ **khả biến (volatile)**, mất dữ liệu khi mất nguồn.
- **RAM Tĩnh (SRAM):**
    - Sử dụng mạch chốt (latch) trong ô nhớ. Tốc độ **rất nhanh**, không cần làm tươi.
    - **SRAM Đồng bộ (SSRAM)** hoạt động đồng bộ với đồng hồ hệ thống, có tính năng **Burst** (đọc/ghi nhiều vị trí liên tiếp).
- **Bộ Nhớ Đệm (Cache Memory):**
    - Là bộ nhớ SRAM nhỏ, tốc độ cao, dùng để lưu trữ dữ liệu/lệnh được sử dụng gần đây nhất từ bộ nhớ chính (DRAM).
    - Hoạt động dựa trên nguyên tắc **Temporal/Spatial Locality** (tính cục bộ).
    - **Cache Hit:** Dữ liệu có trong cache (tốc độ nhanh).
    - **Cache Miss:** Dữ liệu không có (phải đợi DRAM/chậm hơn).
- **RAM Động (DRAM):**
    - Cấu tạo đơn giản (1 transistor + 1 tụ điện) $\rightarrow$ mật độ cao, chi phí rẻ.
    - Nhược điểm: Tụ điện bị rò rỉ điện tích $\rightarrow$ cần được **làm tươi (refresh)** định kỳ.
    - Sử dụng kỹ thuật **Ghép kênh Địa chỉ (Address Multiplexing)** để giảm số chân (pin) bằng cách gửi Địa chỉ Hàng (RAS) và Địa chỉ Cột (CAS) lần lượt.
    - **Các loại DRAM:** FPM, EDO, SDRAM (đồng bộ hóa với clock), **DDR SDRAM** (truyền dữ liệu trên cả 2 cạnh xung clock).

**III. Bộ Nhớ Chỉ Đọc (ROM) & Flash (11-3, 11-4, 11-5)**

- **ROM:** Bộ nhớ **bất biến (nonvolatile)**, lưu trữ dữ liệu vĩnh viễn hoặc bán vĩnh viễn. Dùng để lưu trữ các chương trình khởi tạo hệ thống (firmware).
    - **Mask ROM:** Dữ liệu được ghi cố định trong quá trình sản xuất.
    - **PROM:** (Programmable ROM) Ghi một lần bằng cách nung chảy liên kết, không thể xóa.
    - **EPROM:** (Erasable PROM) Có thể xóa và lập trình lại. **UV EPROM** xóa bằng tia cực tím, **EEPROM** xóa bằng xung điện (phổ biến hơn).
- **Bộ Nhớ Flash:**
    - Bộ nhớ đọc/ghi mật độ cao, **bất biến**.
    - Sử dụng ô nhớ transistor MOS cổng nổi đơn. Lưu bit dưới dạng điện tích trên cổng nổi.
    - **Hoạt động: Lập trình** (thêm điện tích), **Đọc** (kiểm tra dòng điện), **Xóa** (loại bỏ điện tích, luôn xóa trước khi lập trình lại).
    - Ứng dụng: Thẻ nhớ, Ổ đĩa Flash USB.

**IV. Lưu Trữ Từ Tính, Quang Học và Mở Rộng Bộ Nhớ (11-6, 15-7, 11-8)**

- **Mở Rộng Bộ Nhớ (11-6):**
    - **Mở rộng Độ dài từ:** Nối song song các chip để tăng số bit dữ liệu mỗi từ.
    - **Mở rộng Dung lượng từ:** Tăng số bit địa chỉ.
    - **Module:** DIMM, SODIMM (phổ biến); DDR/DDR2/DDR3.
- **Các Loại Bộ Nhớ Đặc Biệt (15-7):**
    - **FIFO (First In - First Out):** Vào trước, ra trước (dạng hàng đợi).
    - **LIFO (Last In - First Out):** Vào sau, ra trước (dạng ngăn xếp/stack, dùng **Stack Pointer**).
- **Lưu Trữ Từ Tính & Quang Học (11-8):**
    - **Ổ Đĩa Cứng (HDD):** Lưu trữ từ tính, cấu tạo bởi **platters** (đĩa cứng) và **head** (đầu đọc/ghi). Truy cập ngẫu nhiên.
        - **Hiệu suất: Seek Time** (thời gian di chuyển đầu đọc) + **Rotational Latency** (thời gian chờ đĩa quay) = **Access Time**.
        - Tổ chức dữ liệu thành **Tracks** (rãnh) và **Sectors** (cung).
    - **Băng Từ (Magnetic Tape):** Lưu trữ từ tính, **truy cập tuần tự** $\rightarrow$ tốc độ chậm $\rightarrow$ chủ yếu dùng để sao lưu (backup) và lưu trữ lâu dài.
    - **Bộ nhớ Quang-Từ (MO):** Kết hợp laser (nung nóng để thay đổi hướng từ hóa) và từ trường.
    - **Bộ nhớ Quang Học:**
        - **CD-ROM:** Ghi sẵn bằng **pits** (lõm) và **lands** (phẳng), chỉ đọc.
        - **CD-R (WORM):** Ghi một lần, đọc nhiều lần (laser đốt điểm).
        - **CD-RW:** Ghi, đọc, xóa nhiều lần (sử dụng vật liệu tinh thể).
        - **DVD-ROM:** Kích thước pit nhỏ hơn, có thể nhiều lớp $\rightarrow$ dung lượng cao hơn CD.
        - **Blu-ray Disc:** Dùng laser xanh (bước sóng ngắn hơn) $\rightarrow$ dung lượng cao nhất (50-128 GB).

**V. Phân Cấp Bộ Nhớ (11-9)**

- **Mục tiêu:** Tối đa hóa tốc độ xử lý với chi phí thấp nhất.
- **Nguyên tắc:** Bộ nhớ càng **gần CPU** (về thời gian truy cập) thì càng **nhanh**, **dung lượng nhỏ** và **chi phí/bit cao**.
- **Thứ tự Phân cấp (từ nhanh nhất đến chậm nhất):**
    - **Registers** (Thanh ghi) $\rightarrow$ Nhanh nhất (1-2 ns).
    - **Caches** (Bộ đệm: L1, L2, L3) $\rightarrow$ Rất nhanh.
    - **Main Memory** (Bộ nhớ Chính: RAM/ROM) $\rightarrow$ Bộ nhớ làm việc.
    - **Hard Disk** (Ổ Cứng/SSD) $\rightarrow$ Lưu trữ lâu dài.
    - **Auxiliary/Tertiary Storage** (Lưu trữ Phụ: Băng từ, Jukebox Quang học) $\rightarrow$ Lưu trữ cực lớn.

**VI. Lưu Trữ Đám Mây (Cloud Storage) (11-10)**

- **Khái niệm:** Hệ thống lưu trữ dữ liệu an toàn trên Internet, được quản lý bởi bên thứ ba.
- **Hệ thống:** Mạng lưới máy chủ từ xa (Data Center), hoạt động theo kiến trúc **Client-Server**.
- **Đảm bảo: Dự phòng (Redundancy)** dữ liệu (lưu trên nhiều server), dự phòng nguồn điện.
- **Bảo mật: Mã hóa**, **Xác thực** (Tên/Mật khẩu), **Ủy quyền** (phân quyền truy cập).

**VII. Xử Lí Sự Cố (11-11)**

- **Kiểm tra ROM:**
    - **So sánh:** Đọc dữ liệu từ ROM cần kiểm tra và so sánh với **ROM tham chiếu**.
    - **Checksum:** Tính tổng (thường là XOR) nội dung của tất cả địa chỉ, so sánh với giá trị Checksum đã lưu.
- **Kiểm tra RAM:**
    - **Cơ bản:** Ghi toàn bộ bit 0, rồi ghi toàn bộ bit 1 vào tất cả ô nhớ.
    - **Nâng cao (Checkerboard Pattern):** Ghi mẫu bàn cờ (xen kẽ 1 và 0) để phát hiện lỗi chập (shorted) giữa các ô liền kề.