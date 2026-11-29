# ATS301 — Chương 2: RTOS and Multitasking Design in AUTOSAR (Mentor Audited)

> **Môn học:** ATS301 — AUTOSAR Design and Modeling  
> **Nguồn chuẩn:** `ATS301_AUTOSAR_RTOS_basic_Part2.pdf` + `ATS301_Part2-RTOS and Multitasking Design in AUTOSAR(Session16-36).pptx` (Sessions 16–36, NotebookLM — Targeted Sources `(2)`)  
> **Trạng thái:** ✅ Mentor Audited (đã kiểm chứng BCC/ECC, Liu & Layland RMS bound, ISR CAT1/CAT2, PCP/Priority Inversion & khôi phục `uint8 buffer[256]`)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Bối cảnh & Lý do ra đời của RTOS trong Ô tô
Trong lập trình nhúng truyền thống (bare-metal), hệ thống thường vận hành theo mô hình **Super Loop** — một vòng lặp `while(1)` chạy tuần tự các hàm. Mô hình này bộc lộ hạn chế nghiêm trọng khi hệ thống ô tô mở rộng nhiều chức năng bất đồng bộ (đọc cảm biến, điều khiển phanh, truyền thông CAN, chẩn đoán lỗi). Khi một hàm chạy quá lâu hoặc bị treo, toàn bộ vòng lặp bị đình trệ, làm tăng độ biến động thời gian (*jitter*) và không thể bảo đảm thời hạn hoàn thành (*deadline*) cho các tác vụ an toàn.

**Hệ điều hành thời gian thực (RTOS — Real-Time Operating System)** giải quyết bài toán này bằng cách chia ứng dụng thành các tác vụ (**Task**) độc lập với lập lịch (**Scheduling**), phân quyền ưu tiên (**Priority**) và ngắt chiếm quyền (**Preemption**). Mục tiêu cốt lõi của RTOS không phải là giúp CPU "chạy nhanh nhất", mà là bảo đảm **tính xác định thời gian (Determinism)**.

### 2. Mục tiêu kỹ thuật cốt lõi của AUTOSAR OS
- **Determinism & Real-time Responsiveness:** Bảo đảm phản hồi sự kiện trong giới hạn thời gian xấu nhất (WCET) đã định.
- **Task Concurrency & Preemption:** Cho phép các tác vụ ưu tiên cao ngắt lập tức các tác vụ ưu tiên thấp hơn.
- **Resource Protection & Synchronization:** Cung cấp cơ chế loại trừ tương hỗ (*Mutual Exclusion*) và đồng bộ theo sự kiện mà không bị xung đột dữ liệu hay bế tắc (*Deadlock*).
- **Fault Isolation & Safety Compliance:** Cách ly lỗi bộ nhớ giữa các ứng dụng bằng MPU và đáp ứng tiêu chuẩn an toàn chức năng ISO 26262.

### 3. Sơ đồ ánh xạ mục tiêu học tập (CLO Mapping — Sessions 16–36)
- **Sessions 16–22:** Khái niệm cốt lõi RTOS, Basic Task vs. Extended Task, mô hình trạng thái Task, Fixed-Priority Preemptive Scheduling, đồng bộ Event và RMS.
- **Sessions 23–27:** Đồng bộ mức thấp (Spinlock, Interrupt Lock), quản lý tài nguyên (Mutex, Semaphore, OSEK PCP), cơ chế định thời (Alarm, Counter, Schedule Table) và Slot-based Scheduling.
- **Sessions 28–29 (Lab 2):** Cấu hình AUTOSAR OS wrapper (MaaZ), giám sát tràn Stack (Stack Overflow Detection) và phân tích vết đa luồng bằng SEGGER SystemView.
- **Sessions 30–32:** Tích hợp RTE & OS: Ánh xạ các Runnable của SWC vào OS Task tuần hoàn.
- **Sessions 33–36 (Assignment 2 & Advanced Topics):** Tối ưu hóa đa nhiệm, Multicore, Memory Protection (MPU/OS-Application), Watchdog Manager (WdgM), COM Stack và lập lịch động EDF.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Kiến trúc 3 lớp của AUTOSAR OS & Hệ sinh thái

```text
+-------------------------------------------------------------------+
|                  APPLICATION LAYER (ASW)                          |
|  - Chứa các SWC (Software Components) chứa các Runnable Entities  |
+-------------------------------------------------------------------+
                                  | (API: Rte_Read, Rte_Write, Rte_Call)
+-------------------------------------------------------------------+
|                   RUNTIME ENVIRONMENT (RTE)                       |
|  - Cầu nối ánh xạ Runnable của SWC vào OS Task / Event / Alarm    |
+-------------------------------------------------------------------+
                                  | (OS Services API: ActivateTask, SetEvent...)
+-------------------------------------------------------------------+
|                   BASIC SOFTWARE (BSW) - OS LAYER                 |
|  - Task Management | Scheduling | Resource Management | Alarms    |
|  - ISR Management  | Counter    | Schedule Tables     | Memory Prot|
+-------------------------------------------------------------------+
                                  |
+-------------------------------------------------------------------+
|                    MICROCONTROLLER HARDWARE (MCU)                 |
+-------------------------------------------------------------------+
```

---

### 2.2. Quản lý Task & Phân loại Conformance Classes
- **Task Control Block (TCB):** Cấu trúc dữ liệu do OS quản lý để lưu trạng thái, con trỏ Stack (Stack Pointer), mức ưu tiên và tham số cấu hình của từng Task.
- **Basic Task vs. Extended Task:**
  - **Basic Task:** Chỉ có 3 trạng thái (`Ready`, `Running`, `Suspended`). Khi thực thi xong, Task phải gọi `TerminateTask()` để giải phóng CPU.
  - **Extended Task:** Hỗ trợ thêm trạng thái thứ 4 là `Waiting/Blocked` thông qua API `WaitEvent()`. Task có thể tự tạm dừng chờ sự kiện mà không bị kết thúc.

```text
                      +-------------------+
                      |     Suspended     |
                      +-------------------+
                        ^               |
         TerminateTask()|               | ActivateTask()
                        |               v
                      +-------------------+
     +--------------->|       Ready       |<----------------+
     |                +-------------------+                 |
     |                          |                           |
     |                          | Scheduler selects Task    | SetEvent()
     |                          v                           |
     |                +-------------------+                 |
     | Preempted      |      Running      |                 |
     +----------------|                   |                 |
                      +-------------------+                 |
                                |                           |
                                | WaitEvent()               |
                                v                           |
                      +-------------------+                 |
                      |  Blocked/Waiting  |-----------------+
                      +-------------------+
```

#### Bảng so sánh các lớp tuân thủ (Conformance Classes) trong AUTOSAR OS

| Conformance Class | Loại Task áp dụng | Số lần kích hoạt (Activations) | Hỗ trợ `WaitEvent()` | Mức độ phức tạp | Trường hợp sử dụng điển hình |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **BCC1** | Basic Task | Single Activation (1 lần) | Không | Thấp | Đọc cảm biến chu kỳ đơn giản, nháy LED, giám sát |
| **BCC2** | Basic Task | Multiple Activations (Nhiều lần) | Không | Trung bình | Xử lý nhiều tin nhắn CAN đồng thời, sự kiện chu kỳ |
| **ECC1** | Extended Task | Single Activation (1 lần) | Có | Trung bình – Cao | Truyền thông hướng sự kiện cần đồng bộ `WaitEvent()` |
| **ECC2** | Extended Task | Multiple Activations (Nhiều lần) | Có | Cao | Chồng giao thức truyền thông phức tạp, chẩn đoán |

---

### 2.3. Chiến lược Lập lịch & Lý thuyết Thời gian thực
- **Fixed-Priority Preemptive Scheduling:** Cơ chế mặc định của AUTOSAR OS. Scheduler luôn chọn Task có mức ưu tiên cao nhất trong danh sách Ready; khi Task ưu tiên cao hơn trở thành Ready, OS lập tức ngắt (Preemption) và chuyển ngữ cảnh (Context Switch).
- **Rate Monotonic Scheduling (RMS):** Thuật toán gán ưu tiên tĩnh cho tác vụ chu kỳ theo nguyên tắc: **Chu kỳ ($T_i$) càng ngắn thì mức ưu tiên càng cao**.
- **Công thức kiểm thử khả năng lập lịch (Liu & Layland Bound):** Điều kiện **đủ** để tập $n$ tác vụ lập lịch thành công theo RMS là tổng hệ số sử dụng CPU ($U$) thỏa mãn:
  $$U = \sum_{i=1}^{n} \frac{C_i}{T_i} \le n\left(2^{1/n} - 1\right)$$
  *Trong đó*: $C_i$ là thời gian thực thi xấu nhất (WCET) của Task $i$; $T_i$ là chu kỳ của Task $i$.
  - *Ví dụ ($n=3$):* Task A ($C=2\text{ms}, T=10\text{ms} \Rightarrow U_A=0.2$), Task B ($C=4\text{ms}, T=20\text{ms} \Rightarrow U_B=0.2$), Task C ($C=10\text{ms}, T=50\text{ms} \Rightarrow U_C=0.2$). Tổng $U = 0.6 \le U_{\text{bound}} = 3(2^{1/3} - 1) \approx 0.7797 \implies$ Đảm bảo lập lịch thành công.
- **Earliest Deadline First (EDF) vs. RMS:** EDF lập lịch động theo deadline gần nhất, đạt ngưỡng CPU tối đa $100\%$ ($U \le 1$), cao hơn mức $\ln 2 \approx 69.3\%$ của RMS khi $n \to \infty$, nhưng phức tạp hơn và không được AUTOSAR OS hỗ trợ trực tiếp như RMS.
- **Công thức ước tính dung lượng Stack:**
  $$\text{StackSize} = \text{Max\_Call\_Depth} \times \text{Frame\_Size} + \text{ISR\_Overhead}$$

---

### 2.4. Trình xử lý ngắt (Interrupt Service Routines — ISR)
- **ISR Category 1 (CAT1):** Ngắt phần cứng tốc độ siêu nhanh, độ ưu tiên cao nhất. **Không được phép gọi bất kỳ API nào của AUTOSAR OS** và không do OS quản lý.
- **ISR Category 2 (CAT2):** Được OS quản lý và **được phép gọi OS API chuẩn** (`ActivateTask()`, `SetEvent()`). Quy trình chuẩn: ISR xử lý tối thiểu (xóa cờ ngắt) rồi kích hoạt Task xử lý dữ liệu nặng.

---

### 2.5. Đồng bộ hóa & Bảo vệ Tài nguyên Chia sẻ
- **Blocking (Event) vs. Polling:** Polling (`while(flag == 0)`) đốt 100% CPU; Blocking (`WaitEvent(EVT_ID)`) đưa Task về `Waiting`, CPU về 0% và phản hồi tức thời khi có sự kiện.
- **Cơ chế khóa tài nguyên:**
  - **Mutex:** Có quyền sở hữu (Ownership), hỗ trợ Priority Inheritance, bảo vệ tài nguyên dùng chung.
  - **Binary / Counting Semaphore:** Phát tín hiệu sự kiện hoặc quản lý pool tài nguyên (VD: 3 slot buffer CAN), không có quyền sở hữu và không hỗ trợ Priority Inheritance.
  - **Spinlock:** Khóa bận chờ (*busy-wait*) cho vùng găng cực ngắn hoặc trong ISR / Multicore.
  - **Interrupt Lock:** `SuspendAllInterrupts()` / `ResumeAllInterrupts()` — bảo vệ tuyệt đối nhưng tăng Jitter nếu giữ lâu.
- **Đảo ngược mức ưu tiên (Priority Inversion) & Giải pháp:**
  - *Hiện tượng:* Task Cao ($T_H$) chờ tài nguyên của Task Thấp ($T_L$), nhưng Task Trung bình ($T_M$) chiếm CPU ngăn $T_L$ chạy để nhả khóa.
  - *Giải pháp:* **Priority Inheritance** hoặc **OSEK Priority Ceiling Protocol (PCP)** (nâng ngay mức ưu tiên của Task lên mức trần cao nhất của Resource khi truy cập).
- **Bế tắc (Deadlock):** Xảy ra khi thỏa đồng thời 4 điều kiện Coffman (*Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait*). Phòng tránh bằng OSEK PCP hoặc thứ tự khóa tài nguyên toàn cục cố định.

---

### 2.6. Quản lý Thời gian (Alarms & Schedule Tables) & Ánh xạ Runnable
- **Counter:** Bộ đếm dựa trên System Tick (Hardware Counter từ Timer MCU & Software Counter).
- **Alarm APIs:** `SetRelAlarm(AlarmID, Increment, Cycle)`, `SetAbsAlarm(AlarmID, Start, Cycle)` (chống trôi thời gian), `CancelAlarm()`, `GetAlarm()`.
- **Schedule Table:** Chuỗi các **Expiry Points** trên trục thời gian đồng bộ để kích hoạt nhiều Task/Event với góc lệch (**Offset**) chính xác nhằm tránh đỉnh nhọn quá tải CPU.

```text
[ Hardware Interrupt / System Tick Counter ]
                   |
                   v
        [ AUTOSAR OS Alarm ]
                   |
                   v (ActivateTask)
         [ OS Task (e.g., Task_10ms) ]
                   |
                   +---> Rte_Run_SWC_Sensor_Runnable_ReadSensor()
                   |
                   +---> Rte_Run_SWC_Control_Runnable_Logic()
                   |
                   v
            [ TerminateTask() ]
```

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ tiếng Anh | Viết tắt | Giải thích tiếng Việt chuẩn theo tài liệu nguồn |
| :--- | :---: | :--- |
| **Real-Time Operating System** | RTOS | Hệ điều hành thời gian thực cung cấp khả năng đa nhiệm có tính xác định. |
| **Basic Task** | — | Tác vụ đơn giản chỉ có 3 trạng thái (Ready, Running, Suspended), không có Waiting. |
| **Extended Task** | — | Tác vụ mở rộng hỗ trợ trạng thái Waiting để chờ sự kiện qua `WaitEvent()`. |
| **Task Control Block** | TCB | Khối quản lý chứa thông tin ngữ cảnh, ưu tiên và stack của Task. |
| **Fixed-Priority Preemptive Scheduling** | — | Lập lịch tĩnh ưu tiên cố định, ngắt thực thi khi có Task ưu tiên cao hơn. |
| **Rate Monotonic Scheduling** | RMS | Gán ưu tiên tĩnh theo chu kỳ: chu kỳ càng ngắn thì ưu tiên càng cao. |
| **Earliest Deadline First** | EDF | Lập lịch động ưu tiên tác vụ có thời hạn hoàn thành gần nhất. |
| **Worst-Case Execution Time** | WCET | Thời gian thực thi dài nhất của đoạn code trong điều kiện xấu nhất. |
| **Context Switch** | — | Quá trình OS lưu ngữ cảnh Task cũ và phục hồi ngữ cảnh Task mới vào CPU. |
| **Interrupt Service Routine** | ISR | Trình xử lý ngắt phần cứng: Category 1 (không gọi OS API) và Category 2. |
| **Priority Inversion** | — | Hiện tượng Task ưu tiên cao bị hoãn gián tiếp do Task trung bình chiếm CPU. |
| **Priority Inheritance** | — | Nâng tạm thời ưu tiên của Task thấp lên mức Task cao để giải phóng khóa. |
| **Priority Ceiling Protocol** | PCP | Giao thức trần ưu tiên OSEK ngăn ngừa cả bế tắc lẫn đảo ngược ưu tiên. |
| **Critical Section** | — | Đoạn mã truy cập tài nguyên dùng chung cần bảo vệ loại trừ tương hỗ. |
| **Spinlock** | — | Cơ chế khóa bận chờ (*busy-wait*) cho vùng găng siêu ngắn hoặc trong ISR. |
| **Interrupt Lock** | — | Vô hiệu hóa ngắt phần cứng (`SuspendAllInterrupts`) để bảo vệ dữ liệu tuyệt đối. |
| **Schedule Table** | — | Bảng lịch trình chứa các Expiry Point định thời để kích hoạt nhiều Task chính xác. |
| **System Tick** | — | Nhịp đếm thời gian cơ sở của OS (thường cấu hình 1 ms). |
| **Memory Protection Unit** | MPU | Đơn vị phần cứng phân vùng và bảo vệ bộ nhớ giữa các OS-Application. |
| **Watchdog Manager** | WdgM | Module BSW giám sát tiến trình thực thi (Alive, Deadline, Logical Supervision). |
| **End-to-End Protection** | E2E | Bảo vệ tính toàn vẹn và độ tươi dữ liệu truyền thông qua CRC và Counter. |
| **Secure Onboard Communication** | SecOC | Module BSW xác thực và chống phát lại tin nhắn CAN/Ethernet bằng MAC. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Gọi OS API trong ISR Category 1 (CAT1)**
  - *Sai lầm:* Viết hàm `ActivateTask()` hoặc `SetEvent()` bên trong một ISR CAT1.
  - *Sự thật:* ISR CAT1 **tuyệt đối không được phép gọi bất kỳ OS API nào**. Nếu cần tương tác với OS, bắt buộc khai báo là **ISR Category 2**.
- **Bẫy 2: Cấu hình `WaitEvent()` cho Basic Task**
  - *Sai lầm:* Cho rằng Basic Task có thể tạm dừng chờ sự kiện qua `WaitEvent()`.
  - *Sự thật:* Basic Task chỉ có 3 trạng thái và không có trạng thái Waiting. Muốn dùng Wait/Event bắt buộc cấu hình là **Extended Task** (`ECC1`/`ECC2`).
- **Bẫy 3: Tràn bộ nhớ Stack khi khai báo biến cục bộ lớn trong Task**
  - *Sai lầm:* Khai báo mảng đệm lớn `uint8 buffer[256]` trực tiếp trong hàm của Task chỉ có Stack 128 bytes.
  - *Sự thật:* Biến cục bộ nằm trực tiếp trên Stack của Task; vượt dung lượng sẽ ghi đè vùng nhớ gây hỏng dữ liệu hoặc reset hệ thống.
- **Bẫy 4: Nhầm lẫn giữa điều kiện ĐỦ và điều kiện CẦN của RMS Schedulability Test**
  - *Sai lầm:* Kết luận tập Task không thể lập lịch khi tổng $U > n(2^{1/n} - 1)$.
  - *Sự thật:* Công thức Liu & Layland chỉ là **điều kiện ĐỦ**. Nếu $U$ vượt ngưỡng này nhưng vẫn $\le 100\%$, hệ thống vẫn có thể lập lịch được — cần kiểm tra thêm bằng *Response Time Analysis*.
- **Bẫy 5: Nhầm lẫn giữa Binary Semaphore và Mutex trong bảo vệ tài nguyên**
  - *Sai lầm:* Dùng Binary Semaphore để bảo vệ biến chia sẻ `VehicleSpeed` nhằm chống Priority Inversion.
  - *Sự thật:* Binary Semaphore **không có Ownership và không hỗ trợ Priority Inheritance**. Phải dùng **Mutex** hoặc `GetResource()`/`ReleaseResource()` (OSEK PCP).

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** Which of the following statements is strictly correct regarding ISR Category 1 (CAT1) in AUTOSAR OS?  
A. It can call OS APIs such as `ActivateTask()` and `SetEvent()`.  
B. It is managed directly by the AUTOSAR OS Scheduler.  
C. It executes with minimal latency and is NOT allowed to call any AUTOSAR OS API functions.  
D. It supports the Waiting state for event-driven synchronization.

- **Correct Answer:** **C**
- **Explanation:** ISR CAT1 chạy với độ trễ thấp nhất nhưng bị cấm hoàn toàn việc gọi các hàm OS API và không do OS quản lý.

---

**Question 2:** According to Rate Monotonic Scheduling (RMS), how should static priorities be assigned to periodic tasks?  
A. Tasks with longer execution times (WCET) are assigned higher priorities.  
B. Tasks with shorter periods ($T_i$) are assigned higher priorities.  
C. Tasks with lower CPU utilization ($U_i$) are assigned higher priorities.  
D. Priorities are assigned dynamically at runtime based on the nearest deadline.

- **Correct Answer:** **B**
- **Explanation:** Nguyên tắc cốt lõi của RMS là gán ưu tiên tĩnh dựa trên chu kỳ: tác vụ có chu kỳ càng ngắn thì mức ưu tiên càng cao.

---

**Question 3:** What is the main advantage of an Extended Task compared to a Basic Task in AUTOSAR OS?  
A. It consumes less memory and stack overhead.  
B. It supports the Waiting state, allowing the task to wait for an Event via `WaitEvent()` without terminating.  
C. It can preempt Category 1 ISRs.  
D. It is supported in Conformance Classes BCC1 and BCC2.

- **Correct Answer:** **B**
- **Explanation:** Extended Task hỗ trợ trạng thái Waiting và hàm `WaitEvent()`, giúp Task tự tạm dừng chờ sự kiện mà không cần kết thúc Task.

---

**Question 4:** Which mechanism in AUTOSAR OS is specifically designed to prevent Priority Inversion when multiple tasks access a shared resource?  
A. Binary Semaphore  
B. Round-Robin Time Slicing  
C. Priority Inheritance / OSEK Priority Ceiling Protocol (PCP)  
D. Rate Monotonic Scheduling (RMS)

- **Correct Answer:** **C**
- **Explanation:** Kế thừa ưu tiên (Priority Inheritance) và Trần ưu tiên (Priority Ceiling Protocol) nâng mức ưu tiên của Task đang giữ tài nguyên để giải quyết hiện tượng Đảo ngược ưu tiên.

---

**Question 5:** In AUTOSAR OS timing design, what is the primary benefit of assigning Offsets to cyclic tasks within a Slot-based Schedule Table?  
A. To eliminate the need for an OS System Tick.  
B. To prevent instantaneous CPU load spikes caused by multiple tasks becoming Ready simultaneously at $t=0$.  
C. To allow Basic Tasks to invoke `WaitEvent()`.  
D. To automatically convert Category 2 ISRs into Category 1 ISRs.

- **Correct Answer:** **B**
- **Explanation:** Phân bổ Offset giúp rải đều thời điểm bắt đầu của các Task, ngăn tình trạng tất cả Task cùng sẵn sàng tại $t=0$ gây ra đỉnh nhọn quá tải CPU.
