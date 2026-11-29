# Chương 10: MTD Subsystem (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ phân hệ MTD (Memory Technology Device), so sánh NOR Flash vs NAND Flash, mô hình Erase-before-Write, 3 phương pháp phân vùng MTD (Device Tree `fixed-partitions`, `mtdparts=`, RedBoot FIS), bộ công cụ `mtd-utils`, và kiến trúc `UBIFS -> UBI -> MTD -> Flash HW`.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Phân hệ **MTD (Memory Technology Device)** trừu tượng hóa các đặc tính phần cứng phức tạp của bộ nhớ **Raw Flash**, cung cấp giao diện truy xuất trực tiếp mà không qua lớp thiết bị khối (Block Device) truyền thống. Chương 10 trang bị kiến thức từ khác biệt phần cứng NOR/NAND, cấu hình phân vùng MTD, bộ công cụ User Space (`mtd-utils`) đến triển khai đầy đủ ngăn xếp **UBI / UBIFS**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Giải thích bản chất phân hệ MTD Subsystem, vai trò cô lập độ phức tạp của Raw Flash và so sánh đặc tính phần cứng giữa **NOR Flash** và **NAND Flash**.
- **CLO 2:** Nắm rõ mô hình **Erase-before-Write**, cơ chế **Bad Blocks Handling** và vai trò của mapping drivers / chip drivers trong Linux Kernel.
- **CLO 3:** Phân tích 3 phương pháp khai báo phân vùng MTD: **Device Tree (`fixed-partitions`)**, **Kernel Command Line (`mtdparts=`)**, và **RedBoot FIS**.
- **CLO 4:** Thành thạo bộ công cụ **`mtd-utils`** (`mtdinfo`, `flash_erase`, `nandwrite`, `nanddump`) và quy trình 5 bước đóng gói, nạp, gắn (`ubiattach`) và mount **UBI / UBIFS**.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Khái niệm MTD & Mô hình Erase-before-Write
- **MTD Subsystem:** Cung cấp truy xuất trực tiếp tới bộ nhớ Raw Flash mà không giả lập thành thiết bị khối tiêu chuẩn, phơi bày rõ hành vi phần cứng cấp thấp của Flash đồng thời cô lập sự khác biệt chip khỏi phần còn lại của Kernel.
- **Mô hình Erase-before-Write:** Không giống ổ đĩa từ cho phép ghi đè tại chỗ, bộ nhớ Flash bắt buộc phải **xóa theo từng khối lớn (eraseblocks)** trước khi **ghi dữ liệu theo từng trang nhỏ (pages)**.
- **Bad Blocks Handling:** Chip NAND Flash luôn có các khối lỗi vật lý từ nhà sản xuất hoặc phát sinh theo tuổi thọ. Tầng MTD và các tầng phía trên (như UBI) phát hiện, đánh dấu và bỏ qua các khối lỗi này.

### 2.2. So sánh NOR Flash và NAND Flash

| Tiêu chí | NOR Flash | NAND Flash |
| :--- | :--- | :--- |
| **Cơ chế đọc** | Đọc theo từng byte (**Byte-addressable / Random access**) | Đọc theo từng trang (**Page-based**, `2 KB – 16 KB`) |
| **Thực thi tại chỗ (XIP)** | **Có hỗ trợ XIP** (CPU chạy lệnh trực tiếp từ Flash) | **Không hỗ trợ XIP** (bắt buộc nạp vào RAM trước) |
| **Tốc độ Đọc / Ghi** | Đọc nhanh, Ghi/Xóa chậm | Đọc theo trang, Ghi nhanh |
| **Mật độ & Chi phí** | Mật độ thấp, giá/GB cao | Mật độ cao, chi phí tối ưu |
| **Yêu cầu phần mềm** | Đơn giản | Bắt buộc có **ECC** & **Bad Block Handling** |

### 2.3. Ba phương pháp Phân chia Phân vùng MTD (MTD Partitions)

1. **Device Tree (`compatible = "fixed-partitions"`) — Chuẩn hiện đại:**
   Định nghĩa phân vùng tĩnh độc lập với mã nguồn Kernel trong file `.dts`:
   ```dts
   flash@0 {
       compatible = "jedec,spi-nor";
       reg = <0x0 0x2000000>; // Tổng dung lượng Flash 32MB
       partitions {
           compatible = "fixed-partitions";
           #address-cells = <1>;
           #size-cells = <1>;

           bootloader@0 {
               label = "bootloader";
               reg = <0x00000000 0x00100000>; // 1MB
               read-only;
           };
           kernel@100000 {
               label = "kernel";
               reg = <0x00100000 0x00400000>; // 4MB
           };
           rootfs@500000 {
               label = "rootfs";
               reg = <0x00500000 0x01B00000>; // Phần còn lại
           };
       };
   };
   ```

2. **Kernel Command Line (`mtdparts=`) — Legacy / Debug:**
   Truyền từ U-Boot qua `bootargs`. Cú pháp: `mtdparts=<device>:<size>(name),...` (ký tự `-` đại diện cho **toàn bộ dung lượng còn lại**):
   ```text
   setenv bootargs console=ttyS0,115200 \
     mtdparts=nand0:1m(bootloader),4m(kernel),-(rootfs) \
     root=/dev/mtdblock2 rootfstype=jffs2
   boot
   ```

3. **RedBoot FIS (Flash Image System) — Legacy:**
   Bảng phân vùng lưu trực tiếp trên Flash do bootloader cũ RedBoot (dựa trên eCos) quản lý.

### 2.4. Bộ công cụ Tiện ích MTD ở User Space (`mtd-utils`)

```bash
# 1. Xem thông số hình học Flash (erase size, page size, OOB size)
mtdinfo /dev/mtd2

# 2. Xóa toàn bộ các eraseblock trên phân vùng /dev/mtd2
flash_erase /dev/mtd2 0 0

# 3. Ghi ảnh nhị phân vào NAND (tự xử lý Bad Blocks và padding)
nandwrite -p /dev/mtd2 kernel.bin

# 4. Đọc dữ liệu thô (kèm OOB) từ NAND ra file dump.bin
nanddump /dev/mtd2 -o -f dump.bin
```

### 2.5. Kiến trúc UBI / UBIFS Stack & Quy trình triển khai 5 bước

```text
  [ UBIFS (fs/ubifs) ]           <- Hệ thống tập tin nhận biết Flash, scalability cao
           │
  [ UBI (drivers/mtd/ubi) ]      <- Quản lý Wear Leveling & Bad Block Management
           │
  [ MTD (drivers/mtd) ]          <- Trừu tượng hóa truy xuất Raw Flash
           │
  [ Flash Hardware ]             <- Chip NAND / NOR / OneNAND vật lý
```

- **Quy trình 5 bước đóng gói, nạp và mount UBIFS:**
  ```bash
  # Bước 1: Kiểm tra thông số hình học NAND/MTD
  mtdinfo /dev/mtd2

  # Bước 2: Đóng gói ảnh UBIFS (và dùng ubinize tạo ubi.img)
  mkfs.ubifs -r rootfs/ -m 2048 -e 126976 -c 2000 -o rootfs.ubifs

  # Bước 3: Nạp ảnh UBI vào phân vùng MTD thô
  nandwrite -p /dev/mtd2 ubi.img

  # Bước 4: Gắn phân vùng MTD vào tầng UBI (tạo /dev/ubi0)
  ubiattach /dev/ubi_ctrl -m 2

  # Bước 5: Mount volume UBIFS vào thư mục đích
  mount -t ubifs ubi0:rootfs /mnt
  ```

### 2.6. So sánh JFFS2 vs UBIFS

| Tiêu chí | JFFS2 | UBIFS (chạy trên UBI) |
| :--- | :--- | :--- |
| **Tầng bên dưới** | Trực tiếp trên **MTD** | Chạy trên lớp **UBI** (`UBI -> MTD`) |
| **Wear Leveling** | Tự quản lý bên trong JFFS2 | Do lớp **UBI** đảm nhiệm toàn cục |
| **Tốc độ Mount** | Chậm trên Flash lớn (quét toàn bộ) | **Nhanh**, khả năng mở rộng (**Scalability**) cao |
| **Phạm vi sử dụng** | NOR / NAND dung lượng nhỏ | Chuẩn cho **NAND Flash dung lượng lớn** |

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **MTD (Memory Technology Device)** | Phân hệ Kernel truy xuất trực tiếp Raw Flash không qua Block Device |
| **NOR Flash** | Bộ nhớ Flash đọc theo byte, hỗ trợ thực thi lệnh tại chỗ (XIP) |
| **NAND Flash** | Bộ nhớ Flash mật độ cao đọc theo trang, không hỗ trợ XIP, cần ECC & Bad Block handling |
| **XIP (Execute In Place)** | Cho phép CPU chạy mã lệnh trực tiếp trên NOR Flash mà không cần chép vào RAM |
| **Eraseblock** | Đơn vị khối xóa tối thiểu của Flash (lớn hơn nhiều so với trang ghi) |
| **Bad Block Handling** | Cơ chế phát hiện, đánh dấu và bỏ qua các khối lỗi vật lý trên Flash |
| **`fixed-partitions`** | Chuẩn binding trong Device Tree dùng định nghĩa bố cục phân vùng MTD tĩnh |
| **`mtdparts`** | Tham số Kernel Command Line (legacy/debug) khai báo phân vùng MTD |
| **RedBoot FIS** | Bảng Flash Image System của bootloader cũ RedBoot |
| **`mtd-utils`** | Bộ công cụ dòng lệnh User Space (`mtdinfo`, `flash_erase`, `nandwrite`, `nanddump`) |
| **UBI (Unsorted Block Images)** | Tầng quản lý trên MTD đảm nhiệm wear leveling và bad block management |
| **UBIFS** | Hệ thống tập tin hiện đại chạy trên UBI volume dành cho NAND dung lượng lớn |
| **`ubiattach`** | Lệnh gắn một phân vùng MTD vào phân hệ UBI để tạo thiết bị `/dev/ubi0` |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm khả năng XIP giữa NOR và NAND Flash:**
   - **Bẫy:** Cho rằng cả NOR và NAND đều hỗ trợ XIP.
   - **Đúng:** Chỉ **NOR Flash** hỗ trợ XIP nhờ truy xuất theo từng byte; **NAND Flash** đọc theo trang nên bắt buộc nạp mã vào RAM trước khi chạy.
2. **Nhầm MTD với Block Device Subsystem:**
   - **Bẫy:** Nghĩ MTD cho phép ghi đè trực tiếp như ổ cứng khối.
   - **Đúng:** MTD phơi bày bản chất Raw Flash và tuân thủ quy tắc **Erase-before-Write**.
3. **Nhầm thứ tự tầng trong UBI/UBIFS Stack:**
   - **Bẫy:** Nghĩ UBIFS chạy trực tiếp trên MTD như JFFS2.
   - **Đúng:** Thứ tự bắt buộc là **`UBIFS` $\rightarrow$ `UBI` $\rightarrow$ `MTD` $\rightarrow$ `Flash Hardware`**.
4. **Quên chạy `ubiattach` trước khi `mount -t ubifs`:**
   - **Bẫy:** Chạy thẳng `mount -t ubifs /dev/mtd2 /mnt` sau khi dùng `nandwrite`.
   - **Đúng:** Bắt buộc chạy `ubiattach /dev/ubi_ctrl -m 2` trước để tạo `/dev/ubi0`, sau đó mới `mount -t ubifs ubi0:rootfs /mnt`.
5. **Quên ký tự `-` trong tham số `mtdparts=`:**
   - Trong `mtdparts=nand0:1m(bootloader),4m(kernel),-(rootfs)`, ký tự `-` chỉ định phân vùng cuối dùng **toàn bộ dung lượng còn lại** của chip Flash.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** Which Flash memory type supports Execute In Place (XIP), allowing the CPU to execute instructions directly from the memory chip without loading them into RAM?
A. NAND Flash
B. NOR Flash
C. OneNAND Flash
D. eMMC Flash

> **Đáp án đúng:** **B**
> **Giải thích:** NOR Flash hỗ trợ đọc theo từng byte (byte-addressable), cho phép CPU thực thi mã lệnh trực tiếp tại chỗ (XIP).

**Question 2:** In a modern embedded Linux system using Device Tree, which compatible string binding is standard for defining static MTD partition layouts?
A. `compatible = "mtd-flash-partitions";`
B. `compatible = "fixed-partitions";`
C. `compatible = "redboot-fis-partitions";`
D. `compatible = "ubi-volume-partitions";`

> **Đáp án đúng:** **B**
> **Giải thích:** Chuẩn hiện đại trong Device Tree sử dụng `compatible = "fixed-partitions";` bên trong nút `partitions`.

**Question 3:** Which command from `mtd-utils` is specifically designed to safely write a binary image to NAND Flash while automatically managing bad blocks and padding?
A. `flash_erase`
B. `nandwrite`
C. `nanddump`
D. `mtdinfo`

> **Đáp án đúng:** **B**
> **Giải thích:** `nandwrite -p` ghi ảnh nhị phân vào NAND Flash đồng thời tự động bỏ qua khối lỗi (bad blocks) và chèn padding.

**Question 4:** In the UBI/UBIFS software stack, which layer is responsible for handling wear leveling and bad block management across raw NAND devices?
A. UBIFS (`fs/ubifs`)
B. UBI (`drivers/mtd/ubi`)
C. VFS (`fs/vfs`)
D. MTD block (`drivers/mtd/mtdblock`)

> **Đáp án đúng:** **B**
> **Giải thích:** Lớp UBI (`drivers/mtd/ubi`) nằm giữa MTD và UBIFS, phụ trách wear leveling và bad block management cho NAND Flash.

**Question 5:** What mandatory step must be executed after flashing a UBI image with `nandwrite` before a UBIFS volume can be mounted by the kernel?
A. Run `flash_erase /dev/mtd2 0 0`
B. Execute `ubiattach /dev/ubi_ctrl -m <mtd_num>` to attach the MTD partition to UBI
C. Format the partition using `mkfs.ext4`
D. Run `nanddump` to verify bad blocks

> **Đáp án đúng:** **B**
> **Giải thích:** Phải chạy `ubiattach` để liên kết phân vùng MTD với tầng UBI (tạo thiết bị `/dev/ubi0`) trước khi gọi `mount -t ubifs`.
