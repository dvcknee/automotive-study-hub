# Chương 8: Pin Configuration & Multiplexing on S32K144 (EBS211)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Chapter 8_Pin Configuration and Multiplexing on the S32K144.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 8 đi sâu vào **dồn kênh chân (Pin Multiplexing)** trên **NXP S32K144**: phân bổ chân theo vỏ đóng gói (`144-LQFP, 100-LQFP, 64-LQFP, 48-LQFP`), kiến trúc thanh ghi **PORT (`PCR`, `GPCLR/GPCHR`, `ISFR`, `DFER/DFCR/DFWR`)**, nguyên tắc giải quyết xung đột chân (**"Last Write Prevails"** & *Flexible Re-routing*), quy trình 4 bước cấu hình ngoại vi đồng bộ và **S32 Configuration Tool** theo chuẩn **ISO 26262**.

---

## 2. Kiến thức cốt lõi chi tiết

### 8.1 Pin Multiplexing & Số chân GPIO theo gói đóng gói
- Mỗi chân vật lý hỗ trợ tối đa **8 chức năng** qua trường **`PORTx_PCRn[MUX]` (Bits 10–8)**: `000` Disabled/Analog, **`001` GPIO**, `010–111` Alternate Functions (`FTM, CAN-FD, LPUART, LPSPI, I2C`).
- **Số chân GPIO khả dụng:** `144-LQFP` (128), `100-LQFP/MAPBGA` (89), `64-LQFP` (58), `48-LQFP` (43).

### 8.2 Thanh ghi `PORTx_PCRn` & Các thanh ghi hỗ trợ
- **`MUX` (10–8):** Chọn chức năng chân (VD trên `PTA0`: `001` GPIO, `010` FTM0_CH0, `011` CAN0_RX, `100` LPSPI0_SCK, `101` LPUART0_RX).
- **`PE` (1) & `PS` (0):** Bật điện trở kéo nội ($20 - 50\text{ k}\Omega$); trong môi trường ô tô nhiều nhiễu khuyến nghị thêm điện trở kéo ngoài $4.7\text{ k}\Omega$.
- **`DSE` (6):** `0` Low Drive (~5 mA), `1` High Drive (~20 mA). **`ODE` (5):** `1` Open-Drain (cho bus I2C).
- **`IRQC` (19–16):** Chọn điều kiện ngắt (`1001` Rising, `1010` Falling).
- **`LK` (15 — Lock Register):** Ghi **`LK = 1`** khóa cứng thanh ghi `PCR` đến khi Reset hệ thống, chống ghi đè vô tình theo **ISO 26262**.
- **Thanh ghi hỗ trợ:** `GPCLR/GPCHR` (ghi cấu hình hàng loạt nhiều chân 1 lệnh), `ISFR` (W1C), `DFER/DFCR/DFWR` (Digital Filter lọc nhiễu phần cứng).

### 8.3–8.5 Xung đột chân ("Last Write Prevails"), Quy trình cấu hình & S32 Config Tool
- **"Last Write Prevails":** Mỗi chân chỉ chạy 1 `MUX` tại 1 thời điểm — lần ghi sau cùng sẽ **ghi đè hoàn toàn** lần ghi trước!
- **Chiến lược giải quyết:** Ưu tiên gán chân cho ngoại vi an toàn/mạng (`CAN-FD, LIN`) trước $\rightarrow$ dùng *IO Signal Table* định tuyến lại (*Flexible Re-routing*) ngoại vi trùng sang chân thay thế (VD chuyển `LPUART0_TX` từ `PTE1` sang `PTD5` để nhường `PTE1` cho `FTM1_CH1`).
- **Chuỗi cấu hình đồng bộ 4 bước:** `1. Cấp xung PCC` $\rightarrow$ `2. Dồn kênh PORT MUX` $\rightarrow$ `3. Khởi tạo Module (FTM/GPIO)` $\rightarrow$ `4. Cấu hình Ngắt NVIC`.
- **S32 Configuration Tool:** Phát hiện xung đột chân tự động (cảnh báo đỏ), tiết kiệm tới 50% thời gian và sinh mã chuẩn **S32 RTD** — nhưng vẫn phải **review thủ công** cho hệ thống an toàn **ISO 26262** để loại bỏ *code overhead*.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Pin Multiplexing** | Dồn kênh chân | Cho phép 1 chân vật lý đảm nhiệm tối đa 8 chức năng qua `PCR.MUX`. |
| **Lock Register (`PCR.LK`)** | Bit khóa thanh ghi PCR | Ghi `LK=1` khóa cứng cấu hình chân đến khi Reset (ISO 26262). |
| **Last Write Prevails** | Quy tắc lần ghi sau thắng | Lần ghi `MUX` sau cùng ghi đè hoàn toàn chức năng cấu hình trước đó. |
| **GPCLR / GPCHR** | Thanh ghi cấu hình toàn cục | Cấu hình đồng thời nhiều chân trong cùng PORT bằng 1 lệnh. |
| **DFER / DFCR / DFWR** | Thanh ghi lọc nhiễu số | Bộ lọc số phần cứng triệt tiêu nhiễu chập chờn chân vào. |
| **S32 RTD** | Bộ driver thời gian thực S32 | Thư viện chuẩn do S32 Configuration Tool tự động sinh mã. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Quy tắc "Last Write Prevails":** Nếu 2 driver cùng cấu hình `MUX` trên 1 chân, driver khởi tạo **sau** sẽ âm thầm phá hỏng ngoại vi khởi tạo trước.
2. **Mở khóa `PCR.LK = 1` bằng phần mềm:** **KHÔNG THỂ** — một khi đã đặt `LK = 1`, chỉ có **Reset hệ thống** mới mở khóa lại được `PCR`.
3. **Thứ tự cấu hình ngoại vi:** Luôn bật xung **PCC** trước khi cấu hình **PORT MUX** và thanh ghi ngoại vi.
4. **Tin tưởng 100% mã tự sinh của S32 Config Tool cho ABS/Airbag:** **SAI** — chuẩn ISO 26262 bắt buộc review và tối ưu thủ công (*code overhead*).
5. **Chế độ Open-Drain (`ODE=1`) trên I2C:** Chân chỉ kéo xuống GND được, **bắt buộc có điện trở kéo lên ngoài** (điển hình $4.7\text{ k}\Omega$).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS211 (*[Mentor biên soạn từ nguồn Ch.8]*)

**Question 1:** When two firmware routines write different `MUX` values to the same `PORTx_PCRn` register during initialization, what hardware rule determines the active pin function?  
- A. Lowest MUX value wins | B. The last write prevails (overwrites previous MUX) | C. Both peripherals run simultaneously | D. Hardware triggers a HardFault  
> **Đáp án:** **B** — Quy tắc phần cứng *Last Write Prevails*: lần ghi sau cùng đè hoàn toàn lần ghi trước.

**Question 2:** Once the Lock bit (`PCR.LK = 1`) is set on a critical automotive pin register, how can the `PCR` configuration be unlocked?  
- A. Writing `0` to `LK` | B. Toggling `DSE` | C. Only by a system Reset | D. Clearing `ISFR`  
> **Đáp án:** **C** — `LK = 1` khóa cứng thanh ghi `PCR` cho đến khi Reset hệ thống.

**Question 3:** Which PORT registers allow firmware to configure multiple pins in a port simultaneously using a single write instruction?  
- A. `ISFR` | B. `GPCLR` / `GPCHR` | C. `DFER` | D. `PDDR`  
> **Đáp án:** **B** — *Global Pin Control Low/High Registers* (`GPCLR/GPCHR`).

**Question 4:** Which hardware feature in the PORT module filters out short electrical noise glitches on digital input pins?  
- A. `ODE` | B. Digital Filter registers (`DFER / DFCR / DFWR`) | C. `DSE` | D. `VTOR`  
> **Đáp án:** **B** — Bộ lọc số phần cứng `DFER/DFCR/DFWR`.

**Question 5:** When resolving a pin conflict on an S32K144 Powertrain ECU, which peripheral category should be assigned pins FIRST?  
- A. General status LEDs | B. Safety-critical & communication peripherals (CAN-FD, LIN, FTM) | C. Unused analog pins | D. Debug test points  
> **Đáp án:** **B** — Luôn ưu tiên phân bổ chân cho ngoại vi an toàn/mạng (`CAN-FD, LIN`) trước, rồi mới định tuyến lại GPIO.
