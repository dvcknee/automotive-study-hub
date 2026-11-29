# Chương 12: Embedded Development Environment (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ môi trường phát triển chéo (Cross-Development), Native vs Cross Build, gỡ lỗi phần cứng JTAG (4–5 chân: `TDI`, `TDO`, `TCK`, `TMS`, `TRST` — đã sửa lỗi typo `TSK` từ slide) vs SWD (2 chân: `SWCLK`, `SWDIO`), cảnh báo an toàn không nối `VCC`, dịch vụ mạng `TFTP`/`DHCP`/`NFS`, Serial Console (`115200n8`) và quy trình `SCP`/`SSH`.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 12 trình bày kiến trúc **môi trường phát triển chéo (Cross-Development Environment)** chuyên nghiệp cho Embedded Linux: bộ công cụ **Cross Toolchain**, gỡ lỗi phần cứng cấp thấp (**JTAG/SWD**), bộ ba dịch vụ boot mạng (**TFTP**, **DHCP**, **NFS**), giao tiếp **Serial Console (UART)** và quy trình triển khai ứng dụng qua **SSH/SCP**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân biệt **Native Build** và **Cross Build**, hiểu 4 thành phần cốt lõi trên máy Host (Cross Toolchain, RootFS, Debug/Dev Tools, Network Servers).
- **CLO 2:** So sánh chuẩn gỡ lỗi phần cứng **JTAG** vs **SWD**, các công cụ (`OpenOCD`, `pyOCD`, `J-Link`) và nguyên tắc an toàn nguồn điện khi nối mạch nạp.
- **CLO 3:** Cấu hình bộ ba dịch vụ mạng khởi động: **TFTP Server** (`UDP 69`), **DHCP Server** (`UDP 67/68`) và **NFS Server** (`/etc/exports` với `no_root_squash`), kết hợp luồng boot mạng từ **U-Boot**.
- **CLO 4:** Cấu hình **Serial Console (UART `115200n8`)** bằng `picocom`/`minicom`/`screen` và triển khai nhị phân qua **SCP/SSH**.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Cross-Development & Cross Toolchain
- **Lý do:** Bo mạch nhúng (Target — ARM/RISC-V) hạn chế CPU/RAM/Flash nên mã nguồn được biên dịch trên máy Host mạnh (x86/x86_64) rồi nạp sang Target.
- **Native Build vs Cross Build:**
  - Native: `gcc hello.c -o hello_x86` $\rightarrow$ `file hello_x86`: `ELF 64-bit LSB executable, x86-64`.
  - Cross: `arm-linux-gnueabihf-gcc hello.c -o hello_arm` $\rightarrow$ `file hello_arm`: `ELF 32-bit LSB executable, ARM`.
- **Các nguồn Toolchain phổ biến:** **Linaro** (prebuilt cho ARM/ARM64), **crosstool-NG** (tùy biến sâu `gcc`/`glibc`/`musl`), **Buildroot / Yocto** (tự sinh toolchain + `sysroot` đồng bộ với RootFS).

### 2.2. Gỡ lỗi Phần cứng (`JTAG` vs `SWD`) & An toàn Nguồn
- Cho phép **Early Boot Debugging** (trước cả khi Bootloader/Kernel chạy): dừng CPU, step từng lệnh, đọc/ghi thanh ghi và RAM/Flash.
- **Công cụ:** `OpenOCD` (mã nguồn mở, hỗ trợ ST-Link/CMSIS-DAP), `pyOCD` (Python cho Cortex-M), **SEGGER J-Link** (công nghiệp, tốc độ cao).

| Tiêu chí | JTAG | SWD (Serial Wire Debug) |
| :--- | :--- | :--- |
| **Số chân tín hiệu** | **4–5 chân** (`TDI`, `TDO`, `TCK`, `TMS`, `TRST`) | **2 chân** (`SWCLK`, `SWDIO`) |
| **Ứng dụng** | Legacy, đa kiến trúc, Boundary Scan đa chip | Chuẩn hiện đại ARM Cortex, tiết kiệm tối đa GPIO |

> **CẢNH BÁO AN TOÀN:** Khi bo mạch Target đã được cấp nguồn từ bộ nguồn ngoài, **TUYỆT ĐỐI KHÔNG nối chân `VCC`** giữa mạch nạp Debugger và bo mạch Target để tránh xung đột nguồn gây cháy MCU.

### 2.3. Bộ ba Dịch vụ Mạng (`TFTP`, `DHCP`, `NFS`) & U-Boot Network Boot

| Dịch vụ | Giao thức / Cổng | Nhiệm vụ trong luồng Boot | Tệp cấu hình chính |
| :--- | :--- | :--- | :--- |
| **TFTP Server** | `UDP 69` | Nạp ảnh Kernel (`zImage`/`uImage`) và `.dtb` vào RAM | `/etc/default/tftpd-hpa` |
| **DHCP Server** | `UDP 67/68` | Cấp IP động + truyền tham số boot (IP TFTP/NFS) | `/etc/dhcp/dhcpd.conf` |
| **NFS Server** | `TCP/UDP 2049` | Export cây RootFS (`/nfsroot`) cho Target mount làm `/` | `/etc/exports` |

```bash
# 1. Cấu hình TFTP (/etc/default/tftpd-hpa):
TFTP_USERNAME="tftp"
TFTP_DIRECTORY="/srv/tftp"
TFTP_ADDRESS="0.0.0.0:69"
TFTP_OPTIONS="--secure"

# 2. Cấu hình NFS (/etc/exports) — BẮT BUỘC có no_root_squash!
/nfsroot 192.168.1.0/24(rw,sync,no_root_squash,no_subtree_check)
sudo exportfs -ra && sudo systemctl restart nfs-kernel-server
```
```text
# 3. Luồng boot mạng U-Boot: Power ON -> DHCP -> TFTP Fetch Kernel/DTB -> Boot Kernel -> Mount NFS RootFS
setenv bootargs root=/dev/nfs nfsroot=192.168.1.1:/nfsroot ip=dhcp
boot
```

### 2.4. Serial Console (UART) & Quy trình `SCP`/`SSH`
- **Cổng UART phổ biến:** `UART0 (ttyS0)` = Primary Console, `UART1 (ttyS1)` = Debug Console, `UART2 (ttyS2)` = Peripheral.
- **Kernel bootargs:** `console=ttyS0,115200n8` (hoặc xuất song song 2 cổng: `console=ttyS0,115200 console=ttyS1,115200`).
- **Công cụ trên Host:** `picocom -b 115200 /dev/ttyUSB0`, `minicom -D /dev/ttyUSB0 -b 115200`, `screen /dev/ttyUSB0 115200`.
- **Triển khai ứng dụng qua mạng:**
  ```bash
  scp app root@192.168.1.100:/root/
  ssh root@192.168.1.100
  chmod +x app && ./app
  ```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Cross Toolchain** | Bộ công cụ chạy trên Host (x86) sinh mã máy cho kiến trúc Target (ARM/RISC-V) |
| **Early Boot Debugging** | Gỡ lỗi ở mức phần cứng CPU trước khi Bootloader hoặc OS khởi động |
| **JTAG / SWD** | Giao diện gỡ lỗi phần cứng 4–5 dây / chuẩn 2 dây (`SWCLK`, `SWDIO`) của ARM |
| **OpenOCD** | Máy chủ gỡ lỗi mã nguồn mở kết nối Debug Probe với GDB |
| **TFTP (`UDP 69`)** | Giao thức truyền tệp đơn giản để Bootloader tải Kernel/DTB vào RAM |
| **`no_root_squash`** | Tùy chọn `/etc/exports` giữ nguyên quyền `root` cho bo Target trên NFS RootFS |
| **Serial Console (`115200n8`)** | Giao diện dòng lệnh tương tác với Kernel qua UART (115200 bps, 8-bit, no parity, 1 stop) |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Chép file biên dịch bằng `gcc` (x86) sang chạy trên bo ARM:** Báo lỗi `cannot execute binary file: Exec format error`; bắt buộc dùng cross compiler (`arm-linux-gnueabihf-gcc`) và kiểm tra bằng lệnh `file`.
2. **Nối chân `VCC` của Debugger khi Target đã có nguồn riêng:** Gây xung đột điện áp, nguy cơ cháy vi điều khiển.
3. **Nhầm vai trò TFTP và NFS:** **TFTP** chỉ tải file ảnh tĩnh (`zImage`, `.dtb`) trong pha Bootloader; **NFS** mới mount cây RootFS (`/`) trong pha runtime.
4. **Quên `no_root_squash` trong `/etc/exports`:** User `root` trên Target bị hạ quyền thành `nobody`, không tạo được thiết bị `/dev` hay ghi `/etc` $\rightarrow$ **Kernel Panic**.
5. **Nhầm số chân SWD với JTAG:** SWD chỉ cần **2 chân** (`SWCLK`, `SWDIO`), không phải 4–5 chân như JTAG.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** When deploying a compiled binary to an ARM target board, which command on the host PC verifies that the binary was correctly cross-compiled for ARM rather than x86-64?
A. `ls -l hello_arm`
B. `file hello_arm`
C. `chmod +x hello_arm`
D. `exportfs -ra`

> **Đáp án đúng:** **B**
> **Giải thích:** Lệnh `file` đọc ELF header và xác nhận kiến trúc đích (ví dụ `ELF 32-bit LSB executable, ARM`).

**Question 2:** In an embedded Linux network boot workflow, what is the specific role of the **TFTP Server** (`UDP port 69`) compared to the **NFS Server**?
A. TFTP mounts the writable runtime root filesystem, while NFS assigns dynamic IP addresses
B. TFTP transfers the Kernel image (`zImage`/`uImage`) and `.dtb` into RAM during the bootloader stage, while NFS exports the root filesystem for runtime mounting
C. TFTP replaces UART as the primary serial console
D. TFTP compiles the Linux kernel on the target board

> **Đáp án đúng:** **B**
> **Giải thích:** U-Boot dùng TFTP (UDP 69) để tải ảnh Kernel và Device Tree vào RAM; sau đó Kernel dùng NFS để mount cây RootFS làm `/`.

**Question 3:** Why is the `no_root_squash` option mandatory in `/etc/exports` when hosting an NFS RootFS for an embedded target board?
A. It compresses the RootFS image to save bandwidth
B. It prevents the host NFS server from remapping the target's `root` user to an unprivileged anonymous user (`nobody`), avoiding boot/permission failures
C. It enables UDP port 69 for TFTP transfers
D. It disables Ethernet DHCP negotiation

> **Đáp án đúng:** **B**
> **Giải thích:** Thiếu `no_root_squash` khiến quyền `root` từ Target bị hạ xuống `nobody`, không thể truy cập/tạo nút thiết bị hệ thống dẫn tới Kernel Panic.

**Question 4:** How many mandatory signal pins does ARM's **Serial Wire Debug (SWD)** interface require, and what safety rule applies when connecting a hardware debugger to an externally powered target board?
A. 4 pins (`TDI`, `TDO`, `TCK`, `TMS`); always connect `VCC`
B. 2 pins (`SWCLK`, `SWDIO`); DO NOT connect the `VCC` pin when the target already has an external power supply
C. 2 pins (`TX`, `RX`); connect `VCC` to `12 V`
D. 5 pins including `TRST`; disconnect `GND`

> **Đáp án đúng:** **B**
> **Giải thích:** SWD chỉ cần 2 chân (`SWCLK`, `SWDIO`), và tuyệt đối không nối chân `VCC` của mạch nạp nếu bo Target đã có nguồn cấp riêng.

**Question 5:** Which host command opens a standard `115200 bps` serial console session to an embedded Linux board attached via USB-to-UART at `/dev/ttyUSB0`?
A. `scp -b 115200 /dev/ttyUSB0`
B. `picocom -b 115200 /dev/ttyUSB0`
C. `mount -t nfs /dev/ttyUSB0 /mnt`
D. `ssh 115200@/dev/ttyUSB0`

> **Đáp án đúng:** **B**
> **Giải thích:** `picocom -b 115200 /dev/ttyUSB0` (hoặc `minicom`/`screen`) mở phiên giao tiếp Serial Console chuẩn `115200 bps` qua USB-to-Serial.
