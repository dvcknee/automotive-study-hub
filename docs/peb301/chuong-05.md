# Module 5: I2C Master & Slave Enable, Reset & Slave Initialization (`PEB301`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát kiến trúc `LPI2C0` trên S32K144 (`MCR[MEN/RST]`, `SCR[SEN/RST]`, `SAMR[ADDR0]`, `SIER`, `SSR`, `SRDR`), quy trình Read-Modify-Write (RMW), sơ đồ 6 bước khởi tạo Slave + ngắt `LPI2C0_Slave_IRQHandler`, và sửa lỗi chỉ số `PORTA->PCR[2]` / `PORTA->PCR[3]` trong code mẫu.

---

## 1. Tóm tắt kiến thức cốt lõi

### 1.1. Kiến trúc `LPI2C0` & Kỹ thuật Read-Modify-Write (`M5-1`)
- **`LPI2C0` tách biệt độc lập Master Logic và Slave Logic:**
  - **Master Enable:** `LPI2C0->MCR[MEN]` (Bit 0).
  - **Slave Enable:** `LPI2C0->SCR[SEN]` (Bit 0).
- **Quy tắc Read-Modify-Write (RMW):** Không bao giờ ghi đè trực tiếp `LPI2C0->MCR = 1` vì sẽ xóa toàn bộ các bit điều khiển khác; luôn thực hiện: **Read $\rightarrow$ Clear Mask (`&= ~MASK`) $\rightarrow$ Set Field (`|= VALUE`) $\rightarrow$ Write-back**.

### 1.2. Software Reset (`MCR[RST]`, `SCR[RST]`) & Khởi tạo Slave (`M5-2`)
- **Software Reset (`Bit 1`):** Đặt `MCR[RST] = 1` và `SCR[RST] = 1` để xóa toàn bộ máy trạng thái, bộ đếm và cờ treo; **bắt buộc xóa bit `RST = 0`** trước khi cấu hình lại.
- **6 Bước Khởi tạo `LPI2C0` Slave (`SLAVE_ADDR = 37u = 0x25`):**
  1. Bật clock `PCC` cho `PORTA` (`SDA/SCL`), `PORTD` (`PTD0` Blue LED) và `LPI2C0` (`PCS = 2` / `SIRC_DIV2 ~ 8 MHz`).
  2. Cấu hình **`PTA2` (`SDA`)** và **`PTA3` (`SCL`)** ở chế độ **`ALT3` (`PORT_PCR_MUX(3u)`)** kèm **Weak Pull-up nội (`PE | PS`)**.
  3. Gọi `LPI2C_Reset()` (đặt rồi xóa `RST`).
  4. Nạp địa chỉ Slave 7-bit vào `LPI2C0->SAMR = LPI2C_SAMR_ADDR0(37u)`.
  5. Xóa cờ cũ trong `SSR` (W1C), bật 3 ngắt trong `SIER` (**`AVIE`**, **`RDIE`**, **`SDIE`**) và bật vector **`LPI2C0_Slave_IRQn`** trong NVIC.
  6. Bật `SCR[SEN] = 1` và cấu hình `PTD0` (Blue LED Active-Low, mặc định OFF).
- **Xử lý 3 sự kiện trong `LPI2C0_Slave_IRQHandler()`:**
  - **`AVF = 1`** (*Address Valid*): Đọc `SRDR` để xóa cờ `AVF`.
  - **`RDF = 1`** (*Receive Data*): Đọc `rxData` từ `SRDR` (tự xóa cờ `RDF`) $\rightarrow$ `0` = **Bật LED (`PCOR`)**, `1` = **Tắt LED (`PSOR`)**.
  - **`SDF = 1`** (*STOP Detect*): Ghi `1` vào `LPI2C0->SSR = LPI2C_SSR_SDF_MASK` (**W1C**).

---

## 2. Bảng hệ thống hóa, Thanh ghi & Code thực hành

### 2.1. Bảng Thanh ghi `LPI2C0`

| Thanh ghi | Địa chỉ | Trường Bit | Chức năng |
| :--- | :--- | :--- | :--- |
| `LPI2C0->MCR` | `0x40066010` | `MEN` (Bit 0), `RST` (Bit 1) | Bật Master / Software Reset Master |
| `LPI2C0->SCR` | `0x40066110` | `SEN` (Bit 0), `RST` (Bit 1) | Bật Slave / Software Reset Slave |
| `LPI2C0->SAMR` | `0x40066140` | `ADDR0[7:1]` | Địa chỉ 7-bit của Slave (ví dụ `0x25 = 37`) |
| `LPI2C0->SIER` | `0x40066120` | `AVIE[0]`, `RDIE[1]`, `SDIE[3]` | Cho phép ngắt Address / Rx Data / STOP |
| `LPI2C0->SSR` | `0x40066114` | `AVF[0]`, `RDF[1]`, `SDF[3]` | `AVF/RDF` xóa khi đọc `SRDR`; `SDF` xóa bằng **W1C** |
| `LPI2C0->SRDR` | `0x40066160` | `DATA[7:0]` | Byte dữ liệu nhận được từ Master |

### 2.2. Mã nguồn thực hành chuẩn (`M5-1` & `M5-2`)

```c
#include <stdint.h>
#include <stdbool.h>
#include "device_registers.h"
#include "interrupt_manager.h"

#define SLAVE_ADDR          (37u) /* 0x25 */
#define LED_BLUE_PIN        (0u)  /* PTD0 */
#define LPI2C0_PCC_PCS_SEL  (2u)  /* SIRC_DIV2 */

#define LED_BLUE_ON()   (PTD->PCOR = (1u << LED_BLUE_PIN))
#define LED_BLUE_OFF()  (PTD->PSOR = (1u << LED_BLUE_PIN))

uint8_t LPI2C_Enable_Master(void)
{
    uint32_t reg = LPI2C0->MCR;
    reg &= ~LPI2C_MCR_MEN_MASK;
    reg |=  LPI2C_MCR_MEN(1u);
    LPI2C0->MCR = reg;
    return 0u;
}

uint8_t LPI2C_Enable_Slave(void)
{
    uint32_t reg = LPI2C0->SCR;
    reg &= ~LPI2C_SCR_SEN_MASK;
    reg |=  LPI2C_SCR_SEN(1u);
    LPI2C0->SCR = reg;
    return 0u;
}

uint8_t LPI2C_Reset(void)
{
    LPI2C0->MCR |= LPI2C_MCR_RST_MASK;
    LPI2C0->SCR |= LPI2C_MCR_RST_MASK;  /* Bit 1 giống nhau trên MCR & SCR */
    LPI2C0->MCR &= ~LPI2C_MCR_RST_MASK; /* Bắt buộc giải phóng Reset */
    LPI2C0->SCR &= ~LPI2C_MCR_RST_MASK;
    return 0u;
}

void LPI2C_Slave_Init(void)
{
    PCC->PCCn[PCC_PORTA_INDEX]  |= PCC_PCCn_CGC_MASK;
    PCC->PCCn[PCC_PORTD_INDEX]  |= PCC_PCCn_CGC_MASK;
    PCC->PCCn[PCC_LPI2C0_INDEX]  = PCC_PCCn_PCS(LPI2C0_PCC_PCS_SEL) | PCC_PCCn_CGC_MASK;

    /* PTA2 = SDA (ALT3), PTA3 = SCL (ALT3) + Weak Pull-up */
    PORTA->PCR[2] = PORT_PCR_MUX(3u) | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK;
    PORTA->PCR[3] = PORT_PCR_MUX(3u) | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK;

    (void)LPI2C_Reset();
    LPI2C0->SAMR = LPI2C_SAMR_ADDR0(SLAVE_ADDR);
    LPI2C0->SSR  = LPI2C_SSR_AVF_MASK | LPI2C_SSR_RDF_MASK | LPI2C_SSR_SDF_MASK;
    LPI2C0->SIER = LPI2C_SIER_AVIE_MASK | LPI2C_SIER_RDIE_MASK | LPI2C_SIER_SDIE_MASK;
    INT_SYS_EnableIRQ(LPI2C0_Slave_IRQn);
    (void)LPI2C_Enable_Slave();

    PORTD->PCR[LED_BLUE_PIN] = (PORTD->PCR[LED_BLUE_PIN] & ~PORT_PCR_MUX_MASK) | PORT_PCR_MUX(1u);
    PTD->PDDR |= (1u << LED_BLUE_PIN);
    LED_BLUE_OFF();
}

void LPI2C0_Slave_IRQHandler(void)
{
    if (LPI2C0->SSR & LPI2C_SSR_AVF_MASK) {
        (void)LPI2C0->SRDR; /* Đọc SRDR để xóa AVF */
    }
    if (LPI2C0->SSR & LPI2C_SSR_RDF_MASK) {
        uint8_t rx = (uint8_t)(LPI2C0->SRDR & LPI2C_SRDR_DATA_MASK);
        if (rx == 0u)      LED_BLUE_ON();
        else if (rx == 1u) LED_BLUE_OFF();
    }
    if (LPI2C0->SSR & LPI2C_SSR_SDF_MASK) {
        LPI2C0->SSR = LPI2C_SSR_SDF_MASK; /* W1C xóa SDF */
    }
}
```

---

## 3. Các bẫy dễ sai khi thi & thực hành (Exam & Lab Traps)

1. **Gán đè `LPI2C0->MCR = 1` thay vì RMW:** Xóa mất các bit cấu hình khác trong thanh ghi.
2. **Quên xóa bit `RST = 0` sau Software Reset:** Giữ cứng khối LPI2C ở trạng thái reset khiến mọi cấu hình sau đó vô hiệu.
3. **Quên cấu hình `ALT3` hoặc điện trở Pull-up trên `PTA2`/`PTA3`:** Bus I2C là Open-Drain; không có Pull-up khiến bus không về mức Idle-HIGH và bị kẹt Bus Busy.
4. **Không đọc `SRDR` khi xử lý `AVF`/`RDF`:** Đọc `SRDR` là cách duy nhất để phần cứng xóa `AVF`/`RDF`; quên đọc gây treo vòng lặp ngắt vô hạn.
5. **Quên nối chung `GND` giữa 2 bo Master–Slave** hoặc quên bật `INT_SYS_EnableIRQ(LPI2C0_Slave_IRQn)` trong NVIC.

---

## 4. Bộ 5 câu MCQ chuẩn FE FPT (`PEB301`)

**Question 1:** Which register and bit field must be set to `1` using Read-Modify-Write to enable `LPI2C0` Master logic on S32K144?
A. `LPI2C0->SCR[SEN]`
B. `LPI2C0->MCR[MEN]`
C. `LPI2C0->SIER[AVIE]`
D. `LPI2C0->SAMR[ADDR0]`

> **Đáp án đúng:** **B**
> **Giải thích:** Bit `MEN` (Bit 0) trong `LPI2C0->MCR` bật khối Master logic.

**Question 2:** What is the effect of writing `1` to `MCR[RST]` and `SCR[RST]` in `LPI2C0`?
A. Permanently disables PCC clock
B. Switches to high-speed DMA mode
C. Resets Master and Slave logic, clearing internal state machines and pending flags
D. Automatically transmits a START condition

> **Đáp án đúng:** **C**
> **Giải thích:** Bit `RST` thực hiện Software Reset cho máy trạng thái và xóa các cờ treo về mặc định.

**Question 3:** Which pin multiplexing alternative (`ALT`) selects `LPI2C0` `SDA`/`SCL` on `PTA2` and `PTA3`?
A. `ALT1` (GPIO)
B. `ALT2` (LPUART)
C. `ALT3` (LPI2C0)
D. `ALT4` (FTM)

> **Đáp án đúng:** **C**
> **Giải thích:** `PTA2` (SDA) và `PTA3` (SCL) dùng `PORT_PCR_MUX(3u)` (`ALT3`).

**Question 4:** Inside `LPI2C0_Slave_IRQHandler()`, how are the `AVF` and `RDF` flags cleared in hardware?
A. Writing `1` to `SIER`
B. Toggling `SCR[SEN]`
C. Reading the received byte from `LPI2C0->SRDR`
D. Setting `MCR[RST]`

> **Đáp án đúng:** **C**
> **Giải thích:** Thao tác đọc thanh ghi `SRDR` tự động xóa cờ `AVF` và `RDF` (trong khi `SDF` xóa bằng W1C trên `SSR`).

**Question 5:** When the Slave receives `0x00` from the Master, what action turns ON the Active-Low Blue LED on `PTD0`?
A. Drive `PTD0` HIGH via `PSOR`
B. Drive `PTD0` LOW via `PCOR`
C. Toggle `PTD0` twice via `PTOR`
D. Reset `LPI2C0` immediately

> **Đáp án đúng:** **B**
> **Giải thích:** LED mắc Active-Low nên ghi `PTD->PCOR = (1u << 0)` kéo chân xuống LOW để bật LED.

---

## 5. Ứng dụng thực tế trong ngành Embedded Automotive
- **Cảm biến thông minh (IMU 6 trục, Ambient Light, Cabin Temp):** Kết nối với ECU qua bus I2C; cơ chế ngắt Slave cho phép MCU ngủ sâu và chỉ tỉnh dậy khi có dữ liệu.
- **BMS / PMIC trên xe điện:** Giao tiếp giám sát Cell Monitoring IC; hàm `LPI2C_Reset()` giúp tự phục hồi bus I2C khi nhiễu EMI hoặc sụt áp Brown-out mà không phải reset cả hệ thống.
- **Lưu trữ EEPROM (`24LCxx`):** Đọc/ghi số VIN, mã lỗi DTC và dữ liệu hiệu chuẩn trong BCM/VCU.
