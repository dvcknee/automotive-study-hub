# Chương 7: Bootloaders (LOS201)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Embedded_Linux_Chapter7.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 7 trình bày toàn diện về **Bootloader** — cầu nối giữa khởi động phụ thuộc phần cứng và Linux Kernel: môi trường **Bare-metal**, luồng khởi động nhiều giai đoạn (**BootROM $\rightarrow$ TPL $\rightarrow$ SPL $\rightarrow$ Das U-Boot**), biến môi trường & lệnh U-Boot, **Device Tree (`.dts/.dtsi/.dtb`, `dtc`, Overlays `.dtbo`)**, **FIT Image + Secure Boot**, quy trình **Porting U-Boot** và so sánh với BIOS/UEFI + GRUB.

---

## 2. Kiến thức cốt lõi chi tiết

### 7.1–7.2 Thách thức Bare-metal & Luồng Multi-stage Boot
- **Thách thức:** Chạy **Bare-metal** (không OS, không `libc`); **DRAM chưa hoạt động** lúc reset nên chưa có Stack C $\rightarrow$ phải chia nhiều giai đoạn (**SPL** chạy trên **SRAM nội bộ** nhỏ hẹp để khởi tạo DDR RAM rồi mới nạp **Full U-Boot** vào DRAM).
- **Chuỗi khởi động chuẩn:**
  $$\text{Power ON} \rightarrow \text{BootROM} \rightarrow \text{TPL (opt.)} \rightarrow \text{SPL (SRAM)} \rightarrow \text{U-Boot (DRAM)} \rightarrow \text{Kernel + DTB + initramfs}$$

### 7.3 Das U-Boot: Biến môi trường & Lệnh CLI
- **Biến môi trường chính:** `bootcmd` (chuỗi lệnh tự chạy sau `bootdelay`), `bootargs` (Kernel command line), `kernel_addr_r`, `fdt_addr_r`, `initrd_addr_r`, `boot_targets`.
- **Lệnh CLI & Boot mạng:** `printenv / setenv / saveenv`, `load mmc 0:1 0x8000 zImage`, **`bootz`** (ARM32 `zImage`), **`booti`** (ARM64 `Image`), **`bootm`** (`uImage`/FIT Image); hỗ trợ **TFTP (`tftpboot`), NFS, DHCP, PXE** để debug nhanh từ Host PC.

### 7.4 Device Tree (DTS, DTSI, DTB, `dtc`) & Overlays
- **Mục đích:** Tách mô tả phần cứng ra khỏi mã nguồn Kernel $\rightarrow$ **1 Kernel binary duy nhất** chạy được trên nhiều bo mạch khác nhau.
- **Định dạng:** `.dts` (source bo mạch), `.dtsi` (include chung của SoC), `.dtb` (binary biên dịch bởi `dtc`), **`.dtbo`** (*Device Tree Overlay* — chỉnh sửa động cây phần cứng cho Raspberry Pi HAT / BeagleBone cape mà **không cần biên dịch lại DTB gốc**).

```bash
dtc -I dts -O dtb -o board.dtb board.dts        # Biên dịch DTS → DTB
dtc -I dtb -O dts -o board.dts board.dtb        # Giải biên dịch DTB → DTS
cat /proc/device-tree/model                     # Xem model bo mạch trên Linux đang chạy
```

### 7.5–7.6 FIT Image, Porting U-Boot & So sánh với PC
- **FIT Image:** Gộp `Kernel + DTB + initramfs + chữ ký số` phục vụ **Secure Boot** (xác thực Chain of Trust từ Public Key trong BootROM).
- **Porting U-Boot lên bo mạch mới:** (1) DDR Init, (2) **Pin Mux & UART** (xuất console debug sớm), (3) Clock/PLL, (4) Boot Media (SD/eMMC/NAND), (5) Ethernet, (6) Device Tree `.dts`.
- **U-Boot vs. PC:** Nhúng dùng **U-Boot + Device Tree**; PC dùng **BIOS/UEFI + GRUB + ACPI**.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Das U-Boot** | Bootloader chuẩn nhúng | Bootloader mã nguồn mở đa kiến trúc kiêm công cụ debug bring-up. |
| **SPL** | Trình nạp phụ giai đoạn 2 | Chạy trên SRAM nội bộ để khởi tạo DDR RAM rồi nạp Full U-Boot. |
| **Device Tree (`.dts/.dtb`)** | Cây mô tả phần cứng | Tách thông tin phần cứng khỏi mã nguồn Kernel. |
| **`dtc`** | Trình biên dịch Device Tree | Chuyển đổi qua lại giữa `.dts` (text) và `.dtb` (binary). |
| **Device Tree Overlay (`.dtbo`)** | Lớp phủ Device Tree | Sửa đổi động node ngoại vi không cần biên dịch lại DTB gốc. |
| **`bootcmd` / `bootargs`** | Biến lệnh boot / Tham số Kernel | Tự động khởi chạy sau `bootdelay` / truyền tham số vào Kernel. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **DRAM có sẵn ngay khi bật nguồn?** **SAI** — **SPL** phải chạy từ **SRAM nội bộ** để khởi tạo DDR trước khi nạp Full U-Boot.
2. **Device Tree chứa mã C driver?** **SAI** — chỉ chứa **dữ liệu mô tả phần cứng** (địa chỉ thanh ghi, ngắt, trạng thái).
3. **Phân biệt `bootz` / `booti` / `bootm`:** `bootz` = ARM32 `zImage`; `booti` = ARM64 `Image`; `bootm` = `uImage` / FIT Image.
4. **Gắn thêm HAT/Cape phải biên dịch lại toàn bộ `.dtb`?** **SAI** — dùng **Device Tree Overlay (`.dtbo`)**.
5. **Debug sớm khi Porting U-Boot:** **Pin Mux & UART setup** là bước thiết yếu để có Serial Console.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam LOS201

**Question 1:** What is the primary purpose of using a Secondary Program Loader (SPL) in an embedded Linux boot sequence?  
- A. Run user apps from ROM | B. Load and execute main U-Boot after initializing DRAM from limited internal SRAM | C. Replace kernel init | D. Compile DTS on target  
> **Đáp án:** **B** — SPL chạy từ SRAM nội để khởi tạo DRAM rồi nạp Full U-Boot.

**Question 2:** Which U-Boot environment variable holds the commands automatically executed when the autoboot timer expires?  
- A. `bootargs` | B. `bootdelay` | C. `bootcmd` | D. `boot_targets`  
> **Đáp án:** **C** — `bootcmd` chứa chuỗi lệnh tự động chạy khi hết `bootdelay`.

**Question 3:** What output file format is produced by `dtc` when compiling a `.dts` file?  
- A. `.dtsi` | B. `.dtb` | C. `.elf` | D. `zImage`  
> **Đáp án:** **B** — `.dtb` (*Device Tree Blob*).

**Question 4:** Why are Device Tree Overlays valuable on platforms like Raspberry Pi?  
- A. Convert ARM to x86 | B. Allow dynamic modification of peripheral nodes without rebuilding the base DTB | C. Bypass bootloader | D. Hardcode drivers into kernel  
> **Đáp án:** **B** — Sửa đổi động node ngoại vi không cần biên dịch lại toàn bộ `.dtb`.

**Question 5:** During U-Boot porting to a new custom board, which task is essential to enable early serial debugging outputs?  
- A. Ethernet support | B. Pin multiplexing & UART setup | C. Overlay parsing | D. Initramfs loading  
> **Đáp án:** **B** — Pin Mux và UART giúp mở Serial Console sớm nhất.
