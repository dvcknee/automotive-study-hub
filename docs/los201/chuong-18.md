# Chương 18: Kernel Debugging Techniques (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát 4 thách thức gỡ lỗi Kernel (`-O2`, Virtual Memory, Early Boot, Software vs Hardware Breakpoints trên Flash), kiến trúc `KGDB` (`kgdboc`/`kgdboe`, `kgdbwait`) vs `KDB` (self-hosted), GDB nâng cao (`.gdbinit`, `add-symbol-file` cho `.ko`, `scheduler-locking`, Core Dump), chẩn đoán khởi động sớm (`earlycon`, `Magic SysReq`, `__log_buf` qua U-Boot) và phân tích Kernel Oops bằng `addr2line` trên `vmlinux`.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 18 trang bị các kỹ thuật chuyên sâu để gỡ lỗi **Linux Kernel Space** — môi trường đặc quyền cao, tối ưu hóa mạnh (`-O2`) và gắn chặt với phần cứng: **KGDB/KDB**, **JTAG Hardware Breakpoints**, **Kernel Oops Analysis**, và chẩn đoán khởi động sớm.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Hiểu 4 thách thức gỡ lỗi Kernel (`-O2`, Virtual Memory, Early Boot, và lý do Flash/ROM bắt buộc dùng **Hardware Breakpoints**).
- **CLO 2:** Phân biệt và cấu hình **KGDB** (từ xa qua `kgdboc`/`kgdboe`, `kgdbwait`) vs **KDB** (nội tại, self-hosted).
- **CLO 3:** Dùng GDB nâng cao: `.gdbinit` macros, `add-symbol-file` cho **Loadable Kernel Modules (`.ko`)**, `set scheduler-locking on`, và `ulimit -c unlimited` (Core Dump).
- **CLO 4:** Chẩn đoán sự cố sớm với **`earlycon`/`CONFIG_EARLY_PRINTK`**, **Magic SysReq**, trích xuất **`__log_buf`** từ U-Boot và định vị dòng lỗi **Kernel Oops** bằng `addr2line -e vmlinux`.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Bốn Thách thức Gỡ lỗi Kernel & Software vs Hardware Breakpoints
1. **Compiler Optimization (`-O2`):** Inlining và tái sắp xếp lệnh khiến single-stepping trong GDB nhảy không tuyến tính.
2. **Virtual Memory & Context Switching:** Cô lập không gian địa chỉ gây khó theo vết dữ liệu xuyên ngữ cảnh.
3. **Early Boot Constraints:** Chưa có Serial driver hay memory mapping $\rightarrow$ debugger phần mềm chưa chạy được.
4. **Software vs Hardware Breakpoints:**
   - **Software Breakpoint:** Ghi đè lệnh trap vào RAM $\rightarrow$ **không hoạt động trên bộ nhớ chỉ đọc (Flash/ROM)**.
   - **Hardware Breakpoint:** Dùng thanh ghi so sánh địa chỉ trong CPU (số lượng hữu hạn) $\rightarrow$ **bắt buộc dùng cho Bootloader/Early Kernel chạy trên Flash/ROM** qua **JTAG Probe** (`OpenOCD`, `ST-LINK`, `SEGGER J-Link`).

### 2.2. So sánh `KGDB`, `KDB` và `JTAG Hardware Probe`

| Tiêu chí | `KGDB` (Kernel GDB) | `KDB` (Self-Hosted) | `JTAG Hardware Probe` |
| :--- | :--- | :--- | :--- |
| **Cần Host PC?** | **Có** (`kgdboc` Serial / `kgdboe` UDP) | **Không** (CLI ngay trên Target Console) | **Có** (Mạch nạp JTAG + Host PC) |
| **Giai đoạn hỗ trợ** | Sau khi Kernel bật Serial/Ethernet | Sau khi có Console | **Bootloader & Early Boot** (cả Flash/ROM) |

- **Cấu hình KGDB:** Bật `CONFIG_KGDB=y` và `CONFIG_DEBUG_INFO=y`; truyền **`kgdbwait`** trong Kernel Command Line để dừng sớm chờ Host GDB kết nối:
  ```bash
  # Trên Host PC:
  arm-linux-gnueabihf-gdb vmlinux
  (gdb) target remote udp:192.168.1.10:6443
  ```

### 2.3. Kỹ thuật GDB Nâng cao, Early Boot & Phân tích Kernel Oops
- **Loadable Kernel Modules (`.ko`):** Nạp động vào địa chỉ RAM khác nhau mỗi lần chạy $\rightarrow$ dùng **`add-symbol-file <module.ko> <addr>`** trong GDB.
- **Đa luồng & Core Dump:** `set scheduler-locking on` (khóa luồng khác khi step); `ulimit -c unlimited` rồi chạy `gdb <app> <core>` + `backtrace`.
- **Chẩn đoán Early Boot & Kernel Treo:**
  - **`earlycon` / `CONFIG_EARLY_PRINTK`:** Xuất log UART trước khi Serial driver chuẩn khởi tạo.
  - **Magic SysReq Key:** Tổ hợp phím / Serial Break ép Kernel in tiến trình hoặc reboot khẩn.
  - **Khôi phục `__log_buf` từ U-Boot:** Khi Kernel treo cứng không ra console, reboot vào U-Boot dùng lệnh đọc RAM (`md`) trích xuất ring buffer `__log_buf`.
- **Phân tích Kernel Oops bằng `addr2line`:**
  ```bash
  # BẮT BUỘC dùng tệp vmlinux gốc (có debug symbols), KHÔNG dùng zImage/uImage!
  arm-linux-gnueabihf-addr2line -e vmlinux 0xc0123456
  # Output: drivers/my_driver.c:123
  ```
  *(Hoặc dùng script `decode_stacktrace.sh` để giải mã toàn bộ Call Trace).*

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **`KGDB` / `KDB`** | GDB stub gỡ lỗi nhân từ xa qua Host / Trình gỡ lỗi CLI nội tại không cần Host |
| **`kgdbwait`** | Tham số boot ép Kernel dừng sớm chờ Host GDB kết nối |
| **Hardware Breakpoint** | Điểm dừng dùng thanh ghi CPU, bắt buộc cho mã chạy trên Flash/ROM |
| **`add-symbol-file`** | Lệnh GDB nạp bảng ký hiệu của module `.ko` tại địa chỉ RAM thực tế |
| **`earlycon` / `__log_buf`** | Xuất log UART cực sớm / Vùng đệm ring buffer `printk` trong RAM |
| **Kernel Oops** | Báo cáo lỗi nội bộ Kernel khi truy xuất bộ nhớ trái phép (vd NULL pointer) |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Đặt Software Breakpoint trên Flash/ROM:** Không thể ghi lệnh trap vào bộ nhớ chỉ đọc $\rightarrow$ bắt buộc dùng **Hardware Breakpoint** (JTAG).
2. **Nhầm `KDB` cần kết nối Host PC:** **`KDB`** là self-hosted chạy trực tiếp trên Target; chỉ **`KGDB`** mới kết nối Host GDB.
3. **Quên `add-symbol-file` khi debug module `.ko`:** Không ánh xạ được tên hàm/dòng code vì module nạp động.
4. **Dùng `zImage`/`uImage` với `addr2line`:** Ảnh nén đã mất debug symbols; bắt buộc dùng **`vmlinux`**.
5. **Dùng `printk()` thường cho lỗi trước khi có Serial driver:** Phải bật **`CONFIG_EARLY_PRINTK`** hoặc truyền **`earlycon`**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** Why are hardware breakpoints mandatory when debugging bootloader or early kernel code executing directly from read-only Flash?
A. Software breakpoints require Ethernet drivers
B. Software breakpoints require writing trap instructions into memory, which is impossible in read-only Flash
C. Flash disables `ptrace()`
D. Only hardware breakpoints work with `addr2line`

> **Đáp án đúng:** **B**
> **Giải thích:** Software Breakpoint phải ghi đè mã lệnh trap vào bộ nhớ nên không hoạt động trên Flash/ROM chỉ đọc.

**Question 2:** Which kernel boot parameter forces the Linux kernel to pause early and wait for a remote Host GDB connection?
A. `earlycon=ttyS0,115200`
B. `CONFIG_DEBUG_INFO=y`
C. `kgdbwait`
D. `ulimit -c unlimited`

> **Đáp án đúng:** **C**
> **Giải thích:** `kgdbwait` tạm dừng Kernel ở giai đoạn khởi động sớm để chờ Host GDB kết nối.

**Question 3:** Which GDB command loads the symbol table of a dynamically loaded kernel module (`.ko`) at its runtime RAM address?
A. `target remote udp:192.168.1.10:6443`
B. `add-symbol-file`
C. `set scheduler-locking on`
D. `decode_stacktrace.sh`

> **Đáp án đúng:** **B**
> **Giải thích:** `add-symbol-file` nạp bảng ký hiệu gỡ lỗi của tệp `.ko` vào đúng địa chỉ RAM được Kernel cấp phát.

**Question 4:** If a target board freezes during kernel boot with no console output, how can the raw `printk` log be recovered after rebooting into U-Boot?
A. Run `addr2line` inside U-Boot
B. Dump the `__log_buf` RAM region using U-Boot memory commands
C. Enable `scheduler-locking` in U-Boot
D. Send `SIGSEGV` to PID 1

> **Đáp án đúng:** **B**
> **Giải thích:** Đọc trực tiếp vùng đệm vòng `__log_buf` trong RAM bằng lệnh `md` của U-Boot để lấy log trước khi treo.

**Question 5:** Given a Kernel Oops with `pc : [<c0123456>]`, which tool and file locate the exact C filename and line number?
A. `readelf` on `uImage`
B. `objcopy` on `zImage`
C. `arm-linux-gnueabihf-addr2line` on `vmlinux`
D. `gdbserver` on `/dev/ttyS0`

> **Đáp án đúng:** **C**
> **Giải thích:** Chạy `arm-linux-gnueabihf-addr2line -e vmlinux 0xc0123456` trên tệp `vmlinux` chứa đầy đủ ký hiệu gỡ lỗi.
