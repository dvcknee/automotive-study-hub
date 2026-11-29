# Chương 2: ARM Cortex-M4 Architecture (EBS211)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM:** `Chapter 2_ARM-Cortex-M4-Architecture.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 2 phân tích kiến trúc lõi **ARM Cortex-M4** (trái tim của S32K144): triết lý **RISC**, kiến trúc **ARMv7-M**, tập lệnh lai **Thumb-2**, đường ống xử lý **3-Stage Pipeline**, tập thanh ghi lõi (`R0–R15`, `PSR`, `FPU`), chế độ đặc quyền (**Thread/Handler Mode**), mô hình bộ nhớ phẳng **4 GB**, khối quản lý ngắt **NVIC** và các chế độ tiết kiệm năng lượng.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1 Triết lý RISC & Kiến trúc ARMv7-M
- **RISC:** Lệnh đơn giản thực thi trong 1 chu kỳ xung nhịp $\rightarrow$ hiệu năng dễ dự đoán (*deterministic*), ít transistor $\rightarrow$ giảm dòng rò tĩnh (*static power leakage*).
- **ARMv7-M:** Tối ưu riêng cho MCU nhúng thời gian thực với độ trễ ngắt cực thấp.

### 2.2 Tập lệnh Thumb-2 & 3-Stage Pipeline
- **Thumb-2 (Hybrid 16-bit + 32-bit):** Lệnh 16-bit tăng mật độ mã nguồn (*Code Density* — tiết kiệm 512 KB Flash); lệnh 32-bit giữ nguyên hiệu năng tính toán phức tạp; luôn chạy trong *Thumb state* nên **triệt tiêu chi phí chuyển chế độ**.
- **3-Stage Pipeline:** `Fetch` (nạp lệnh từ Flash/SRAM) $\rightarrow$ `Decode` (giải mã & nạp toán hạng) $\rightarrow$ `Execute` (thực thi ALU/truy xuất bộ nhớ).
- **Pipeline Stalls:** Do dự đoán nhánh sai (*branch misprediction*), trạng thái chờ Flash (*memory wait states*) và phụ thuộc dữ liệu $\rightarrow$ S32K144 dùng **Flash Accelerator / Prefetch Buffer** để giảm độ trễ.

### 2.3 Tập thanh ghi lõi (`R0–R15`), `PSR` & `FPU`
- **`R0–R12`:** 13 thanh ghi đa dụng 32-bit (`R0–R7` Low, `R8–R12` High).
- **`R13 (SP)` — Con trỏ Stack (Banked):**
  - **MSP (*Main Stack Pointer*):** Dùng sau reset, trong **Handler Mode (ISR)** và nhân OS; luôn ở mức *Privileged*.
  - **PSP (*Process Stack Pointer*):** Dùng trong **Thread Mode** cho task người dùng để cô lập Stack trong RTOS.
- **`R14 (LR — Link Register)`:** Lưu địa chỉ trở về khi gọi hàm (`BL`) hoặc thoát ngắt.
- **`R15 (PC — Program Counter)`:** Trỏ tới địa chỉ lệnh kế tiếp.
- **PSR (*Program Status Register*):** Gộp 3 thanh ghi: **APSR** (cờ `N, Z, C, V`), **IPSR** (số hiệu ngoại lệ đang phục vụ), **EPSR** (bit *Thumb state*).
- **FPU (IEEE 754 Single-Precision):** 32 thanh ghi `S0–S31` + `FPSCR` $\rightarrow$ tăng tốc thuật toán FOC điều khiển động cơ, lọc tín hiệu và tính PWM (tắt FPU buộc phải giả lập phần mềm rất chậm).

### 2.4 Chế độ Đặc quyền & NVIC
- **Thread Mode:** Chạy ứng dụng chính, hỗ trợ *Privileged* hoặc *Unprivileged* (chỉnh qua bit `CONTROL.nPRIV`) — chạy *Unprivileged* giúp ngăn code ứng dụng ghi đè nhầm thanh ghi an toàn như CAN-FD.
- **Handler Mode:** Tự động vào khi có ngắt/ngoại lệ; **luôn luôn Privileged** và **bắt buộc dùng MSP**.
- **NVIC (*Nested Vectored Interrupt Controller*):**
  - *Vector Table:* Bảng địa chỉ các ISR trong Flash/SRAM.
  - *Priority Levels (`0–255`):* **Số càng nhỏ, ưu tiên càng cao**, hỗ trợ ngắt lồng nhau (*Preemption*).
  - **Tail-Chaining:** Hai ngắt liên tiếp bỏ qua bước *Unstacking + Stacking* trung gian $\rightarrow$ giảm mạnh độ trễ.
  - **Late Arrival:** Ngắt ưu tiên cao đến giữa lúc đang *Stacking* ngắt ưu tiên thấp sẽ chiếm quyền phục vụ ngay không tốn thêm chu kỳ lưu bối cảnh.
- **Quy trình vào/ra ngắt:** *Entry* (tự động Push `R0–R3, R12, LR, PC, PSR` lên Stack) $\rightarrow$ *Execution* (chạy ISR, **bắt buộc xóa cờ ngắt phần cứng**) $\rightarrow$ *Exit* (`BX LR` tự khôi phục bối cảnh).

### 2.5 Mô hình Bộ nhớ 4 GB & Quản lý Năng lượng
- **Không gian địa chỉ phẳng 4 GB (32-bit):**
  - `0x00000000 – 0x1FFFFFFF`: **Code Region** (512 KB Flash S32K144 + Vector Table).
  - `0x20000000 – 0x3FFFFFFF`: **SRAM Region** (64 KB SRAM: biến toàn cục, Stack, Heap).
  - `0x40000000 – 0x5FFFFFFF`: **Peripherals Region** (Memory-mapped I/O: GPIO, FTM, CAN-FD, ADC).
- **Chế độ nguồn:** `Run` (100/112 MHz) $\rightarrow$ `VLPR` (48 MHz) $\rightarrow$ `Sleep / Deep Sleep` ($25 - 40\ \mu\text{A}$) + **Clock Gating** tắt xung ngoại vi không dùng.

### 2.6 Kỷ luật Code C Nhúng trên S32K144
- Khai báo **`volatile`** cho mọi biến chia sẻ giữa ISR và `main()` để chống compiler tối ưu sai.
- Giữ **ISR cực ngắn** (chỉ bật cờ, đẩy tính toán nặng ra `main()`), đo độ trễ ISR bằng cách toggle chân GPIO trên Oscilloscope.

```c
volatile uint32_t g_abs_sensor_flag = 0;

void Switch_To_Unprivileged(void) {
    __asm volatile (
        "MRS r0, CONTROL \n"
        "ORR r0, r0, #1  \n"  // Set bit nPRIV = 1
        "MSR CONTROL, r0 \n"
    );
}
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Thumb-2** | Tập lệnh lai 16/32-bit | Tối ưu mật độ mã Flash mà không tốn phí chuyển trạng thái. |
| **3-Stage Pipeline** | Đường ống 3 tầng | Thực thi song song `Fetch → Decode → Execute`. |
| **MSP / PSP** | Con trỏ Stack chính / tiến trình | MSP cho Handler/OS; PSP cô lập Stack cho task RTOS. |
| **APSR / IPSR / EPSR** | Các thanh ghi trạng thái | Lưu cờ `N,Z,C,V`, số hiệu ngắt và trạng thái Thumb. |
| **FPU (IEEE 754)** | Khối tính toán số thực | 32 thanh ghi `S0–S31` tăng tốc thuật toán điều khiển/DSP. |
| **Tail-Chaining** | Nối đuôi ngắt | Chuyển thẳng sang ngắt kế tiếp không cần Unstack/Stack lại. |
| **Late Arrival** | Ngắt đến muộn ưu tiên cao | Chiếm quyền phục vụ ngay trong pha Stacking ngắt thấp hơn. |
| **Clock Gating** | Cắt xung nhịp ngoại vi | Tắt clock module rảnh để giảm công suất động. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Độ ưu tiên NVIC:** Giá trị số **càng NHỎ thì độ ưu tiên càng CAO** (`0` là ưu tiên cao nhất, không phải `255`).
2. **Stack Pointer trong Handler Mode (ISR):** **Bắt buộc dùng MSP** và **luôn ở mức Privileged** (không bao giờ chạy ISR bằng PSP hay Unprivileged).
3. **Quên từ khóa `volatile` cho biến dùng chung với ISR:** Compiler tối ưu giữ giá trị trong thanh ghi CPU làm `main()` không bao giờ thấy cờ thay đổi.
4. **Quên xóa cờ ngắt phần cứng trong ISR:** Khiến NVIC lập tức nhảy lại vào ISR vô hạn (*interrupt storm*), treo toàn bộ hệ thống.
5. **Thumb-2 trên Cortex-M4:** Luôn chạy ở *Thumb state* — **KHÔNG** có chuyển đổi qua lại sang ARM state như ARM7 đời cũ.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS211 (*[Mentor biên soạn từ nguồn Ch.2]*)

**Question 1:** Which Stack Pointer and privilege level are ALWAYS used by the ARM Cortex-M4 processor when executing an Interrupt Service Routine (ISR) in Handler Mode?  
- A. PSP and Unprivileged | B. MSP and Privileged | C. PSP and Privileged | D. MSP and Unprivileged  
> **Đáp án:** **B** — Handler Mode luôn chạy ở mức *Privileged* và bắt buộc dùng *MSP*.

**Question 2:** What NVIC optimization technique eliminates unnecessary unstacking and restacking cycles when two interrupts occur back-to-back?  
- A. Clock Gating | B. Pipeline Flushing | C. Tail-Chaining | D. Software Emulation  
> **Đáp án:** **C** — *Tail-Chaining* chuyển thẳng sang ISR kế tiếp mà bỏ qua khôi phục/nạp lại bối cảnh trung gian.

**Question 3:** In the ARM Cortex-M4 4 GB flat memory map, which address range is assigned to Memory-Mapped Peripheral Registers?  
- A. `0x00000000 – 0x1FFFFFFF` | B. `0x20000000 – 0x3FFFFFFF` | C. `0x40000000 – 0x5FFFFFFF` | D. `0xE0000000 – 0xFFFFFFFF`  
> **Đáp án:** **C** — Code: `0x00000000+`, SRAM: `0x20000000+`, Peripherals: `0x40000000 – 0x5FFFFFFF`.

**Question 4:** Why must a global variable shared between an ISR and the `main()` loop be declared with the C keyword `volatile`?  
- A. To store it in Flash memory  
- B. To prevent the compiler from caching it in a register and skipping actual memory reads  
- C. To enable the IEEE 754 FPU  
- D. To grant Privileged access  
> **Đáp án:** **B** — `volatile` buộc compiler luôn đọc/ghi trực tiếp vào RAM thay vì tối ưu sai.

**Question 5:** Which Program Status Register (PSR) sub-register holds the exception number of the interrupt currently being serviced by the Cortex-M4?  
- A. APSR | B. IPSR | C. EPSR | D. FPSCR  
> **Đáp án:** **B** — *IPSR (Interrupt PSR)* lưu số hiệu ngoại lệ hiện hành.
