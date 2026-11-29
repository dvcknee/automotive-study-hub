# Module 2: Interrupt Priority, NVIC & Interrupt Demonstration (`PEB301`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ thanh ghi NVIC (`ISER`, `ICER`, `ISPR`, `ICPR`, `IP[7:4]`), quy tắc ưu tiên số nhỏ hơn = ưu tiên cao hơn, cơ chế `PRIMASK`/`BASEPRI`/Tail-chaining, phương pháp đo ngắt lồng nhau bằng GPIO marker (`PTA6`, `PTA7`) trên Logic Analyzer, và sửa lỗi chỉ số `PORTA->PCR[6]` / `PORTA->PCR[7]` trong code mẫu.

---

## 1. Tóm tắt kiến thức cốt lõi

### 1.1. Bộ điều khiển ngắt NVIC trên S32K144 (ARM Cortex-M4)
- **Quy tắc ưu tiên:** **Số ưu tiên nhỏ hơn = Mức ưu tiên cao hơn** (ví dụ Priority `1` cao hơn Priority `2` và `3`).
- **Cấu trúc thanh ghi ưu tiên `S32_NVIC->IP[IRQn]` (8-bit):**
  - S32K144 triển khai **16 mức ưu tiên (`0..15`)**, chỉ sử dụng **4 bit cao `IP[7:4]`**; 4 bit thấp `IP[3:0]` luôn đọc bằng `0`.
  - **Công thức bắt buộc:** `S32_NVIC->IP[IRQn] = (uint8_t)((prio & 0x0Fu) << 4);` (Priority `1` $\rightarrow$ `0x10`, Priority `2` $\rightarrow$ `0x20`).
- **Các thanh ghi điều khiển NVIC cốt lõi:**
  - `ISER` (*Set-Enable*): Bật kênh ngắt.
  - `ICER` (*Clear-Enable*): Tắt kênh ngắt.
  - `ISPR` (*Set-Pending*): Kích hoạt treo ngắt bằng phần mềm (**Software Interrupt Simulation**).
  - `ICPR` (*Clear-Pending*): Xóa cờ treo ngắt.

### 1.2. Vector Table, Weak Aliasing & Điều kiện Preemption
- **Ghi đè Weak Handler:** Trong `startup_S32K144.S`, các ISR mặc định được khai báo `__attribute__((weak))`. Khi ứng dụng định nghĩa lại đúng tên hàm, Linker tự động liên kết vector ngắt vào hàm đó:
  - `IRQ 16` (`DMA_Error_IRQHandler`) $\rightarrow$ gọi `LOWER_IRQHandler()`.
  - `IRQ 17` (`MCM_IRQHandler`) $\rightarrow$ gọi `HIGHER_IRQHandler()`.
- **3 Điều kiện để xảy ra Chiếm quyền (Preemption):**
  1. Ngắt mới đã được bật trong `ISER`.
  2. Không bị chặn bởi mặt nạ toàn cục `PRIMASK` (`cpsid i`) hoặc ngưỡng `BASEPRI`.
  3. $\text{Priority}(\text{New}) < \text{Priority}(\text{Current})$ (ưu tiên số **nhỏ hơn hẳn**; nếu bằng nhau sẽ **không** chiếm quyền mà chỉ chờ Pending).
- **Tail-Chaining:** Khi kết thúc ISR hiện tại mà có ngắt Pending khác đang chờ, Cortex-M4 chuyển thẳng sang ISR mới mà không cần Pop/Push lại Stack, giảm độ trễ chuyển ngữ cảnh xuống chỉ **6 chu kỳ máy**.

### 1.3. Đo ngắt lồng nhau bằng GPIO Timing Markers (`PTA6`, `PTA7`)
- `PTA6` = HIGH trong suốt thời gian chạy `LOWER_IRQHandler()` (`IRQ 16`).
- `PTA7` = HIGH trong suốt thời gian chạy `HIGHER_IRQHandler()` (`IRQ 17`).
- Khi `LOWER` kích hoạt `HIGHER` (có ưu tiên cao hơn), dạng sóng trên Logic Analyzer hiển thị **xung HIGH ngắn của `PTA7` nằm lồng hoàn toàn bên trong xung HIGH rộng của `PTA6`**:
```text
PTA6 (LOWER ISR) : ___/===========================================\___
PTA7 (HIGHER ISR): ____________/==============\_______________________
                               <--Preemption-->
```

---

## 2. Bảng hệ thống hóa, Thanh ghi & Code thực hành

### 2.1. Bảng công thức Thanh ghi NVIC & Core Mask

| Thanh ghi | Công thức Index / Bit | Chức năng |
| :--- | :--- | :--- |
| `S32_NVIC->ISER[i]` | `i = irqn >> 5`, `bit = 1u << (irqn & 31u)` | Bật kênh ngắt `irqn` |
| `S32_NVIC->ICER[i]` | `i = irqn >> 5`, `bit = 1u << (irqn & 31u)` | Tắt kênh ngắt `irqn` |
| `S32_NVIC->ISPR[i]` | `i = irqn >> 5`, `bit = 1u << (irqn & 31u)` | Treo/kích hoạt ngắt phần mềm |
| `S32_NVIC->ICPR[i]` | `i = irqn >> 5`, `bit = 1u << (irqn & 31u)` | Xóa trạng thái treo ngắt |
| `S32_NVIC->IP[irqn]` | `(uint8_t)((prio & 0x0Fu) << 4)` | Đặt độ ưu tiên (`0..15`) vào `IP[7:4]` |
| `PRIMASK` | `__asm volatile("cpsid i")` / `("cpsie i")` | Cấm / Cho phép toàn bộ maskable IRQ |
| `BASEPRI` | `__asm volatile("msr BASEPRI, %0" :: "r"(val))` | Chặn mọi ngắt có số ưu tiên $\ge$ `val` |

### 2.2. Mã nguồn thực hành chuẩn (`M2-1` & `M2-2`)

```c
#include <stdint.h>
#include "device_registers.h"

#define LOWER_PRIO_IRQn   (16u) /* DMA_Error_IRQHandler */
#define HIGHER_PRIO_IRQn  (17u) /* MCM_IRQHandler */

volatile uint8_t g_flag_lower_enter  = 0u;
volatile uint8_t g_flag_higher_enter = 0u;

static inline uint32_t nvic_idx(uint32_t irqn) { return (irqn >> 5u); }
static inline uint32_t nvic_bit(uint32_t irqn) { return (1u << (irqn & 31u)); }

static inline void NVIC_Enable(uint32_t irqn)       { S32_NVIC->ISER[nvic_idx(irqn)] = nvic_bit(irqn); }
void Test_TriggerInterrupt(uint8_t IRQn)            { S32_NVIC->ISPR[nvic_idx(IRQn)] = nvic_bit(IRQn); }
void Test_IRQClearPending(uint8_t IRQn)             { S32_NVIC->ICPR[nvic_idx(IRQn)] = nvic_bit(IRQn); }

void SetInterruptPrio(uint8_t IRQn, uint8_t prio)
{
    /* S32K144 dùng 4 bit cao IP[7:4] -> bắt buộc dịch trái 4 bit */
    S32_NVIC->IP[(uint32_t)IRQn] = (uint8_t)(((uint32_t)(prio & 0x0Fu)) << 4u);
}

static void delay(uint32_t loops)
{
    volatile uint32_t i = loops;
    while (i--) { __asm("nop"); }
}

static void GPIO_DebugPins_Init(void)
{
    PCC->PCCn[PCC_PORTA_INDEX] |= PCC_PCCn_CGC_MASK;
    PORTA->PCR[6] = (PORTA->PCR[6] & ~PORT_PCR_MUX_MASK) | PORT_PCR_MUX(1u);
    PORTA->PCR[7] = (PORTA->PCR[7] & ~PORT_PCR_MUX_MASK) | PORT_PCR_MUX(1u);
    PTA->PDDR |= (1u << 6u) | (1u << 7u);
    PTA->PCOR  = (1u << 6u) | (1u << 7u);
}

void HIGHER_IRQHandler(void)
{
    g_flag_higher_enter = 1u;
    PTA->PSOR = (1u << 7u); /* PTA7 HIGH */
    delay(500u);
    PTA->PCOR = (1u << 7u); /* PTA7 LOW */
    Test_IRQClearPending(HIGHER_PRIO_IRQn);
}

void LOWER_IRQHandler(void)
{
    g_flag_lower_enter = 1u;
    PTA->PSOR = (1u << 6u); /* PTA6 HIGH */

    /* Đặt HIGHER (prio 1) cao hơn LOWER (prio 2) rồi trigger IRQ 17 */
    SetInterruptPrio(HIGHER_PRIO_IRQn, 1u);
    SetInterruptPrio(LOWER_PRIO_IRQn,  2u);
    Test_TriggerInterrupt(HIGHER_PRIO_IRQn);

    delay(3000u);
    PTA->PCOR = (1u << 6u); /* PTA6 LOW */
}

void DMA_Error_IRQHandler(void) { LOWER_IRQHandler(); }
void MCM_IRQHandler(void)       { HIGHER_IRQHandler(); }

int main(void)
{
    __asm volatile("cpsid i" ::: "memory");
    uint32_t zero = 0u;
    __asm volatile("msr BASEPRI, %0" :: "r"(zero) : "memory");

    GPIO_DebugPins_Init();
    NVIC_Enable(LOWER_PRIO_IRQn);
    NVIC_Enable(HIGHER_PRIO_IRQn);
    SetInterruptPrio(LOWER_PRIO_IRQn,  3u);
    SetInterruptPrio(HIGHER_PRIO_IRQn, 3u);

    __asm volatile("cpsie i" ::: "memory");
    Test_TriggerInterrupt(LOWER_PRIO_IRQn);

    while (1) { __asm("nop"); }
}
```

---

## 3. Các bẫy dễ sai khi thi & thực hành (Exam & Lab Traps)

1. **Quên dịch trái 4 bit khi ghi `S32_NVIC->IP[IRQn]`:** Ghi thẳng `1` thay vì `(1 << 4)` sẽ bị bỏ 4 bit thấp, thanh ghi thực tế nhận `0x00` (Priority 0 — cao nhất). Giá trị đúng trên Debugger phải là `0x10` (Priority 1) và `0x20` (Priority 2).
2. **Ngộ nhận ngắt đồng ưu tiên sẽ chiếm quyền:** Nếu `IRQ 16` và `IRQ 17` cùng Priority `3`, `IRQ 17` chỉ nằm ở trạng thái Pending chờ `IRQ 16` xong hoàn toàn (**No Preemption**).
3. **Sai tên hàm Weak Handler:** Không ghi đè đúng `DMA_Error_IRQHandler` / `MCM_IRQHandler` sẽ khiến MCU nhảy vào `DefaultISR` (`while(1)`) và treo cứng.
4. **Quên bật `PCC_PORTA_INDEX` trước khi cấu hình `PTA6`/`PTA7`:** Gây HardFault ngay trong `GPIO_DebugPins_Init()`.
5. **Xác minh Preemption chỉ bằng biến cờ:** Phải đặt Breakpoint trong `HIGHER_IRQHandler()` và kiểm tra **Call Stack** thấy thứ tự lồng nhau: `HIGHER_IRQHandler` $\rightarrow$ `LOWER_IRQHandler` $\rightarrow$ `main()`.

---

## 4. Bộ 5 câu MCQ chuẩn FE FPT (`PEB301`)

**Question 1:** On the S32K144 microcontroller, how many bits are implemented in each byte of `NVIC->IP[n]`, and how must a priority value be formatted before writing?
A. Lower 4 bits are used; no bit-shifting required
B. Upper 4 bits are used; the priority value must be shifted left by 4 bits
C. All 8 bits are used; written directly without shifting
D. Upper 2 bits are used; shifted left by 6 bits

> **Đáp án đúng:** **B**
> **Giải thích:** S32K144 chỉ cài đặt 4 bit cao `IP[7:4]` nên giá trị ưu tiên `0..15` bắt buộc phải dịch trái 4 bit (`(prio & 0x0F) << 4`).

**Question 2:** `IRQ 16` is currently executing inside its ISR when `IRQ 17` is triggered. Under which condition will the CPU preempt `IRQ 16` immediately?
A. `Priority(IRQ 17) > Priority(IRQ 16)` numerically
B. `Priority(IRQ 17) == Priority(IRQ 16)` numerically
C. `Priority(IRQ 17) < Priority(IRQ 16)` numerically
D. Preemption occurs regardless of priority values

> **Đáp án đúng:** **C**
> **Giải thích:** Trên ARM Cortex-M4, giá trị số ưu tiên nhỏ hơn tương ứng mức ưu tiên cao hơn; chỉ chiếm quyền khi số ưu tiên nhỏ hơn hẳn.

**Question 3:** If `PTA6` is HIGH during `LOWER_IRQHandler()` and `PTA7` is HIGH during `HIGHER_IRQHandler()`, what Logic Analyzer waveform proves preemption occurred?
A. `PTA6` and `PTA7` pulses appear sequentially with no overlap
B. A short HIGH pulse on `PTA7` appears nested inside a wider HIGH pulse on `PTA6`
C. A `PTA6` pulse appears nested inside a wider `PTA7` pulse
D. Both pins remain LOW continuously

> **Đáp án đúng:** **B**
> **Giải thích:** `HIGHER` ngắt ngang giữa chừng `LOWER` rồi trả quyền lại cho `LOWER`, tạo xung `PTA7` lồng hoàn toàn bên trong xung `PTA6`.

**Question 4:** Which inline assembly instruction disables all maskable interrupts on ARM Cortex-M4 by setting `PRIMASK`?
A. `__asm volatile("cpsie i");`
B. `__asm volatile("cpsid i");`
C. `__asm volatile("msr BASEPRI, %0");`
D. `__asm volatile("nop");`

> **Đáp án đúng:** **B**
> **Giải thích:** Lệnh `cpsid i` đặt `PRIMASK = 1` để cấm tất cả ngắt có thể che; `cpsie i` dùng để bật lại.

**Question 5:** Which NVIC register is written with `1` at the target IRQ bit to trigger an interrupt via software for simulation/testing?
A. `S32_NVIC->ICER`
B. `S32_NVIC->ISER`
C. `S32_NVIC->ISPR`
D. `S32_NVIC->ICPR`

> **Đáp án đúng:** **C**
> **Giải thích:** Thanh ghi `ISPR` (*Interrupt Set-Pending Register*) ép kênh IRQ vào trạng thái Pending để kích hoạt ISR bằng phần mềm.

---

## 5. Ứng dụng thực tế trong ngành Embedded Automotive
- **An toàn khẩn cấp (Airbag ACU / ABS-ESP / Mini-AEB):** Gán mức ưu tiên cao nhất (`Priority 0`) cho ngắt cảm biến va chạm/khẩn cấp để chiếm quyền ngay lập tức các ngắt truyền thông định kỳ hoặc tác vụ BCM.
- **Phân loại ngắt theo AUTOSAR OS:**
  - **ISR Category 1:** Ngắt phần cứng siêu khẩn không gọi dịch vụ OS, độ trễ cực thấp (dùng cho điều khiển đánh lửa động cơ, kích nổ túi khí).
  - **ISR Category 2:** Ngắt được quản lý bởi AUTOSAR OS (có thể gọi `ActivateTask()`, `SetEvent()`), phân tầng ưu tiên chặt chẽ qua `BASEPRI` (giống cơ chế `configMAX_SYSCALL_INTERRUPT_PRIORITY` trong FreeRTOS).
