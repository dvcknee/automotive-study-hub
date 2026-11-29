# Module 3: ADC Initialization, Channel Configuration & Conversion (`PEB301`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ kiến trúc `ADC0` trên S32K144 (`CFG1`, `CFG2`, `SC1[n]`, `SC2`, `SC3`, `R[n]`), quy trình 5 bước Software Trigger (`ADTRG = 0`), công thức quy đổi điện áp `8/10/12-bit`, hàm `ADC_DeInit()`, và chuẩn hóa chỉ số `ADC0->SC1[0]` trong code mẫu.

---

## 1. Tóm tắt kiến thức cốt lõi

### 1.1. Kiến trúc ngoại vi `ADC0` trên S32K144
- **`CFG1` (Clock & Resolution):** `ADIV[6:5]` (bộ chia `÷1/÷2/÷4/÷8`), `MODE[3:2]` (`0`: 8-bit, `1`: **12-bit**, `2`: 10-bit), `ADICLK[1:0]` (nguồn clock `ALT1..ALT4`).
- **`CFG2` (Sample Time):** `SMPLTS[7:0]` (`0..255` ADC clock cycles) — thời gian nạp tụ **Sample-and-Hold**; nguồn có trở kháng lớn cần `SMPLTS` dài để tránh sai số.
- **`SC1[n]` (Status & Control 1):** `ADCH[4:0]` (`0..30` chọn kênh, **`31 = 0x1F` đưa về Idle/Disable**), `AIEN` (Bit 6: bật ngắt), **`COCO`** (Bit 7: Conversion Complete — tự động xóa khi đọc `R[n]` hoặc ghi `SC1[n]`).
- **`SC2` (Status & Control 2):** `ADTRG` (Bit 6: `0` = Software Trigger, `1` = Hardware Trigger từ PDB/Timer), `DMAEN` (Bit 2), `REFSEL[1:0]` (`0` = `VREFH/VREFL`, `1` = `VALTH/VALTL`).
- **`SC3`:** Hardware Averaging (`AVGE`, `AVGS`) & Calibration (`CAL`).
- **`R[n]`:** Chứa kết quả số `D[11:0]` (`0..4095` cho 12-bit).

### 1.2. Quy trình 5 bước Software Trigger (`ADTRG = 0`)
```text
[1. Clock & Idle]   PCC_ADC0 (CGC=1, PCS=SOSCDIV2) -> ADC0->SC1[0] = 0x1F (Idle)
        │
[2. ADC_Init]       Cấu hình CFG1 (ADIV/MODE/ADICLK), CFG2 (SMPLTS), SC2 (ADTRG/REFSEL/DMAEN)
        │
[3. ConfigChannel]  Ghi ADCH hợp lệ (0..30, vd 0x1B Bandgap) vào SC1[n]
        │           -> TỰ ĐỘNG KÍCH HOẠT CHUYỂN ĐỔI khi ADTRG = 0!
[4. Wait COCO]      Polling while (COCO == 0) hoặc dùng ngắt AIEN = 1
        │
[5. Read & Scale]   Đọc ADC0->R[n] (tự xóa COCO) -> V_mV = (VREF_mV * Code) / Max_Code
```

- **`ADC_DeInit()` (khôi phục giá trị Reset chuẩn Reference Manual):** `CFG1 = 0x00`, `CFG2 = 0x0C` (`SMPLTS = 12`), mọi `SC1[n] = 0x1F` (`ADCH = 31`), `SC2 = 0x00`, `SC3 = 0x00`.

---

## 2. Bảng hệ thống hóa, Công thức & Code thực hành

### 2.1. Bảng Thanh ghi `ADC0`

| Thanh ghi | Địa chỉ | Trường Bit quan trọng | Cấu hình điển hình |
| :--- | :--- | :--- | :--- |
| `ADC0->CFG1` | `0x4003B040` | `ADIV[6:5]`, `MODE[3:2]`, `ADICLK[1:0]` | `ADIV=1 (÷2)`, `MODE=1 (12-bit)`, `ADICLK=0 (ALT1)` |
| `ADC0->CFG2` | `0x4003B044` | `SMPLTS[7:0]` | `0..255` ADC clocks (Reset: `0x0C = 12`) |
| `ADC0->SC1[n]` | `0x4003B000 + 4*n` | `COCO[7]`, `AIEN[6]`, `ADCH[4:0]` | `0x1F` = Idle; `0x1B` = Bandgap; `0x1D` = `VREFH` |
| `ADC0->SC2` | `0x4003B090` | `ADTRG[6]`, `DMAEN[2]`, `REFSEL[1:0]` | `ADTRG=0` (SW), `REFSEL=0` (`VREFH/L`) |
| `ADC0->SC3` | `0x4003B094` | `CAL`, `AVGE`, `AVGS` | Calibration & Hardware Averaging |
| `ADC0->R[n]` | `0x4003B010 + 4*n` | `D[11:0]` | Mã số kết quả (`0..4095` ở 12-bit) |

### 2.2. Công thức Quy đổi Điện áp ($V_{\text{REFH}} = 3300\text{ mV}$)
- **8-bit (`MODE = 0`):** $V_{\text{mV}} = \frac{V_{\text{REF\_mV}} \times \text{Code}}{255}$
- **10-bit (`MODE = 2`):** $V_{\text{mV}} = \frac{V_{\text{REF\_mV}} \times \text{Code}}{1023}$
- **12-bit (`MODE = 1`):** $V_{\text{mV}} = \frac{V_{\text{REF\_mV}} \times \text{Code}}{4095}$ *(Ví dụ: `Code = 2047` $\rightarrow \approx 1650\text{ mV}$; kênh Bandgap `0x1B` $\rightarrow \approx 1000\text{--}1200\text{ mV}$; kênh `VREFH 0x1D` $\rightarrow 4095 \equiv 3300\text{ mV}$).*

### 2.3. Mã nguồn thực hành chuẩn (`M3-1` & `M3-2`)

```c
#include <stdint.h>
#include <stdbool.h>
#include <stddef.h>
#include "device_registers.h"

typedef struct {
    uint8_t clockDivide;  /* ADIV (0..3) */
    uint8_t sampleTime;   /* SMPLTS (0..255) */
    uint8_t resolution;   /* MODE: 0=8-bit, 1=12-bit, 2=10-bit */
    uint8_t inputClock;   /* ADICLK (0..3) */
    uint8_t triggerType;  /* ADTRG: 0=SW, 1=HW */
    uint8_t voltageRef;   /* REFSEL: 0=VrefH/L, 1=ValtH/L */
    bool    dmaEnable;
} adc_config_t;

typedef struct {
    uint8_t controlChannel;  /* SC1[n] */
    uint8_t inputChannel;    /* ADCH */
    bool    enableInterrupt; /* AIEN */
} adc_channel_t;

typedef enum { ADC_ERROR = 0x01U, ADC_SUCCESS = 0xFFU } adc_error_code_t;

adc_error_code_t Host_ADC_Init(adc_config_t *adcConfig)
{
    if (adcConfig == NULL) return ADC_ERROR;

    PCC->PCCn[PCC_ADC0_INDEX] &= ~PCC_PCCn_CGC_MASK;
    PCC->PCCn[PCC_ADC0_INDEX]  = (PCC->PCCn[PCC_ADC0_INDEX] & ~PCC_PCCn_PCS_MASK)
                               | PCC_PCCn_PCS(1); /* SOSCDIV2 */
    PCC->PCCn[PCC_ADC0_INDEX] |= PCC_PCCn_CGC_MASK;

    ADC0->SC1[0] = ADC_SC1_ADCH(31u); /* Đưa về Idle trước khi cấu hình */

    ADC0->CFG1 = (ADC0->CFG1 & ~(ADC_CFG1_ADIV_MASK | ADC_CFG1_MODE_MASK | ADC_CFG1_ADICLK_MASK))
               | ADC_CFG1_ADIV(adcConfig->clockDivide)
               | ADC_CFG1_MODE(adcConfig->resolution)
               | ADC_CFG1_ADICLK(adcConfig->inputClock);

    ADC0->CFG2 = (ADC0->CFG2 & ~ADC_CFG2_SMPLTS_MASK)
               | ADC_CFG2_SMPLTS(adcConfig->sampleTime);

    ADC0->SC2  = (ADC0->SC2 & ~(ADC_SC2_ADTRG_MASK | ADC_SC2_REFSEL_MASK | ADC_SC2_DMAEN_MASK))
               | ADC_SC2_ADTRG(adcConfig->triggerType)
               | ADC_SC2_REFSEL(adcConfig->voltageRef)
               | ADC_SC2_DMAEN(adcConfig->dmaEnable ? 1u : 0u);

    return ADC_SUCCESS;
}

adc_error_code_t ADC_DeInit(void)
{
    ADC0->CFG1 = 0x00u;
    ADC0->CFG2 = 0x0Cu; /* Reset default SMPLTS = 12 */
    for (uint8_t i = 0u; i < ADC_SC1_COUNT; i++) {
        ADC0->SC1[i] = ADC_SC1_ADCH(31u);
    }
    ADC0->SC2 = 0x00u;
    ADC0->SC3 = 0x00u;
    return ADC_SUCCESS;
}

uint8_t Host_ADC_ConfigChannel(adc_channel_t *adcChannel)
{
    if (adcChannel == NULL) return 1u;
    uint32_t val = ADC0->SC1[adcChannel->controlChannel];
    val &= ~(ADC_SC1_ADCH_MASK | ADC_SC1_AIEN_MASK);
    val |= ADC_SC1_ADCH(adcChannel->inputChannel)
         | ADC_SC1_AIEN(adcChannel->enableInterrupt ? 1u : 0u);
    ADC0->SC1[adcChannel->controlChannel] = val; /* Tự động start conversion khi ADTRG=0 */
    return 0xFFu;
}

uint8_t ADC_WaitConversionComplete(void)
{
    return (uint8_t)((ADC0->SC1[0] & ADC_SC1_COCO_MASK) >> ADC_SC1_COCO_SHIFT);
}

uint32_t ADC_GetConversionResult(uint8_t controlChannel)
{
    uint16_t raw = (uint16_t)(ADC0->R[controlChannel] & ADC_R_D_MASK);
    return ((3300u * (uint32_t)raw) / 0x0FFFu); /* 12-bit -> mV */
}
```

---

## 3. Các bẫy dễ sai khi thi & thực hành (Exam & Lab Traps)

1. **Quên kiểm tra con trỏ `NULL`:** Không kiểm tra `if (adcConfig == NULL)` gây HardFault khi unit test truyền `NULL`.
2. **Dùng `|=` mà quên xóa mask cũ (`&= ~MASK`):** Các bit cũ còn tồn tại làm sai lệch `ADIV`/`MODE`/`SMPLTS`.
3. **Quên bật Clock Gate `PCC_ADC0_INDEX`:** Gây BusFault ngay khi ghi `ADC0->CFG1`.
4. **Quên đưa ADC về Idle (`ADCH = 31 / 0x1F`) trước khi cấu hình lại:** Có thể làm hỏng phiên chuyển đổi đang chạy.
5. **Đọc `ADC0->R[n]` trước khi cờ `COCO == 1`:** Nhận dữ liệu cũ/rác vì chuyển đổi chưa xong.
6. **Chia nhầm mẫu số Full-Scale:** 12-bit chia cho **`4095` (`0xFFF`)** (không phải `4096`), 10-bit chia `1023`, 8-bit chia `255`.

---

## 4. Bộ 5 câu MCQ chuẩn FE FPT (`PEB301`)

**Question 1:** What happens automatically when a valid channel number (e.g., `0x1B`) is written to `ADC0->SC1[n].ADCH` while `ADTRG = 0` (Software Trigger mode)?
A. The ADC enters low-power sleep mode
B. An ADC calibration routine is immediately executed
C. The ADC immediately starts an analog-to-digital conversion cycle
D. The `COCO` flag is cleared and the ADC enters idle state

> **Đáp án đúng:** **C**
> **Giải thích:** Ở chế độ Software Trigger (`ADTRG = 0`), ghi kênh hợp lệ (`0..30`) vào `SC1[n].ADCH` lập tức kích hoạt chu kỳ chuyển đổi ADC.

**Question 2:** To safely place `ADC0` into an idle/inactive state prior to reconfiguring its registers, what value must be written to `ADCH` in `ADC0->SC1[n]`?
A. `0` (`0x00`)
B. `12` (`0x0C`)
C. `16` (`0x10`)
D. `31` (`0x1F`)

> **Đáp án đúng:** **D**
> **Giải thích:** Giá trị `ADCH = 31 (0x1F)` vô hiệu hóa kênh và đưa ADC0 về trạng thái Idle an toàn.

**Question 3:** `ADC0` is configured in 12-bit mode (`MODE = 1`) with $V_{\text{REFH}} = 3300\text{ mV}$. If `ADC0->R[0]` returns `2047`, what is the calculated input voltage?
A. Approximately `825 mV`
B. Approximately `1650 mV`
C. Approximately `2475 mV`
D. Approximately `3300 mV`

> **Đáp án đúng:** **B**
> **Giải thích:** $V_{\text{mV}} = \frac{3300 \times 2047}{4095} \approx 1650\text{ mV}$.

**Question 4:** Which bit inside `ADC0->SC1[n]` must be polled in software polling mode to verify that conversion has completed?
A. `AIEN` (Bit 6)
B. `COCO` (Bit 7)
C. `ADTRG` (Bit 6)
D. `DMAEN` (Bit 2)

> **Đáp án đúng:** **B**
> **Giải thích:** Cờ `COCO` (*Conversion Complete*, Bit 7) được phần cứng bật lên `1` khi dữ liệu trong `R[n]` sẵn sàng.

**Question 5:** What is the primary function of the `SMPLTS` field in `ADC0->CFG2`?
A. To select software vs hardware trigger
B. To set the input clock division factor
C. To configure the sample time window for charging the sample-and-hold capacitor
D. To enable hardware averaging across multiple samples

> **Đáp án đúng:** **C**
> **Giải thích:** `SMPLTS` quy định số chu kỳ clock ADC dùng để nạp tụ lấy mẫu (Sample-and-Hold).

---

## 5. Ứng dụng thực tế trong ngành Embedded Automotive
- **Engine ECU & BMS:** Đọc cảm biến nhiệt độ nước làm mát (NTC), điện áp ắc quy 12V/HV ở độ phân giải 12-bit với `SMPLTS` đủ dài chống nhiễu đánh lửa/inverter.
- **Electronic Throttle Control (ETC / Drive-by-Wire):** Đọc song song 2 kênh cảm biến chân ga `APS1`/`APS2` để đối chiếu chéo (cross-check) theo **ISO 26262**, phát hiện sai lệch để vào chế độ Limp-home.
- **Chẩn đoán lỗi mạch (OBD-II DTC):** Đọc điện áp shunt/current sense trên BCM để phát hiện hở mạch (Open Circuit), ngắn mạch lên nguồn (Short-to-BAT) hoặc xuống mass (Short-to-GND).
