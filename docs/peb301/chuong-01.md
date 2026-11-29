# Module 1: S32K144 EVB Introduction, Environment Setup & GPIO (`PEB301`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ phần cứng MaaZEDU / S32K144 EVB (Pin Mapping, Jumper J104/J107, Debugger SEGGER J-Link vs OpenSDA), chuỗi thanh ghi `PCC -> PORT -> GPIO` (`PDDR`, `PSOR`, `PCOR`, `PTOR`, `PDIR`), mạch LED Active-Low, và sửa lỗi chỉ số mảng trong code mẫu `GPIO_Operator`.

---

## 1. Tóm tắt kiến thức cốt lõi

### 1.1. Vi điều khiển S32K144 & Bo mạch thực hành (`MaaZEDU` vs `S32K144 EVB`)
- **MCU S32K144 (100LQFP):** Lõi 32-bit **ARM Cortex-M4F** tích hợp Hardware FPU, tập lệnh Thumb-2, NVIC, **512 KB Flash**, **60 KB SRAM**.
- **So sánh bo mạch:**
  - **MaaZEDU (FPT Software):** Tích hợp mạch nạp **SEGGER J-Link** (dùng STM32) qua cổng J-Link USB $\rightarrow$ trong S32DS phải chọn **`GDB SEGGER J-Link Debugging`** (Device: `S32K144`).
  - **S32K144 EVB (NXP):** Tích hợp mạch nạp **OpenSDA** $\rightarrow$ trong S32DS chọn **`GDB PEMicro Interface Debugging`** (Interface: `OpenSDA`).
- **Nguồn cấp & Jumper quan trọng (S32K144 EVB):**
  - Cấp nguồn qua USB (`5 V`) hoặc nguồn ngoài DC (`5–12 V`). **Lưu ý:** Khi sử dụng khối **CAN Transceiver**, bắt buộc cấp nguồn ngoài `12 V`.
  - **`J107` (Power Select):** Đóng `2-3` = nguồn USB (mặc định); đóng `1-2` = nguồn ngoài `12 V`.
  - **`J104` (Reset Select):** Đóng `2-3` = Reset MCU bình thường; đóng `1-2` = chế độ OpenSDA Bootloader.
- **Mạch LED Active-Low:** Anode nối `VDD`, Cathode nối chân MCU $\rightarrow$ xuất mức **`0` (LOW)** làm **LED SÁNG**; xuất mức **`1` (HIGH)** làm **LED TẮT**.

### 1.2. Kiến trúc phân tầng điều khiển GPIO (`PCC` $\rightarrow$ `PORT` $\rightarrow$ `GPIO`)
```text
┌───────────────────┐     ┌───────────────────┐     ┌────────────────────────┐
│    PCC Module     │ ──► │    PORT Module    │ ──► │      GPIO Module       │
│  CGC = 1 (Bit 30) │     │   PCR[n] MUX = 1  │     │ PDDR / PSOR / PCOR /   │
│  (Mở Clock Gate)  │     │  (Chọn chế độ IO) │     │ PTOR / PDIR            │
└───────────────────┘     └───────────────────┘     └───────────┬────────────┘
                                                                │ Active-Low
                                                                ▼
                                                          [ RGB LED ]
```
1. **`PCC` (Peripheral Clock Control):** Mở clock cho cổng bằng cách đặt bit **`CGC` (Bit 30) = `1`** trong `PCC->PCCn[PCC_PORTx_INDEX]`.
2. **`PORT` (`PORTx->PCR[n]`):** Đặt trường **`MUX` (Bits `10:8`) = `1` (`0b001`)** qua macro `PORT_PCR_MUX(1)` để gán chân làm GPIO.
3. **`GPIO` (`PTx`):**
   - `PDDR`: Cấu hình hướng (`0` = Input, `1` = Output).
   - `PDOR`: Giá trị đầu ra hiện tại.
   - `PSOR` (*Write-1-to-Set*): Ghi `1` vào bit `n` $\rightarrow$ đặt `PDOR[n] = 1` (Tắt LED Active-Low).
   - `PCOR` (*Write-1-to-Clear*): Ghi `1` vào bit `n` $\rightarrow$ xóa `PDOR[n] = 0` (Bật LED Active-Low).
   - `PTOR` (*Write-1-to-Toggle*): Ghi `1` vào bit `n` $\rightarrow$ đảo trạng thái `PDOR[n]`.
   - `PDIR`: Thanh ghi chỉ đọc (Read-only) phản ánh mức logic vật lý tại chân.

---

## 2. Bảng hệ thống hóa, Thanh ghi & Code thực hành

### 2.1. Bảng Pin Mapping HMI & Ngoại vi trên MaaZEDU / S32K144 EVB

| Linh kiện / Ngoại vi | Chân MCU | Chức năng thay thế | Ghi chú mạch |
| :--- | :--- | :--- | :--- |
| **RED LED** | `PTD15` | `FTM0_CH0` / GPIO | Active-Low (`0` = ON, `1` = OFF) |
| **GREEN LED** | `PTD16` | `FTM0_CH1` / GPIO | Active-Low (`0` = ON, `1` = OFF) |
| **BLUE LED** | `PTD0` | `FTM0_CH2` / GPIO | Active-Low (`0` = ON, `1` = OFF) |
| **User Button SW0 / SW2** | `PTC12` | GPIO / EIRQ | Nút nhấn người dùng 0 |
| **User Button SW1 / SW3** | `PTC13` | GPIO / EIRQ | Nút nhấn người dùng 1 |
| **Potentiometer** | `PTC14` | `ADC0_SE12` | Biến trở đo điện áp Analog |
| **CAN Transceiver** | `PTE5` / `PTE4` | `CAN0_TX` / `CAN0_RX` | Yêu cầu cấp nguồn ngoài `5–12 V` |
| **LIN Transceiver** | `PTD7` / `PTD6` | `LPUART2_TX` / `LPUART2_RX` | Truyền thông LIN |
| **SBC `UJA1169` SPI** | `PTB14`–`PTB17` | `LPSPI1` (`SCK`, `SIN`, `SOUT`, `PCS3`) | System Basis Chip |

### 2.2. Bảng Thanh ghi GPIO/PCC/PORT (`PORTD` / `PTD` Base = `0x400FF0C0u`)

| Thanh ghi | Offset / Vị trí | Bit Field / Mask | Chức năng |
| :--- | :--- | :--- | :--- |
| `PCC->PCCn[PCC_PORTD_INDEX]` | `PCC_BASE + offset` | `PCC_PCCn_CGC_MASK` (Bit 30) | `1` = Mở clock PORTD; `0` = Khóa clock |
| `PORTD->PCR[n]` | `PORTD_BASE + 4*n` | `PORT_PCR_MUX_MASK` (Bits `10:8`) | `PORT_PCR_MUX(1)` = Chọn chế độ GPIO |
| `PTD->PDDR` | `+0x14` | `PDD[31:0]` | `1` = Output, `0` = Input |
| `PTD->PSOR` | `+0x04` | `PTSO[31:0]` | Write-1-to-Set (`PDOR[n] = 1`) |
| `PTD->PCOR` | `+0x08` | `PTCO[31:0]` | Write-1-to-Clear (`PDOR[n] = 0`) |
| `PTD->PTOR` | `+0x0C` | `PTTO[31:0]` | Write-1-to-Toggle (đảo `PDOR[n]`) |
| `PTD->PDIR` | `+0x10` | `PDI[31:0]` | Đọc mức logic thực tế trên chân |

### 2.3. Mã nguồn thực hành chuẩn (M1-2 & M1-3)

```c
#include <stdint.h>
#include "device_registers.h"

void delay(volatile int cycles)
{
    while (cycles > 0) {
        cycles--;
    }
}

uint8_t Init_GPIO(uint8_t pinNumber)
{
    /* 1. Bật clock cho PORTD */
    PCC->PCCn[PCC_PORTD_INDEX] |= PCC_PCCn_CGC_MASK;
    /* 2. Chọn chức năng GPIO (MUX = 1) */
    PORTD->PCR[pinNumber] = PORT_PCR_MUX(1);
    /* 3. Cấu hình hướng Output */
    PTD->PDDR |= (uint32_t)(1u << pinNumber);
    return 0;
}

uint8_t Set_GPIO(uint8_t pinNumber)
{
    PTD->PSOR = (1u << pinNumber); /* PDOR = 1 -> Tắt LED Active-Low */
    return 0;
}

uint8_t Clear_GPIO(uint8_t pinNumber)
{
    PTD->PCOR = (1u << pinNumber); /* PDOR = 0 -> Bật LED Active-Low */
    return 0;
}

void Blinking_Led(void)
{
    PTD->PTOR = (1u << 0); /* Đảo trạng thái BLUE LED (PTD0) */
    delay(700000);
}
```

#### Khung GPIO Operator (`Lab 1.4`)
```c
typedef enum {
    operatorStatus_Completed   = 0x00u,
    operatorStatus_Initialized = 0x01u,
    operatorStatus_Registered  = 0x02u,
    operatorStatus_Operating   = 0x03u,
    operatorStatus_Undefined   = 0xFFu
} GPIO_OperatorStatus_t;

static GPIO_Type * const s_gpioBase[GPIO_INSTANCE_COUNT] = GPIO_BASE_PTRS;
static PORT_Type * const s_portBase[PORT_INSTANCE_COUNT] = PORT_BASE_PTRS;

/* Mỗi hàng gồm: [0]=portIndex, [1]=pinIndex, [2..5]=4 bước thao tác (1=Set, 0=Clear) */
static uint8_t operatorList[8][6] = {{0}};
static uint8_t row = 0u, column = 2u;
static uint8_t status = operatorStatus_Undefined;

void GPIO_Init(uint8_t port, uint8_t pin)
{
    PCC->PCCn[PCC_PORTA_INDEX + port] |= PCC_PCCn_CGC_MASK;
    s_portBase[port]->PCR[pin] = PORT_PCR_MUX(1);
    s_gpioBase[port]->PDDR |= (1u << pin);
}

void GPIO_OperatorInit(void)
{
    row = 0u; column = 2u;
    GPIO_Init(0u, 6u); /* Control Pin PTA6 */
    GPIO_Init(0u, 7u); /* Operator Pin PTA7 */
    operatorList[0][0] = 0u; /* PORTA */
    operatorList[0][1] = 7u; /* PTA7 */
    status = operatorStatus_Initialized;
}

void GPIO_OperatorRegister(uint8_t operatorOption)
{
    if (column == 6u) { row++; column = 2u; }
    operatorList[row][column++] = operatorOption;
    status = operatorStatus_Registered;
}

void GPIO_OperatorStart(void)
{
    uint8_t operatorCount = 4u;
    column = 2u;
    if (operatorList[row][column] != 0xFFu) {
        status = operatorStatus_Operating;
        while (operatorCount > 0u) {
            uint8_t portIdx = operatorList[row][0];
            uint8_t pinIdx  = operatorList[row][1];
            uint8_t option  = operatorList[row][column];
            if (option == 1u)      s_gpioBase[portIdx]->PSOR = (1u << pinIdx);
            else if (option == 0u) s_gpioBase[portIdx]->PCOR = (1u << pinIdx);
            s_gpioBase[0]->PTOR = (1u << 6u); /* Toggle Control Pin PTA6 */
            column++;
            operatorCount--;
        }
        status = operatorStatus_Completed;
    }
}
```

---

## 3. Các bẫy dễ sai khi thi & thực hành (Exam & Lab Traps)

1. **Quên bật Clock Gate (`PCC[CGC]`):** Truy cập `PORTD->PCR` khi chưa đặt `PCC->PCCn[PCC_PORTD_INDEX] |= PCC_PCCn_CGC_MASK` sẽ gây **HardFault / BusFault**.
2. **Đặt `MUX = 1` nhưng quên cấu hình `PDDR`:** Mặc định sau reset `PDDR = 0` (Input), nên ghi `PSOR`/`PCOR` không làm thay đổi điện áp chân.
3. **Nhầm logic Active-Low của RGB LED:** Gọi `PSOR` sẽ **TẮT** LED, gọi `PCOR` mới **BẬT** LED.
4. **Dùng phép gán `=` thay vì `|=` trên `PDDR`:** `PTD->PDDR = (1u << pin)` sẽ xóa tất cả các chân khác của `PTD` về Input. *(Ngược lại, với `PSOR`/`PCOR`/`PTOR`, ghi `=` với `(1u << pin)` là an toàn và tối ưu hơn vì bit `0` không có tác dụng).*
5. **Chọn nhầm Debugger trong S32DS:** Bo **MaaZEDU** bắt buộc chọn **GDB SEGGER J-Link Debugging**; chỉ bo **S32K144 EVB** mới dùng **PEMicro OpenSDA**.

---

## 4. Bộ 5 câu MCQ chuẩn FE FPT (`PEB301`)

**Question 1:** On the MaaZEDU development board, which MCU pin is physically connected to the BLUE LED?
A. `PTD15`
B. `PTD16`
C. `PTD0`
D. `PTC12`

> **Đáp án đúng:** **C**
> **Giải thích:** Theo sơ đồ chân MaaZEDU/S32K144 EVB: `PTD0` = Blue LED, `PTD15` = Red LED, `PTD16` = Green LED.

**Question 2:** What is the primary purpose of writing `1` to the `CGC` bit in `PCC->PCCn[PCC_PORTD_INDEX]` before accessing `PORTD` registers?
A. To set `PORTD` pin direction to output
B. To enable the clock gate for the `PORTD` module
C. To configure pin multiplexing to GPIO mode
D. To drive all `PORTD` pins to logic HIGH

> **Đáp án đúng:** **B**
> **Giải thích:** Bit `CGC` (bit 30) mở xung clock cho `PORTD`; nếu không bật, mọi truy cập thanh ghi `PORTD` sẽ gây lỗi bus.

**Question 3:** The onboard LEDs of the MaaZEDU board are wired in an active-low configuration. Which instruction correctly turns ON the Blue LED connected to `PTD0`?
A. `PTD->PSOR = (1u << 0);`
B. `PTD->PCOR = (1u << 0);`
C. `PORTD->PCR[0] = PORT_PCR_MUX(0);`
D. `PTD->PDIR = (1u << 0);`

> **Đáp án đúng:** **B**
> **Giải thích:** Mạch Active-Low cần kéo chân xuống LOW (`0`) để LED sáng, thực hiện bằng cách ghi `1` vào bit `0` của thanh ghi `PCOR`.

**Question 4:** When configuring a pin for GPIO usage on the S32K144, what value must be assigned to the `MUX` field in `PORTx->PCR[n]`?
A. `0` (`0b000`)
B. `1` (`0b001`)
C. `2` (`0b010`)
D. `7` (`0b111`)

> **Đáp án đúng:** **B**
> **Giải thích:** Trường `MUX = 1` (`PORT_PCR_MUX(1)`) chọn chức năng GPIO cho chân vật lý.

**Question 5:** When creating a Debug Configuration in S32 Design Studio for the MaaZEDU board, which GDB Debugger interface must be selected?
A. GDB OpenSDA PEMicro Debugging
B. GDB SEGGER J-Link Debugging
C. GDB Universal SAM-ICE Debugging
D. GDB ST-Link/V2 Debugging

> **Đáp án đúng:** **B**
> **Giải thích:** Bo MaaZEDU tích hợp mạch nạp SEGGER J-Link onboard (chọn Device `S32K144`).

---

## 5. Ứng dụng thực tế trong ngành Embedded Automotive
- **Body Control Module (BCM) & Zone ECU:** Điều khiển rơ-le, đèn báo, xi-nhan, đọc công tắc cửa/đai an toàn với thao tác thanh ghi `PSOR`/`PCOR`/`PTOR` chỉ tốn 1 chu kỳ CPU.
- **Điều khiển chân `EN`/`STB` của CAN/LIN Transceiver (`UJA1169`, `TJA1027`):** Chuyển đổi nhanh giữa chế độ Sleep và Normal theo chu trình quản lý nguồn của xe.
- **Nền tảng AUTOSAR MCAL (`PORT` & `DIO` Driver):** Các thanh ghi `PCC`/`PORT_PCR` tương ứng với `Port_Init()`, còn `PDOR`/`PSOR`/`PCOR`/`PDIR` tương ứng với `Dio_WriteChannel()`, `Dio_ReadChannel()`, `Dio_FlipChannel()`.
