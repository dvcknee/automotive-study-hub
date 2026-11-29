# Chương 11: Controller Area Network (`CAN` / `FlexCAN`) trên S32K144 (`EBS311`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ kiến trúc `FlexCAN` trên S32K144 (`FlexCAN0/1/2`, địa chỉ Embedded RAM offset `0x80`, cấu trúc 16-byte Message Buffer, Mailbox vs Rx FIFO `MB0–MB5`/`MB6–MB7`/`MB8–MB31`, công thức Bit Timing, phân xử Dominant `0` / Recessive `1`, CAN FD 64-byte, PNM, TDC, ASD).

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 11 trình bày toàn diện về mạng **CAN (Controller Area Network)** — "xương sống" truyền thông thời gian thực trong điện tử ô tô — và phân hệ phần cứng **FlexCAN** trên vi điều khiển **NXP S32K144**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Giải thích vai trò của mạng CAN, bộ điều khiển phần cứng CAN Controller và xu hướng tiến hóa kiến trúc mạng ô tô (`Flat` $\rightarrow$ `Domain` $\rightarrow$ `Zone`).
- **CLO 2:** Phân tích 4 khối kiến trúc nội bộ của FlexCAN (**Peripheral Bus Interface**, **CHI**, **Embedded RAM**, **Protocol Engine**) và sự khác biệt giữa 3 instance `FlexCAN0`, `FlexCAN1`, `FlexCAN2` trên S32K144.
- **CLO 3:** Làm chủ cấu trúc bộ đệm thông điệp (**Message Buffer — MB**), cơ chế **Mailbox** thủ công và hàng đợi tự động **Rx FIFO**.
- **CLO 4:** Tính toán **Bit Timing / Baud Rate**, phân tích cơ chế phân xử **Bit-wise Arbitration**, so sánh **Polling / Interrupt / DMA**, và các tính năng nâng cao (**CAN FD**, **PNM**, **Timestamping**, **TDC**, **ASD**).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Tổng quan FlexCAN & 3 Instance trên S32K144
- **Tiến hóa mạng ô tô:** `Flat / Hierarchical` (ECU đơn lẻ) $\rightarrow$ `Domain Controllers` $\rightarrow$ `Zonal Gateways & Central Brain` (SDV). CAN/CAN FD vẫn giữ vai trò cốt lõi cho điều khiển thời gian thực và an toàn.
- **So sánh 3 instance FlexCAN trên S32K144:**

| Instance | Base Address | Embedded RAM Start (`+0x80`) | Dung lượng RAM / Số MB (8B) | ISO CAN FD (64B) & PNET |
| :--- | :--- | :--- | :--- | :--- |
| **`FlexCAN0`** | `0x4002_4000` | **`0x4002_4080`** | `512 bytes` (**32 MBs**) | **Có hỗ trợ** (+ External Time Tick) |
| **`FlexCAN1`** | `0x4002_5000` | **`0x4002_5080`** | `256 bytes` (**16 MBs**) | Không (chỉ CAN 2.0B) |
| **`FlexCAN2`** | `0x4002_B000` | **`0x4002_B080`** | `256 bytes` (**16 MBs**) | Không (chỉ CAN 2.0B) |

- **Pin Multiplexing:** Ví dụ `FlexCAN0` định tuyến ra `PTE5 (CAN0_TX)` và `PTE4 (CAN0_RX)` qua thanh ghi `PORTE->PCR[5]` / `PORTE->PCR[4]`.

### 2.2. Kiến trúc 4 khối của FlexCAN
```text
┌──────────────────────────────────────────────────────────┐
│  Peripheral Bus Interface (Bus MCU, Clocks, IRQ, DMA)    │
└────────────────────────────┬─────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────┐
│  Controller Host Interface (CHI): Tx Arbitration &       │
│                                   Rx Matching            │
└──────────────┬───────────────────────────┬───────────────┘
               ▼                           ▼
┌───────────────────────────┐  ┌───────────────────────────┐
│  Embedded RAM (MB Space)  │  │  Protocol Engine          │
│  (ID, Control, Data)      │  │  (Bit timing, CRC, ACK,   │
└───────────────────────────┘  │   Error) -> CAN_TX/RX     │
                               └───────────────────────────┘
```

### 2.3. Cấu trúc Message Buffer (16 Bytes) & Mailbox vs Rx FIFO
- **Cấu trúc 1 MB chuẩn (8-byte payload = 16 bytes = 4 words 32-bit):**
  - **Word 0 (`+0x0`):** `CODE`, `SRR`, `IDE`, `RTR`, `DLC`, `TIME STAMP`, `EDL`, `BRS`, `ESI` (Control & Status).
  - **Word 1 (`+0x4`):** `PRIO`, `ID` (11-bit Standard hoặc 29-bit Extended).
  - **Word 2 (`+0x8`):** `Data Byte 0..3`.
  - **Word 3 (`+0xC`):** `Data Byte 4..7`.
- **Ảnh hưởng của Payload CAN FD lên số lượng MB khả dụng (`FlexCAN0`):**
  - `8 bytes` $\rightarrow$ `16 bytes/MB` (**32 MBs**)
  - `16 bytes` $\rightarrow$ `24 bytes/MB` (**21 MBs**)
  - `32 bytes` $\rightarrow$ `40 bytes/MB` (**11 MBs**)
  - `64 bytes` $\rightarrow$ `72 bytes/MB` (**7 MBs**)
- **Mailbox (thủ công):** CPU cấu hình từng MB; sau khi gửi/nhận xong, phần cứng bật cờ `IFLAG1[n] = 1` (xóa bằng cơ chế **W1C — Write 1 to Clear**).
- **Rx FIFO (`enableRxFifo = true`):**
  - **`MB0–MB5`:** Hàng đợi nhận tự động Rx FIFO.
  - **`MB6–MB7`:** Bảng lọc ID (*Message ID Filter Table*).
  - **`MB8–MB31`:** Vẫn dùng làm Mailbox truyền/nhận thủ công.
  - *Ví dụ thực tế:* Nhận 7 CAN ID cảm biến liên tục (`0x100–0x106`) qua Rx FIFO + 3 CAN ID chẩn đoán (`0x300–0x302`) qua `MB8`, `MB9`, `MB10`.

### 2.4. Bit Timing, Phân xử Arbitration & Polling/Interrupt/DMA
- **Bit Timing & Công thức Baud Rate:**
  $$\text{Nominal Bit Time} = \text{Sync\_Seg} + \text{Prop\_Seg} + \text{Phase\_Seg1} + \text{Phase\_Seg2}$$
  $$f_{\text{CAN}} = \frac{f_{\text{FlexCAN\_clk}}}{\text{Prescaler} \times (\text{Sync\_Seg} + \text{Prop\_Seg} + \text{Phase\_Seg1} + \text{Phase\_Seg2})}$$
  *(Tốc độ chuẩn: `125 kbps`, `250 kbps`, `500 kbps`, `1 Mbps`).*
- **Bit-wise Arbitration (NRZ + Bit Stuffing):**
  - **Dominant (`0`)** luôn lấn áp **Recessive (`1`)** trên bus vật lý.
  - Thông điệp có **ID nhị phân nhỏ hơn** có ưu tiên cao hơn và thắng phân xử. Ví dụ: Node A (`0x100`) vs Node B (`0x300`) $\rightarrow$ tại bit thứ 2, Node A phát `0`, Node B phát `1` $\rightarrow$ Node A thắng, Node B báo Arbitration Lost và chờ phát lại.
- **Polling vs Interrupt vs DMA:**
  - **Polling:** Kiểm tra vòng lặp cờ `IFLAG1` — đơn giản nhưng chiếm 100% CPU.
  - **Interrupt:** Kích hoạt ISR khi `IFLAG1` lên `1` — phản hồi tức thời, tiết kiệm CPU.
  - **DMA:** Tự động chuyển dữ liệu từ MB RAM sang RAM hệ thống — không tốn tải CPU, băng thông tối đa.

### 2.5. Tính năng nâng cao của FlexCAN
- **5 Chế độ vận hành:** `Normal`, `Loop-Back` (tự kiểm thử nội bộ Tx $\rightarrow$ Rx), `Listen-Only` (phân tích bus thụ động, không phát ACK), `Freeze` (cấu hình bit-timing/filter), `Disable`.
- **Pretended Networking Mode (PNM):** Cho phép `FlexCAN0` tự lọc CAN ID/payload trên bus khi CPU ngủ sâu (Deep Sleep) và chỉ đánh thức CPU khi khớp đúng khung mục tiêu (ví dụ mở khóa `0x401` từ BCM).
- **CAN FD (Flexible Data Rate):** Payload lên tới **64 bytes**; 2 tốc độ: Arbitration phase $\le 1\text{ Mbps}$, Data phase lên tới **`8 Mbps`**. *(Lưu ý: **Rx FIFO bị vô hiệu hóa** khi chạy CAN FD).*
- **Timestamping:** Gắn nhãn thời gian 16-bit vào Word 0 của mỗi MB.
- **Transceiver Delay Compensation (TDC):** Bù độ trễ lan truyền TX–RX của transceiver ở tốc độ CAN FD cao (`> 2 Mbps`).
- **Tx Arbitration Start Delay (ASD):** Chèn khoảng hoãn lập trình trước khi MB tham gia phân xử để tránh tắc nghẽn khi nhiều MB cùng phát.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **FlexCAN** | Ngoại vi điều khiển CAN phần cứng trên NXP S32K144 / S32K3xx |
| **CHI (Controller Host Interface)** | Khối quản lý Tx Arbitration và Rx Matching giữa CPU và Protocol Engine |
| **Message Buffer (MB)** | Vùng nhớ Embedded RAM (16 bytes cho CAN 2.0B) lưu Control, ID và Data |
| **Rx FIFO** | Hàng đợi nhận tự động dùng `MB0–MB5` và bảng lọc `MB6–MB7` |
| **Dominant (`0`) / Recessive (`1`)** | Mức logic bus CAN; bit `0` luôn ghi đè bit `1` khi phân xử |
| **Bit-wise Arbitration** | Cơ chế phân xử không phá hủy theo từng bit ID; ID nhỏ hơn thắng bus |
| **CAN FD** | Chuẩn CAN mở rộng tải tối đa 64 bytes và tốc độ pha dữ liệu tới 8 Mbps |
| **PNM (Pretended Networking)** | Chế độ tự lọc khung CAN đánh thức CPU từ chế độ ngủ sâu |
| **TDC / ASD** | Bù độ trễ bộ thu phát ở tốc độ cao / Độ trễ khởi đầu phân xử truyền |
| **W1C (Write 1 to Clear)** | Ghi bit `1` vào cờ `IFLAG1[n]` để xóa trạng thái ngắt |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm độ ưu tiên CAN ID:** ID có giá trị số **NHỎ hơn** có ưu tiên **CAO hơn** vì bit `0` là Dominant (lấn áp bit `1` Recessive).
2. **Quên offset `0x80` của Embedded RAM:** Base của `FlexCAN0` là `0x4002_4000`, nhưng Embedded RAM (MB space) bắt đầu tại **`0x4002_4080`**.
3. **Nghĩ bật Rx FIFO sẽ chiếm hết 32 MBs:** Khi `enableRxFifo = true`, chỉ `MB0–MB5` làm FIFO và `MB6–MB7` làm Filter Table; `MB8–MB31` vẫn dùng làm Mailbox bình thường.
4. **Nhầm khả năng CAN FD giữa 3 instance trên S32K144:** Chỉ có **`FlexCAN0`** (32 MBs) hỗ trợ ISO CAN FD và PNET; `FlexCAN1` và `FlexCAN2` (16 MBs) chỉ hỗ trợ CAN 2.0B.
5. **Cố dùng Rx FIFO cùng với CAN FD:** Phần cứng FlexCAN **vô hiệu hóa hoàn toàn Rx FIFO** ở chế độ CAN FD — bắt buộc dùng Mailbox.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `EBS311`

**Question 1:** In the CAN protocol bit-wise arbitration process, which message wins bus access when two nodes transmit simultaneously?
A. The message with the higher numerical ID because logic `'1'` is dominant
B. The message with the lower numerical ID because logic `'0'` (dominant) overwrites logic `'1'` (recessive)
C. The message with the largest DLC
D. The message transmitted by `FlexCAN2`

> **Đáp án đúng:** **B**
> **Giải thích:** Bit `0` (Dominant) lấn áp bit `1` (Recessive), nên thông điệp có ID số nhỏ hơn thắng phân xử bus.

**Question 2:** On the NXP S32K144 MCU, what is the exact starting memory address of the Embedded RAM allocated for `FlexCAN0` Message Buffers?
A. `0x4002_4000`
B. `0x4002_4080`
C. `0x4002_5080`
D. `0x4002_B080`

> **Đáp án đúng:** **B**
> **Giải thích:** Embedded RAM của FlexCAN bắt đầu tại offset `+0x80` từ Base Address `0x4002_4000` $\rightarrow$ `0x4002_4080`.

**Question 3:** When Rx FIFO mode is enabled (`enableRxFifo = true`) on `FlexCAN0`, which Message Buffers are reserved by hardware for the FIFO queue and ID Filter Table?
A. `MB0–MB31` for FIFO
B. `MB0–MB5` for FIFO queue, and `MB6–MB7` for ID Filter Table
C. `MB8–MB15` for FIFO queue, and `MB0–MB1` for Filter Table
D. `MB24–MB31` for FIFO queue, and `MB22–MB23` for Filter Table

> **Đáp án đúng:** **B**
> **Giải thích:** Phần cứng dành `MB0–MB5` cho hàng đợi Rx FIFO và `MB6–MB7` cho bảng lọc ID; `MB8–MB31` còn lại dùng làm Mailbox.

**Question 4:** Which advanced feature allows S32K144 FlexCAN to monitor the CAN bus and wake up the MCU from deep sleep only when a specific CAN ID pattern arrives?
A. Transceiver Delay Compensation (`TDC`)
B. Pretended Networking Mode (`PNM`)
C. Tx Arbitration Start Delay (`ASD`)
D. Listen-Only Operating Mode

> **Đáp án đúng:** **B**
> **Giải thích:** Pretended Networking Mode (`PNM`) lọc khung CAN ngay khi CPU ngủ sâu và chỉ đánh thức khi khớp mẫu ID/dữ liệu.

**Question 5:** Which FlexCAN instances on the S32K144 MCU support ISO CAN FD with up to 64 bytes of payload?
A. `FlexCAN0`, `FlexCAN1`, and `FlexCAN2`
B. `FlexCAN1` and `FlexCAN2` only
C. `FlexCAN0` only
D. None of the FlexCAN instances support CAN FD

> **Đáp án đúng:** **C**
> **Giải thích:** Trên S32K144, duy nhất `FlexCAN0` (32 MBs) hỗ trợ ISO CAN FD và PNET; `FlexCAN1/2` chỉ hỗ trợ CAN 2.0B (16 MBs).
