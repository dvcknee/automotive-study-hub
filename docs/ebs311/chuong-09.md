# Chương 9: Universal Asynchronous Receiver-Transmitter (`UART/RS-232`) trên S32K144 (`EBS311`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã kiểm chứng công thức $T_{\text{bit}}$, hiệu suất truyền, throughput thực tế, mã ASCII `'W'` Odd Parity, quy ước điện áp logic âm chuẩn RS-232, công thức Baud Rate LPUART ($\frac{\text{Clock}}{(OSR+1)\times SBR}$), tập thanh ghi `BAUD`/`STAT`/`CTRL`/`DATA`/`FIFO`/`WATER`, và quy trình khởi tạo 8 bước trên NXP S32K144.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 9 trình bày nguyên lý truyền thông nối tiếp bất đồng bộ **UART**, chuẩn điện áp **RS-232** và kiến trúc phân hệ **LPUART (Low-Power UART)** trên vi điều khiển ô tô **NXP S32K144**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Nắm vững cơ chế truyền thông bất đồng bộ UART, cấu trúc khung dữ liệu (Start, Data LSB-first, Parity, Stop), hiệu suất truyền và cơ chế lấy mẫu trung điểm bit.
- **CLO 2:** Phân tích chuẩn **RS-232** (logic âm, mô hình DTE/DCE, bắt tay phần cứng RTS/CTS, IC chuyển mức **MAX232**).
- **CLO 3:** Hiểu kiến trúc phân hệ **LPUART** trên S32K144 (Full-duplex, bộ chia 13-bit `SBR`, Oversampling `OSR` 4x–32x, TX/RX FIFO độc lập).
- **CLO 4:** Làm chủ tập thanh ghi LPUART (`BAUD`, `STAT`, `CTRL`, `DATA`, `FIFO`, `WATER`) và quy trình khởi tạo 8 bước chuẩn NXP.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Giới thiệu UART & Sơ đồ kết nối
- **Bản chất:** Mạch chuyển đổi giữa dữ liệu **song song (Parallel)** bên trong CPU và **nối tiếp (Serial)** trên đường truyền. Không cần dây clock chung (**Asynchronous**), chi phí phần cứng thấp.
- **Đấu nối vật lý (Crossover):** `TXD` bên này nối `RXD` bên kia, `RXD` nối `TXD`, dùng chung `GND`:
  ```text
  ┌──────────┐                  ┌──────────┐
  │  UART 1  │  TXD ─────────►  │  UART 2  │
  │          │  RXD ◄─────────  │          │
  │          │  GND ──────────  │          │
  └──────────┘                  └──────────┘
  ```
- **Ứng dụng:** Giao tiếp PC–MCU, PC–PC, module Bluetooth (HC-05/JY-MCU), GSM/GPRS Modem (SIM900), debug console.

### 2.2. Khung dữ liệu (UART Frame), Hiệu suất & Băng thông
```text
┌───────────┬───────────────────────────────┬──────────────┬───────────┐
│ Start Bit │ Data Bits (7/8/9/10 bits)     │ Parity Bit   │ Stop Bit  │
│  (LOW)    │ (LSB First)                   │  (Optional)  │  (HIGH)   │
└───────────┴───────────────────────────────┴──────────────┴───────────┘
```
- **Thời lượng 1 bit:**
  $$T_{\text{bit}} = \frac{1}{\text{Baud Rate}}$$
  *Ví dụ:* Ở `1200 bps`, $T_{\text{bit}} = \frac{1}{1200}\text{ s} \approx 833.3\,\mu\text{s}$.
- **Hiệu suất truyền (Transmission Efficiency):** Với khung `1 Start + 7 Data + 1 Parity + 1 Stop = 10 bits`:
  $$\eta = \frac{7}{10} = 70\%$$
- **Ví dụ truyền ký tự ASCII `'W'` (`0x57` = `1010111` nhị phân 7-bit) với Odd Parity:**
  `Idle (HIGH)` $\rightarrow$ `Start (0)` $\rightarrow$ `7 Data bits (1, 1, 1, 0, 1, 0, 1 — LSB first)` $\rightarrow$ `Parity (0, vì đã có năm bit 1 — số lẻ)` $\rightarrow$ `Stop (1)`.
- **Băng thông thực tế (Data Throughput):** Ở `19,200 baud`, cấu hình `8N1` (`10 bits/frame`):
  $$\text{Throughput} = 19.2\text{ kbps} \times \frac{8}{10} = 15.36\text{ kbps} = \frac{15,360}{8192}\text{ KiB/s} = 1.875\text{ KiB/s}$$

### 2.3. Cơ chế nhận dữ liệu, Sai số Clock & Framing Error
- **Lấy mẫu tại trung điểm bit (Middle of Bit Sampling):** Khi phát hiện cạnh xuống (`HIGH → LOW`) của Start bit, bộ nhận reset bộ định thời nội bộ và lấy mẫu tại chính giữa chu kỳ mỗi bit — nơi điện áp ổn định nhất.
- **Lấy mẫu quá nhanh (Samples Too Quickly):** Timer bộ nhận chạy nhanh hơn bộ truyền $\rightarrow$ lấy mẫu sớm trước trung điểm, dễ đọc nhầm sườn chuyển mạch điện áp $\rightarrow$ lệch bit (bit shift), sai toàn bộ byte.
- **Lấy mẫu quá chậm (Samples Too Slowly):** Sai số tích lũy dần qua từng bit; nhờ cơ chế **tự đồng bộ lại (resynchronize)** tại mỗi Start bit mới, truyền nhận vẫn đúng miễn là sai lệch clock không làm trượt điểm lấy mẫu trong phạm vi 9 bits (Start + 8 data).
- **Framing Error (cờ `FE`):** Xảy ra khi bộ nhận đo được mức logic `'0'` tại vị trí của **Stop bit** (vốn bắt buộc phải là `'1'`).

### 2.4. Chuẩn RS-232 (Voltage Levels, DTE/DCE, Flow Control)
- **Quy ước điện áp logic âm (Negative Logic):**
  - **Logic 1 (Mark / Off):** $-25\text{ V}$ đến $-3\text{ V}$
  - **Logic 0 (Space / On):** $+3\text{ V}$ đến $+25\text{ V}$
  - **Vùng cấm (Transition Region):** $-3\text{ V}$ đến $+3\text{ V}$
- **Mô hình DTE (PC/MCU) & DCE (Modem):** Các đường tín hiệu DB-9/DB-25 gồm `TxD`, `RxD`, `RTS`/`CTS` (bắt tay phần cứng **Hardware Flow Control** chống tràn đệm), `DTR`/`DSR`, `DCD`, `RI`, `GND`.
- **Chuyển đổi mức điện áp:** Không nối trực tiếp chân MCU (`3.3V`/`5V` TTL/CMOS) vào RS-232 ($\pm 12\text{ V}$) vì sẽ hỏng chip $\rightarrow$ phải dùng IC thu phát chuyển mức **MAX232 / MAX3232** kèm 4 tụ nạp bơm điện áp ($10\,\mu\text{F} / 16\text{ V}$).

### 2.5. Phân hệ LPUART trên NXP S32K144
- **Đặc tính:** Full-duplex, độ dài dữ liệu `7/8/9/10-bit`, `1` hoặc `2` Stop bits, phần cứng tạo/kiểm tra Parity, đảo cực `TXINV`/`RXINV`, hỗ trợ `RTS`/`CTS`, bộ đệm TX/RX FIFO độc lập.
- **Công thức tính Baud Rate LPUART:**
  $$\text{Baud Rate} = \frac{\text{LPUART Baud Clock}}{(OSR + 1) \times SBR}$$
  Trong đó `OSR` nạp giá trị `3..31` (tương ứng hệ số lấy mẫu dư **4x đến 32x**) và `SBR` là bộ chia modulo **13-bit** (`1..8191`).

#### Tập thanh ghi cốt lõi LPUART
| Thanh ghi | Các trường bit quan trọng |
| :--- | :--- |
| **`BAUD`** | `SBR[12:0]` (bộ chia 13-bit), `OSR[4:0]` (tỷ lệ lấy mẫu dư), `SBNS` (`0`: 1 stop bit, `1`: 2 stop bits), `M10` (chế độ 10-bit) |
| **`STAT`** | `TDRE` (Tx Data Reg Empty), `TC` (Tx Complete), `RDRF` (Rx Data Reg Full), `OR` (Overrun), `NF` (Noise), `FE` (Framing Error), `PF` (Parity Error), `MSBF`, `RXINV` |
| **`CTRL`** | `TE` (Tx Enable), `RE` (Rx Enable), `TIE`/`TCIE`/`RIE` (Interrupt Enables), `PE`/`PT` (Parity Enable & Type: `0`=Even, `1`=Odd), `M`/`M7` (7/8/9-bit), `TXINV` |
| **`DATA`** | `RxTx[9:0]`: **Đọc** lấy từ Receive Buffer (Read-Only); **Ghi** nạp vào Transmit Buffer (Write-Only) |
| **`FIFO`** | `TXFE`/`RXFE` (Bật FIFO), `TXEMPT`/`RXEMPT` (FIFO rỗng), `TXFIFOSIZE`/`RXFIFOSIZE` |
| **`WATER`** | `TXWATER`/`RXWATER` (ngưỡng kích hoạt ngắt FIFO), `TXCOUNT`/`RXCOUNT` (số từ hiện có trong FIFO) |

#### Quy trình khởi tạo LPUART 8 bước chuẩn NXP
1. Bật clock cho cổng PORT liên quan (`PCC_PORTx`).
2. Cấu hình chức năng chân TX/RX qua `PORTx_PCRn[MUX]`.
3. Bật và cấu hình bộ chia nguồn xung clock (`SCG_FIRCDIV`, `SCG_SIRCDIV`, hoặc `SOSC`).
4. Chọn nguồn clock (`PCS`) và bật Clock Gate (`CGC = 1`) trong `PCC_LPUARTx`.
5. **Tắt bộ truyền/nhận (`CTRL[TE] = 0`, `CTRL[RE] = 0`)**, sau đó cấu hình số bit dữ liệu (`M`, `M7`, `M10`), Parity (`PE`, `PT`), thứ tự bit (`MSBF`), cực tín hiệu (`TXINV`, `RXINV`) và Stop bit (`SBNS`).
6. Tính và nạp giá trị `BAUD[OSR]` và `BAUD[SBR]`.
7. Bật lại bộ nhận và bộ truyền (`CTRL[RE] = 1`, `CTRL[TE] = 1`).
8. Truyền/nhận dữ liệu: kiểm tra cờ `STAT[TDRE]` trước khi ghi `DATA` và `STAT[RDRF]` trước khi đọc `DATA`.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **UART / LPUART** | Bộ truyền nhận bất đồng bộ đa năng / phiên bản công suất thấp trên S32K144 |
| **Baud Rate** | Tốc độ truyền ký hiệu/bit tín hiệu trên giây (`bps`) |
| **Oversampling Ratio (`OSR`)** | Tỷ lệ lấy mẫu dư (`4x–32x`, giá trị thanh ghi `3..31`) tăng độ chính xác nhận bit |
| **Start Bit / Stop Bit** | Bit mở đầu mức LOW (đồng bộ timer) / Bit kết thúc mức HIGH (tách khung) |
| **Framing Error (`FE`)** | Lỗi định dạng khung khi bộ nhận đọc mức `'0'` tại vị trí Stop bit |
| **RS-232 Negative Logic** | Quy ước điện áp âm (`-25V..-3V`) là Logic 1, dương (`+3V..+25V`) là Logic 0 |
| **Hardware Flow Control** | Bắt tay phần cứng dùng cặp tín hiệu `RTS`/`CTS` chống tràn đệm |
| **Level Shifter (MAX232)** | IC chuyển đổi mức điện áp hai chiều giữa TTL/CMOS và RS-232 |
| **Watermark (`WATER`)** | Thanh ghi đặt ngưỡng số phần tử FIFO để phát ngắt |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm cực điện áp logic của RS-232 với TTL:**
   - **Bẫy:** Tưởng điện áp dương là Logic 1.
   - **Đúng:** RS-232 dùng **logic âm**: Logic 1 (Mark) là `−25V` đến `−3V`; Logic 0 (Space) là `+3V` đến `+25V`.
2. **Quên `+ 1` trong công thức Baud Rate của LPUART:**
   - **Bẫy:** Chia cho `OSR * SBR` thay vì `(OSR + 1) * SBR`.
   - **Đúng:** $\text{Baud Rate} = \frac{\text{Baud Clock}}{(OSR + 1) \times SBR}$ (với `OSR = 15` nghĩa là lấy mẫu dư `16x`).
3. **Hiểu sai thanh ghi `LPUART->DATA`:**
   - Thao tác **Đọc** truy xuất Receive Buffer (Read-Only); thao tác **Ghi** đẩy vào Transmit Buffer (Write-Only) — đây là hai thanh ghi vật lý tách biệt dùng chung một địa chỉ.
4. **Cấu hình `BAUD`/`CTRL` khi chưa tắt `TE`/`RE`:**
   - Bắt buộc phải ghi `CTRL[TE] = 0` và `CTRL[RE] = 0` ở Bước 5 trước khi sửa định dạng khung và Baud Rate.
5. **Nhầm hậu quả của Sampling Too Quickly vs Too Slowly:**
   - Lấy mẫu quá nhanh dễ đọc đúng cạnh chuyển mạch ngay sớm; lấy mẫu quá chậm tích lũy trễ dần nhưng được cứu bởi cơ chế tự đồng bộ lại ở mỗi Start bit mới (miễn đủ chính xác trong 9 bits).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `EBS311`

**Question 1:** In the RS-232 serial communication standard, which voltage range represents a valid Logic 1 (Mark state)?
A. `+3 V` to `+25 V`
B. `-25 V` to `-3 V`
C. `0 V` to `+5 V`
D. `-3 V` to `+3 V`

> **Đáp án đúng:** **B**
> **Giải thích:** RS-232 dùng logic âm: Logic 1 (Mark) nằm trong dải `-25 V` đến `-3 V`, còn Logic 0 (Space) nằm trong dải `+3 V` đến `+25 V`.

**Question 2:** Assuming an LPUART module on the S32K144 MCU is supplied with a Baud Clock of `48 MHz`, configured with `OSR = 15` (16x oversampling) and `SBR = 312`, what is the calculated Baud Rate?
A. `115,200 bps`
B. `9,600 bps`
C. `19,200 bps`
D. `38,400 bps`

> **Đáp án đúng:** **B**
> **Giải thích:** $\text{Baud Rate} = \frac{48{,}000{,}000}{(15 + 1) \times 312} = \frac{48{,}000{,}000}{4992} \approx 9615.4\text{ bps} \approx 9600\text{ bps}$ (sai số ~0.16%).

**Question 3:** Why does a UART receiver sample the incoming data line specifically at the middle of each bit period?
A. Because the middle of the bit period requires the least CPU power
B. Because the signal voltage is most stable at the middle of the bit period, minimizing timing errors caused by noise or rise/fall delays
C. Because the parity bit is always transmitted at the middle of the frame
D. Because it automatically clears the Framing Error (`FE`) flag

> **Đáp án đúng:** **B**
> **Giải thích:** Chính giữa chu kỳ bit là vùng điện áp ổn định nhất, tránh được nhiễu và thời gian chuyển trạng thái (rise/fall time) ở hai sườn bit.

**Question 4:** What hardware condition causes the LPUART receiver to set the Framing Error (`FE`) flag in the `STAT` register on the S32K144 MCU?
A. The receiver detects a logic `'0'` when checking for the expected Stop bit
B. The transmit FIFO buffer becomes completely full
C. The calculated parity bit does not match the received parity bit
D. The Baud rate divider `SBR` is set to zero

> **Đáp án đúng:** **A**
> **Giải thích:** Cờ `FE` lên `1` khi bộ nhận đo được mức logic `'0'` tại vị trí của Stop bit (vốn yêu cầu mức `'1'`).

**Question 5:** Which integrated circuit is commonly used between an MCU and a PC serial port to perform bidirectional voltage level shifting between TTL/CMOS logic (`0–5 V`) and RS-232 levels (`±12 V`)?
A. `MAX232`
B. `LM741`
C. `S32K144`
D. `PCC_LPUART0`

> **Đáp án đúng:** **A**
> **Giải thích:** IC `MAX232` (hoặc `MAX3232`) chuyển đổi mức điện áp hai chiều giữa TTL/CMOS của vi điều khiển và chuẩn RS-232 của cổng nối tiếp PC.
