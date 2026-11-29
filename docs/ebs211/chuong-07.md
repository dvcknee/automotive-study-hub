# Chương 7: Interrupt Handling & NVIC Configuration (EBS211)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Chapter 7_Interrupt Handling and NVIC Configuration on the S32K144.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 7 phân tích hệ thống ngắt trên **NXP S32K144**: **NVIC** (106 vectơ ngắt = 16 ngoại lệ hệ thống + 90 IRQ ngoại vi, 16 mức ưu tiên `0–15`), **Vector Table** (`0x00000000` Flash $\rightarrow$ tái định vị qua `VTOR` sang SRAM `0x20000000`), 3 nhóm ngắt (`GPIO, FTM, LPIT`), **Preemption / Tail-Chaining / Late Arrival**, đo và tối ưu **Interrupt Latency** (`0.11 µs @ 112 MHz`), và kỷ luật ISR theo chuẩn **ISO 26262**.

---

## 2. Kiến thức cốt lõi chi tiết

### 7.1–7.2 Kiến trúc NVIC, Vector Table & Phân cấp ưu tiên
- **106 vectơ ngắt:** 16 System Exceptions + 90 Peripheral IRQs (`IRQ0 – IRQ89`).
- **Vector Table:** Mặc định ở `0x00000000` (Flash); có thể tái định vị sang SRAM (`0x20000000`) qua thanh ghi **`VTOR`** (`0xE000ED08`) cho Bootloader/cập nhật động.
- **16 mức ưu tiên (`0–15`):** Dùng 4 bit cao; **số nhỏ hơn = ưu tiên cao hơn** (`0` cao nhất). API CMSIS: `NVIC_SetPriority(IRQn, level)` và `NVIC_EnableIRQ(IRQn)`.
- **Ví dụ ECU Phanh ABS:** `PORTC_IRQn` (cảm biến tốc độ bánh xe — **Priority 1**) > `FTM0_Chnl_0_1_IRQn` (PWM phanh — **Priority 3**) > `LPIT0_Chnl0_IRQn` (chẩn đoán — **Priority 5**).

### 7.3–7.4 Ba nhóm ngắt & Cơ chế Ngắt lồng nhau (Nesting)
- **GPIO (`PORTx_PCRn[IRQC]` + W1C `PORTx_ISFR`)**, **FTM (`CHIE / TOIE`)**, **LPIT (`TIE` + W1C `LPIT_MSR[TIF]`, hoạt động trong VLPS ~30 µA)**.
- **Preemption:** Ngắt ưu tiên cao cắt ngang ngắt thấp; phần cứng tự **Auto Stacking** 8 thanh ghi (`R0–R3, R12, LR, PC, xPSR`) trong 8–12 chu kỳ.
- **Tail-Chaining:** Bỏ qua Unstack/Stack giữa 2 ngắt liên tiếp $\rightarrow$ **tiết kiệm ~12 chu kỳ ($0.15\ \mu\text{s}$ ở 80 MHz)**.
- **Late Arrival:** Ngắt ưu tiên cao đến giữa pha Stacking ngắt thấp sẽ chiếm quyền phục vụ ngay (độ trễ $< 1\ \mu\text{s}$).

### 7.5–7.6 Độ trễ Ngắt (Latency) & Kỹ thuật Tối ưu ISR
- **Độ trễ chuẩn:** 12 chu kỳ ($0.15\ \mu\text{s}$ @ 80 MHz; **$0.11\ \mu\text{s}$ @ 112 MHz HSRUN** trên SRAM zero-wait state).
- **4 kỹ thuật tối ưu ISR:** (1) Giữ ISR cực ngắn **$< 0.5\ \mu\text{s}$** (chỉ bật cờ, đẩy tính toán ra `main()`); (2) Khai báo **`volatile`** cho biến chia sẻ; (3) Đặt ISR trong **SRAM** (`.text.isr > SRAM`) triệt tiêu Flash wait states; (4) Gộp ngắt ưu tiên thấp (*Coalescing*).
- **ISO 26262:** Dùng **MPU** bảo vệ Stack chống tràn khi ngắt lồng và ghi log sự cố ngắt vào **FlexRAM**.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **NVIC (106 vectors)** | Bộ điều khiển ngắt lồng nhau | Quản lý 16 ngoại lệ hệ thống + 90 IRQ ngoại vi, 16 mức ưu tiên. |
| **VTOR** | Thanh ghi di lệch bảng vectơ | Dịch chuyển Vector Table từ Flash (`0x00000000`) sang SRAM (`0x20000000`). |
| **Tail-Chaining** | Nối chuỗi ngắt | Bỏ qua Pop/Push Stack trung gian, tiết kiệm ~12 chu kỳ ($0.15\ \mu\text{s}$). |
| **Late Arrival** | Ngắt đến muộn ưu tiên cao | Cướp quyền phục vụ ngay trong pha Stacking của ngắt thấp hơn. |
| **Interrupt Latency** | Độ trễ ngắt | Thời gian từ lúc xuất hiện ngắt đến câu lệnh đầu tiên của ISR. |
| **SRAM-Based ISR** | ISR đặt trên SRAM | `.text.isr > SRAM` loại bỏ Flash wait states. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Thứ tự ưu tiên NVIC:** **`0` là cao nhất**, `15` là thấp nhất (không phải 15 cao nhất).
2. **Xóa cờ ngắt `PORTx_ISFR` & `LPIT_MSR`:** Bắt buộc **ghi bit `1`** (W1C) để tránh lặp ngắt vô tận.
3. **Lợi ích Tail-Chaining:** Tiết kiệm chính xác **~12 chu kỳ ($0.15\ \mu\text{s}$ @ 80 MHz)** bằng cách bỏ qua Unstack/Restack trung gian.
4. **Quên `volatile` cho biến dùng chung ISR/Main:** Compiler giữ giá trị cũ trong thanh ghi làm `main()` không thấy cập nhật.
5. **Vị trí Vector Table:** Không cố định vĩnh viễn ở Flash — có thể tái định vị sang SRAM qua **`VTOR`**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS211

**Question 1:** How many total interrupt vectors (system exceptions + peripheral IRQs) are supported by the NVIC in S32K144?  
- A. 64 | B. 90 | C. 106 | D. 256  
> **Đáp án:** **C** — 106 vectơ (16 ngoại lệ hệ thống + 90 IRQ ngoại vi).

**Question 2:** In Cortex-M4 NVIC priority configuration, which priority value represents the HIGHEST precedence?  
- A. 15 | B. 8 | C. 1 | D. 0  
> **Đáp án:** **D** — Giá trị `0` là ưu tiên cao nhất.

**Question 3:** What is the primary performance advantage of NVIC Tail-Chaining for back-to-back interrupts?  
- A. Raises clock to 112 MHz  
- B. Bypasses context unstacking and restacking, saving ~12 clock cycles ($0.15\ \mu\text{s}$ at 80 MHz)  
- C. Moves Vector Table to SRAM  
- D. Clears peripheral flags automatically  
> **Đáp án:** **B** — Bỏ qua Unstacking/Restacking giúp tiết kiệm ~12 chu kỳ.

**Question 4:** Which register relocates the NVIC Vector Table from Flash (`0x00000000`) to SRAM (`0x20000000`)?  
- A. `SCB_AIRCR` | B. `VTOR` | C. `PORTx_ISFR` | D. `LPIT_MSR`  
> **Đáp án:** **B** — `VTOR` (*Vector Table Offset Register*).

**Question 5:** Why must variables shared between an ISR and `main()` be declared `volatile`?  
- A. Store in FlexRAM | B. Force compiler to read/write directly from SRAM, preventing improper optimization | C. Clear `ISFR` | D. Set priority to 0  
> **Đáp án:** **B** — Ép compiler luôn truy cập trực tiếp RAM.
