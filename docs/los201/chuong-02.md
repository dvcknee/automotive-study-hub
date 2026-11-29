# Chương 2: The Big Picture (LOS201)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM:** `Embedded_Linux_Chapter2.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 2 phác họa bức tranh toàn cảnh về **kiến trúc 5 tầng của Embedded Linux**, **luồng khởi động (Boot Flow)** đặc thù theo phần cứng, không gian thực thi **Kernel Space vs. User Space**, ràng buộc RAM/Flash (**No Swap Space**), **môi trường phát triển chéo (Cross-Development Environment)** và các bản phân phối Linux nhúng.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1 General PC vs. Embedded System & BIOS vs. Bootloader
- **PC:** Đa mục đích (*General-purpose*), tương tác người dùng (*User-driven*), khởi động bằng **BIOS/UEFI**, có Swap Space.
- **Embedded System:** Chức năng cố định (*Fixed function*), tự động vận hành, hạn chế tài nguyên, khởi động bằng **Bootloader** (VD: **U-Boot**).
  > *"Embedded systems don't just boot differently — they boot uniquely, depending on the hardware."*
- **Nhiệm vụ Bootloader:** Khởi tạo phần cứng tối thiểu (RAM, CPU, I/O) $\rightarrow$ thiết lập memory map $\rightarrow$ nạp Linux Kernel từ Flash vào RAM $\rightarrow$ trao quyền điều khiển cho Kernel.

### 2.2 Kiến trúc 5 tầng & Luồng khởi động (Boot Flow)
- **5 tầng từ thấp lên cao:** `Hardware Layer` $\rightarrow$ `Bootloader` $\rightarrow$ `Linux Kernel` $\rightarrow$ `Root File System (RootFS)` $\rightarrow$ `Applications`.
- **Luồng khởi động chuẩn:**
  $$\text{Power ON} \rightarrow \text{BootROM} \rightarrow \text{Bootloader} \rightarrow \text{Linux Kernel} \rightarrow \text{init (PID 1)} \rightarrow \text{Services / Apps}$$

### 2.3 Bộ nhớ (Memory Constraints) & Lưu trữ Flash
- **Flash Storage:** Dùng `eMMC`, `SD card`, `NVMe SSD` — đòi hỏi filesystem tối ưu cho Flash.
- **RAM Constraints:** RAM rất hạn chế và **KHÔNG có Swap Space (*No swap space*)** trên đa số hệ nhúng để bảo vệ tuổi thọ ghi/xóa Flash và đảm bảo độ trễ $\rightarrow$ tối ưu bộ nhớ ứng dụng là sống còn.

### 2.4 Kernel Space vs. User Space
- **Kernel Space:** Vùng nhớ đặc quyền dành cho **Linux Kernel & Device Drivers**, tương tác trực tiếp phần cứng.
- **User Space:** Vùng nhớ cô lập cho **ứng dụng người dùng (*Applications*)** (truy cập phần cứng gián tiếp qua *System Calls*), ngăn lỗi crash ứng dụng làm sập toàn hệ thống.

### 2.5 Môi trường phát triển chéo (Cross-Development) & Phân phối
- **Host vs. Target:** Lập trình & biên dịch chéo (*Cross-compilation*) trên máy **Host** mạnh (x86 / Docker) bằng **Toolchain** (Compiler + Linker, dựng bằng **Crosstool-NG**), debug từ xa qua **VSCode + GDB Server** chạy trên bo mạch **Target** (ARM/MIPS).
- **3 nhóm Embedded Linux Distributions:**
  - *Commercial:* Wind River, MontaVista, TimeSys.
  - *Open-source Frameworks:* **Yocto Project**, **Buildroot**, **OpenEmbedded**.
  - *Debian-based:* Raspberry Pi OS, Ubuntu Core.

```bash
free -h                               # Kiểm tra RAM & SwapTotal (0 kB trên hệ nhúng)
ps -p 1 -o comm=                      # Kiểm tra tiến trình PID 1 (init / systemd)
file /bin/ls                          # Xác định kiến trúc ELF (ARM vs x86_64)
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **BootROM** | Mã khởi động ROM | Mã cố định trong SoC chạy ngay khi bật nguồn để nạp Bootloader. |
| **Bootloader (U-Boot)** | Trình khởi động nhúng | Khởi tạo RAM/CPU/I/O, nạp Linux Kernel vào RAM và bàn giao quyền. |
| **RootFS** | Hệ thống tập tin gốc | Chứa thư viện, file cấu hình và ứng dụng được mount khi boot. |
| **init (PID 1)** | Tiến trình khởi đầu | Tiến trình User Space đầu tiên do Kernel chạy để khởi động dịch vụ. |
| **Kernel / User Space** | Không gian nhân / người dùng | Tách biệt quyền phần cứng của Kernel với ứng dụng cô lập. |
| **Cross-Compilation** | Biên dịch chéo | Biên dịch trên Host (x86) tạo file nhị phân chạy trên Target (ARM). |
| **Toolchain (Crosstool-NG)** | Chuỗi công cụ biên dịch | Tập hợp Cross-compiler và Linker cho kiến trúc Target. |
| **No Swap Space** | Không dùng bộ nhớ ảo đĩa | Bảo vệ tuổi thọ Flash và giữ độ trễ ổn định trên hệ nhúng. |
| **GDB Server** | Máy chủ gỡ lỗi từ xa | Chạy trên Target để kết nối gỡ lỗi với IDE (VSCode) trên Host. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **BIOS vs. Bootloader:** Hệ nhúng **KHÔNG dùng BIOS/UEFI** mà dùng **Bootloader** riêng cho từng phần cứng.
2. **Swap Space trên hệ nhúng:** Đa số **KHÔNG có Swap Space** (tránh mài mòn Flash).
3. **Vị trí chạy Applications:** Mọi ứng dụng người dùng bắt buộc chạy trong **User Space**, không chạy trong Kernel Space.
4. **Native vs. Cross-compilation:** File biên dịch bằng `gcc` thường trên PC x86 **không chạy được** trên bo mạch ARM — phải dùng **Cross-compiler**.
5. **Thứ tự Boot Flow:** `Power ON → BootROM → Bootloader → Kernel → init (PID 1) → Services`.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam LOS201

**Question 1:** Which of the following represents the correct sequential order of the boot flow in an Embedded Linux system?  
- A. Power ON → Kernel → Bootloader → BootROM → init  
- B. Power ON → BootROM → Bootloader → Kernel → init (PID 1)  
- C. Power ON → Bootloader → init → Kernel → Services  
- D. Power ON → init → BootROM → Kernel → Bootloader  
> **Đáp án:** **B** — Chuỗi khởi động chuẩn: `Power ON → BootROM → Bootloader → Kernel → init (PID 1)`.

**Question 2:** What is a major memory constraint specific to many embedded Linux systems compared to traditional PC environments?  
- A. Unlimited RAM | B. Absence of swap space (No swap space) | C. Mandatory 64-bit paging | D. Running apps in ROM  
> **Đáp án:** **B** — Hệ nhúng giới hạn RAM và không dùng Swap Space.

**Question 3:** In the Embedded Linux execution context, where do user applications run, and what layer handles direct hardware interaction?  
- A. Bootloader / Kernel | B. User space / Kernel | C. Kernel space / User space | D. BootROM / RootFS  
> **Đáp án:** **B** — Ứng dụng chạy ở User Space; Kernel quản lý phần cứng trực tiếp.

**Question 4:** Why is a cross-development environment necessary when building applications for embedded Linux devices?  
- A. Embedded devices use BIOS  
- B. Target embedded devices are resource-constrained and may have a different CPU architecture than the host  
- C. Host machines cannot run open-source frameworks  
- D. Embedded Linux lacks toolchains  
> **Đáp án:** **B** — Target hạn chế tài nguyên và khác kiến trúc CPU (ARM) so với Host (x86).

**Question 5:** Which of the following sets contains open-source build frameworks used to build customized Embedded Linux distributions?  
- A. Windows CE, Wind River, MontaVista | B. Yocto Project, Buildroot, OpenEmbedded | C. GDB Server, VSCode, Crosstool-NG | D. eMMC, SD Card, NVMe  
> **Đáp án:** **B** — Yocto, Buildroot và OpenEmbedded là 3 framework mã nguồn mở tạo distro Linux nhúng.
