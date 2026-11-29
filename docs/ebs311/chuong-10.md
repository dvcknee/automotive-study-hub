# Chương 10: Serial Peripheral Interface (`SPI` / `LPSPI`) trên S32K144 (`EBS311`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ nguyên lý SPI 4 dây, số lượng instance LPSPI trên các dòng S32K (3 instance trên S32K144, FIFO 4×32-bit), bảng 4 chế độ `CPOL`/`CPHA`, cấu trúc Circular Shift Register Ring, tính năng `Receive Data Match Logic`, `Host Request`, và sơ đồ kết nối SBC `UJA1169TK/F`.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 10 đi sâu vào chuẩn giao tiếp nối tiếp đồng bộ tốc độ cao **SPI (Serial Peripheral Interface)** và kiến trúc phân hệ **LPSPI (Low-Power SPI)** tích hợp trên vi điều khiển ô tô **NXP S32K144**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Nắm vững nguyên lý giao tiếp đồng bộ SPI theo mô hình Master–Slave, 4 đường tín hiệu (`SCK`, `MOSI`, `MISO`, `CS/PCS`) và cơ chế dịch bit vòng tròn (**Circular Shift Register Ring**).
- **CLO 2:** Phân tích kiến trúc **LPSPI** trên S32K144 (`LPSPI0`, `LPSPI1`, `LPSPI2`; TxFIFO/RxFIFO 4×32-bit; hỗ trợ DMA và tiết kiệm năng lượng).
- **CLO 3:** Làm chủ cấu hình định dạng dữ liệu (Word Size tới 32-bit, Full/Half Duplex, Multi-bit 1/2/4-bit, MSB/LSB-first) và 4 chế độ định thời xung clock (`CPOL`, `CPHA` — Mode 0 đến Mode 3).
- **CLO 4:** Hiểu các tính năng nâng cao của LPSPI Master: quản lý 4 đường `PCS0`–`PCS3` độc lập, **Host Request**, **Receive Data Match Logic** (đánh thức MCU từ chế độ ngủ), và kết nối thực tế với chip **System Basis Chip (`UJA1169TK/F`)**.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Nguyên lý SPI & 4 đường tín hiệu vật lý
- **Đặc tính:** Giao tiếp nối tiếp **đồng bộ (Synchronous)** tốc độ cao theo mô hình **Master–Slave**. Master phát xung clock `SCK` và điều khiển phiên truyền; Slave phản hồi đồng bộ theo xung `SCK`.
- **4 đường tín hiệu:**
  - `MOSI` / `SOUT` (*Master Out, Slave In*): Dữ liệu từ Master $\rightarrow$ Slave.
  - `MISO` / `SIN` (*Master In, Slave Out*): Dữ liệu từ Slave $\rightarrow$ Master.
  - `SCK` / `LPSPI_SCK` (*Serial Clock*): Xung clock đồng bộ do Master tạo.
  - `CS` / `SS` / `PCS` (*Peripheral Chip Select*): Đường chọn thiết bị tớ, tích cực mức **LOW (Active-LOW)**.
- **Ứng dụng:** Thẻ nhớ SD Card, cảm biến (`MPU6050`, `BME280`), màn hình OLED/TFT, và chip nguồn/CAN transceiver ô tô **System Basis Chip (`UJA1169TK/F`)**.

### 2.2. Kiến trúc LPSPI trên NXP S32K144
- **Số lượng instance theo họ S32K:**
  - `S32K116`: 1 instance (`LPSPI0`)
  - `S32K118` / `S32K142`: 2 instances (`LPSPI0`, `LPSPI1`)
  - **`S32K144`** / `S32K144W` / `S32K146` / `S32K148`: **3 instances** (`LPSPI0`, `LPSPI1`, `LPSPI2`)
- **Bộ đệm FIFO:** Mỗi instance có **TxFIFO 4 words (`4 × 32-bit`)** và **RxFIFO 4 words (`4 × 32-bit`)**, giảm tần suất CPU phải phục vụ thanh ghi.
- **Ví dụ luồng Clock & Dữ liệu (`LPSPI1` kết nối SBC `UJA1169TK/F`):**
  - `XTAL 8 MHz` $\rightarrow$ `SPLLDIV2_CLK (40 MHz)` chọn qua `PCC_LPSPI1` $\rightarrow$ bộ chia `PRESCALE` (`/4` $\rightarrow$ `10 MHz`) $\rightarrow$ bộ chia Baud Rate tạo `1 MHz` trên chân `PTB14 (LPSPI1_SCK)`.
  - Dữ liệu: CPU ghi `TCR` (Transmit Command) / `TDR` (Transmit Data) $\rightarrow$ `TxFIFO` $\rightarrow$ `Shift Register` $\rightarrow$ `PTB16 (LPSPI1_SOUT)`. Chiều nhận: `PTB15 (LPSPI1_SIN)` $\rightarrow$ `Shift Register` $\rightarrow$ `RxFIFO` $\rightarrow$ CPU đọc `RDR`. Chân `PTB17 (LPSPI1_PCS3)` chọn chip SBC `UJA1169TK/F`.

### 2.3. Định dạng dữ liệu & 4 Chế độ Clock (`CPOL`, `CPHA`)
- **Định dạng linh hoạt:**
  - **Word Size:** Tối đa **32 bits/frame** (tùy biến 8, 16, 32 bits).
  - **Transfer Modes:** Full Duplex (4 dây), Half Duplex (3 dây), và **Multi-bit Transfers** (`1-bit`, `2-bit`, `4-bit` mỗi chu kỳ clock ở Master mode) giúp tăng mạnh băng thông cho Flash/Display.
  - **Bit Order:** Hỗ trợ cả `MSB-first` và `LSB-first`.
- **4 Chế độ SPI (`CPOL` & `CPHA`):**
  - `CPOL` (*Clock Polarity*): Mức logic của `SCK` khi nghỉ (`0 = LOW`, `1 = HIGH`).
  - `CPHA` (*Clock Phase*): `0` = lấy mẫu (**Sample**) ở sườn 1, dịch (**Shift**) ở sườn 2; `1` = dịch ở sườn 1, lấy mẫu ở sườn 2.

| SPI Mode | `CPOL` | `CPHA` | `SCK` khi nghỉ | Sườn lấy mẫu (Sampling Edge) | Sườn dịch (Shifting Edge) |
| :---: | :---: | :---: | :---: | :--- | :--- |
| **Mode 0** | `0` | `0` | LOW | Sườn 1 (**Rising Edge**) | Sườn 2 (Falling Edge) |
| **Mode 1** | `0` | `1` | LOW | Sườn 2 (**Falling Edge**) | Sườn 1 (Rising Edge) |
| **Mode 2** | `1` | `0` | HIGH | Sườn 1 (**Falling Edge**) | Sườn 2 (Rising Edge) |
| **Mode 3** | `1` | `1` | HIGH | Sườn 2 (**Rising Edge**) | Sườn 1 (Falling Edge) |

- **Delays:** Master có thể cấu hình độ trễ `PCS-to-SCK` và `SCK-to-PCS` để căn chỉnh chính xác thời gian thiết lập cho từng Slave.

### 2.4. Cơ chế vòng dịch Shift Register & Tính năng nâng cao
- **Circular Shift Register Ring:** Thanh ghi dịch của Master và Slave nối thành vòng khép kín qua `MOSI` và `MISO`. Mỗi xung `SCK` đẩy đồng thời 1 bit từ Master $\rightarrow$ Slave và 1 bit từ Slave $\rightarrow$ Master.
- **Điều khiển đa Slave (4 đường PCS độc lập):** `SCK`, `MOSI`, `MISO` dùng chung; mỗi Slave nối với một đường `PCS0..PCS3` riêng. Tại một thời điểm chỉ kéo **1 đường `PCSx` xuống LOW**.
- **Receive Data Match Logic:** Phần cứng tự động so sánh luồng dữ liệu nhận với mẫu định sẵn (header/sync byte); khi khớp sẽ phát sự kiện đánh thức (**Wakeup Event**) cho MCU từ chế độ ngủ sâu — rất hữu ích cho ECU tiết kiệm điện.
- **Host Request (Master Mode only):** Tín hiệu phần cứng từ ngoại vi bên ngoài (cảm biến, DMA, MCU khác) trực tiếp kích hoạt LPSPI Master bắt đầu truyền mà không cần CPU can thiệp.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **SPI / LPSPI** | Giao thức nối tiếp đồng bộ 4 dây / phân hệ SPI công suất thấp trên S32K144 |
| **MOSI (`SOUT`) / MISO (`SIN`)** | Đường phát Master $\rightarrow$ Slave / Đường nhận Slave $\rightarrow$ Master |
| **PCS (`Chip Select`)** | Đường chọn thiết bị tớ mức tích cực LOW (`PCS0`–`PCS3`) |
| **CPOL / CPHA** | Cực tính xung clock khi nghỉ / Pha xung clock quy định sườn lấy mẫu |
| **Circular Shift Register Ring** | Vòng thanh ghi dịch khép kín giúp trao đổi dữ liệu song công từng bit |
| **TxFIFO / RxFIFO** | Bộ đệm hàng đợi `4 × 32-bit` giảm tải truy xuất cho CPU |
| **Receive Data Match Logic** | Mạch đối chiếu mẫu byte nhận để đánh thức MCU khỏi chế độ Sleep |
| **Host Request** | Tín hiệu phần cứng ngoài kích hoạt LPSPI Master bắt đầu phiên truyền |
| **System Basis Chip (SBC)** | Vi mạch nguồn/giám sát/CAN tích hợp trên ô tô (ví dụ `UJA1169TK/F`) |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm sườn lấy mẫu theo `CPHA` mà bỏ qua `CPOL`:**
   - **Bẫy:** Nghĩ `CPHA = 0` luôn lấy mẫu ở cạnh lên (Rising).
   - **Đúng:** `CPHA = 0` lấy mẫu ở **sườn đầu tiên** — với `CPOL = 0` (Mode 0) là **Rising**, nhưng với `CPOL = 1` (Mode 2) lại là **Falling**.
2. **Nhầm mức tích cực của chân `PCS`:**
   - **Bẫy:** Nghĩ `PCS = HIGH` để chọn Slave.
   - **Đúng:** `PCS` là **Active-LOW** (`0` = chọn Slave, `1` = nhả Slave và đưa MISO về High-Z).
3. **Nhầm số lượng instance LPSPI và độ sâu FIFO trên S32K144:**
   - S32K144 có đúng **3 instance** (`LPSPI0`, `LPSPI1`, `LPSPI2`), mỗi instance có **TxFIFO 4 words** và **RxFIFO 4 words** (`4 × 32-bit`).
4. **Quên đọc xả `RxFIFO` khi chỉ muốn truyền dữ liệu:**
   - Vì kiến trúc vòng dịch đồng thời Full-Duplex, mỗi lần phát 1 word cũng nhận về 1 word; không đọc dọn `RxFIFO` sẽ gây cờ tràn đệm (**Overrun**).
5. **Nhầm chức năng giữa `Host Request` và `Receive Data Match Logic`:**
   - `Host Request`: Tín hiệu ngoài kích hoạt Master **bắt đầu truyền**.
   - `Receive Data Match Logic`: So sánh dữ liệu **nhận vào** với mẫu định sẵn để **đánh thức MCU** từ Sleep mode.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `EBS311`

**Question 1:** Which SPI operating mode corresponds to a Clock Polarity of `CPOL = 1` (`SCK` idle HIGH) and a Clock Phase of `CPHA = 0` (data sampled on the first clock edge)?
A. SPI Mode 0
B. SPI Mode 1
C. SPI Mode 2
D. SPI Mode 3

> **Đáp án đúng:** **C**
> **Giải thích:** SPI Mode 2 có `CPOL = 1` (`SCK` nghỉ ở mức HIGH) và `CPHA = 0` (lấy mẫu ở sườn xung đầu tiên — cạnh xuống).

**Question 2:** How many LPSPI hardware instances are implemented in the NXP S32K144 microcontroller, and what is the storage capacity of their internal TxFIFO and RxFIFO buffers?
A. 1 instance (`LPSPI0`); 8 words for TX and RX FIFOs
B. 2 instances (`LPSPI0`, `LPSPI1`); 2 words for TX and RX FIFOs
C. 3 instances (`LPSPI0`, `LPSPI1`, `LPSPI2`); 4 words (`4 × 32-bit`) each for TX and RX FIFOs
D. 4 instances (`LPSPI0` to `LPSPI3`); 16 words for TX and RX FIFOs

> **Đáp án đúng:** **C**
> **Giải thích:** S32K144 tích hợp 3 instance LPSPI (`LPSPI0`–`LPSPI2`), mỗi instance có TxFIFO 4 words và RxFIFO 4 words.

**Question 3:** What is the maximum data word size per frame supported by the LPSPI module in the S32K144 MCU?
A. 8 bits
B. 16 bits
C. 32 bits
D. 64 bits

> **Đáp án đúng:** **C**
> **Giải thích:** Phân hệ LPSPI trên S32K144 hỗ trợ cấu hình độ dài từ dữ liệu tối đa **32 bits** mỗi khung truyền.

**Question 4:** How does the Receive Data Match Logic in the S32K144 LPSPI module assist in automotive low-power applications?
A. It automatically increases the `SCK` frequency when errors occur
B. It monitors incoming data against a predefined pattern to trigger a CPU wakeup event from sleep mode
C. It shifts data from MSB-first to LSB-first dynamically
D. It eliminates the need for Chip Select (`PCS`) lines

> **Đáp án đúng:** **B**
> **Giải thích:** Receive Data Match Logic giám sát dữ liệu nhận được so với mẫu định sẵn (header/sync byte) và phát sự kiện đánh thức MCU khi khớp.

**Question 5:** What is the role of the **Host Request** feature in S32K144 LPSPI Master mode?
A. It allows an external hardware signal (e.g., sensor or DMA) to trigger an SPI transfer without manual CPU intervention
B. It forces all four `PCS0`–`PCS3` lines to be asserted LOW simultaneously
C. It converts SPI into an asynchronous UART interface
D. It disables the internal 4-word TxFIFO buffer

> **Đáp án đúng:** **A**
> **Giải thích:** Tính năng Host Request (chỉ có ở Master mode) cho phép tín hiệu phần cứng bên ngoài kích hoạt trực tiếp phiên truyền SPI của Master mà không cần CPU can thiệp thủ công.
