# Chương 9: File Systems (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ kiến trúc VFS (`superblock`, `inode`, `dentry`, `file`), phân loại bộ nhớ lưu trữ (Raw Flash vs Block Device có FTL), so sánh các hệ thống tập tin (`ext2/3/4`, `ReiserFS`, `JFFS2`, `UBIFS`, `F2FS`, `SquashFS`, `EROFS`, `Overlayfs`), Pseudo FS (`/proc`, `/sys`, `devtmpfs`, `tmpfs`), boot NFS và các lệnh đóng gói/mount chuẩn.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 9 cung cấp kiến thức toàn diện về kiến trúc quản lý hệ thống tập tin trong Embedded Linux: lớp giao diện thống nhất **Virtual File System (VFS)**, đặc tính phần cứng của thiết bị lưu trữ (**Raw Flash** vs **Block Devices có FTL**), sự tiến hóa từ các hệ thống tập tin truyền thống sang các hệ thống tập tin nhúng chuyên dụng, hệ thống tập tin giả lập (**Pseudo File Systems**), boot qua mạng (**NFS**), và quy trình đóng gói, mount ảnh thực tế.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân tích khái niệm hệ thống tập tin, thiết bị khối (**Block Devices**), phân vùng (**Partitions**) và kiến trúc **Virtual File System (VFS)** với 4 đối tượng cốt lõi: `superblock`, `inode`, `dentry`, `file`.
- **CLO 2:** Phân biệt các dòng hệ thống tập tin truyền thống và đa năng (`ext2`, `ext3`, `ext4`, `ReiserFS`), hiểu cơ chế **Journaling**, **extents**, **delayed allocation** và sự tương thích với từng loại bộ nhớ vật lý (Raw NAND, NOR, eMMC, SD card).
- **CLO 3:** Đánh giá và so sánh các hệ thống tập tin nhúng hiện đại (`JFFS2`, `UBIFS`, `SquashFS`, `F2FS`, `EROFS`, `Overlayfs`) về thời gian mount, khả năng mở rộng (**scalability**), nén dữ liệu và quản lý hao mòn (**wear leveling**).
- **CLO 4:** Thao tác các hệ thống tập tin giả lập (`/proc`, `/sys`, `devtmpfs`, `tmpfs`), cấu hình boot RootFS qua **NFS** và sử dụng thành thạo lệnh tạo/mount ảnh (`dd`, `mkfs.ext4`, `mksquashfs`, `mkfs.ubifs`, `mount -o loop`).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Khái niệm Hệ thống tập tin & Kiến trúc Virtual File System (VFS)
- **Block Devices & Partitions:** Thiết bị khối lưu trữ dữ liệu theo các khối kích thước cố định (**fixed-size data blocks**); phân vùng chia thiết bị vật lý thành các đơn vị logic độc lập.
- **Virtual File System (VFS):** Lớp trừu tượng hóa cung cấp một giao diện lập trình thống nhất (`open`, `read`, `write`, `close`) cho ứng dụng tương tác với nhiều loại hệ thống tập tin khác nhau mà không cần biết cấu trúc lưu trữ bên dưới.
- **4 đối tượng cốt lõi của VFS:**
  1. `superblock`: Đại diện cho một hệ thống tập tin đã được mount.
  2. `inode`: Đại diện cho một tệp tin cụ thể — lưu **siêu dữ liệu (metadata)** và định danh tệp (không lưu tên tệp).
  3. `dentry` (*Directory Entry*): Ánh xạ tên đường dẫn (path name) sang `inode` tương ứng.
  4. `file`: Đại diện cho một thể hiện tệp đang mở tại thời điểm runtime (lưu con trỏ đọc/ghi, cờ mở tệp).
- **Luồng phân tầng VFS:**
  `Application Layer` $\rightarrow$ `VFS Layer` (`Block-based` / `Network FS` / `Pseudo FS` / `Special FS`) $\rightarrow$ `Page Cache` (hoặc `Direct I/O`) $\rightarrow$ `Block I/O Layer` $\rightarrow$ `I/O Scheduler` $\rightarrow$ `SCSI Layer` $\rightarrow$ `Block Device`.

### 2.2. Phân loại Bộ nhớ Lưu trữ & Sự tương thích với FS
- **Raw NAND (Không có FTL):** Bắt buộc dùng hệ thống tập tin nhận biết Flash (**flash-aware FS**) như **UBIFS** hoặc **YAFFS2** (thông qua lớp MTD).
- **eMMC / SD Card (Có FTL — Flash Translation Layer):** Phần cứng tích hợp bộ điều khiển FTL giả lập thiết bị khối tiêu chuẩn $\rightarrow$ dùng được **ext4**, **ext2**, hoặc tối ưu hơn là **F2FS**.
- **NOR Flash:** Hệ thống dung lượng nhỏ có thể dùng **JFFS2** (hoặc `ext2` trong một số trường hợp đặc thù).

### 2.3. Hệ thống tập tin truyền thống & Đa năng
- **ext2:** Nhẹ, **không có Journaling** $\rightarrow$ tốc độ cao nhưng rủi ro hỏng dữ liệu lớn khi mất điện đột ngột, buộc chạy `fsck` sau sự cố.
- **ext3:** Bổ sung **Journaling** giúp khôi phục nhanh sau sự cố mất nguồn.
- **ext4:** Sử dụng **extents** và **delayed allocation**; là FS mặc định của Linux hiện đại nhờ cân bằng tốt giữa hiệu năng, độ tin cậy và khả năng mở rộng.
- **ReiserFS (Legacy / Deprecated):** Từng nổi bật về xử lý nhiều tệp nhỏ nhờ cấu trúc B-tree và **tail packing**, nhưng đã bị loại bỏ khỏi Linux Kernel hiện đại. *Bài học kỹ thuật:* Hiệu năng đơn thuần không đủ — khả năng bảo trì (**maintenance**) và sự hỗ trợ lâu dài của cộng đồng mới quyết định sức sống của một hệ thống tập tin.

### 2.4. Hệ thống tập tin Nhúng chuyên dụng (Embedded FS)
- **JFFS2 (Journaling Flash File System 2):** Thiết kế cho Raw Flash qua lớp MTD (NOR hoặc NAND nhỏ). Nhược điểm chí mạng: phải quét toàn bộ Flash khi mount để dựng bảng chỉ mục trong RAM (**mount time $= O(n)$** theo dung lượng Flash) $\rightarrow$ khởi động cực chậm trên Flash lớn (**poor scalability**). Không dùng trên eMMC/SD.
- **UBIFS (Unsorted Block Image FS):** Hệ thống tập tin nhận biết Flash cho **NAND Flash dung lượng lớn** (chạy trên lớp UBI). Hỗ trợ wear leveling, journaling và scalability vượt trội so với JFFS2.
- **F2FS (Flash-Friendly File System):** Hệ thống tập tin đọc/ghi cấu trúc dạng nhật ký (**log-structured**) tối ưu cho thiết bị khối có **FTL** (eMMC, SD card), giúp giảm **write amplification**. Phổ biến trên Android và Raspberry Pi OS.
- **cramfs (Obsolete):** Hệ thống tập tin nén chỉ đọc đời cũ, nhiều giới hạn, đã lỗi thời.
- **SquashFS:** Hệ thống tập tin nén **chỉ đọc (Read-only)** hiệu năng cao, tỷ lệ nén lớn (`xz`/`gzip`), dùng rộng rãi cho firmware và RootFS nhúng.
- **EROFS (Enhanced Read-Only FS):** Thế hệ kế nhiệm hiện đại của SquashFS, tốc độ mount nhanh hơn và hiệu năng đọc ngẫu nhiên (**random read**) vượt trội; được dùng trong phân vùng hệ thống Android và firmware mới.
- **Overlayfs:** Hệ thống tập tin phân tầng hợp nhất một lớp **chỉ đọc (lower layer)** (ví dụ SquashFS) với một lớp **ghi được (upper layer)** (ví dụ `tmpfs` hoặc `ext4`), rất phổ biến cho container và RootFS nhúng.

### 2.5. Hệ thống tập tin Giả lập (Pseudo FS) & Boot qua NFS
- **Pseudo File Systems:**
  - `/proc`: Xuất thông tin runtime của Kernel (tiến trình, RAM, CPU, thống kê hệ thống).
  - `/sys`: Xuất cấu trúc mô hình thiết bị Kernel (bus, driver, devices).
  - `devtmpfs`: Tự động tạo các nút thiết bị trong `/dev` ngay từ giai đoạn boot sớm (nền tảng cho `udev`/`mdev`).
  - `tmpfs`: Lưu trữ trực tiếp trong **RAM** (dùng cho `/tmp`, `/run`), dữ liệu mất hoàn toàn khi reboot (**volatile**).
- **Network File System (NFS — Boot RootFS qua mạng LAN):**
  ```bash
  # Trên máy Host (/etc/exports):
  /nfsroot 192.168.1.0/24(rw,sync,no_root_squash,no_subtree_check)
  exportfs -ra
  systemctl restart nfs-kernel-server
  ```
  ```text
  # Tham số Kernel trong U-Boot trên Target:
  setenv bootargs root=/dev/nfs nfsroot=192.168.1.1:/nfsroot ip=dhcp
  boot
  ```

### 2.6. Quy trình Tạo, Định dạng & Mount ảnh FS
```bash
# 1. Tạo tệp ảnh ext4 64MB và định dạng
dd if=/dev/zero of=rootfs.img bs=1M count=64
mkfs.ext4 rootfs.img

# 2. Tạo tệp ảnh nén SquashFS từ thư mục rootfs/
mksquashfs rootfs/ rootfs.sqsh -comp xz -b 1M -noappend

# 3. Tạo tệp ảnh UBIFS cho NAND Flash
mkfs.ubifs -r rootfs/ -m 2048 -e 131072 -c 512 -o rootfs.ubifs

# 4. Mount tệp ảnh vào hệ thống qua loop device
mount -o loop rootfs.img /mnt
mount -t squashfs rootfs.sqsh /mnt
```

### 2.7. Bảng so sánh tổng hợp

| Tiêu chí | EXT4 | F2FS | JFFS2 | SquashFS |
| :--- | :--- | :--- | :--- | :--- |
| **Loại FS** | Block FS | Block FS (Flash-aware) | Flash FS (MTD) | Read-only FS |
| **Lưu trữ phù hợp** | eMMC / SD (FTL) | eMMC / SD (FTL) | Raw NOR / NAND nhỏ | Mọi dạng ảnh |
| **Đọc / Ghi** | Read/Write | Read/Write | Read/Write | **Read-only** |
| **Tối ưu hóa** | Đa mục đích | Giảm write amplification | Wear leveling cho Raw Flash | Tỷ lệ nén rất cao |
| **Thời gian Mount** | Nhanh | Nhanh | **Chậm** ($O(n)$ scan) | Nhanh |
| **Scalability** | Cao | Cao | Kém trên Flash lớn | Cao |
| **Nén tích hợp** | Không | Không | Có (nhưng chậm) | **Có** (`xz`/`gzip`) |
| **Hạn chế chính** | Không tối ưu Flash | Yêu cầu FTL | Không dùng cho NAND lớn / eMMC | Không ghi được runtime |

| Pseudo FS | Mount point | Bản chất lưu trữ | Chức năng chính |
| :--- | :--- | :--- | :--- |
| `/proc` | `/proc` | Ảo (Virtual / RAM) | Xuất thông số Kernel, tiến trình, CPU, RAM |
| `/sys` | `/sys` | Ảo (Virtual / RAM) | Xuất cây thiết bị, bus, driver theo Kernel device model |
| `devtmpfs` | `/dev` | Ảo (Virtual / RAM) | Tự động tạo các nút thiết bị phần cứng từ lúc boot sớm |
| `tmpfs` | `/tmp`, `/run` | RAM (Volatile) | Lưu tệp tạm tốc độ cao, mất sạch khi reboot |

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **VFS (Virtual File System)** | Lớp trừu tượng cung cấp giao diện truy xuất thống nhất cho nhiều loại FS |
| **Superblock** | Đối tượng VFS đại diện cho một hệ thống tập tin đã được mount |
| **Inode** | Đối tượng VFS lưu siêu dữ liệu (metadata) và định danh tệp (không lưu tên tệp) |
| **Dentry (Directory Entry)** | Cấu trúc VFS ánh xạ tên đường dẫn sang `inode` tương ứng |
| **Journaling** | Ghi nhật ký giao dịch trước khi ghi chính thức để chống hỏng dữ liệu khi mất nguồn |
| **FTL (Flash Translation Layer)** | Lớp phần cứng/firmware trong eMMC/SD biến Raw Flash thành thiết bị khối tiêu chuẩn |
| **JFFS2** | Hệ thống tập tin Raw Flash cũ, thời gian mount $O(n)$ theo dung lượng |
| **UBIFS** | Hệ thống tập tin hiện đại cho NAND dung lượng lớn, hỗ trợ journaling và scalability cao |
| **F2FS** | Hệ thống tập tin log-structured tối ưu cho eMMC/SD (có FTL), giảm write amplification |
| **SquashFS / EROFS** | Hệ thống tập tin nén chỉ đọc hiệu năng cao cho firmware và RootFS nhúng |
| **Overlayfs** | Hệ thống tập tin phân tầng ghép lớp chỉ đọc (lower) và lớp ghi được (upper) |
| **tmpfs** | Hệ thống tập tin lưu trên RAM, dữ liệu mất hoàn toàn khi khởi động lại |
| **NFS (Network File System)** | Giao thức cho phép mount RootFS từ máy chủ host qua mạng LAN |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Dùng JFFS2 trên eMMC / SD Card:**
   - **Bẫy:** Tưởng JFFS2 là FS nhúng nên chạy tốt trên SD card/eMMC.
   - **Đúng:** JFFS2 chỉ dành cho **Raw Flash (qua MTD)**. eMMC và SD đã có FTL nên phải dùng `ext4`, `F2FS` hoặc `SquashFS`.
2. **Thời gian mount của JFFS2 trên Flash dung lượng lớn:**
   - **Bẫy:** Nghĩ JFFS2 mount nhanh như `ext4` hoặc `UBIFS`.
   - **Đúng:** JFFS2 phải quét toàn bộ Flash lúc mount để dựng chỉ mục trong RAM $\rightarrow$ độ phức tạp **$O(n)$**, gây trễ boot nặng trên NAND lớn.
3. **Nhầm vai trò `inode` và `dentry` trong VFS:**
   - **Bẫy:** Nghĩ tên tệp (filename) nằm trong `inode`.
   - **Đúng:** `inode` chỉ lưu metadata và định danh tệp; tên tệp và ánh xạ đường dẫn sang `inode` do **`dentry`** quản lý.
4. **Cố ghi trực tiếp vào phân vùng SquashFS:**
   - **Bẫy:** Cho rằng có thể tạo/sửa file runtime trên SquashFS.
   - **Đúng:** SquashFS là **Read-only FS**. Muốn ghi runtime phải ghép thêm lớp ghi được thông qua **Overlayfs**.
5. **Nhầm lẫn giữa `/proc` và `/tmp` (`tmpfs`):**
   - **Bẫy:** Đánh đồng cả hai đều là thư mục tạm trên đĩa.
   - **Đúng:** `/proc` là Pseudo FS xuất dữ liệu runtime của Kernel; `/tmp` thường mount bằng `tmpfs` (lưu trên RAM thực tế) để chứa tệp tạm của ứng dụng.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** In the Linux Virtual File System (VFS) architecture, which data structure is specifically responsible for mapping directory path names to their corresponding inodes?
A. `superblock`
B. `inode`
C. `dentry`
D. `file`

> **Đáp án đúng:** **C**
> **Giải thích:** `dentry` (Directory Entry) ánh xạ tên đường dẫn tới `inode` tương ứng, còn `inode` chỉ chứa metadata và định danh tệp.

**Question 2:** Why is JFFS2 considered unsuitable for embedded systems utilizing large NAND flash memory chips?
A. It does not support read-only operations
B. It scans the entire flash memory at mount time, leading to an $O(n)$ mount time and slow boot
C. It requires a hardware Flash Translation Layer (FTL) to function
D. It lacks support for MTD devices

> **Đáp án đúng:** **B**
> **Giải thích:** JFFS2 quét toàn bộ Flash khi mount để dựng bảng chỉ mục trong RAM nên thời gian boot tăng tuyến tính $O(n)$ theo dung lượng Flash.

**Question 3:** Which file system is specifically optimized for block storage devices with an integrated FTL (such as eMMC and SD cards) by utilizing a log-structured layout to reduce write amplification?
A. UBIFS
B. JFFS2
C. F2FS
D. SquashFS

> **Đáp án đúng:** **C**
> **Giải thích:** F2FS (Flash-Friendly File System) dùng cấu trúc log-structured dành riêng cho thiết bị khối có FTL (eMMC, SD card) nhằm giảm hệ số khuếch đại ghi.

**Question 4:** Which pseudo file system automatically creates hardware device node entries inside the `/dev` directory during early kernel boot?
A. `/sys`
B. `/proc`
C. `devtmpfs`
D. `tmpfs`

> **Đáp án đúng:** **C**
> **Giải thích:** `devtmpfs` được Kernel mount vào `/dev` ngay từ giai đoạn boot sớm để tự động tạo các nút thiết bị phần cứng.

**Question 5:** What is the primary characteristic of SquashFS when deployed in embedded firmware root filesystems?
A. Log-structured read/write access with wear leveling
B. High-performance read-only compressed storage
C. In-memory volatile file storage
D. Dynamic block formatting via FTL

> **Đáp án đúng:** **B**
> **Giải thích:** SquashFS là hệ thống tập tin chỉ đọc nén hiệu năng cao, giúp tối ưu dung lượng lưu trữ cho firmware và RootFS nhúng.
