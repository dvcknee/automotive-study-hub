# Chương 4: Advanced GPIO & Peripheral I/O Programming on S32K144 (EBS311)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `1_EBS311_C4_Advanced GPIO and Peripheral I_O Programming on S32K144.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 4 hướng dẫn lập trình **GPIO ở cấp độ thanh ghi (*Register-level*)** trên **NXP S32K144** (100-pin LQFP — 5 cổng `PTA–PTE`, 89 chân I/O): phân tách rõ 3 module **PCC $\rightarrow$ PORT $\rightarrow$ GPIO**, thao tác **Bitwise & Atomic (`PSOR/PCOR/PTOR`)**, đặc tính điện (`DSE, PE/PS, ODE`), **ngắt GPIO (`IRQC/ISFR`)** và mô hình cấu trúc 4 bước viết driver C tái sử dụng.

---

## 2. Kiến thức cốt lõi chi tiết

### 4.1–4.2 Luồng tín hiệu phần cứng & Tổ chức 5 PORT
$$\text{System Clock} \longrightarrow \text{PCC (Enable Clock Gate CGC)} \longrightarrow \text{PORT\_PCR (MUX / Electrical / IRQC)} \longrightarrow \text{GPIO (PDDR / PDOR / PDIR)} \longrightarrow \text{Physical Pin}$$
- **Nguyên tắc vàng:** *"PORT defines how a pin behaves. GPIO controls what value it holds."*
- **Pin Multiplexing (`PORTx_PCR[n]` — trường `MUX`):** `000` (`Alt0` Analog/ADC), **`001` (`Alt1` GPIO)**, `010` (`Alt2` FTM/PWM), `011` (`Alt3` LPUART), `100` (`Alt4` LPSPI/I2C).

### 4.3 Bảng thanh ghi điều khiển cấp Register-Level

| Module | Thanh ghi | Chức năng cốt lõi |
| :--- | :--- | :--- |
| **PCC** | `PCCn[PORTx]` | Bật bit `CGC` cấp clock cho cổng `PORTx` |
| **PORT** | `PORTx_PCR[n]` | Cấu hình `MUX`, `PE/PS` (Pull-up/down), `DSE` (5 mA / 20 mA), `ODE` (Open-drain cho I2C), `IRQC` (ngắt) |
| **PORT** | `PORTx_ISFR` | Cờ ngắt phần cứng — **Write-1-to-Clear (`w1c`)** |
| **GPIO** | `GPIOx_PDDR` | Hướng dữ liệu (`0 = Input`, `1 = Output`) |
| **GPIO** | `GPIOx_PDOR` / `PDIR` | Ghi toàn bộ 32 chân / Đọc mức logic đầu vào |
| **GPIO** | `PSOR` / `PCOR` / `PTOR` | **Thao tác nguyên tử (Atomic):** ghi bit `1` để Set HIGH / Clear LOW / Toggle |

### 4.4–4.5 Mô hình 4 bước chuẩn & Code C Driver + Ngắt GPIO
1. Bật Clock Gate trong `PCC`.
2. Chọn `MUX(1)` (và `PE/PS` nếu là Input) trong `PORTx_PCR[n]`.
3. Đặt hướng Input/Output trong `GPIOx_PDDR`.
4. Điều khiển bằng `PSOR / PCOR / PTOR` hoặc đọc bằng `PDIR`.

```c
// 1. LED Output (PTD0) & Button Pull-up Input (PTC0)
PCC->PCCn[PCC_PORTD_INDEX] |= PCC_PCCn_CGC_MASK;
PORTD->PCR[0] = PORT_PCR_MUX(1);
GPIOD->PDDR |= (1U << 0);
GPIOD->PSOR = (1U << 0); // Atomic Set HIGH

PCC->PCCn[PCC_PORTC_INDEX] |= PCC_PCCn_CGC_MASK;
PORTC->PCR[0] = PORT_PCR_MUX(1) | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK;
GPIOC->PDDR &= ~(1U << 0);

// 2. Xử lý ngắt GPIO (IRQC: 1001 Rising, 1010 Falling, 1011 Both)
void PORTC_IRQHandler(void) {
    if (PORTC->ISFR & (1U << 0)) {
        PORTC->ISFR = (1U << 0); // BẮT BUỘC ghi 1 để xóa cờ (w1c)
        GPIOD->PTOR = (1U << 0); // Đảo trạng thái LED
    }
}
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **PCC (`CGC`)** | Điều khiển clock ngoại vi | Phải bật bit `CGC` trước mọi thao tác `PORT`/`GPIO`. |
| **Pin Multiplexing (`MUX`)** | Đa hợp chức năng chân | Chọn 1 trong 8 chức năng (`Alt0–Alt7`) trong `PCR`. |
| **`PSOR / PCOR / PTOR`** | Thanh ghi Set/Clear/Toggle nguyên tử | Ghi bit `1` để đổi riêng 1 chân không ảnh hưởng 31 chân kia. |
| **`DSE / ODE`** | Dòng lái / Cực thu để hở | DSE: 5 mA vs 20 mA; ODE: Wired-AND cho bus I2C. |
| **`ISFR` (`w1c`)** | Thanh ghi cờ ngắt | Xóa cờ ngắt bằng cách **ghi bit `1`** vào vị trí chân. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quên bật clock `PCC`:** Ghi vào `PORT`/`GPIO` khi chưa bật `CGC` sẽ bị lờ đi hoặc gây **BusFault**.
2. **Ghi bit `0` vào `PCOR` hoặc `ISFR`:** **SAI** — cả `PCOR` (kéo LOW) lẫn `ISFR` (*w1c*) đều bắt buộc **ghi bit `1`** (`PORTC->ISFR = (1 << pin);`).
3. **Nhầm `PORT` vs. `GPIO`:** `PORT` chỉnh MUX/Pull/DSE/ODE/IRQC; `GPIO` chỉ chỉnh hướng (`PDDR`) và mức logic (`PDOR/PSOR/PDIR`).
4. **Dùng `GPIOD->PDOR = (1 << 0);`:** Sẽ kéo toàn bộ 31 chân còn lại về `0` — luôn dùng **`PSOR`** hoặc `|=`.
5. **Quên bật Pull-up (`PE | PS`) cho nút nhấn:** Chân bị *floating* gây đọc nhiễu ngẫu nhiên `0/1`.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS311

**Question 1:** What is the correct hardware operation order required to turn on an LED on PTD0 at the register level?  
- A. `PDDR → PCC → PCR → PSOR`  
- B. Enable PORTD clock in `PCC` → Set `PORTD_PCR0` MUX to GPIO (Alt1) → Set `GPIOD_PDDR` Output → Write 1 to `GPIOD_PSOR`  
- C. `PDOR → PCC → PDDR → Clear PCR`  
- D. `Alt2 → PCC → PCOR → PDDR`  
> **Đáp án:** **B** — Quy trình 4 bước chuẩn: `PCC → PORT PCR (MUX=1) → GPIO PDDR → GPIO PSOR`.

**Question 2:** Which register should be written to atomically set pin 0 of PORTD to logic HIGH without modifying any other pins on PORTD?  
- A. `GPIOD->PDOR = (1 << 0);` | B. `GPIOD->PDDR |= (1 << 0);` | C. `GPIOD->PSOR = (1 << 0);` | D. `PORTD->PCR |= (1 << 0);`  
> **Đáp án:** **C** — `PSOR` thực hiện Set nguyên tử không ảnh hưởng 31 chân khác.

**Question 3:** What is the fundamental functional distinction between the PORT module and the GPIO module in S32K144?  
- A. PORT controls output values; GPIO controls clock  
- B. PORT defines pin functionality and electrical properties (`PCR`), whereas GPIO controls data direction (`PDDR`) and logic values (`PDOR`/`PDIR`)  
- C. PORT handles ADC; GPIO handles interrupts  
- D. PORT is input only; GPIO is output only  
> **Đáp án:** **B** — PORT định nghĩa hành vi phần cứng; GPIO điều khiển hướng và giá trị logic.

**Question 4:** How must an Interrupt Status Flag be cleared inside `PORTC_IRQHandler` to prevent continuous re-triggering?  
- A. `PORTC->ISFR &= ~(1 << pin);` | B. `PORTC->PCR[pin] = 0;` | C. `PORTC->ISFR = (1 << pin);` | D. `GPIOC->PDDR ^= (1 << pin);`  
> **Đáp án:** **C** — `ISFR` là cờ *Write-1-to-Clear (w1c)*.

**Question 5:** To configure a push-button on PTC0 with an internal pull-up resistor, which bit combination must be set in `PORTC->PCR[0]`?  
- A. `PORT_PCR_MUX(1) | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK`  
- B. `PORT_PCR_MUX(0) | PORT_PCR_ODE_MASK`  
- C. `PORT_PCR_MUX(1) | PORT_PCR_PE_MASK`  
- D. `PORT_PCR_MUX(2) | PORT_PCR_DSE_MASK`  
> **Đáp án:** **A** — `MUX(1)` (GPIO) + `PE` (Enable Pull) + `PS` (Pull-Up).
