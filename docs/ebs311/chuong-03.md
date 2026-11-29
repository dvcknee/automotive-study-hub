# Chương 3: CMSIS — Common Microcontroller Software Interface Standard (EBS311)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `1_EBS311_C3_CMSIS – Common Microcontroller Software Interface Standard.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 3 trình bày chuẩn giao diện phần mềm độc lập nhà sản xuất **CMSIS** do ARM khởi xướng (2007): các thành phần hệ sinh thái (`CMSIS-Core, Driver, DSP, NN, RTOS, Pack, SVD, DAP, Zone`), kiến trúc phân tầng file **CMSIS-Core**, luồng khởi động chuẩn (`Reset → startup → SystemInit() → main()`), quy ước đặt tên & MISRA 2012, hàm **Intrinsic** và tính toán **SysTick**.

---

## 2. Kiến thức cốt lõi chi tiết

### 3.1 Tổng quan & Hệ sinh thái CMSIS
- **Mục tiêu:** Cung cấp *Vendor-independent HAL* giúp mã nguồn tương thích đa nền tảng Cortex-M (NXP, ST, TI, Renesas...), giảm *Time-to-market* và tái sử dụng mã.
- **Các thành phần chính:** `CMSIS-Core(M)` (NVIC, SysTick, SCB, MPU, FPU, Intrinsic), `CMSIS-Driver` (nối ngoại vi với Middleware), `CMSIS-DSP` (>60 hàm tối ưu SIMD cho M4/M7), `CMSIS-NN` (AI/ML trên MCU), `CMSIS-RTOS (v1/v2)`, `CMSIS-Pack`, `CMSIS-SVD` (file XML mô tả thanh ghi cho Debugger), `CMSIS-DAP`, `CMSIS-Zone`.
- **Coding Rules:** Chuẩn C99 / C++03, dùng `<stdint.h>` (`uint8_t`, `uint32_t`), tuân thủ **MISRA 2012**, chú thích **Doxygen** (`@brief, @param, @return`); tên thanh ghi **VIẾT HOA**, tên hàm **CamelCase** có tiền tố `Namespace_` (`NVIC_EnableIRQ`).

### 3.2 Kiến trúc File CMSIS-Core & Luồng khởi động

| File | Đơn vị cung cấp | Chức năng chính |
| :--- | :---: | :--- |
| **`core_<cpu>.h`** (`core_cm4.h`) | **ARM** | Thanh ghi & API ngoại vi lõi CPU (`NVIC, SysTick, SCB, FPU, MPU`) |
| **`cmsis_compiler.h`** | **ARM** | Tương thích đa trình biên dịch (GCC, Keil, IAR, Arm Compiler) |
| **`startup_<device>.c`** | **Vendor (NXP)** | `Reset_Handler()`, khởi tạo MSP và Bảng vectơ ngắt |
| **`system_<device>.c/.h`** | **Vendor (NXP)** | `SystemInit()` cấu hình Clock & biến `SystemCoreClock` |
| **`<device>.h`** (`S32K144.h`) | **Vendor (NXP)** | Ánh xạ địa chỉ thanh ghi ngoại vi chip & enum `IRQn_Type` |
| **`user.c`** | **Lập trình viên** | Ứng dụng người dùng (`main()`) |

- **Luồng khởi động chuẩn:**
  $$\text{Reset} \longrightarrow \texttt{startup\_<device>.c} \longrightarrow \texttt{SystemInit()} \longrightarrow \texttt{main()}$$
- **Hàm Intrinsic (biên dịch trực tiếp thành 1 lệnh Assembly, không tốn overhead gọi hàm):**
  - `__enable_irq()` (`CPSIE i`) • `__disable_irq()` (`CPSID i`) • `__WFI()` (*Wait For Interrupt*).
- **Công thức SysTick tạo ngắt định kỳ 1 ms:**
  $$N_{\text{ticks}} = \frac{\text{SystemCoreClock}}{1000} \quad\xrightarrow{\text{80 MHz}}\quad \texttt{SysTick\_Config(80000)}$$

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **CMSIS** | Chuẩn giao diện phần mềm MCU | Vendor-independent HAL do ARM chuẩn hóa cho Cortex-M. |
| **CMSIS-Core** | Lớp truy xuất lõi | Định nghĩa thanh ghi & API cho NVIC, SysTick, SCB, FPU, MPU. |
| **CMSIS-SVD** | Mô tả ngoại vi dạng XML | Giúp Debugger hiển thị trực quan thanh ghi chip. |
| **Intrinsic Functions** | Hàm nội tại compiler | Sinh trực tiếp 1 lệnh Assembly (`__WFI()`, `__enable_irq()`). |
| **`SystemInit()`** | Hàm khởi tạo hệ thống | Do Vendor viết, được Startup Code gọi tự động **trước `main()`**. |
| **`SystemCoreClock`** | Biến tần số lõi CPU (Hz) | Cần gọi `SystemCoreClockUpdate()` sau khi đổi cấu hình clock bằng tay. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Ai cung cấp file nào:** **ARM** chỉ cung cấp `core_cm4.h` & `cmsis_compiler.h`; **Vendor (NXP/ST)** cung cấp `startup_`, `system_`, và `<device>.h`.
2. **Thời điểm gọi `SystemInit()`:** Được gọi tự động bởi **Startup Code TRƯỚC `main()`**, không phải người dùng tự gọi trong `main()`.
3. **Hàm Intrinsic:** Biên dịch trực tiếp thành **1 lệnh Assembly**, không phải hàm thư viện `.a` thông thường.
4. **Cập nhật `SystemCoreClock`:** Không tự động đổi khi ghi thanh ghi clock — phải gọi **`SystemCoreClockUpdate()`**.
5. **`core_cm4.h` vs. `S32K144.h`:** `core_cm4.h` chỉ chứa ngoại vi lõi ARM (`NVIC/SysTick`); thanh ghi `GPIO/ADC/CAN` nằm trong `S32K144.h`.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS311

**Question 1:** Why was CMSIS originally created by ARM?  
- A. Replace C with Assembly  
- B. Provide a vendor-independent HAL standardizing software interfaces across Cortex-M MCUs  
- C. Enforce one OS kernel  
- D. Eliminate custom peripherals  
> **Đáp án:** **B** — Tạo lớp trừu tượng phần cứng độc lập nhà sản xuất giúp di trú mã dễ dàng.

**Question 2:** In a CMSIS-compliant project, which file is provided directly by ARM to define access functions and registers for Cortex-M core peripherals (NVIC, SysTick)?  
- A. `system_S32K144.c` | B. `startup_S32K144.c` | C. `core_cm4.h` | D. `S32K144.h`  
> **Đáp án:** **C** — `core_cm4.h` do ARM cung cấp; các file chứa `S32K144` do NXP cung cấp.

**Question 3:** What is the correct system execution sequence upon processor reset in a CMSIS-Core application?  
- A. `Reset → main() → SystemInit()`  
- B. `Reset → startup_<device>.c → SystemInit() → main()`  
- C. `Reset → SystemInit() → main() → startup`  
- D. `Reset → main() → startup → SystemInit()`  
> **Đáp án:** **B** — Startup chạy trước, gọi `SystemInit()`, rồi mới vào `main()`.

**Question 4:** Which CMSIS intrinsic function directly generates the ARM assembly instruction `WFI`?  
- A. `__enable_irq()` | B. `__disable_irq()` | C. `__WFI()` | D. `NVIC_EnableIRQ()`  
> **Đáp án:** **C** — `__WFI()` sinh thẳng lệnh `WFI`.

**Question 5:** With `SystemCoreClock = 80,000,000 Hz` (80 MHz), what parameter must be passed to `SysTick_Config()` for a 1 ms periodic interrupt?  
- A. `80000000` | B. `80000` | C. `8000` | D. `1000`  
> **Đáp án:** **B** — $80{,}000{,}000 / 1{,}000 = 80{,}000$ chu kỳ.
