# Chương 5: GPIO and Basic I/O for S32K144 (EBS211)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Chapter 5_GPIO-and-Basic-IO-for-the-S32K144-Microcontroller.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 5 phân tích hệ thống **GPIO** chuẩn ô tô trên **NXP S32K144**: phân bổ chân theo gói đóng gói (`144-LQFP: 124 GPIO`, `100-LQFP: 89 GPIO`, `64-LQFP: 58 GPIO`), cấu trúc thanh ghi **PORT (`PCR, ISFR`)** & **GPIO (`PDDR, PDIR, PDOR, PSOR, PCOR, PTOR`)**, ngưỡng điện áp & dòng điện (`5 mA / 20 mA`, giới hạn tổng cổng `100 mA`), ngắt GPIO (`IRQC` + NVIC 16 mức ưu tiên) và kỹ thuật chống nhiễu ô tô.

---

## 2. Kiến thức cốt lõi chi tiết

### 5.1–5.2 Kiến trúc PORT vs. GPIO & Thanh ghi `PORTx_PCRn`
- **Module PORT (`PORTA–PORTE`):** Quản lý `PCRn` (`MUX` bits 10–8: `000` Disabled, `001` GPIO, `010–111` Alternate Functions; `PE/PS` điện trở kéo nội $20 - 50\text{ k}\Omega$; `ODE` Open-Drain cho I2C; `DSE` Low/High Drive; `IRQC` ngắt; `LK` khóa thanh ghi theo ISO 26262) và `ISFR` (**Write-1-to-Clear**).
- **Module GPIO (`GPIOA–GPIOE`):** `PDDR` (`0 = Input`, `1 = Output`), `PDIR` (đọc), `PDOR` (ghi), và 3 thanh ghi tác động nhanh nguyên tử **`PSOR` (Set), `PCOR` (Clear), `PTOR` (Toggle)** — chỉ bit `1` mới có tác dụng!

### 5.3 Đặc tính Điện, Công thức LED & Chuẩn Ô tô
- **Nguồn & Ngưỡng logic ($V_{DD} = 2.7 - 5.5\text{ V}$, 5V-tolerant):** $V_{IH} > 0.7 V_{DD}$, $V_{IL} < 0.3 V_{DD}$, $V_{OL} < 0.8\text{ V}$, $V_{OH} > V_{DD} - 0.8\text{ V}$, *Schmitt-trigger hysteresis* $\sim 0.1 V_{DD}$.
- **Khả năng dòng:** Low Drive ($5\text{ mA}$), High Drive ($20\text{ mA}$); **tối đa 1 chân $= 25\text{ mA}$**, **tổng toàn bộ 1 Cổng (*Port Total*) $\le 100\text{ mA}$**.
- **Tính điện trở hạn dòng LED** ($V_{DD} = 5\text{ V}, V_{LED} = 2\text{ V}, I_{LED} = 15\text{ mA}$):
  $$R = \frac{V_{DD} - V_{LED}}{I_{LED}} = \frac{5 - 2}{0.015} = 200\ \Omega \quad (\text{chọn chuẩn } 220\ \Omega), \qquad P = I_{LED}^2 R \approx 0.0495\text{ W}$$
- **Bảo vệ ô tô:** ESD HBM $\pm 4\text{ kV}$, CDM $\pm 500\text{ V}$, chống Latch-up $\pm 100\text{ mA}$ @ $125^\circ\text{C}$, chuẩn **AEC-Q100 Grade 1** ($-40^\circ\text{C} \rightarrow 125^\circ\text{C}$).

### 5.4–5.6 Ngắt GPIO (`IRQC`), Code C & Chống nhiễu
- **`IRQC` modes:** `0000` Disabled • `1001` Rising • `1010` Falling • `1011` Either • `1100` Low Level • `1101` High Level.
- **NVIC:** Mỗi PORT có 1 vectơ (`PORTA_IRQn..PORTE_IRQn`), **16 mức ưu tiên (`0–15`)**, số nhỏ ưu tiên cao.
- **Chống nhiễu ô tô:** Mạch lọc RC ngoài ($R = 10\text{ k}\Omega, C = 0.1\ \mu\text{F}$), *Firmware Debouncing*, đầu vào dư thừa (*Redundant Inputs* cho bàn đạp phanh).
- **So với AVR/PIC 8-bit:** S32K144 hỗ trợ **cả Pull-up & Pull-down** (AVR/PIC chỉ có Pull-up), có **16 mức ưu tiên NVIC** và đạt chuẩn **AEC-Q100**.

```c
// Cấu hình nút nhấn PTC0 Pull-Up + Ngắt sườn xuống (IRQC = 0xA)
PCC->PCCn[PCC_PORTC_INDEX] |= PCC_PCCn_CGC_MASK;
PORTC->PCR[0] = PORT_PCR_MUX(1) | PORT_PCR_PE(1) | PORT_PCR_PS(1) | PORT_PCR_IRQC(0xA);
PTC->PDDR &= ~(1U << 0);
NVIC_EnableIRQ(PORTC_IRQn);

void PORTC_IRQHandler(void) {
    if (PORTC->ISFR & (1U << 0)) {
        PORTC->ISFR = (1U << 0); // Write-1-to-Clear (w1c)
    }
}
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **`PCR` (`MUX, PE, PS, ODE, DSE`)** | Thanh ghi điều khiển chân | Chọn chức năng, điện trở kéo, Open-drain, dòng lái và ngắt. |
| **`PSOR / PCOR / PTOR`** | Thanh ghi Set / Clear / Toggle | Ghi bit `1` để tác động nhanh từng chân; ghi `0` không có tác dụng. |
| **`ISFR` (`w1c`)** | Cờ trạng thái ngắt cổng | Bắt buộc **ghi bit `1`** trong ISR để xóa cờ ngắt. |
| **Schmitt-Trigger Hysteresis** | Độ trễ lật Schmitt | Khoảng trễ $\sim 0.1 V_{DD}$ lọc nhiễu chập chờn đầu vào. |
| **AEC-Q100 Grade 1** | Chuẩn độ bền chip ô tô | Chịu nhiệt $-40^\circ\text{C} \rightarrow 125^\circ\text{C}$ và ESD $\pm 4\text{ kV}$. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Xóa cờ `PORTx_ISFR`:** Là **Write-1-to-Clear** — phải ghi bit `1` (ghi `0` không xóa được cờ, gây lặp ngắt vô tận).
2. **Ghi `0` vào `PSOR/PCOR/PTOR`:** Không làm thay đổi trạng thái chân — chỉ ghi `1` mới có tác dụng.
3. **Quên chỉnh `PCR.MUX`:** Ngoại vi FTM/CAN không hoạt động nếu `MUX` vẫn ở `000` (Disabled) hoặc `001` (GPIO).
4. **Điện trở kéo nội S32K144:** Hỗ trợ **cả Pull-Up (`PS=1`) và Pull-Down (`PS=0`)** (khác AVR/PIC chỉ có Pull-Up).
5. **Giới hạn tổng dòng 1 Cổng (*Port Total*):** Tối đa **$100\text{ mA}$** cho toàn bộ các chân trên cùng 1 PORT (dù mỗi chân chịu $20\text{ mA}$).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS211

**Question 1:** How many usable GPIO pins are available on the NXP S32K144 microcontroller in the 144-pin LQFP package?  
- A. 58 | B. 89 | C. 124 | D. 144  
> **Đáp án:** **C** — `144-LQFP` có 124 GPIO (`100-LQFP`: 89; `64-LQFP`: 58).

**Question 2:** Which `PORTx_PCRn[MUX]` setting selects primary GPIO functionality?  
- A. `000` | B. `001` | C. `010` | D. `111`  
> **Đáp án:** **B** — `MUX = 001` là chế độ GPIO.

**Question 3:** What is the correct procedure to clear an active interrupt flag in `PORTx_ISFR`?  
- A. Write `0` to the bit | B. Write `1` to the corresponding bit | C. Read `PDIR` twice | D. Toggle `PDDR`  
> **Đáp án:** **B** — `ISFR` là thanh ghi *Write-1-to-Clear*.

**Question 4:** For an LED ($V_{LED} = 2\text{ V}, I_{LED} = 15\text{ mA}$) driven from $5\text{ V}$ on PTB2, what series resistor is required?  
- A. $100\ \Omega$ | B. $200\ \Omega$ (standard $220\ \Omega$) | C. $330\ \Omega$ | D. $4.7\text{ k}\Omega$  
> **Đáp án:** **B** — $R = (5 - 2) / 0.015 = 200\ \Omega$ (chọn chuẩn $220\ \Omega$).

**Question 5:** What is the maximum aggregate current limit (Port Total) across all pins of a single GPIO Port on S32K144?  
- A. 20 mA | B. 25 mA | C. 100 mA | D. 500 mA  
> **Đáp án:** **C** — Tổng dòng tối đa trên toàn bộ 1 Cổng là $100\text{ mA}$.
