# Chương 8: Inter-Integrated Circuit — I²C / LPI2C Peripheral (EBS311)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `1_EBS311_C8_Inter-Integrated Circuit (I²C) Peripheral in S32K144 MCU.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 8 trình bày chuẩn giao tiếp nối tiếp đồng bộ 2 dây **I²C** (*Philips/NXP*) và phân hệ **LPI2C** trên **S32K144**: kiến trúc **Master–Slave** bán song công (`SDA/SCL`), điều kiện **START/STOP/Repeated START**, bit `R/W` & `ACK/NACK`, **Clock Stretching**, **Multi-Master Arbitration**, tính năng **Low-Power (STOP mode)** & **4-Wire I²C** của LPI2C cùng quy trình cấu hình thanh ghi Master/Slave.

---

## 2. Kiến thức cốt lõi chi tiết

### 8.1 Chuẩn Giao thức I²C
- **2 dây bán song công (*Half-duplex*):** `SDA` (dữ liệu 2 chiều) và `SCL` (xung clock do Master tạo). Tốc độ: *Standard* ($100\text{ kbps}$), *Fast* ($400\text{ kbps}$), *Fast-mode Plus* ($3.4\text{ Mbps}$), *Ultra-Fast* ($5\text{ Mbps}$).
- **Trình tự khung truyền:** `[START] → [7-bit Addr] → [R/W] → [ACK/NACK] → [8-bit Data MSB first] → [ACK/NACK] → [STOP / Repeated START (Sr)]`
  - **START:** `SDA` chuyển **`HIGH → LOW`** trong khi **`SCL = HIGH`**.
  - **STOP:** `SDA` chuyển **`LOW → HIGH`** trong khi **`SCL = HIGH`**.
  - **Bit `R/W`:** **`0` = Write** (Master ghi sang Slave), **`1` = Read** (Master đọc từ Slave).
  - **ACK / NACK:** `SDA = LOW` (**ACK** — nhận thành công); `SDA = HIGH` (**NACK** — lỗi/dừng).
  - **Repeated START (`Sr`):** Chuyển hướng Ghi $\leftrightarrow$ Đọc trong cùng phiên mà không phát `STOP`, giữ quyền kiểm soát bus.
  - **Clock Stretching:** Slave chậm kéo `SCL = LOW` để tạm dừng Master.
  - **Multi-Master Arbitration:** Master phát `HIGH` nhưng đọc thấy `LOW` trên `SDA` $\rightarrow$ mất phân xử (*Arbitration Lost*), tự rút khỏi bus.

### 8.2 Module LPI2C trên NXP S32K144
- Hỗ trợ cả **Master & Slave** (chỉ được đổi vai trò **sau khi đã phát `STOP`**); hoạt động được trong **STOP mode** nếu giữ nguồn clock; hỗ trợ **4-Wire I²C** (tách riêng cặp Input/Output cho `SDA` và `SCL` tăng chống nhiễu ô tô).
- **Thanh ghi Master:** `MCR` (`MEN=1` bật Master, `RST`, `DOZEN`), `MSR` (`BBF, MBF, ALF, NDF, SDF, RDF, TDF` — **W1C**), `MIER`, `MCFGR0–3`, `MCCR0` (`CLKHI/CLKLO` chỉnh Baud Rate), **`MTDR`** (chứa **cả mã lệnh `CMD` + dữ liệu `DATA`**), `MRDR`.
- **Thanh ghi Slave:** `SCR` (`SEN=1` bật Slave), `SSR` (**W1C**), `SIER`, `SCFGR1` (7/10-bit), **`SAMR`** (`ADDR0/ADDR1` địa chỉ Slave).
- **Quy trình Master:** `MCFGR1/MCCR0 (Baud)` $\rightarrow$ `MCR[MEN]=1` $\rightarrow$ `NVIC + MIER` $\rightarrow$ ghi `CMD + DATA` vào `MTDR` (gửi Address trước, Data sau).
- **Quy trình Slave:** `SCFGR1 (7/10-bit)` $\rightarrow$ `SAMR (Slave Addr)` $\rightarrow$ `SIER` $\rightarrow$ viết ISR kiểm tra/xóa `SSR` $\rightarrow$ `SCR[SEN]=1`.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **START / STOP Condition** | Điều kiện Bắt đầu / Kết thúc | `SDA` xuống (`START`) hoặc lên (`STOP`) khi **`SCL = HIGH`**. |
| **Repeated START (`Sr`)** | Bắt đầu lặp lại | Đổi chiều Ghi/Đọc không nhả bus (không phát `STOP`). |
| **Clock Stretching** | Kéo dài xung clock | Slave kéo `SCL = LOW` tạm dừng Master khi chưa sẵn sàng. |
| **Arbitration Lost (`ALF`)** | Mất quyền phân xử bus | Master phát `HIGH` nhưng đọc thấy `LOW` trên `SDA`. |
| **`MTDR` (`CMD + DATA`)** | Thanh ghi truyền Master | Nạp đồng thời mã lệnh điều khiển (`START/STOP/TX`) và dữ liệu. |
| **4-Wire I²C** | Cấu hình I²C 4 dây | Tách riêng chân In/Out cho `SDA` và `SCL` tăng độ toàn vẹn tín hiệu. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Điều kiện `SCL` cho START/STOP:** Chỉ hợp lệ khi **`SCL = HIGH`** (thay đổi `SDA` lúc `SCL = LOW` là truyền bit bình thường).
2. **Ý nghĩa bit `R/W`:** **`0` = Write**, **`1` = Read** (rất hay bị nhớ ngược!).
3. **Ghi vào `MTDR` của LPI2C Master:** Phải nạp **cả trường `CMD` lẫn `DATA`**, không chỉ ghi 8-bit dữ liệu thuần.
4. **Xóa cờ trạng thái `MSR/SSR`:** Cơ chế **W1C** — phải **ghi bit `1`**.
5. **Chuyển vai trò Master $\leftrightarrow$ Slave trên LPI2C:** Chỉ được phép **sau khi tín hiệu `STOP` đã truyền hoàn tất**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS311

**Question 1:** Which signal transition correctly defines an I²C START condition?  
- A. `SDA LOW→HIGH` while `SCL LOW`  
- B. `SDA HIGH→LOW` while `SCL HIGH`  
- C. `SCL HIGH→LOW` while `SDA HIGH`  
- D. `SDA LOW→HIGH` while `SCL HIGH`  
> **Đáp án:** **B** — `SDA` chuyển `HIGH → LOW` khi `SCL = HIGH`.

**Question 2:** In the I²C address frame, what does a Read/Write (`R/W`) bit value of `0` indicate?  
- A. Master reads from Slave | B. Slave sends ACK | C. Master intends to WRITE data to Slave | D. Bus enters Idle  
> **Đáp án:** **C** — `R/W = 0` là Write; `1` là Read.

**Question 3:** Which mechanism allows a slower I²C Slave to temporarily pause the Master by holding `SCL` LOW?  
- A. Multi-Master Arbitration | B. Clock Stretching | C. Repeated START | D. Auto-STOP  
> **Đáp án:** **B** — *Clock Stretching* cho phép Slave kéo `SCL` xuống LOW.

**Question 4:** On S32K144, which bit in `MCR` enables the LPI2C Master logic?  
- A. `SEN` | B. `RST` | C. `DOZEN` | D. `MEN`  
> **Đáp án:** **D** — `MEN` (*Master Enable*) trong `MCR` (`SEN` thuộc `SCR` của Slave).

**Question 5:** What LPI2C feature on S32K144 improves noise immunity by splitting `SDA` and `SCL` into separate input/output pairs?  
- A. 10-bit Addressing | B. 4-Wire I²C Bus Configuration | C. Fast-Mode Plus | D. Repeated START  
> **Đáp án:** **B** — Cấu hình *4-Wire I²C Bus*.
