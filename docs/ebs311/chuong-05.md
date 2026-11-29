# Chương 5: Exception and Interrupt Handling Mechanism (EBS311)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.6 / 10`)  
> **Nguồn NotebookLM:** `1_EBS311_C5_Exception and Interrupt Handling Mechanism in S32K144 MCU.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 5 phân tích cơ chế xử lý ngoại lệ và ngắt trên **S32K144 (Cortex-M4)**: **Polling vs. Interrupt**, bản chất **Multithreading** trên đơn nhân, **Race Condition & `volatile`**, phân loại **System Exceptions (1–15) vs. External IRQs (0–239)**, dịch chuyển Bảng vectơ ngắt (**`SCB->VTOR`**), tập thanh ghi **NVIC (`ISER/ICER/ISPR/ICPR/IPR`)**, chuỗi **Stacking/Unstacking** và 3 cơ chế tối ưu độ trễ (**Tail Chaining, Late Arrival, Pop Preemption**).

---

## 2. Kiến thức cốt lõi chi tiết

### 5.1–5.4 Polling vs. Interrupt, Multithreading & Race Condition
- **Polling:** Blocking, 100% CPU load, tốn năng lượng. **Interrupt:** Non-blocking, phản hồi xác định (*deterministic*), cho phép CPU ngủ.
- **Đa luồng đơn nhân:** Phân chia thời gian (*time-sliced interleaving*); mỗi ISR đóng vai trò như một **Hardware-triggered thread** (nên viết *Non-blocking ISR* cực ngắn).
- **Private vs. Shared Resources:** *Private* (`R0–R12, SP, PC, Stack riêng`); *Shared* (`.text, .data, .bss, Heap, Ngoại vi`).
- **Race Condition & `volatile`:** `volatile` buộc compiler luôn đọc/ghi trực tiếp RAM (tránh cache cũ trong thanh ghi), **NHƯNG KHÔNG đảm bảo tính nguyên tử (*atomic*)** cho phép toán Read-Modify-Write như `counter++` (cần khóa ngắt tạm thời hoặc atomic).

### 5.5–5.7 NVIC, SCB & Vector Table Relocation (`SCB->VTOR`)
- **System Exceptions (1–15):** `Reset (-3)`, `NMI (-2)`, `HardFault (-1)` (ưu tiên cố định cao nhất); `MemManage, BusFault, UsageFault, SVC, PendSV, SysTick` (lập trình được).
- **External IRQs (`0–239`):** Trên **S32K144**, mỗi trường `IPR` chỉ triển khai **4 bit cao (MSB)** $\Rightarrow$ **$2^4 = 16$ mức ưu tiên lập trình được (`0–15`, số nhỏ ưu tiên cao)**.
- **Thanh ghi NVIC (trong SCS `0xE000E000–0xE000EFFF`):** `ISER/ICER` (bật/tắt), `ISPR/ICPR` (đặt/xóa Pending — **đều dùng Write-1-to-Set/Clear!**), `IPR` (ưu tiên).
- **Vector Table Relocation (`SCB->VTOR`):** Dịch bảng vectơ từ `0x0000_0000` sang vùng Application (Bootloader) hoặc sang RAM; địa chỉ phải căn chỉnh bội số 128/256 bytes và kèm barrier `__DSB(); __ISB();`.
- **Exception Entry / Return:** *Entry* tự động **Stacking 8 thanh ghi (`R0–R3, R12, LR, PC, xPSR`)** + *Vector Fetch*; *Return* dùng mã **`EXC_RETURN`** trong `LR` để kích hoạt **Unstacking**.

### 5.8 Ba cơ chế tối ưu hóa độ trễ ngắt của Cortex-M4
1. **Tail Chaining:** Cuối ISR 1 có ngắt 2 đang chờ $\rightarrow$ bỏ qua *Unstacking + Stacking* nhảy thẳng sang ISR 2.
2. **Late Arrival:** Ngắt ưu tiên cao đến giữa pha *Stacking* của ngắt thấp $\rightarrow$ tái sử dụng khung Stack dở dang để chạy ngắt cao trước.
3. **Pop Preemption:** Ngắt ưu tiên cao đến giữa pha *Unstacking* $\rightarrow$ hủy Unstacking nhảy ngay sang ISR mới.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **`SCB->VTOR`** | Thanh ghi dịch Bảng vectơ | Đổi địa chỉ gốc Vector Table (cho Bootloader / chạy trên RAM). |
| **Stacking / Unstacking** | Lưu / Khôi phục ngữ cảnh | Tự động đẩy/rút 8 thanh ghi (`R0–R3, R12, LR, PC, xPSR`) vào Stack. |
| **`EXC_RETURN`** | Mã thoát ngoại lệ | Giá trị đặc biệt trong `LR` kích hoạt Unstacking khi thoát ISR. |
| **Tail Chaining / Late Arrival / Pop Preemption** | 3 cơ chế giảm độ trễ ngắt | Tối ưu phần cứng NVIC ở cuối ISR / lúc Stacking / lúc Unstacking. |
| **Race Condition** | Điều kiện tranh chấp | Sai lệch dữ liệu khi `main()` và ISR cùng sửa biến chung không đồng bộ. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **`volatile` có chống được Race Condition cho `counter++` không?** **KHÔNG** — `volatile` không làm `counter++` (3 lệnh Read-Modify-Write) trở nên nguyên tử; phải khóa ngắt tạm thời.
2. **Số Priority NVIC:** Số **càng NHỎ ưu tiên càng CAO** (`Reset -3 > NMI -2 > HardFault -1 > 0 > 1 > ... > 15`).
3. **Xóa Pending bằng `NVIC->ICPR`:** Phải **ghi bit `1`** (`NVIC->ICPR[x] = (1 << bit)`), không dùng `&= ~`.
4. **Số mức ưu tiên NVIC trên S32K144:** Chỉ triển khai **4 bit MSB** $\Rightarrow$ **16 mức (`0–15`)**, không phải 256 mức.
5. **Tail Chaining vs. Late Arrival:** *Tail Chaining* ở **cuối ISR**; *Late Arrival* ở **đầu pha Stacking**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS311

**Question 1:** What hardware actions automatically take place during the Exception Entry Sequence on Cortex-M4?  
- A. Disable interrupts & clear `.bss`  
- B. Automatically push `R0–R3, R12, LR, PC, xPSR` onto the stack (Stacking) and fetch ISR address from Vector Table  
- C. Reload `VTOR` and reset MSP  
- D. Execute `WFI`  
> **Đáp án:** **B** — Phần cứng tự Stacking 8 thanh ghi và lấy địa chỉ ISR từ Vector Table.

**Question 2:** Why is `volatile` essential for a global flag updated inside an ISR and read in `main()`?  
- A. Guarantees atomic math | B. Moves variable to SCS | C. Forces compiler to read directly from memory every access instead of stale cached register | D. Raises NVIC priority  
> **Đáp án:** **C** — Buộc compiler luôn đọc giá trị mới nhất từ RAM.

**Question 3:** Which optimization occurs when a higher-priority interrupt arrives during the Stacking phase of a lower-priority interrupt?  
- A. Tail Chaining | B. Late Arrival | C. Pop Preemption | D. Vector Relocation  
> **Đáp án:** **B** — *Late Arrival* tái sử dụng pha Stacking đang dở để chạy ngắt ưu tiên cao trước.

**Question 4:** How many priority bits are physically implemented in NVIC `IPR` on S32K144, and how many levels does this provide?  
- A. 8 bits → 256 | B. 2 bits → 4 | C. 4 bits → 16 | D. 1 bit → 2  
> **Đáp án:** **C** — S32K144 dùng 4 bit cao $\Rightarrow 2^4 = 16$ mức ưu tiên.

**Question 5:** Which SCB register must be written to relocate the Vector Table for a Bootloader?  
- A. `SCB->ICSR` | B. `SCB->VTOR` | C. `NVIC->ISER` | D. `NVIC->ISPR`  
> **Đáp án:** **B** — `SCB->VTOR` (*Vector Table Offset Register*).
