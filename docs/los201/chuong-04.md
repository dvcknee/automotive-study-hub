# Chương 4: Linux Kernel (LOS201)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Embedded_Linux_Chapter4.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 4 đi sâu vào "trái tim" của hệ điều hành: kiến trúc phân tầng & mô hình **Modular Monolithic**, luồng **System Call 7 bước**, cấp độ đặc quyền phần cứng (**x86 Rings vs. ARM Exception Levels**), cấu trúc cây mã nguồn Kernel, quy trình cấu hình/biên dịch chéo (**Kconfig $\rightarrow$ `.config` $\rightarrow$ `autoconf.h`**, **FIT Image**), tối ưu nhúng (**`PREEMPT_RT`**, **`CC_OPTIMIZE_FOR_SIZE`**) và các công cụ gỡ lỗi/giám sát hiện đại (**`dmesg, ftrace, perf, eBPF`**).

---

## 2. Kiến thức cốt lõi chi tiết

### 4.1–4.2 Kiến trúc & Mô hình thiết kế Kernel
- **Thành phần lõi Kernel:** *Process Management*, *Memory Management*, *Virtual Filesystem (VFS)*, *Networking/IPC*, *Device Drivers & Interrupt/Exception Handling*.
- **Modern Modular Monolithic:** Kết hợp hiệu năng cao của **Monolithic Kernel** (các dịch vụ chạy chung trong Kernel Space) với sự linh hoạt của **Loadable Kernel Modules (LKM — `.ko`)** và cơ chế cô lập/sandbox.

### 4.3 System Call Flow (7 bước) & Privilege Levels
- **Luồng System Call:** `App request (read/write)` $\rightarrow$ `Software Interrupt / Exception` $\rightarrow$ `Identify Syscall #` $\rightarrow$ `Kernel Function Execution` $\rightarrow$ `Prepare Return Value` $\rightarrow$ `Context Return` $\rightarrow$ `App Resumes`.
- **Phân cấp đặc quyền phần cứng (Cực hay ra thi!):**

| Không gian / Vai trò | Kiến trúc x86 (Rings) | Kiến trúc ARM (Exception Levels) |
| :--- | :--- | :--- |
| **User Space** *(thấp nhất)* | **Ring 3** | **EL0** |
| **Kernel Space** | **Ring 0** | **EL1** |
| **Hypervisor (Ảo hóa)** | *(dùng Ring 0)* | **EL2** |
| **Secure Monitor (TrustZone)** | — | **EL3** *(cao nhất)* |

### 4.4–4.5 Cây mã nguồn & Quy trình Biên dịch chéo (Cross-Compilation)
- **Thư mục chính:** `arch/` (mã phụ thuộc kiến trúc), `drivers/` (lớn nhất), `fs/`, `init/` (`start_kernel`), `ipc/`, `kernel/` (scheduler), `mm/`, `net/`, `security/`, `include/`, `Makefile`.
- **Chuỗi cấu hình:** `Kconfig` $\xrightarrow{\text{menuconfig}}$ `.config` $\xrightarrow{\text{make}}$ `include/generated/autoconf.h` (chứa macro C) $\rightarrow$ biên dịch `built-in (y)` hoặc module `.ko (m)`.
- **Biên dịch chéo ARM64 & FIT Image:**
```bash
export ARCH=arm64
export CROSS_COMPILE=aarch64-linux-gnu-
make ARCH=arm64 defconfig && make ARCH=arm64 menuconfig
make ARCH=arm64 -j$(nproc)     # Image / zImage / vmlinux
make ARCH=arm64 dtbs           # Device Tree Blobs (*.dtb)
make ARCH=arm64 modules        # Loadable Kernel Modules (*.ko)
```
- **FIT Image (*Flattened Image Tree*):** Gộp **Kernel Image + Device Tree (DTB) + Initramfs + Chữ ký số** thành 1 tệp boot duy nhất cho U-Boot.
- **Toolchain Prefix theo bo mạch:** QEMU (`arm-unknown-linux-gnueabi-`), BeagleBone Black (`arm-cortex_a8-linux-gnueabi-`), Raspberry Pi 4 (`aarch64-rpi4-linux-gnu-`).

### 4.6–4.7 Tối ưu nhúng & Công cụ Gỡ lỗi/Giám sát
- **Tối ưu kích thước:** `CONFIG_CC_OPTIMIZE_FOR_SIZE=y` + tắt driver/FS thừa.
- **Tối ưu thời gian thực:** `CONFIG_PREEMPT_RT=y` (giảm interrupt & scheduling latency).
- **4 công cụ giám sát Kernel:**
  - `printk() / dmesg`: Ghi & đọc log vòng đệm Kernel.
  - `ftrace` (`tracefs`, `trace-cmd`, `KernelShark`): Theo dõi luồng gọi hàm & độ trễ.
  - `perf`: Profiling hiệu năng CPU qua bộ đếm phần cứng **PMU**.
  - **eBPF / `bpftrace` / BCC:** Chạy chương trình giám sát an toàn (sandboxed) trực tiếp trong Kernel.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **LKM (`.ko`)** | Mô-đun Kernel tải động | Mở rộng tính năng/driver Kernel không cần biên dịch lại hay reboot. |
| **Rings / Exception Levels** | Cấp đặc quyền x86 / ARM | x86: Ring 3 (User) / Ring 0 (Kernel); ARM: EL0 (User) / EL1 (Kernel). |
| **Kconfig / `autoconf.h`** | Cấu hình & Header biên dịch | `.config` tạo từ Kconfig được `make` dịch sang `autoconf.h` cho mã C. |
| **FIT Image** | Ảnh khởi động hợp nhất | Gộp Kernel + DTB + Initramfs + chữ ký số thành 1 file cho U-Boot. |
| **`CONFIG_PREEMPT_RT`** | Cấu hình thời gian thực | Giảm độ trễ ngắt và lập lịch cho Linux nhúng thời gian thực. |
| **`ftrace` / `perf` / `eBPF`** | Bộ công cụ quan sát Kernel | Tracing luồng hàm / Profiling PMU / Giám sát sandboxed trong Kernel. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **x86 Rings vs. ARM Exception Levels:** Chiều đánh số **NGƯỢC NHAU** — trên x86 User = **Ring 3**, Kernel = **Ring 0**; trên ARM User = **EL0**, Kernel = **EL1**, Hypervisor = **EL2**, TrustZone = **EL3**.
2. **Mã C Kernel đọc `.config` trực tiếp?** **SAI** — `make` chuyển `.config` thành **`include/generated/autoconf.h`** để mã C dùng `#ifdef`.
3. **Quên `ARCH` và `CROSS_COMPILE`:** Sẽ biên dịch nhầm ra file x86 của Host, không boot được trên Target ARM.
4. **`CONFIG_PREEMPT_RT` vs. `CONFIG_CC_OPTIMIZE_FOR_SIZE`:** `PREEMPT_RT` cho **độ trễ thời gian thực**; `CC_OPTIMIZE_FOR_SIZE` cho **thu nhỏ kích thước binary**.
5. **Linux hiện đại không phải Monolithic thuần túy:** Có hỗ trợ **LKM (`.ko`)** tải/gỡ động lúc chạy.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam LOS201

**Question 1:** In the ARM processor architecture, which Exception Level (EL) corresponds to the least privileged execution mode used for User Space applications?  
- A. EL0 | B. EL1 | C. EL2 | D. EL3  
> **Đáp án:** **A** — Trên ARM, `EL0` dành cho User Space và `EL1` dành cho Kernel Space.

**Question 2:** During the Linux kernel build process, which header file is automatically generated from the `.config` file to provide C preprocessor macros for kernel source compilation?  
- A. `Kconfig.h` | B. `autoconf.h` | C. `vmlinux.h` | D. `Makefile.h`  
> **Đáp án:** **B** — `include/generated/autoconf.h` được sinh ra từ `.config`.

**Question 3:** Which Linux kernel configuration option should an embedded engineer enable to optimize the compiled kernel binary specifically for minimal file size?  
- A. `CONFIG_PREEMPT_RT=y` | B. `CONFIG_CC_OPTIMIZE_FOR_SIZE=y` | C. `CONFIG_EBPF_SYSCALL=y` | D. `CONFIG_FTRACE_ENABLE=y`  
> **Đáp án:** **B** — `CONFIG_CC_OPTIMIZE_FOR_SIZE=y` ưu tiên thu nhỏ dung lượng binary.

**Question 4:** Which of the following toolchain prefixes must be used when cross-compiling a 64-bit Linux kernel for a Raspberry Pi 4 (ARM Cortex-A72)?  
- A. `arm-unknown-linux-gnueabi-` | B. `arm-cortex_a8-linux-gnueabi-` | C. `aarch64-rpi4-linux-gnu-` | D. `x86_64-pc-linux-gnu-`  
> **Đáp án:** **C** — Raspberry Pi 4 dùng kiến trúc 64-bit `aarch64-rpi4-linux-gnu-`.

**Question 5:** How is the design architecture of the modern Linux kernel best described?  
- A. Pure microkernel  
- B. A modular monolithic kernel combining high performance with dynamic loadable modules (LKM)  
- C. Static unchangeable firmware  
- D. HAL running only at EL3  
> **Đáp án:** **B** — Linux hiện đại là *Modular Monolithic* kết hợp hiệu năng cao và LKM.
