# Chương 8: Device Driver Basics (LOS201)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Embedded_Linux_Chapter8.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 8 trang bị nền tảng toàn diện về **Linux Device Driver**: 3 nhóm thiết bị (**Character, Block, Network**), cơ chế **Loadable Kernel Modules (LKM)** & bộ lệnh (`insmod, rmmod, modprobe, lsmod, depmod, modinfo`), biên dịch **Out-of-tree**, **Character Driver (`file_operations`, `unlocked_ioctl`, Major/Minor)**, quản lý `/dev` (**`udev, mdev, eudev`**), điều khiển ngoại vi từ User Space và ghép nối **`platform_driver`** qua **Device Tree (`compatible`)**.

---

## 2. Kiến thức cốt lõi chi tiết

### 8.1 Ba phân loại thiết bị trong Linux

| Loại thiết bị | Cơ chế dữ liệu | Có tệp trong `/dev`? | Ví dụ |
| :--- | :--- | :---: | :--- |
| **Character Devices** | Dòng ký tự nối tiếp (*unbuffered I/O*) | **Có** | UART/Serial, GPIO, Cảm biến, Bàn phím |
| **Block Devices** | Theo khối (*buffered mass storage*) | **Có** | Hard Disk, SD Card, eMMC |
| **Network Devices** | Gói tin qua **Socket API** | **KHÔNG** | Ethernet (`eth0`), Bluetooth |

### 8.2–8.3 Loadable Kernel Modules (LKM) & Biên dịch Out-of-tree
- **LKM (`.ko`):** Nạp/gỡ driver lúc runtime không cần biên dịch lại Kernel hay reboot.
- **Công cụ quản lý:** `insmod` (nạp thủ công đường dẫn đầy đủ, không giải quyết phụ thuộc), **`modprobe`** (tự động nạp mọi module phụ thuộc nhờ cơ sở dữ liệu `modules.dep` tạo bởi `depmod`), `rmmod` (gỡ và chạy `module_exit`), `lsmod`, `modinfo`.
- **Biên dịch chéo Out-of-tree:** `make -C $KDIR ARCH=arm CROSS_COMPILE=arm-linux-gnueabihf- M=$(PWD) modules`.

### 8.4–8.5 Character Driver, Major/Minor & Quản lý `/dev`
- **`file_operations`:** Ánh xạ `open, read, write, release, unlocked_ioctl` (thay `ioctl` cũ để bỏ **Big Kernel Lock — BKL**, tăng hiệu năng đa luồng).
- **Device Numbers:** **Major** định danh **Driver**; **Minor** định danh **thiết bị cụ thể**. Khuyên dùng **`alloc_chrdev_region()`** (cấp phát động tránh xung đột) thay vì `register_chrdev_region()` (tĩnh).
- **Quản lý `/dev`:** `udev` (Desktop, cần `systemd`), **`mdev`** (siêu nhẹ trong BusyBox cho nhúng), `eudev` (độc lập không cần `systemd`), hoặc `mknod` thủ công. Kiểm tra runtime qua `cat /proc/devices`, `ip link`, `/sys/class`.

### 8.6–8.7 User Space Control & Platform Driver + Device Tree Matching
- **User Space:** GPIO/LED qua `sysfs` (`/sys/class/gpio/export`), I2C qua `/dev/i2c-X` (`ioctl(fd, I2C_SLAVE, addr)`), SPI qua `/dev/spidevX.Y`.
- **Device Tree Matching:** Kernel so khớp thuộc tính **`compatible`** trong `.dts` với **`of_match_table`** (xuất qua `MODULE_DEVICE_TABLE(of, ...)`) của **`platform_driver`** để tự động gọi hàm **`.probe()`**.

```c
static const struct of_device_id mydrv_of_match[] = {
    { .compatible = "vendor,mydevice" },
    { /* sentinel */ }
};
MODULE_DEVICE_TABLE(of, mydrv_of_match);

static struct platform_driver mydrv = {
    .driver = { .name = "mydrv", .of_match_table = OF_MATCH_PTR(mydrv_of_match) },
    .probe  = mydrv_probe,
    .remove = mydrv_remove,
};
module_platform_driver(mydrv);
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **LKM (`.ko`)** | Mô-đun nhân tải động | Mở rộng Kernel lúc runtime không cần rebuild/reboot. |
| **Major / Minor Number** | Số định danh Driver / Thiết bị | Major xác định driver; Minor xác định từng thiết bị cụ thể. |
| **`file_operations`** | Bảng hàm thao tác tệp | Ánh xạ `open/read/write/unlocked_ioctl` tới hàm trong Driver. |
| **`alloc_chrdev_region()`** | Cấp phát số Major động | Phương pháp khuyến nghị để tránh xung đột số Major. |
| **`udev` / `mdev` / `eudev`** | Trình quản lý nút `/dev` | Desktop (`systemd`) / Nhúng siêu nhẹ (BusyBox) / Độc lập. |
| **`of_match_table`** | Bảng so khớp Device Tree | Liên kết chuỗi `compatible` trong `.dts` với hàm `.probe()`. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Major tĩnh vs. động:** **`alloc_chrdev_region()`** (động) luôn được khuyến nghị hơn `register_chrdev_region()` (tĩnh) để tránh trùng Major.
2. **`insmod` vs. `modprobe`:** Chỉ **`modprobe`** tự động giải quyết và nạp các module phụ thuộc qua `modules.dep`.
3. **Network Devices trong `/dev`:** **KHÔNG có tệp đại diện trong `/dev`** — truy xuất qua **Socket API**.
4. **Quản lý `/dev` trên hệ nhúng nhỏ:** Ưu tiên **`mdev`** (BusyBox) thay cho `udev` (nặng, phụ thuộc `systemd`).
5. **Khớp Driver với Device Tree:** Dựa vào thuộc tính **`compatible`** ↔ `of_match_table` (không phải tên file `.c`).
6. **`unlocked_ioctl`:** Thay thế `ioctl` cũ để loại bỏ **Big Kernel Lock (BKL)**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam LOS201

**Question 1:** Which category of Linux devices does NOT have a node inside `/dev` and is accessed via socket interfaces?  
- A. Character | B. Block | C. Network devices | D. Storage  
> **Đáp án:** **C** — Network devices không có nút trong `/dev`, dùng Socket API.

**Question 2:** What is the primary advantage of `modprobe` over `insmod`?  
- A. Requires absolute paths | B. Automatically resolves and loads required module dependencies | C. Bypasses `module_init()` | D. Compiles modules on the fly  
> **Đáp án:** **B** — `modprobe` tự động tra cứu và nạp toàn bộ phụ thuộc.

**Question 3:** Why is `alloc_chrdev_region()` preferred over `register_chrdev_region()`?  
- A. Hardcodes Major | B. Dynamically allocates an available Major number to prevent conflicts | C. Creates `/dev` nodes | D. Removes `file_operations`  
> **Đáp án:** **B** — Cấp phát động tránh xung đột số Major giữa các driver.

**Question 4:** In a resource-constrained BusyBox embedded Linux system, which lightweight utility manages dynamic `/dev` nodes?  
- A. `systemd-udevd` | B. `mdev` | C. `depmod` | D. `modalias`  
> **Đáp án:** **B** — `mdev` tích hợp trong BusyBox, siêu nhẹ cho hệ nhúng.

**Question 5:** What property in a Device Tree node matches physical hardware to a `platform_driver` via `of_match_table`?  
- A. `device_type` | B. `reg` | C. `compatible` | D. `status`  
> **Đáp án:** **C** — Chuỗi `compatible` kích hoạt hàm `.probe()` của driver tương ứng.
