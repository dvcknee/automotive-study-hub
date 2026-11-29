# Module 4: LPIT Initialization, Periodic Mode, Delay & LED Toggling (`PEB301`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ thanh ghi `LPIT0` (`MCR`, `MIER`, `MSR`, `SETTEN`, `CLRTEN`, `TMR[n].TCTRL`, `TMR[n].TVAL`), quy tắc chờ $\ge 4$ chu kỳ clock khi `SW_RST`, công thức $\text{TVAL} = \text{ticks} - 1$, kiểm tra tràn số `uint64_t` (`max 89,478 ms` ở `48 MHz`), ngắt 2 cấp (`MIER` + NVIC), và chuẩn hóa `LPIT0->TMR[0].TVAL` trong code mẫu.

---

## 1. Tóm tắt kiến thức cốt lõi

### 1.1. Tổng quan `LPIT0` (Low Power Interrupt Timer) trên S32K144
- Cung cấp **4 kênh đếm lùi 32-bit độc lập** (`Channel 0..3`) để tạo định thời chu kỳ (**Periodic Counter Mode**), hàm `delay_ms()` chính xác, OS Tick và kích hoạt ngắt CPU.
- **Khởi tạo Clock & Reset (`M4-1`):**
  - Bật clock gate `PCC->PCCn[PCC_LPIT_INDEX]` với `CGC = 1` và chọn nguồn `PCS` (ví dụ `SPLL_DIV2` = `48 MHz`).
  - **Quy tắc Software Reset (`LPIT0->MCR[SW_RST]`):** Sau khi ghi `SW_RST = 1`, **bắt buộc chờ tối thiểu 4 chu kỳ peripheral clock** trước khi xóa `SW_RST = 0`, sau đó bật **`M_CEN = 1`** để cấp clock nội bộ cho module. Khi `LPIT_Deinit()`, xóa `M_CEN = 0`.

### 1.2. Chế độ Periodic Counter (`MODE = 0`), Công thức `TVAL` & Ngắt 2 cấp (`M4-2`, `M4-3`)
- Ở chế độ `TCTRL[MODE] = 0b00`, kênh đếm lùi từ `TVAL` về `0`, bật cờ ngắt trong **`MSR`** (Write-1-to-Clear), phát ngắt (nếu bật) và tự nạp lại `TVAL`.
- **Công thức tính `TVAL` (với `LPIT_CLK = 48 MHz`):**
  $$\text{ticks} = \frac{\text{LPIT\_CLK}}{1000} \times \text{milliSec}, \qquad \text{TVAL} = \text{ticks} - 1$$
  *(Trừ `1` vì bộ đếm cần thêm 1 chu kỳ để chuyển từ `0` về trạng thái nạp lại và bật cờ ngắt).*
- **Kiểm tra tràn 32-bit:** Dùng `uint64_t` để tính `ticks`. Nếu `milliSec == 0` hoặc `(ticks - 1) > 0xFFFFFFFFu` (tức `milliSec > 89,478 ms` ở `48 MHz`), trả về **`STATUS_ERROR`**.
- **Kích hoạt ngắt 2 cấp bắt buộc:**
  1. **Cấp Ngoại vi:** `LPIT0->MIER |= (1u << channel);`
  2. **Cấp NVIC Core:** `INT_SYS_EnableIRQ(lpitIrqId[channel]);`
- **Thứ tự 4 bước trong ISR `LPIT0_Ch0_IRQHandler()`:**
  1. Xóa cờ ngắt `LPIT0->MSR = (1u << 0u);` (**W1C**).
  2. Đảo LED qua `LED_GPIO->PTOR = (1u << LED_PIN);`.
  3. Dừng kênh (nếu dùng one-shot delay): `LPIT0->CLRTEN = (1u << 0u);`.
  4. Xóa cờ chờ phần mềm: `s_delayFlag = 0u;`.

---

## 2. Bảng hệ thống hóa, Công thức & Code thực hành

### 2.1. Bảng Thanh ghi `LPIT0`

| Thanh ghi | Địa chỉ | Trường Bit | Chức năng |
| :--- | :--- | :--- | :--- |
| `LPIT0->MCR` | `0x40037008` | `SW_RST` (Bit 1), `M_CEN` (Bit 0) | Reset mềm (chờ $\ge 4$ clocks) & Bật clock module |
| `LPIT0->MIER` | `0x40037010` | `TIE3..TIE0` (Bits `3:0`) | Cho phép ngắt kênh `n` ở cấp ngoại vi |
| `LPIT0->MSR` | `0x40037014` | `TIF3..TIF0` (Bits `3:0`) | Cờ ngắt kênh `n` (**Write-1-to-Clear**) |
| `LPIT0->SETTEN` | `0x40037018` | `SET_T_EN_3..0` | Ghi `1` vào bit `n` để **khởi chạy** kênh `n` |
| `LPIT0->CLRTEN` | `0x4003701C` | `CLR_T_EN_3..0` | Ghi `1` vào bit `n` để **dừng** kênh `n` |
| `LPIT0->TMR[n].TCTRL` | `0x40037020 + 0x10*n` | `MODE[3:2]`, `T_EN[0]` | `MODE = 0` (Periodic Counter) |
| `LPIT0->TMR[n].TVAL` | `0x40037024 + 0x10*n` | `TVAL[31:0]` | Giá trị nạp ban đầu (`ticks - 1`) |

### 2.2. Bảng Tính `TVAL` tại `LPIT_CLK = 48 MHz`

| Thời gian (`milliSec`) | Số ticks (`count`) | `TVAL = count - 1` | Kết quả kiểm tra tràn |
| :--- | :--- | :--- | :--- |
| `1 ms` | `48,000` | `47,999` (`0xBB7F`) | Hợp lệ |
| `10 ms` | `480,000` | `479,999` (`0x752FF`) | Hợp lệ |
| `100 ms` | `4,800,000` | `4,799,999` (`0x493DFF`) | Hợp lệ |
| `89,478 ms` (~89.48 s) | `4,294,944,000` | `4,294,943,999` | Giá trị lớn nhất hợp lệ ($\le 2^{32}-1$) |
| `89,479 ms` | `4,294,992,000` | `> 0xFFFFFFFFu` | **TRÀN SỐ** $\rightarrow$ `STATUS_ERROR` |

### 2.3. Mã nguồn thực hành chuẩn (`M4-1`, `M4-2`, `M4-3`)

```c
#include <stdint.h>
#include <stdbool.h>
#include "device_registers.h"
#include "interrupt_manager.h"

#define CORE_CLK          (48000000u)
#define LPIT_CLK          (48000000u)
#define STATUS_SUCCESS    (0u)
#define STATUS_ERROR      (1u)
#define PERIOD_CNT_MODE   (0u)
#define MAX_PERIOD_COUNT  (0xFFFFFFFFu)
#define LED_PIN           (0u) /* PTD0 - Blue LED */

static volatile uint8_t s_delayFlag = 0u;

void LPIT_Init(void)
{
    uint32_t waitCycles = ((CORE_CLK + (LPIT_CLK >> 1)) / LPIT_CLK) * 4u;
    LPIT0->MCR |= LPIT_MCR_SW_RST_MASK;
    while (waitCycles--) { __asm("nop"); }          /* Chờ >= 4 peripheral clocks */
    LPIT0->MCR &= ~LPIT_MCR_SW_RST_MASK;
    LPIT0->MCR |= LPIT_MCR_M_CEN_MASK;              /* Bật Module Clock */
}

void LPIT_Deinit(void)
{
    LPIT0->MCR &= ~LPIT_MCR_M_CEN_MASK;
}

uint8_t LPIT_ConfigChannel(uint8_t channel, bool isInterruptEnabled)
{
    const IRQn_Type lpitIrqId[] = LPIT_IRQS;
    if (channel >= LPIT_TMR_COUNT) return STATUS_ERROR;

    LPIT0->TMR[channel].TCTRL = (LPIT0->TMR[channel].TCTRL & ~LPIT_TMR_TCTRL_MODE_MASK)
                              | LPIT_TMR_TCTRL_MODE(PERIOD_CNT_MODE);

    if (isInterruptEnabled) {
        INT_SYS_EnableIRQ(lpitIrqId[channel]);      /* Cấp NVIC */
        LPIT0->MIER |= (1u << channel);             /* Cấp LPIT */
    } else {
        INT_SYS_DisableIRQ(lpitIrqId[channel]);
        LPIT0->MIER &= ~(1u << channel);
    }
    return STATUS_SUCCESS;
}

uint8_t delay_ms(uint32_t milliSec)
{
    uint64_t count = ((uint64_t)milliSec * (uint64_t)LPIT_CLK) / 1000ull;
    if ((count == 0ull) || ((count - 1ull) > (uint64_t)MAX_PERIOD_COUNT)) {
        return STATUS_ERROR;
    }
    s_delayFlag = 1u;
    LPIT_Init();
    if (LPIT_ConfigChannel(0u, true) != STATUS_SUCCESS) return STATUS_ERROR;

    LPIT0->MSR         = (1u << 0u);                /* Xóa cờ cũ (W1C) */
    LPIT0->TMR[0].TVAL = (uint32_t)(count - 1ull);
    LPIT0->SETTEN      = (1u << 0u);                /* Start Ch0 */

    while (s_delayFlag != 0u) { __asm("nop"); }
    return STATUS_SUCCESS;
}

void LPIT0_Ch0_IRQHandler(void)
{
    LPIT0->MSR    = (1u << 0u);                     /* W1C xóa cờ TIF0 */
    PTD->PTOR     = (1u << LED_PIN);                /* Đảo trạng thái LED */
    LPIT0->CLRTEN = (1u << 0u);                     /* Dừng kênh Ch0 */
    s_delayFlag   = 0u;
}
```

---

## 3. Các bẫy dễ sai khi thi & thực hành (Exam & Lab Traps)

1. **Quên chờ tối thiểu 4 chu kỳ clock sau khi ghi `SW_RST = 1`:** Xóa ngay `SW_RST = 0` khiến logic nội bộ LPIT chưa kịp reset đồng bộ.
2. **Bật ngắt thiếu 1 trong 2 cấp (`MIER` hoặc NVIC):** Cờ `MSR` vẫn lên `1` nhưng CPU không bao giờ nhảy vào `LPIT0_Ch0_IRQHandler()`, treo vĩnh viễn tại `while(s_delayFlag != 0)`.
3. **Quên `- 1` khi nạp `TVAL`:** Gây sai lệch $+1$ chu kỳ clock trên mỗi chu kỳ đếm.
4. **Không kiểm tra tràn 32-bit bằng `uint64_t`:** Truyền `milliSec > 89,478` (ở `48 MHz`) làm tràn `uint32_t` (wrap-around).
5. **Xóa cờ `MSR` bằng `&= ~(1u << 0)` thay vì W1C `= (1u << 0)`:** Không xóa được cờ ngắt, làm CPU kẹt liên tục trong ISR.
6. **Quên gọi `LPIT0->CLRTEN = (1u << 0)` trong one-shot delay:** Kênh timer tiếp tục chạy định kỳ ngoài ý muốn.

---

## 4. Bộ 5 câu MCQ chuẩn FE FPT (`PEB301`)

**Question 1:** After setting `SW_RST = 1` in `LPIT0->MCR`, what is the minimum wait required by the S32K144 Reference Manual before clearing `SW_RST` back to `0`?
A. At least 1 CPU core cycle
B. At least 4 peripheral clock cycles
C. At least 100 milliseconds
D. No wait is required

> **Đáp án đúng:** **B**
> **Giải thích:** Phần cứng yêu cầu chờ tối thiểu 4 chu kỳ peripheral clock để tín hiệu reset lan truyền hoàn toàn trong khối LPIT.

**Question 2:** Given `LPIT_CLK = 48 MHz`, what exact value must be loaded into `LPIT0->TMR[0].TVAL` for a `10 ms` periodic delay?
A. `480,000`
B. `479,999`
C. `48,000`
D. `47,999`

> **Đáp án đúng:** **B**
> **Giải thích:** $\text{count} = 48{,}000{,}000 \times 10 / 1000 = 480{,}000 \rightarrow \text{TVAL} = \text{count} - 1 = 479{,}999$ (`0x752FF`).

**Question 3:** Which statement correctly clears the Channel 0 interrupt flag inside `LPIT0_Ch0_IRQHandler()`?
A. `LPIT0->MSR &= ~(1u << 0);`
B. `LPIT0->MSR = (1u << 0);`
C. `LPIT0->MIER = (1u << 0);`
D. `LPIT0->CLRTEN &= ~(1u << 0);`

> **Đáp án đúng:** **B**
> **Giải thích:** Thanh ghi trạng thái `MSR` dùng cơ chế Write-1-to-Clear (W1C) — ghi `1` vào bit `0` để xóa cờ `TIF0`.

**Question 4:** LPIT0 Channel 0 is configured in Periodic Mode with `MIER` bit 0 set to `1`, yet `LPIT0_Ch0_IRQHandler()` is never entered when the timer expires. What is the most likely cause?
A. `TCTRL.MODE` was set to `0`
B. `M_CEN` in `LPIT0->MCR` was set to `1`
C. The LPIT0 Channel 0 interrupt vector was not enabled in NVIC
D. `TVAL` was loaded with a non-zero value

> **Đáp án đúng:** **C**
> **Giải thích:** Ngắt LPIT yêu cầu bật đồng thời ở cả cấp ngoại vi (`MIER`) và cấp lõi (`INT_SYS_EnableIRQ` trong NVIC).

**Question 5:** Which dedicated registers are written with `(1u << 0)` to start and stop LPIT0 Channel 0 without affecting other channels?
A. `LPIT0->SETTEN` to start, and `LPIT0->CLRTEN` to stop
B. `LPIT0->MCR` to start, and `LPIT0->MIER` to stop
C. `LPIT0->TVAL` to start, and `LPIT0->MSR` to stop
D. `LPIT0->PCC` to start, and `LPIT0->PCC` to stop

> **Đáp án đúng:** **A**
> **Giải thích:** `SETTEN` đặt bit bật kênh và `CLRTEN` xóa bit bật kênh một cách nguyên tử, không ảnh hưởng các kênh khác.

---

## 5. Ứng dụng thực tế trong ngành Embedded Automotive
- **AUTOSAR OS System Tick (`1 ms` / `10 ms`):** LPIT0 tạo nhịp định thời phần cứng kích hoạt Scheduler chạy các Runnable/Task định kỳ (đọc cảm biến, gửi khung CAN).
- **Timeout & Bus-Off Recovery (CAN/LIN):** Giám sát thời gian chờ phản hồi khung truyền thông; nếu quá hạn, ngắt LPIT kích hoạt quy trình khôi phục bus.
- **BCM Hazard / Turn Signal Flasher:** Tạo tần số chớp đèn cảnh báo chính xác (ví dụ `1.5 Hz ± 5%`) bằng ngắt LPIT + `PTOR` độc lập với tải CPU.
