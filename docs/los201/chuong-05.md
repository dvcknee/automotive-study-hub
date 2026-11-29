# Chương 5: Kernel Initialization (LOS201)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Embedded_Linux_Chapter5.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 5 phân tích trọn vẹn luồng khởi tạo Linux Kernel: giải phẫu các dạng **Kernel Image (`vmlinux, Image, zImage, bzImage, FIT`)**, phân biệt **Bootloader vs. Bootstrap Loader**, điểm nhập Assembly **`head.o` (`head.S`)** bật MMU, điểm nhập C **`start_kernel()`**, tham số **Kernel Command Line (`__setup`)**, 8 cấp độ **Initcall** + giải phóng **`.init.text`**, tạo tiến trình **PID 0 / PID 1 / PID 2** và bàn giao sang User Space.

---

## 2. Kiến thức cốt lõi chi tiết

### 5.1 Giải phẫu các dạng Kernel Image

| Định dạng | Debug Symbols | Nén | Ứng dụng điển hình |
| :--- | :---: | :---: | :--- |
| **`vmlinux`** | Có (ELF) | Không | Phân tích & debug trên Host |
| **`Image`** | Đã loại bỏ | Không | **ARM64 (AArch64)** — Raspberry Pi 4/5 *(không qua bước giải nén Bootstrap)* |
| **`zImage` / `bzImage`** | Đã loại bỏ | Có (`piggy.gz`) | **ARM32 (`zImage`)**, **x86 (`bzImage`)** — tự giải nén nhờ Bootstrap Loader |
| **`FIT Image`** | Đã loại bỏ | Tùy chọn | NXP i.MX8, TI AM62x, RK3588 — gộp Kernel + DTB + Initramfs + chữ ký số |

### 5.2–5.4 Luồng khởi tạo từ Power-On đến `start_kernel()` & PID 0/1/2
- **Bootloader vs. Bootstrap Loader:** **U-Boot/GRUB** nạp tệp Kernel từ Flash vào RAM; **Bootstrap Loader** (đóng gói sẵn đầu `zImage/bzImage`) giải nén `piggy.gz`.
- **Luồng thực thi:** `Boot ROM` $\rightarrow$ `Bootloader` $\rightarrow$ `Bootstrap` $\rightarrow$ **`head.o` (`head.S`)** *(cấu hình CPU & **bật MMU** chuyển từ địa chỉ vật lý sang bộ nhớ ảo)* $\rightarrow$ **`start_kernel()`** (`init/main.c` — khởi tạo bộ nhớ, Scheduler, ngắt, `setup_arch()`, **không bao giờ trả về**).
- **`rest_init()` tạo 3 luồng nền tảng:**
  - **PID 0 (`idle thread` / `cpu_idle()`):** Luồng boot ban đầu chuyển thành vòng lặp nhàn rỗi CPU 0 (SMP đánh thức các nhân phụ qua `smp_init()`).
  - **PID 1 (`kernel_init` $\rightarrow$ `/sbin/init`):** Chạy `do_initcalls()`, giải phóng `.init.text` rồi chuyển sang tiến trình init User Space.
  - **PID 2 (`kthreadd`):** Quản lý toàn bộ các Kernel background threads.

### 5.5–5.7 Kernel Command Line, 8 cấp Initcall & Tìm kiếm `init`
- **Kernel Command Line:** VD `console=ttyS0 root=/dev/mmcblk0 init=/sbin/init` — liên kết tới hàm C qua macro **`__setup("param=", func)`**.
- **8 cấp độ Initcall (thứ tự cố định):** `early` $\rightarrow$ `core` $\rightarrow$ `postcore` $\rightarrow$ `arch` $\rightarrow$ `subsys` $\rightarrow$ `fs` $\rightarrow$ `device` $\rightarrow$ `late`. Toàn bộ mã đặt trong **`.init.text`** và bị **`free_initmem()` thu hồi RAM** ngay sau khi boot xong.
- **Thứ tự tìm kiếm tiến trình `init` User Space:** (1) tham số `init=` trên cmdline *(cao nhất)* $\rightarrow$ (2) `/sbin/init` $\rightarrow$ (3) `/etc/init` $\rightarrow$ (4) `/bin/init` $\rightarrow$ (5) `/bin/sh` $\rightarrow$ không thấy thì **Kernel Panic (`No working init found`)**.
- **Init nhẹ cho nhúng:** *BusyBox init, runit, s6, OpenRC* (nhẹ hơn nhiều so với `systemd`).

```bash
cat /proc/cmdline                              # Xem tham số Kernel Command Line
ps -p 1 -o comm,pid,user                       # Xác nhận tiến trình PID 1
dmesg | grep -i "Freeing unused kernel memory" # Xác nhận đã giải phóng .init.text
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **`vmlinux` / `zImage` / `Image`** | Các dạng ảnh Kernel | ELF debug / nén tự giải nén (ARM32) / nhị phân thô không nén (ARM64). |
| **Bootstrap Loader** | Trình tự giải nén đầu Kernel | Giải nén `piggy.gz` nhúng trong `zImage/bzImage`. |
| **`head.o` (`head.S`)** | Điểm nhập Assembly Kernel | Cấu hình CPU sớm và **bật MMU** trước khi gọi `start_kernel()`. |
| **`__setup` macro** | Vĩ lệnh ánh xạ tham số boot | Nối tham số Kernel Command Line với hàm C xử lý qua linker table. |
| **Initcall & `.init.text`** | Phân cấp khởi tạo & Vùng nhớ tạm | 8 tầng khởi tạo driver; thu hồi RAM bởi `free_initmem()` sau boot. |
| **`kthreadd` (PID 2)** | Daemon quản lý luồng nhân | Khởi tạo và quản lý toàn bộ các Kernel threads nền. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **U-Boot giải nén `zImage`?** **SAI** — U-Boot chỉ nạp `zImage` vào RAM; **Bootstrap Loader** bên trong `zImage` mới tự giải nén `piggy.gz`.
2. **ARM64 (`AArch64`) có giải nén `Image` không?** **KHÔNG** — ARM64 dùng `Image` không nén trực tiếp.
3. **PID ban đầu của `start_kernel()`:** Là **PID 0** (sau đó `rest_init()` mới sinh **PID 1** `kernel_init` và **PID 2** `kthreadd`).
4. **Độ ưu tiên đường dẫn `init`:** Tham số **`init=`** trên Command Line ưu tiên cao hơn `/sbin/init`.
5. **Số phận `.init.text`:** Bị **`free_initmem()` giải phóng hoàn toàn** để trả RAM cho User Space sau khi boot xong.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam LOS201

**Question 1:** How is the kernel image typically handled during boot on 64-bit ARM64 (AArch64) architectures such as Raspberry Pi 4/5?  
- A. Decompressed via `piggy.gz` | B. Deployed as an uncompressed `Image` binary without bootstrap decompression | C. Executed in Boot ROM | D. Decompressed by GRUB  
> **Đáp án:** **B** — ARM64 chạy tệp `Image` không nén, không qua bước giải nén Bootstrap.

**Question 2:** Which assembly file serves as the initial execution entry point (`head.o`) responsible for setting up the CPU and enabling the MMU before jumping to `start_kernel()`?  
- A. `main.c` | B. `head.S` | C. `init.c` | D. `setup.c`  
> **Đáp án:** **B** — `head.S` cấu hình CPU sớm và bật MMU trước khi gọi `start_kernel()`.

**Question 3:** What memory management action is performed by `free_initmem()` after the kernel finishes executing all `do_initcalls()` routines?  
- A. Allocates swap space | B. Frees memory occupied by `.init.text` to reclaim RAM for User Space | C. Clears PID 0 page tables | D. Erases `vmlinux` symbols  
> **Đáp án:** **B** — Thu hồi RAM vùng `.init.text` trả cho User Space.

**Question 4:** If the kernel command line does NOT explicitly define an `init=` parameter, what is the first default path checked by the kernel?  
- A. `/sbin/init` | B. `/etc/init` | C. `/bin/init` | D. `/bin/sh`  
> **Đáp án:** **A** — Thứ tự mặc định: `/sbin/init → /etc/init → /bin/init → /bin/sh`.

**Question 5:** Which PID is assigned to `kthreadd`, the kernel daemon thread created during `rest_init()`?  
- A. PID 0 | B. PID 1 | C. PID 2 | D. PID 3  
> **Đáp án:** **C** — PID 0 là `idle`, PID 1 là `kernel_init`, PID 2 là `kthreadd`.
