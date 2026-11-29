# ATS301 — Chương 5: Constructive Questions (CQ) & Exam Review (Mentor Audited)

> **Môn học:** ATS301 — AUTOSAR Design and Modeling  
> **Nguồn chuẩn:** `ATS301_Constructive Questions.pdf` (30 câu Constructive Questions across Parts 1–3, NotebookLM — Targeted Source `(1)`)  
> **Trạng thái:** ✅ Mentor Audited (đã chuẩn hóa thuật ngữ Preemptive/Non-Preemptive, kiểm chứng trọn bộ 30 câu CQ & 5 câu MCQ tổng hợp)

---

## PHẦN 1: TỔNG QUAN BỘ CÂU HỎI CONSTRUCTIVE QUESTIONS (ATS301)

Bộ câu hỏi **Constructive Questions (CQ)** của môn `ATS301` gồm **30 câu hỏi cốt lõi chia thành 3 nhóm** giúp hệ thống hóa bản chất kiến trúc Classic AUTOSAR cho thi cuối kỳ (FE), bảo vệ đồ án và phỏng vấn kỹ sư Automotive:
- **Part 1 — Overview (CQ1–CQ10):** Lý do ra đời AUTOSAR, Classic vs. Adaptive Platform, 3 lớp ASW/RTE/BSW, 4 phân lớp BSW, SWC, VFB, P-Port/R-Port, RTE glue layer, ARXML, Atomic vs. Composition SWC.
- **Part 2 — RTOS (CQ1–CQ10):** Basic vs. Extended Task, Waiting state, Full Preemptive vs. Non-Preemptive Scheduling, ISR CAT1 vs. CAT2, Event Synchronization, Priority Inversion & Priority Inheritance, Alarms, OS Hooks.
- **Part 3 — Diagnostics & NvM (CQ1–CQ10):** UDS Positive/Negative Response, DCM (DSL/DSD/DSP), 4 mã NRC phổ biến, NRC `0x78` Response Pending, DEM, DTC & Status Byte Bit 0, tương tác DEM–NvM, `ReadAll` vs. `WriteAll`.

---

## PHẦN 2: TỔNG HỢP CHI TIẾT 30 CÂU HỎI CQ & HƯỚNG DẪN TRẢ LỜI CHUẨN KỸ THUẬT

### Nhóm 1: Part 1 — Overview (AUTOSAR, VFB, Project Development)

- **CQ1: What is AUTOSAR and what is its main objective in the automotive industry?**
  - **Trả lời:** AUTOSAR (*Automotive Open System Architecture*) là chuẩn kiến trúc phần mềm mở toàn cầu do các hãng xe (OEM) và nhà cung cấp Tier-1 thành lập nhằm quản lý độ phức tạp của hệ thống E/E ô tô, nâng cao tính module hóa, khả năng tái sử dụng SWC qua nhiều dòng xe, giảm chi phí phát triển theo triết lý *"Cooperate on standards, compete on implementation"*.
- **CQ2: Distinguish the core characteristics between the Classic Platform (CP) and the Adaptive Platform (AP).**
  - **Trả lời:** **Classic Platform (CP)** dành cho ECU nhúng thời gian thực cứng (*Hard Real-Time*), chạy trực tiếp từ ROM/Flash trên OSEK/AUTOSAR OS, giao tiếp tín hiệu tĩnh (CAN/LIN), lập trình C. **Adaptive Platform (AP)** dành cho ECU hiệu năng cao (ADAS, xe tự lái), chạy POSIX OS (Linux/QNX), nạp ứng dụng động vào RAM, giao tiếp hướng dịch vụ (SOME/IP), lập trình C++14/17.
- **CQ3: Which layers are included in the highest-level AUTOSAR layered architecture?**
  - **Trả lời:** Gồm 3 lớp trừu tượng: **Application Software Layer (ASW)** (chứa các SWC), **Runtime Environment (RTE)** (lớp cầu nối sinh mã tự động), và **Basic Software (BSW)** (dịch vụ hệ thống, truyền thông, bộ nhớ và driver phần cứng).
- **CQ4: Into which sublayers is the Basic Software (BSW) divided?**
  - **Trả lời:** 4 phân lớp chính: **Services Layer** (OS, EcuM, BswM, NvM, COM, DEM, DCM), **ECU Abstraction Layer (EAL)** (IoHwAb, CanIf, LinIf), **Microcontroller Abstraction Layer (MCAL)** (Dio, Adc, Can, Fls), và **Complex Device Drivers (CDD)**.
- **CQ5: What is a Software Component (SWC)?**
  - **Trả lời:** SWC là đơn vị đóng gói logic ứng dụng độc lập, có thể tái sử dụng, chỉ tương tác với bên ngoài thông qua Port và Interface chuẩn hóa mà không phụ thuộc phần cứng vi điều khiển.
- **CQ6: What is the role of the Virtual Function Bus (VFB) concept?**
  - **Trả lời:** VFB là bus chức năng ảo ở bước thiết kế hệ thống (*System Design*), cho phép kết nối và trao đổi dữ liệu giữa các SWC độc lập với việc chúng chạy trên cùng 1 ECU hay khác ECU qua CAN Bus.
- **CQ7: What is the difference between a PPort and an RPort in SWC communication?**
  - **Trả lời:** **P-Port (Provided Port)** cung cấp dữ liệu (Sender) hoặc dịch vụ (Server); **R-Port (Required Port)** yêu cầu nhận dữ liệu (Receiver) hoặc gọi dịch vụ (Client).
- **CQ8: Why is the RTE called the "glue layer" of the system?**
  - **Trả lời:** Vì RTE kết dính tầng ứng dụng (ASW) với tầng nền tảng (BSW) và nối các SWC lại với nhau, cụ thể hóa VFB trên từng ECU thật bằng bộ API C sinh tự động (`Rte_Read`, `Rte_Write`, `Rte_Call`).
- **CQ9: What is the role of ARXML files in the AUTOSAR development methodology?**
  - **Trả lời:** ARXML (*AUTOSAR XML*) là định dạng chuẩn lưu trữ & trao đổi mô tả kiến trúc SWC, Port, Interface, System Topology, ECU Extract và cấu hình BSW để công cụ tự động sinh mã nguồn C.
- **CQ10: Distinguish between an Atomic SWC and a Composition SWC.**
  - **Trả lời:** **Atomic SWC** không thể chia nhỏ hơn, gắn cố định vào 1 ECU, trực tiếp chứa mã C và Runnable. **Composition SWC** là container gom nhiều SWC con theo phân cấp, không trực tiếp chứa mã C.

---

### Nhóm 2: Part 2 — Real-Time Operating System (RTOS)

- **CQ1: What is the fundamental difference between a Basic Task and an Extended Task in AUTOSAR OS?**
  - **Trả lời:** **Basic Task** chỉ có 3 trạng thái (`Ready`, `Running`, `Suspended`), kết thúc bằng `TerminateTask()`. **Extended Task** có thêm trạng thái thứ 4 (`Waiting/Blocked`) thông qua `WaitEvent()`.
- **CQ2: Describe the "Waiting" state of a task.**
  - **Trả lời:** Chỉ có ở Extended Task; khi gọi `WaitEvent(EventMask)`, Task giải phóng CPU và chuyển sang `Waiting` cho đến khi Task khác hoặc ISR CAT2 gọi `SetEvent()` đưa nó quay lại `Ready`.
- **CQ3: How does Full Preemptive Scheduling work?**
  - **Trả lời:** Scheduler luôn cấp CPU cho Task ở trạng thái `Ready` có mức ưu tiên cao nhất; ngay khi có Task ưu tiên cao hơn trở thành `Ready`, OS lập tức chiếm quyền (*Context Switch*) từ Task đang chạy.
- **CQ4: What is Non-Preemptive Scheduling?**
  - **Trả lời:** Task đang chạy giữ CPU liên tục cho đến khi tự nguyện nhường CPU (gọi `TerminateTask()` hoặc `WaitEvent()`), ngay cả khi có Task ưu tiên cao hơn vừa sẵn sàng.
- **CQ5: Distinguish between Category 1 and Category 2 interrupts in AUTOSAR OS.**
  - **Trả lời:** **ISR CAT1** ưu tiên cao nhất, không do OS quản lý và **cấm gọi mọi OS API**. **ISR CAT2** do OS quản lý và **được phép gọi OS API chuẩn** (`ActivateTask()`, `SetEvent()`).
- **CQ6: How do tasks synchronize through events?**
  - **Trả lời:** Extended Task nhận gọi `WaitEvent(EventMask)` để vào `Waiting`; Task gửi hoặc ISR CAT2 gọi `SetEvent(TaskID, EventMask)` để đánh thức Task nhận về `Ready`.
- **CQ7: When does Priority Inversion occur?**
  - **Trả lời:** Khi Task Cao ($T_H$) bị chặn do chờ tài nguyên mà Task Thấp ($T_L$) đang giữ, trong khi Task Trung bình ($T_M$) chiếm CPU ngăn $T_L$ chạy để nhả khóa, làm $T_H$ bị trễ gián tiếp bởi $T_M$.
- **CQ8: What issue does the Priority Inheritance Protocol solve?**
  - **Trả lời:** Giải quyết **Priority Inversion** bằng cách tạm thời nâng ưu tiên của $T_L$ lên bằng $T_H$ để $T_M$ không thể chen ngang, giúp $T_L$ hoàn tất vùng găng và nhả tài nguyên ngay cho $T_H$.
- **CQ9: What is the role of Alarms in the operating system?**
  - **Trả lời:** Alarm gắn với Counter (System Tick) để định thời tự động kích hoạt Task (`ActivateTask`), đặt Event (`SetEvent`) hoặc gọi Callback theo chu kỳ / mốc thời gian xác định.
- **CQ10: What are OS Hooks (`ShutdownHook`, `ErrorHook`, `PreTaskHook`/`PostTaskHook`) used for?**
  - **Trả lời:** Là các hàm callback OS tự gọi tại sự kiện hệ thống: `ErrorHook` bắt lỗi runtime OS, `ShutdownHook` dọn dẹp khi tắt OS, `PreTaskHook`/`PostTaskHook` hỗ trợ đo CPU load và giám sát Stack.

---

### Nhóm 3: Part 3 — Diagnostics & NvM

- **CQ1: Distinguish between Positive and Negative response mechanisms in the UDS protocol.**
  - **Trả lời:** **Positive Response:** `Response SID = Request SID + 0x40` (VD: `0x22 → 0x62`). **Negative Response:** 3 byte `0x7F + Request SID + NRC` (VD: `7F 22 31`).
- **CQ2: What is the role of the Diagnostic Communication Manager (DCM) module?**
  - **Trả lời:** Cổng giao tiếp UDS (ISO 14229) giữa Tester và ECU: tiếp nhận request, kiểm tra quyền Session/Security và điều phối thực thi dịch vụ chẩn đoán.
- **CQ3: What are the three functional layers DSL, DSD, and DSP inside the DCM?**
  - **Trả lời:** **DSL** quản lý Session, Security và timer ($P2, S3$); **DSD** kiểm tra tính hợp lệ request và định tuyến; **DSP** trực tiếp thực thi logic từng dịch vụ UDS SID.
- **CQ4: List four common NRC codes and their meanings.**
  - **Trả lời:** `0x11` (*ServiceNotSupported*), `0x12` (*SubFunctionNotSupported*), `0x22` (*ConditionsNotCorrect*), `0x33` (*SecurityAccessDenied*).
- **CQ5: In what case is NRC code `0x78` (Response Pending) used?**
  - **Trả lời:** Khi request hợp lệ nhưng cần xử lý lâu (xóa Flash / ghi NvM) vượt quá $P2_{\text{ServerMax}}$ (50 ms) — DCM gửi `0x78` để reset timer $P2^*$ và ngăn Tester báo Timeout.
- **CQ6: What is the role of the Diagnostic Event Manager (DEM) module?**
  - **Trả lời:** Quản lý vòng đời lỗi: tiếp nhận báo cáo từ Monitor, lọc nhiễu (Debouncing), cập nhật DTC Status Byte, chụp Freeze Frame/Extended Data và lưu qua NvM.
- **CQ7: What is a DTC (Diagnostic Trouble Code)?**
  - **Trả lời:** Mã lỗi chuẩn hóa 3 byte (ISO 14229-1 / SAE J2012) kèm 1 byte Status Byte (8 bit) mô tả trạng thái chi tiết của sự cố trên xe.
- **CQ8: What is the meaning of DTC Status Byte – Bit 0 (`testFailed`)?**
  - **Trả lời:** Cho biết phép thử sự cố gần nhất thất bại, tức là lỗi hiện đang **active** (đang xảy ra) tại thời điểm đọc.
- **CQ9: How do DEM and NvM (Non-Volatile Memory) interact?**
  - **Trả lời:** DEM dùng NvM để lưu bền vững `ConfirmedDTC`, bộ đếm và Freeze Frame xuống Flash/EEPROM và khôi phục lại trạng thái lỗi vào RAM khi bật nguồn ECU.
- **CQ10: Distinguish between the `ReadAll` and `WriteAll` mechanisms in the NvM module.**
  - **Trả lời:** `NvM_ReadAll()` do BswM gọi lúc **Startup** để nạp dữ liệu từ Flash/EEPROM lên RAM; `NvM_WriteAll()` do BswM gọi lúc **Shutdown** để ghi toàn bộ RAM Block bị thay đổi (*dirty blocks*) xuống Flash trước khi ngắt nguồn.

---

## PHẦN 3: BẢNG TÓM TẮT THUẬT NGỮ TRỌNG TÂM HAY HỎI TRONG CQ

| Thuật ngữ tiếng Anh | Viết tắt | Phân loại | Giải thích ngắn gọn chuẩn theo tài liệu nguồn |
| :--- | :---: | :--- | :--- |
| **Virtual Function Bus** | VFB | System Design | Bus chức năng ảo trừu tượng hóa giao tiếp giữa các SWC ở bước thiết kế. |
| **Runtime Environment** | RTE | Glue Layer | Lớp trung gian sinh mã tự động nối liền ASW với BSW. |
| **Basic / Extended Task** | BT / ET | OS Task | BT có 3 trạng thái; ET có thêm `Waiting` hỗ trợ `WaitEvent()`. |
| **Full Preemptive Scheduling** | — | OS Scheduling | Lập lịch chiếm quyền ngay lập tức khi có Task Ready ưu tiên cao hơn. |
| **ISR Category 1 / 2** | CAT1 / CAT2 | Interrupts | CAT1 cấm gọi OS API; CAT2 do OS quản lý & gọi được OS API. |
| **Priority Inheritance Protocol** | PIP | Synchronization | Nâng tạm thời ưu tiên Task thấp giữ khóa để giải quyết Priority Inversion. |
| **DCM (DSL / DSD / DSP)** | DCM | Diagnostics | Cổng giao tiếp UDS gồm Session Layer, Dispatcher và Service Processor. |
| **DEM & DTC Status Byte** | DEM / DTC | Diagnostics | Quản lý lỗi, debouncing, mã lỗi 3 byte & trạng thái 8 bit. |
| **Response Pending** | `NRC 0x78` | UDS Protocol | Báo ECU cần thêm thời gian xử lý và reset timer $P2^*$. |
| **`NvM_ReadAll` / `WriteAll`** | NvM | Memory Stack | Nạp dữ liệu bền vững lúc Startup và ghi xuống Flash lúc Shutdown. |

---

## PHẦN 4: 5 LỖI THƯỜNG GẶP KHI TRẢ LỜI CQ & PHỎNG VẤN AUTOSAR

- **Lỗi 1: Nhầm lẫn VFB và RTE** — VFB chỉ là mô hình thiết kế ảo; RTE mới là mã C sinh tự động chạy thật trên ECU.
- **Lỗi 2: Cho rằng Basic Task gọi được `WaitEvent()`** — Basic Task không có trạng thái `Waiting`; chỉ Extended Task mới dùng `WaitEvent()`.
- **Lỗi 3: Gọi OS API trong ISR Category 1** — CAT1 bị cấm hoàn toàn gọi OS API; muốn gọi `ActivateTask`/`SetEvent` bắt buộc dùng ISR CAT2.
- **Lỗi 4: Coi NRC `0x78` là lỗi từ chối dịch vụ** — `0x78` (`ResponsePending`) chỉ báo ECU đang xử lý tác vụ lâu để Tester không Timeout.
- **Lỗi 5: Đảo ngược thứ tự `NvM_ReadAll()` và `DEM_Init()` lúc Startup** — Phải chạy xong `NvM_ReadAll()` trước rồi mới gọi `DEM_Init()` để DEM khôi phục đúng lịch sử DTC.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM ÔN TẬP TỔNG HỢP CHUẨN FE FPT (ENGLISH)

**Question 1:** What is the primary role of the Runtime Environment (RTE) layer in the AUTOSAR layered architecture?  
A. To provide direct access to microcontroller hardware registers.  
B. To act as a "glue layer" that realizes the Virtual Function Bus (VFB) concepts and enables communication between SWCs and BSW.  
C. To handle diagnostic protocols such as UDS ISO 14229.  
D. To manage physical CAN bus arbitration and frame transmission.

- **Correct Answer:** **B**
- **Explanation:** RTE đóng vai trò là "keo dán" (glue layer) hiện thực hóa VFB, kết nối các SWC với nhau và nối SWC với lớp BSW.

---

**Question 2:** In AUTOSAR OS, which task type supports the Waiting state and can pause its execution using the `WaitEvent()` API function?  
A. Basic Task  
B. Extended Task  
C. Category 1 ISR  
D. Category 2 ISR

- **Correct Answer:** **B**
- **Explanation:** Chỉ Extended Task mới hỗ trợ trạng thái Waiting và hàm `WaitEvent()`, còn Basic Task chỉ có 3 trạng thái.

---

**Question 3:** Which synchronization protocol is implemented in AUTOSAR OS to solve the Priority Inversion problem by temporarily boosting the priority of a low-priority task holding a resource?  
A. Rate Monotonic Scheduling (RMS)  
B. Earliest Deadline First (EDF)  
C. Priority Inheritance Protocol  
D. Non-Preemptive Scheduling

- **Correct Answer:** **C**
- **Explanation:** Priority Inheritance Protocol nâng tạm thời ưu tiên của Task thấp đang giữ tài nguyên lên bằng Task cao đang chờ để ngăn Priority Inversion.

---

**Question 4:** When a valid UDS diagnostic request requires a long execution time (such as erasing memory), what Negative Response Code (NRC) is sent by DCM to prevent a Tester Timeout?  
A. `0x11` (`ServiceNotSupported`)  
B. `0x22` (`ConditionsNotCorrect`)  
C. `0x33` (`SecurityAccessDenied`)  
D. `0x78` (`ResponsePending`)

- **Correct Answer:** **D**
- **Explanation:** Mã NRC `0x78` (`ResponsePending`) báo cho Tester biết ECU đang bận xử lý request dài và yêu cầu tiếp tục chờ.

---

**Question 5:** In the AUTOSAR Memory Stack, when is the `NvM_WriteAll()` routine typically invoked by the BswM module?  
A. During the ECU Startup phase right before OS initialization.  
B. During the ECU Shutdown phase to save all modified RAM block data into Non-Volatile memory.  
C. Inside an ISR Category 1 hardware interrupt routine.  
D. Every 10 milliseconds automatically inside the fast timer task.

- **Correct Answer:** **B**
- **Explanation:** `NvM_WriteAll()` được BswM gọi trong giai đoạn Shutdown để ghi tất cả RAM Block bị thay đổi xuống Flash/EEPROM trước khi ngắt nguồn ECU.
