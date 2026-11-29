# Chương 1: Embedded System & Embedded Software (EBS311)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM:** `1_EBS311_C1_Embedded System & Embedded Software.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 1 của **EBS311** tổng hợp kiến trúc hệ thống nhúng, phân biệt **Microprocessor vs. Microcontroller**, phân tích kiến trúc **NXP S32K144**, mô hình **Cross-Compilation**, **quy trình biên dịch & liên kết (Build Process)**, **bố cục bộ nhớ (`.text/.rodata/.data/.bss/Stack/Heap`)**, **chuỗi khởi động Reset Sequence** và 3 mô hình xử lý dữ liệu (**Polling, Interrupt, DMA**).

---

## 2. Kiến thức cốt lõi chi tiết

### 1.1–1.2 Embedded System & Microprocessor vs. Microcontroller
- **9 đặc trưng cốt lõi:** *Task Specific, Firmware, Resource Constraints, Time Specific, Minimal UI, High Efficiency, High Reliability, Highly Stable, Low Power & Low Cost*.
- **Microprocessor ("Bộ não"):** Chỉ chứa lõi CPU (ALU, CU, Registers, Instruction Decoder, PC/IP) $\rightarrow$ cần RAM/Flash/ngoại vi gắn ngoài (PC/Server).
- **Microcontroller ("Bộ não + Trái tim + Giác quan"):** Tích hợp All-in-one (CPU + RAM + Flash + GPIO/ADC/Timer/UART/SPI/I2C/CAN) trên 1 chip VLSI (ECU ô tô, IoT).

### 1.3 Kiến trúc NXP S32K144
- **Lõi:** ARM Cortex-M4F (FPU, DSP, NVIC, Debug/Trace).
- **Clock:** `LPO (128 kHz)`, `SIRC (2/8 MHz)`, `FIRC (48–60 MHz)`, `SOSC (4/8–40 MHz)`, `SPLL`.
- **Bus & Truyền dữ liệu:** Ma trận **Crossbar Switch (XBAR)**, **eDMA & DMAMUX**, **TRGMUX** (kích hoạt tự động giữa các ngoại vi, VD: LPIT kích ADC).
- **Ngoại vi:** `LPIT, LPTMR, FTM, SRTC, PDB`, `LPUART, LPI2C, LPSPI, FlexCAN, QuadSPI, FlexIO`, `12-bit ADC, CMP`, `WDOG, CRC, GPIO`.

### 1.4–1.5 Cross-Compilation, Build Process, Memory Layout & Reset Sequence
- **Host (PC x86)** biên dịch bằng `arm-none-eabi-gcc` tạo `.elf/.hex/.bin` $\rightarrow$ nạp chạy trên **Target (ARM S32K144 EVB)** qua OpenSDA/J-Link.
- **Chuỗi Build:** `.c/.h` $\xrightarrow{\text{Preprocessor}}$ `.i` $\xrightarrow{\text{Compiler}}$ `.s` $\xrightarrow{\text{Assembler}}$ `.o` *(relocatable)* $\xrightarrow{\text{Linker + .ld}}$ `.elf` *(địa chỉ tuyệt đối + DWARF debug)* $\xrightarrow{\text{objcopy}}$ `.hex` / `.bin`.
- **Phân bố Bộ nhớ (FLASH vs. RAM):**
  - **FLASH (Non-volatile):** `Vector Table (0x0000.0000)`, `Startup Code (Reset_Handler)`, `.text` (mã chương trình), `.rodata` (`const`), `.data` (LMA — bản lưu giá trị khởi tạo).
  - **RAM (Volatile):** `.data` (VMA — biến toàn cục/static **có** khởi tạo, được copy từ Flash lúc boot), `.bss` (biến toàn cục/static **chưa** khởi tạo, được Startup Code **xóa về 0** lúc boot), `Heap` (`malloc`), `Stack` (biến cục bộ, địa chỉ trả về).
- **Chuỗi Reset Sequence (CPU KHÔNG nhảy thẳng vào `main()`!):**
  1. Đọc giá trị khởi tạo **SP** tại `0x0000.0000`.
  2. Đọc địa chỉ **Reset_Handler** tại `0x0000.0004` nạp vào **PC**.
  3. Chạy `Reset_Handler` (Startup Code): thiết lập SP $\rightarrow$ copy `.data` từ Flash sang RAM $\rightarrow$ xóa `.bss` về `0` $\rightarrow$ gọi `__libc_init_array()` $\rightarrow$ nhảy vào **`main()`**.

### 1.6 So sánh 3 phương pháp: Polling vs. Interrupt vs. DMA

| Tiêu chí | Polling | Interrupt (ISR) | DMA |
| :--- | :--- | :--- | :--- |
| **Tải CPU** | Rất cao (100% kiểm tra cờ) | Trung bình (xử lý khi có ngắt) | **Tối thiểu** (tự truyền vào RAM) |
| **Đa nhiệm & Năng lượng** | Kém / Tốn điện | Tốt / CPU ngủ chờ ngắt | **Tối ưu nhất** |
| **Độ phức tạp** | Đơn giản nhất | Vừa phải | Phức tạp nhất |

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Vector Table** | Bảng vectơ ngắt | Đặt tại `0x0000.0000`, chứa SP ban đầu và địa chỉ các Handler. |
| **Reset Handler / Startup Code** | Mã khởi động | Copy `.data`, xóa `.bss` về 0 rồi mới gọi `main()`. |
| **Linker Script (`.ld`)** | Kịch bản liên kết | Định nghĩa địa chỉ tuyệt đối các phân vùng vào Flash/RAM. |
| **`.data` / `.bss` / `.rodata`** | Các phân vùng bộ nhớ | Biến khởi tạo / Biến chưa khởi tạo (zeroed) / Hằng số (`const`). |
| **Cross-compiler** | Trình biên dịch chéo | Chạy trên Host x86 để sinh mã máy cho Target ARM. |
| **Polling / ISR / DMA** | Thăm dò / Ngắt / Truy cập trực tiếp | 3 mô hình trao đổi dữ liệu giữa ngoại vi và bộ nhớ. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Điểm chạy đầu tiên khi Reset:** CPU đọc SP tại `0x0000.0000`, chạy **`Reset_Handler`** (tại `0x0000.0004`), **KHÔNG chạy thẳng `main()`**.
2. **`.data` vs. `.bss`:** Biến `.bss` được Startup Code **tự động gán về `0`** (không phải rác RAM) và không tốn Flash lưu giá trị khởi tạo.
3. **File `.elf` từ `arm-none-eabi-gcc`:** Chỉ chạy trên Target ARM, không chạy được trên PC Host x86.
4. **Interrupt vs. DMA:** Ngắt vẫn cần CPU chạy hàm ISR để đọc dữ liệu; chỉ **DMA** mới truyền thẳng ngoại vi $\rightarrow$ RAM không tốn chu kỳ CPU.
5. **Microprocessor vs. MCU:** Microprocessor không có sẵn RAM/Flash/ngoại vi tích hợp trên chip.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS311

**Question 1:** Which sequence correctly describes the ARM Cortex-M MCU boot process upon power-up/reset?  
- A. Read `main()` -> Set SP -> Clear `.bss`  
- B. Read SP value from `0x0000.0000` -> Read Reset Handler address from `0x0000.0004` -> Execute Startup Code -> Call `main()`  
- C. Execute Reset Handler -> Read SP from `0x0000.0004` -> Jump to `main()`  
- D. Load `.elf` into RAM -> Set PC to `main()`  
> **Đáp án:** **B** — Đọc SP (`0x0000.0000`), đọc `Reset_Handler` (`0x0000.0004`), chạy Startup Code rồi mới gọi `main()`.

**Question 2:** What is the primary functional distinction between a Microprocessor and a Microcontroller (MCU)?  
- A. Microprocessor has CPU+RAM+Flash on 1 IC  
- B. Microprocessor is only for real-time control  
- C. Microprocessor consists only of the CPU core requiring external memory/peripherals, whereas an MCU integrates CPU, RAM, Flash, and I/O on a single IC  
- D. MCU requires an external GPU  
> **Đáp án:** **C** — MCU tích hợp All-in-one (CPU + RAM + Flash + Ngoại vi I/O).

**Question 3:** In the embedded software memory layout, where are uninitialized global and static variables allocated, and how are they initialized during system boot?  
- A. FLASH `.rodata` | B. RAM `.bss` and automatically zeroed by startup code | C. RAM `.data` copied from FLASH | D. Heap via `malloc()`  
> **Đáp án:** **B** — Biến toàn cục/static chưa khởi tạo nằm ở `.bss` và được Startup Code xóa về 0.

**Question 4:** During the C/C++ software build process for embedded systems, which tool is responsible for assigning absolute memory addresses to code/data sections based on the Linker Script (`.ld`)?  
- A. Preprocessor | B. Code Generator | C. Assembler | D. Linker / Locator  
> **Đáp án:** **D** — Linker/Locator dựa vào `.ld` để gán địa chỉ tuyệt đối vào Flash/RAM.

**Question 5:** In a microcontroller-based data acquisition system, which data transfer method achieves maximum CPU efficiency by transferring ADC conversion results directly into RAM without CPU intervention?  
- A. Polling | B. Interrupt Service Routine (ISR) | C. Direct Memory Access (DMA) | D. Software emulation  
> **Đáp án:** **C** — DMA truyền trực tiếp ADC $\rightarrow$ RAM không cần CPU can thiệp.
