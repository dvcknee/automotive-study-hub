# Module 7: Tổng hợp 4 Mini-Project Thực hành (`PEB301`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ yêu cầu kỹ thuật, Pin Mapping, State Machine, tiêu chí chấm bài (Breakpoints/Screenshots/Test Cases), và chuẩn hóa lại toàn bộ chỉ số `PCR[n]` (`PTA6/7`, `PTD15`, `PTC13`, `PTA2/3`, `PTC6/7`) trong khung code tích hợp cho cả 4 Assignment của môn `PEB301`.

---

## 1. Tóm tắt kiến thức & Yêu cầu kỹ thuật của 4 Mini-Project

### 1.1. Assignment 1 — LED Control Application (`GPIO Operator Framework`)
- **Chân sử dụng:** `PTA7` (**Operator Pin**, `MUX=1`), `PTA6` (**Control Pin**, `MUX=1`).
- **State Machine (`GPIO_OperatorStatus_t`):** `Completed (0x00)`, `Initialized (0x01)`, `Registered (0x02)`, `Operating (0x03)`, `Undefined (0xFF)`.
- **4 Tùy chọn Operator trên `PTA7`:**
  - `Option 0`: `LOW (0)`
  - `Option 1`: `HIGH (1)`
  - `Option 2`: `HIGH (1)` $\rightarrow$ `delay (< 500 ms)` $\rightarrow$ `LOW (0)`
  - `Option 3`: `HIGH (1)` $\rightarrow$ `delay` $\rightarrow$ `LOW (0)` $\rightarrow$ `delay` $\rightarrow$ `HIGH (1)`
- **Quy tắc bắt buộc:** Sau khi hoàn tất toàn bộ chuỗi chuyển mạch của mỗi Option, đảo trạng thái chân `PTA6` **đúng 1 lần** (`GPIO_Toggle(0u, 6u)`).
- **3 Chuỗi kiểm thử & 5 ảnh nộp bài:** `Seq 1 (0,1,0,1)`, `Seq 2 (2,2,0,1)`, `Seq 3 (3,1,0,3)` + ảnh thanh ghi `PDDR`/`PCR` và Expressions `status == 0x02`.

### 1.2. Assignment 2 — ADC-based Light Controller (`ADC0` + `SW1`)
- **Chân sử dụng:** `PTD15` (Red LED, Active-Low, Output), `PTC13` (nút nhấn `SW1`, Input + Internal Pull-up `PE | PS`). Dùng kênh ADC nội nên **không** cấu hình chân `PTC14`.
- **Luồng xử lý:** Polling `ADC0` **12-bit (`MODE = 1`)**. Nhấn `SW1` (có debounce + `while(SW1_IsPressed())` chờ nhả nút) để luân phiên chuyển kênh nội **Bandgap (`0x1B`, ~1.0–1.1 V)** $\leftrightarrow$ **`VREFH` (`0x1D`, ~3.3 V)**.
- **Quy tắc ngưỡng (`ADC_CODE_THRESH_2V5_12BIT = 2048u`):**
  - `Code > 2048` (Test Case 1: `VREFH` ~4095) $\rightarrow$ **Tắt Red LED `PTD15` (`PSOR`)**.
  - `Code <= 2048` (Test Case 2: `Bandgap` ~800–1260) $\rightarrow$ **Bật Red LED `PTD15` (`PCOR`)**.

### 1.3. Assignment 3 — I2C-based LED Controller (2 Bo mạch Master–Slave)
- **Kết nối 2 bo S32K144 EVB:** `PTA2 (SDA, ALT3)` nối `PTA2`, `PTA3 (SCL, ALT3)` nối `PTA3` (bật Weak Pull-up), và **nối chung `GND`**.
- **Board A (Master — Polling ~100 kHz):** Gửi tuần hoàn byte `1` $\rightarrow$ delay `~500 ms` $\rightarrow$ byte `0` $\rightarrow$ delay `~500 ms` tới địa chỉ 7-bit **`37u` (`0x25`)**.
- **Board B (Slave — Interrupt `LPI2C0_Slave_IRQHandler`):** Đọc `SRDR` khi `AVF`/`RDF` bật $\rightarrow$ nhận `1` = **Tắt Blue LED `PTD0`**, nhận `0` = **Bật Blue LED `PTD0`**.

### 1.4. Assignment 4 — UART-Controlled GPIO Operator (`LPUART1` + `UART_DeInit`)
- **Chân & cấu hình:** `PTC7 (TX, ALT2)`, `PTC6 (RX, ALT2 + Internal Pull-up PE|PS)`, `PTD15` (Red LED), **`115200 8-N-1`**.
- **Luồng xử lý:** Ngắt `LPUART1_RxTx_IRQHandler` đọc `DATA`, echo ký tự về Terminal (Hercules/TeraTerm), gom vào `s_lineBuffer` tới `\r`/`\n` thì bật `s_lineReady = true`. Vòng lặp chính gọi `UART_OperatorStart()` tra bảng lệnh (không phân biệt hoa thường): `ON`, `OFF`, `TOG`, `HELP`.
- **Hủy khởi tạo an toàn (`UART_DeInit`):** Tắt `TE`/`RE`/`RIE`, tắt NVIC IRQ, xóa 4 cờ lỗi `OR/NF/FE/PF` (W1C), trả `CTRL`/`BAUD` về mặc định.

---

## 2. Bảng hệ thống hóa & Khung Code Kiến trúc 4 Mini-Project

| Mini-Project | Pin Mapping & MUX | Ngoại vi & Thanh ghi chính | Chế độ vận hành |
| :--- | :--- | :--- | :--- |
| **Assignment 1** | `PTA6` (Ctrl), `PTA7` (Op) — `MUX=1` | `PORTA`, `PTA`, `PCC` (`PCR`, `PDDR`, `PSOR`/`PCOR`/`PTOR`) | GPIO + Delay loop |
| **Assignment 2** | `PTD15` (Red LED), `PTC13` (`SW1`, Pull-up) — `MUX=1` | `ADC0` (`CFG1`, `CFG2`, `SC1`, `SC2`, `R[0]`) | Polling 12-bit (`0x1B` $\leftrightarrow$ `0x1D`, ngưỡng `2048`) |
| **Assignment 3** | `PTA2` (`SDA`), `PTA3` (`SCL`) — `ALT3` + Pull-up; `PTD0` (Blue LED) | `LPI2C0` (`MCR`/`MCCR0`/`MSR`, `SCR`/`SAMR`/`SIER`/`SSR`/`SRDR`) | Master Polling `100 kHz` $\rightarrow$ Slave IRQ (`0x25`) |
| **Assignment 4** | `PTC7` (`TX`), `PTC6` (`RX` + Pull-up) — `ALT2`; `PTD15` (Red LED) | `LPUART1` (`BAUD`, `CTRL`, `STAT`, `DATA`) + NVIC | `115200 8-N-1` RX Interrupt + Line Buffer CLI |

### Khung Khởi tạo Phần cứng Tích hợp Chuẩn (4 Mini-Project)
```c
/* 1. Assignment 1: PTA6 (Control), PTA7 (Operator) */
PCC->PCCn[PCC_PORTA_INDEX] |= PCC_PCCn_CGC_MASK;
PORTA->PCR[6] = PORT_PCR_MUX(1u);
PORTA->PCR[7] = PORT_PCR_MUX(1u);
PTA->PDDR    |= (1u << 6u) | (1u << 7u);

/* 2. Assignment 2: PTD15 (Red LED), PTC13 (SW1 Input + Pull-up) */
PCC->PCCn[PCC_PORTD_INDEX] |= PCC_PCCn_CGC_MASK;
PCC->PCCn[PCC_PORTC_INDEX] |= PCC_PCCn_CGC_MASK;
PORTD->PCR[15] = PORT_PCR_MUX(1u);
PTD->PDDR     |= (1u << 15u);
PTD->PSOR      = (1u << 15u); /* Red LED OFF */
PORTC->PCR[13] = PORT_PCR_MUX(1u) | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK;
PTC->PDDR     &= ~(1u << 13u);

/* 3. Assignment 3: LPI2C0 PTA2 (SDA), PTA3 (SCL) ALT3 + Pull-up */
PORTA->PCR[2] = PORT_PCR_MUX(3u) | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK;
PORTA->PCR[3] = PORT_PCR_MUX(3u) | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK;
PCC->PCCn[PCC_LPI2C0_INDEX] = PCC_PCCn_PCS(2u) | PCC_PCCn_CGC_MASK;

/* 4. Assignment 4: LPUART1 PTC7 (TX), PTC6 (RX + Pull-up) ALT2 */
PORTC->PCR[7] = PORT_PCR_MUX(2u);
PORTC->PCR[6] = PORT_PCR_MUX(2u) | PORT_PCR_PE_MASK | PORT_PCR_PS_MASK;
PCC->PCCn[PCC_LPUART1_INDEX] = PCC_PCCn_PCS(1u) | PCC_PCCn_CGC_MASK;
```

---

## 3. Các lỗi tích hợp & Bẫy chấm bài tự động hay gặp

1. **Assignment 1:** Đảo `PTA6` nhiều lần trong `Option 2`/`Option 3` thay vì **đúng 1 lần** sau khi kết thúc option; quên cập nhật `status` sang `0x02` (`Registered`) và `0x00` (`Completed`).
2. **Assignment 2:** Thiếu `while(SW1_IsPressed())` khiến kênh ADC bị đảo liên tục trong một lần bấm; nhầm ngưỡng Active-Low (`Code > 2048` phải **TẮT** LED bằng `PSOR`).
3. **Assignment 3:** Quên nối chung **`GND`** giữa 2 bo mạch gây lỗi NACK/Arbitration Lost; quên đọc `SRDR` trong Slave ISR gây kẹt ngắt.
4. **Assignment 4:** Quên Pull-up trên `PTC6` gây byte ma `0x00`; gõ lệnh trên Hercules mà không bấm `ENTER` (`\r`/`\n`); quên xóa cờ W1C `OR/NF/FE/PF` hoặc tắt NVIC trong `UART_DeInit()`.

---

## 4. Bộ 5 câu MCQ tổng hợp chuẩn FE FPT (`PEB301`)

**Question 1:** In Assignment 1, what must happen to control pin `PTA6` after completing all transitions of any operator option (`0`, `1`, `2`, or `3`)?
A. Set `PTA6` to `0` permanently
B. Toggle `PTA6` **exact once**
C. Toggle `PTA6` three times
D. Leave `PTA6` unchanged

> **Đáp án đúng:** **B**
> **Giải thích:** Đặc tả yêu cầu đảo trạng thái `PTA6` đúng 1 lần (`GPIO_Toggle(0u, 6u)`) sau khi hoàn thành toàn bộ bước của mỗi option.

**Question 2:** In Assignment 2, if `ADC0->R[0]` returns `1500` (`<= 2048`), what must `ADC_ControlLight()` do to the Active-Low Red LED on `PTD15`?
A. Drive `PTD15` HIGH via `PSOR` (OFF)
B. Drive `PTD15` LOW via `PCOR` (ON)
C. Toggle `PTD15` continuously
D. Reset `ADC0`

> **Đáp án đúng:** **B**
> **Giải thích:** Quy tắc `Code <= 2048` $\rightarrow$ bật LED; mạch Active-Low cần kéo `PTD15` xuống LOW bằng `PTD->PCOR = (1u << 15u)`.

**Question 3:** In Assignment 3, when the Master transmits data byte `0` to Slave address `37u` (`0x25`), what is the expected response on the Slave board?
A. Turn Blue LED (`PTD0`) OFF
B. Turn Blue LED (`PTD0`) ON
C. Trigger a software reset
D. Ignore the byte

> **Đáp án đúng:** **B**
> **Giải thích:** Trong Assignment 3, `data == 0` bật Blue LED `PTD0` (`LED_BLUE_ON()`), `data == 1` tắt Blue LED.

**Question 4:** In Assignment 4, why must the internal pull-up resistor be enabled on `PTC6` (`LPUART1_RX`)?
A. To increase baud rate to `115200 bps`
B. To prevent floating input noise from triggering false `RDRF` interrupts and ghost `0x00` bytes
C. To enable 10-bit mode
D. To disable the transmitter

> **Đáp án đúng:** **B**
> **Giải thích:** Pull-up nội giữ chân RX ở mức Idle-HIGH, loại bỏ nhiễu sinh byte ma `0x00`.

**Question 5:** Which complete sequence is required inside `UART_DeInit()` for safe peripheral shutdown?
A. Disable `TE`/`RE`/`RIE`, disable NVIC IRQ, clear W1C error flags (`OR/NF/FE/PF`), and restore safe baseline `CTRL`/`BAUD`
B. Clear `PORTC->PCR` without disabling `TE`/`RE`
C. Set `BAUD[OSR] = 0` and reset NVIC
D. Write `0xFF` to `DATA` and gate off the clock

> **Đáp án đúng:** **A**
> **Giải thích:** Hủy khởi tạo an toàn cần tắt TX/RX và ngắt ở cả 2 cấp, xóa cờ lỗi W1C và trả thanh ghi về mặc định trước khi cấu hình lại.

---

## 5. Liên hệ triển khai dự án ECU Automotive thực tế
- **Body Control Module (BCM) & HVAC:** Kết hợp GPIO Operator + ADC (cảm biến ánh sáng môi trường, nút bấm vô lăng) để điều khiển đèn pha tự động, DRL và đèn nền cabin.
- **Intra-Board I2C Sensor & BMS:** Master ECU giao tiếp với SBC, cảm biến IMU/MEMS và IC đo cell pin qua I2C bằng cơ chế ngắt tiết kiệm điện.
- **Diagnostic Shell & EOL Testing (UART / K-Line):** Giao diện lệnh kiểu `UART_Operator` dùng để kích hoạt thử nghiệm cơ cấu chấp hành, đọc mã lỗi DTC và `DeInit` an toàn trên dây chuyền kiểm thử cuối line (End-of-Line).
