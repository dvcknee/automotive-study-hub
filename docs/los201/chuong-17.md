# Chương 17: Development Tools (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ mô hình gỡ lỗi từ xa `gdbserver` (`ptrace()`) + Cross-GDB, các lệnh GDB và Frontends (`DDD`, VS Code, Eclipse CDT, CLion), công cụ Profiling/Tracing (`top`, `perf`, `strace`, `Ftrace`, `LTTng`, `eBPF`, `Valgrind`), và bộ công cụ `GNU binutils` (`objdump`, `readelf`, `nm`, `objcopy`, `strip`, `addr2line`, `size`, `strings`).

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 17 cung cấp bộ công cụ kiểm thử, gỡ lỗi và đo kiểm hiệu năng cốt lõi trong Embedded Linux: **GDB / `gdbserver`**, công cụ theo vết & phân tích hiệu năng (**`perf`**, **`strace`**, **`eBPF`**, **`Valgrind`**) và bộ công cụ nhị phân **GNU `binutils`**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Làm chủ **GDB** cho gỡ lỗi nội cục, gỡ lỗi từ xa (**Remote Debugging** qua `gdbserver` + `ptrace()`) và phân tích **Core Dump** (Postmortem Analysis).
- **CLO 2:** Phân biệt các giao diện đồ họa gỡ lỗi (`DDD`, VS Code, Eclipse CDT, CLion).
- **CLO 3:** Vận dụng các công cụ Profiling & Tracing (`top`, `perf`, `strace`, `Ftrace`, `LTTng`, `eBPF`, `Valgrind`) để tìm CPU hotspots, system calls và lỗi bộ nhớ/luồng.
- **CLO 4:** Thành thạo bộ **GNU `binutils`** (`objdump`, `readelf`, `nm`, `objcopy`, `strip`, `addr2line`, `size`, `strings`).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Remote Debugging với `gdbserver` & Cross-GDB
- **Target** chạy `gdbserver` (nhẹ, điều khiển ứng dụng qua **`ptrace()`**); **Host PC** chạy Cross-GDB (giữ mã nguồn & bảng ký hiệu gỡ lỗi) kết nối qua TCP/IP hoặc Serial:
  ```bash
  # Trên Target:
  gdbserver :2345 ./myapp

  # Trên Host PC:
  arm-linux-gnueabihf-gdb ./myapp
  (gdb) target remote 192.168.1.100:2345
  ```
- **Lệnh GDB cốt lõi:** `break main`, `run`, `next` (step over), `step` (step into), `print x`, `backtrace`, `info registers`, `continue`.
- **Frontends:** `DDD` (legacy GUI vẽ đồ thị con trỏ), **VS Code + GDB**, **Eclipse CDT** (NXP/STM/Yocto), **CLion**.

### 2.2. Profiling & Tracing Tools (`perf`, `strace`, `eBPF`, `Valgrind`)

| Công cụ | Phân loại | Nhiệm vụ chính & Lệnh mẫu |
| :--- | :--- | :--- |
| **`top`** | Statistical Profiler | Tổng quan CPU/RAM theo thời gian thực |
| **`perf`** | Statistical Profiler | Tìm CPU hotspots & call graph: `perf record -g ./myapp && perf report` |
| **`strace`** | System Call Tracer | Theo vết system calls & signals: `strace -e trace=openat,read,write ./myapp` |
| **`Ftrace` / `LTTng`** | Event Tracer | Ghi vết chuỗi sự kiện Kernel và đo độ trễ |
| **`eBPF`** | Kernel Observability | Chạy tracer an toàn **trong Kernel không cần sửa/biên dịch lại nhân** (`opensnoop`, `execsnoop`, `tcpconnect`, `biolatency`) |
| **`Valgrind`** | Memory/Thread Profiler | Phát hiện memory leak, data race, deadlock (`Memcheck`, `Callgrind`, `Helgrind`) |

### 2.3. GNU Binary Utilities (`binutils`)
```text
firmware.elf (Code + Data + Debug Symbols) ──[ objcopy ]──► firmware.bin (Raw Bytes) ──► Flash / ROM
```

| Tiện ích | Chức năng cốt lõi |
| :--- | :--- |
| **`objdump`** | Dịch ngược mã máy (disassembly) và xem header ELF |
| **`readelf`** | Xem cấu trúc ELF và kiểm tra phụ thuộc thư viện `.so` |
| **`nm`** | Liệt kê bảng ký hiệu (symbols: tên hàm, biến) |
| **`objcopy`** | Chuyển đổi tệp ELF sang nhị phân thô **`.bin`** hoặc **`.hex`** để nạp Flash/ROM |
| **`strip`** | Xóa bảng ký hiệu gỡ lỗi khỏi ELF để **thu nhỏ kích thước file** (giữ nguyên định dạng ELF) |
| **`addr2line`** | Dịch địa chỉ bộ nhớ crash sang **`file.c:line`** (yêu cầu file ELF gốc có `-g`, chưa bị `strip`) |
| **`size` / `strings`** | Xem kích thước `.text`/`.data`/`.bss` / Liệt kê chuỗi ký tự in được trong file nhị phân |

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **`gdbserver` & `ptrace()`** | Daemon gỡ lỗi nhẹ trên Target dùng system call `ptrace()` kiểm soát tiến trình |
| **Postmortem Analysis** | Phân tích tệp core dump sau khi ứng dụng bị crash |
| **`perf` / `strace`** | Công cụ tìm CPU hotspots / Công cụ theo vết lời gọi hệ thống (system calls) |
| **`eBPF`** | Công nghệ chạy chương trình giám sát an toàn trong Kernel không cần sửa mã nhân |
| **`objcopy` / `strip`** | Chuyển ELF sang `.bin`/`.hex` / Xóa debug symbols để giảm dung lượng ELF |
| **`addr2line`** | Dịch địa chỉ bộ nhớ từ stack trace thành tên tệp nguồn và số dòng lệnh |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm `strip` với `objcopy`:** `strip` chỉ xóa debug symbols khỏi file ELF; muốn tạo file firmware thô `.bin`/`.hex` để nạp Flash bắt buộc dùng **`objcopy`**.
2. **Nhầm `strace` với `perf`:** `strace` theo vết ranh giới system call; `perf` đo tiêu thụ CPU và dựng call graph tìm hotspot.
3. **Chạy `addr2line` trên binary đã bị `strip`:** Bắt buộc phải chạy `addr2line` trên tệp ELF gốc có debug symbols (`-g`).
4. **Nghĩ `eBPF` phải biên dịch lại Linux Kernel:** Điểm mạnh cốt lõi của `eBPF` là chạy an toàn trong nhân **không cần sửa mã nguồn hay biên dịch lại Kernel**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** Which system call does `gdbserver` use on the target device to control and inspect a debugged process?
A. `fork()`
B. `ptrace()`
C. `mmap()`
D. `execve()`

> **Đáp án đúng:** **B**
> **Giải thích:** `gdbserver` sử dụng `ptrace()` để tạm dừng, đọc/ghi thanh ghi và kiểm soát tiến trình bị lỗi.

**Question 2:** Which GNU `binutils` tool converts an ELF executable into a raw binary (`.bin`) or `.hex` image for flashing onto ROM/Flash?
A. `strip`
B. `readelf`
C. `objcopy`
D. `addr2line`

> **Đáp án đúng:** **C**
> **Giải thích:** `objcopy` trích xuất các phân đoạn cần thiết từ ELF sang định dạng `.bin` hoặc `.hex`.

**Question 3:** Which tool monitors the exact system calls (`openat`, `read`, `write`) and signals issued by a running process?
A. `top`
B. `strace`
C. `nm`
D. `size`

> **Đáp án đúng:** **B**
> **Giải thích:** `strace` ghi lại toàn bộ lời gọi hệ thống và tín hiệu giữa ứng dụng và Kernel.

**Question 4:** Which utility translates raw memory addresses from a crash stack trace back into C source filenames and line numbers?
A. `objdump`
B. `strings`
C. `addr2line`
D. `readelf`

> **Đáp án đúng:** **C**
> **Giải thích:** `addr2line` ánh xạ địa chỉ bộ nhớ sang `file:line` dựa trên bảng ký hiệu gỡ lỗi.

**Question 5:** What is the main technical advantage of `eBPF` tracing tools over traditional kernel instrumentation?
A. Requires recompiling the entire kernel
B. Enables safe, programmable in-kernel tracing without modifying or recompiling kernel source code
C. Runs exclusively in user space
D. Converts ELF binaries to `.bin` automatically

> **Đáp án đúng:** **B**
> **Giải thích:** `eBPF` cho phép nạp chương trình theo vết đã kiểm chứng an toàn trực tiếp vào Kernel mà không cần biên dịch lại nhân.
