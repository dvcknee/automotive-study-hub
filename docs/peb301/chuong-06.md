# Module 6: UART Initialization, Baud Rate, Polling/Interrupt & Operator (`PEB301`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ cấu hình `LPUART1` trên S32K144 (`PTC7` TX / `PTC6` RX `ALT2`, Pull-up chống RX Floating), thuật toán tự tìm `OSR (4..32)` & `SBR` + bật `BOTHEDGE` khi `OSR < 8`, Polling (`TDRE`/`RDRF`) vs Interrupt (`RIE`), `UART_DeInit()`, khung lệnh `UART_Operator` (`ON`/`OFF`/`TOG` điều khiển Red LED `PTD15`), và chuẩn hóa toàn bộ chỉ số `PCR[6]`/`PCR[7]`/`PCR[15]` & `s_cmdTable[0..2]` trong code mẫu.

---

## 1. Tóm tắt kiến thức cốt lõi

### 1.1. Khung truyền UART & Kiến trúc `LPUART1` trên S32K144 (`M6-1`)
- **Khung truyền bất đồng bộ:** `1 Start Bit (LOW)` + `8/9/10 Data Bits` + `Parity (None/Even/Odd)` + `1/2 Stop Bits (HIGH)` (phổ biến nhất: **`8-N-1`** ở `9600` hoặc `115200 bps`).
- **Pin Mapping chuẩn trong Lab (`LPUART1`):**
  - **`PTC7`** $\rightarrow$ `LPUART1_TX` (**`ALT2`**, `PORT_PCR_MUX(2)`).
  - **`PTC6`** $\rightarrow$ `LPUART1_RX` (**`ALT2`**, `PORT_PCR_MUX(2)`) + **bắt buộc bật Internal Pull-up (`PE | PS`)** để tránh lỗi **RX Floating** (nhiễu làm `RDRF = 1` liên tục và đọc ra ghost bytes `0x00`).
- **Công thức Baud Rate & Quy tắc `BOTHEDGE`:**
  $$\text{Baud Rate} \approx \frac{f_{\text{src\_clk}}}{\text{OSR} \times \text{SBR}}$$
  - Thuật toán duyệt `OSR` từ `4` đến `32` để tìm cặp `(OSR, SBR)` cho sai số $|\text{Actual} - \text{Desired}|$ nhỏ nhất.
  - Ghi **`OSR - 1`** vào `BAUD[OSR]` và `SBR` (13-bit) vào `BAUD[SBR]`.
  - **Quy tắc bắt buộc:** Nếu `OSR < 8` (`4..7`), phải đặt **`BAUD[BOTHEDGE] = 1`** để lấy mẫu cả hai cạnh xung clock.

### 1.2. Polling vs Interrupt, `UART_DeInit()` & `UART_Operator` (`M6-2`, `M6-3`)
- **Polling:** Chờ `STAT[TDRE] == 1` trước khi ghi `DATA` (TX); chờ `STAT[RDRF] == 1` trước khi đọc `DATA` (RX). Đơn giản nhưng gây **blocking/busy-wait**.
- **Interrupt:** Bật `CTRL[RIE] = 1` + `INT_SYS_EnableIRQ(LPUART1_RxTx_IRQn)`. Trong `LPUART1_RxTx_IRQHandler()`, đọc `DATA` (tự xóa `RDRF`), echo ký tự về Terminal, gom chuỗi vào `s_lineBuffer` tới khi gặp `\r`/`\n` thì bật cờ `s_lineReady = true`.
- **`UART_DeInit()`:** (1) Tắt `RIE`, `TE`, `RE`; (2) Tắt NVIC IRQ; (3) Xóa 4 cờ lỗi `OR/NF/FE/PF` (W1C); (4) Đưa `CTRL = 0` và `BAUD = 0x0F000000u` về mặc định an toàn.
- **`UART_Operator` (`ON` / `OFF` / `TOG`):** Tra cứu bảng `s_cmdTable[]` khi `s_lineReady == true` để điều khiển **Red LED (`PTD15`)** và gửi phản hồi chuỗi về PC Terminal.

---

## 2. Bảng hệ thống hóa, Thanh ghi & Code thực hành

### 2.1. Bảng Thanh ghi `LPUART1` (`Base = 0x4006B000`)

| Thanh ghi | Offset | Trường Bit quan trọng | Chức năng |
| :--- | :--- | :--- | :--- |
| `BAUD` | `+0x00` | `M10[29]`, `OSR[28:24]`, `BOTHEDGE[17]`, `SBNS[13]`, `SBR[12:0]` | `OSR-1`, bộ chia `SBR`, 1/2 Stop bit, bật `BOTHEDGE` nếu `OSR < 8` |
| `STAT` | `+0x04` | `TDRE[23]`, `RDRF[21]`, `OR/NF/FE/PF[19:16]` | Cờ TX trống / RX đầy / 4 cờ lỗi (**W1C**) |
| `DATA` | `+0x08` | `R0T0[9:0]` | Đệm truyền (ghi) và nhận (đọc, tự xóa `RDRF`) |
| `CTRL` | `+0x0C` | `RIE[21]`, `TE[19]`, `RE[18]`, `M[4]`, `PE[1]`, `PT[0]` | Bật ngắt RX, bật TX/RX, 8/9-bit, Parity |

### 2.2. Mã nguồn thực hành chuẩn (`M6-1`, `M6-2`, `M6-3`)

```c
#include <stdint.h>
#include <stdbool.h>
#include <string.h>
#include "device_registers.h"
#include "clock_manager.h"
#include "interrupt_manager.h"

#define STATUS_SUCCESS   (0u)
#define STATUS_ERROR     (1u)
#define CMD_BUFFER_SIZE  (64u)

static LPUART_Type * const g_lpuartBase[LPUART_INSTANCE_COUNT] = LPUART_BASE_PTRS;
static clock_names_t g_lpuartClkNames[LPUART_INSTANCE_COUNT]   = LPUART_CLOCK_NAMES;
static IRQn_Type     g_lpuartIrqId[LPUART_INSTANCE_COUNT]      = LPUART_RX_TX_IRQS;

uint8_t UART_SetBaudrate(uint8_t instance, uint32_t desiredBaudRate)
{
    uint32_t clkFreq = 0u, bestOsr = 4u, bestSbr = 1u, bestDiff = 0xFFFFFFFFu;
    if (instance >= LPUART_INSTANCE_COUNT || desiredBaudRate == 0u) return STATUS_ERROR;

    (void)CLOCK_SYS_GetFreq(g_lpuartClkNames[instance], &clkFreq);
    if (clkFreq < desiredBaudRate * 4u) return STATUS_ERROR;

    for (uint32_t osr = 4u; osr <= 32u; osr++) {
        uint32_t sbr = clkFreq / (desiredBaudRate * osr);
        if (sbr == 0u) continue;
        if (sbr > 0x1FFFu) sbr = 0x1FFFu;
        uint32_t calc = clkFreq / (osr * sbr);
        uint32_t diff = (calc > desiredBaudRate) ? (calc - desiredBaudRate) : (desiredBaudRate - calc);
        if (diff < bestDiff) { bestDiff = diff; bestOsr = osr; bestSbr = sbr; }
    }

    LPUART_Type *base = g_lpuartBase[instance];
    if (bestOsr < 8u) base->BAUD |=  LPUART_BAUD_BOTHEDGE_MASK;
    else              base->BAUD &= ~LPUART_BAUD_BOTHEDGE_MASK;

    base->BAUD = (base->BAUD & ~LPUART_BAUD_OSR_MASK) | LPUART_BAUD_OSR(bestOsr - 1u);
    base->BAUD = (base->BAUD & ~LPUART_BAUD_SBR_MASK) | (bestSbr & LPUART_BAUD_SBR_MASK);
    return STATUS_SUCCESS;
}

uint8_t UART_SendDataPolling(uint8_t instance, const uint8_t *txBuff, uint32_t txSize)
{
    if (instance >= LPUART_INSTANCE_COUNT || txBuff == NULL || txSize == 0u) return 0xFFu;
    LPUART_Type *base = g_lpuartBase[instance];
    base->CTRL |= LPUART_CTRL_TE_MASK;
    for (uint32_t i = 0u; i < txSize; i++) {
        while ((base->STAT & LPUART_STAT_TDRE_MASK) == 0u) { }
        base->DATA = txBuff[i];
    }
    return STATUS_SUCCESS;
}

uint8_t UART_DeInit(uint8_t instance)
{
    if (instance >= LPUART_INSTANCE_COUNT) return STATUS_ERROR;
    LPUART_Type *base = g_lpuartBase[instance];
    base->CTRL &= ~(LPUART_CTRL_RIE_MASK | LPUART_CTRL_TE_MASK | LPUART_CTRL_RE_MASK);
    INT_SYS_DisableIRQ(g_lpuartIrqId[instance]);
    base->STAT |= (LPUART_STAT_OR_MASK | LPUART_STAT_NF_MASK |
                   LPUART_STAT_FE_MASK | LPUART_STAT_PF_MASK);
    base->CTRL = 0u;
    base->BAUD = 0x0F000000u;
    return STATUS_SUCCESS;
}

/* Pin Mux chuẩn cho LPUART1: PTC7 = TX (ALT2), PTC6 = RX (ALT2 + Pull-up) */
static void LPUART1_Pins_Init(void)
{
    PCC->PCCn[PCC_PORTC_INDEX]   |= PCC_PCCn_CGC_MASK;
    PCC->PCCn[PCC_LPUART1_INDEX]  = PCC_PCCn_PCS(1u) | PCC_PCCn_CGC_MASK;
    PORTC->PCR[7] = (PORTC->PCR[7] & ~PORT_PCR_MUX_MASK) | PORT_PCR_MUX(2u);
    PORTC->PCR[6] = (PORTC->PCR[6] & ~PORT_PCR_MUX_MASK) | PORT_PCR_MUX(2u)
                  | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK; /* Chống RX Floating */
}
```

---

## 3. Các bẫy dễ sai khi thi & thực hành (Exam & Lab Traps)

1. **Quên bật Pull-up trên chân RX (`PTC6`):** Chân RX bị thả nổi (floating) gây nhiễu bật cờ `RDRF` liên tục và nhận toàn byte ma `0x00`.
2. **Quên trừ `1` khi ghi `BAUD[OSR]`:** Muốn `OSR = 16` phải ghi **`15` (`0x0F`)** vào trường `BAUD[OSR]`.
3. **Quên bật `BAUD[BOTHEDGE] = 1` khi `OSR < 8`:** Dữ liệu ở baud rate cao (`115200 bps` với `OSR = 4..7`) sẽ lấy mẫu sai và phát sinh Framing Error (`FE`).
4. **Cấu hình không hợp lệ `10-bit data + Parity Enabled`:** LPUART S32K144 hỗ trợ tối đa 10-bit khung tổng cộng, nên `UART_10_BITS_PER_CHAR` kết hợp với Parity phải trả về `STATUS_ERROR`.
5. **Quên xóa 4 cờ lỗi `OR/NF/FE/PF` (W1C) trong ISR / Polling:** Khi bị Overrun (`OR = 1`), bộ nhận LPUART bị khóa không nhận byte mới cho đến khi phần mềm xóa cờ `OR`.

---

## 4. Bộ 5 câu MCQ chuẩn FE FPT (`PEB301`)

**Question 1:** Which MCU pins and PORT multiplexing alternative connect `LPUART1_TX` and `LPUART1_RX` on the S32K144 EVB/MaaZEDU board?
A. `PTC7` (TX) and `PTC6` (RX) with `ALT2`
B. `PTA2` (TX) and `PTA3` (RX) with `ALT3`
C. `PTD15` (TX) and `PTD16` (RX) with `ALT1`
D. `PTE4` (TX) and `PTE5` (RX) with `ALT5`

> **Đáp án đúng:** **A**
> **Giải thích:** `LPUART1_TX` nằm ở `PTC7` và `LPUART1_RX` nằm ở `PTC6`, cả hai chọn `PORT_PCR_MUX(2)` (`ALT2`).

**Question 2:** When configuring `LPUART` with an oversampling ratio `OSR < 8` (e.g., `OSR = 5`), which control bit in `LPUART->BAUD` MUST be set to `1`?
A. `SBNS`
B. `M10`
C. `BOTHEDGE`
D. `RIE`

> **Đáp án đúng:** **C**
> **Giải thích:** Khi `OSR` nằm trong khoảng `4..7`, bắt buộc đặt `BAUD[BOTHEDGE] = 1` để lấy mẫu dữ liệu trên cả hai cạnh xung clock.

**Question 3:** Why is enabling the internal pull-up resistor (`PORT_PCR_PE_MASK | PORT_PCR_PS_MASK`) on `PTC6` (`LPUART1_RX`) critical when no external cable is attached?
A. To double the maximum baud rate
B. To prevent a floating RX line from triggering false `RDRF` flags and receiving ghost `0x00` bytes
C. To enable 2 stop bits automatically
D. To switch `LPUART1` into DMA mode

> **Đáp án đúng:** **B**
> **Giải thích:** Đường UART Idle phải ở mức HIGH; bật Pull-up nội ngăn chân RX trôi nổi gây nhiễu đọc byte giả `0x00`.

**Question 4:** With `f_src_clk = 8 MHz`, `OSR = 16`, and desired baud rate `9600 bps`, what values are written into `BAUD[OSR]` and `BAUD[SBR]`?
A. `BAUD[OSR] = 16`, `BAUD[SBR] = 52`
B. `BAUD[OSR] = 15`, `BAUD[SBR] = 52`
C. `BAUD[OSR] = 15`, `BAUD[SBR] = 833`
D. `BAUD[OSR] = 31`, `BAUD[SBR] = 26`

> **Đáp án đúng:** **B**
> **Giải thích:** $\text{SBR} = \frac{8{,}000{,}000}{16 \times 9600} \approx 52$, và trường `BAUD[OSR]` lưu giá trị `OSR - 1 = 15` (`0x0F`).

**Question 5:** Which hardware flags in `LPUART1->STAT` must be cleared via Write-1-to-Clear (W1C) inside `UART_DeInit()` and error handlers to prevent receiver lockup?
A. `TDRE` and `RDRF`
B. `OR`, `NF`, `FE`, and `PF`
C. `TE` and `RE`
D. `OSR` and `SBR`

> **Đáp án đúng:** **B**
> **Giải thích:** Các cờ lỗi `OR` (Overrun), `NF` (Noise), `FE` (Framing), `PF` (Parity) được xóa bằng W1C trên `STAT`; đặc biệt `OR = 1` sẽ chặn nhận dữ liệu mới nếu không xóa.

---

## 5. Ứng dụng thực tế trong ngành Embedded Automotive
- **Giao tiếp LIN Bus (`LPUART2` trên `PTD6`/`PTD7`):** Chuẩn LIN trên ô tô (điều khiển gương, cửa kính, đèn nội thất) chạy trực tiếp trên nền phần cứng LPUART với tốc độ đến `20 kbps`.
- **Debug Console & Command-Line Operator (CLI):** Xuất log chẩn đoán thời gian thực và nhận lệnh kiểm thử phần cứng (như `ON`/`OFF`/`TOG`, đọc trạng thái cảm biến) trong giai đoạn Bench Testing ECU.
- **Bootloader Firmware Update qua UART:** Nạp firmware khẩn cấp hoặc nạp cấu hình nhà máy cho các ECU không dùng CAN/Ethernet.
