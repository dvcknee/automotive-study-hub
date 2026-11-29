# ATS301 — Chương 4: Advanced Diagnostics and System Integration (Mentor Audited)

> **Môn học:** ATS301 — AUTOSAR Design and Modeling  
> **Nguồn chuẩn:** `ATS301_AUTOSAR_Integration_Part4.pdf` + `ATS301_Part4-Advanced Diagnostics and system integration(Session51-60).pptx` (Sessions 51–60, NotebookLM — Targeted Sources `(2)`)  
> **Trạng thái:** ✅ Mentor Audited (đã kiểm chứng nguyên lý Non-Interference, Priority Matrix, Security Access `0x27`, Failsafe Mode & FreeRTOS/AUTOSAR Integration)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Bối cảnh & Tư duy Tích hợp Hệ thống (System Integration)
Nếu Part 3 tập trung vào từng module BSW riêng lẻ (DCM, DEM, NvM, UDS, DTC), thì **Part 4** chuyển sang tư duy **tích hợp hệ thống ECU hoàn chỉnh (ECU System Integration)**. Trong một ECU thực tế, một module chạy đúng riêng lẻ chưa đủ bảo đảm toàn hệ thống đúng: DCM chạy priority quá cao sẽ làm trễ task điều khiển; NvM ghi Flash trong task thời gian thực gây miss deadline; DEM monitor thiếu debounce sẽ sinh DTC giả.

Mục tiêu tối thượng của Part 4 là nguyên lý **Non-Interference (Không can nhiễu)**: Chẩn đoán (Diagnostics), lưu trữ (Persistence) và giám sát (Logging) phải chạy song song nhưng **tuyệt đối không làm ảnh hưởng đến tính thời gian thực (Real-time) và độ an toàn** của các hàm điều khiển cốt lõi.

### 2. 3 Trụ cột Kỹ thuật Cốt lõi
- **Chẩn đoán Nâng cao (DCM/DEM):** Kiến trúc 3 lớp DCM (DSL, DSD, DSP), vòng đời lỗi DEM & bộ dịch vụ UDS ISO 14229.
- **Lưu trữ Dữ liệu Bền vững (NvM):** `NvM_ReadAll` / `NvM_WriteAll` trong vòng đời EcuM/BswM, bảo toàn dữ liệu bằng CRC.
- **Tích hợp Đa nhiệm (FreeRTOS + AUTOSAR):** Ánh xạ Runnable vào Task, thiết lập **Task Priority Matrix**, bảo vệ biến dùng chung bằng Mutex và cơ chế **Failsafe Mode**.

### 3. Sơ đồ ánh xạ mục tiêu học tập (CLO Mapping — Sessions 51–60)
- **Sessions 51–53:** Chuyên sâu DCM (DSL/DSD/DSP), thông số timing ($P2, P2^*, S3$), Debouncing & Event Memory của DEM.
- **Sessions 54–56:** Tích hợp NvM Stack, vòng đời ECU (EcuM/BswM), Ma trận ưu tiên Task FreeRTOS & bảo vệ biến chia sẻ.
- **Sessions 57–60:** Security Access `0x27` (Seed/Key), Failsafe Mode, Fault Injection, đo hiệu năng với SEGGER SystemView & bảo vệ Đồ án.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Kiến trúc Tích hợp Hệ thống Hoàn chỉnh (Complete ECU Integration)

```text
+---------------------------------------------------------------------------------+
|                         APPLICATION LAYER (SWCs)                                |
|  - SWC_LightControl (Logic chiếu sáng)       - SWC_Monitor (Giám sát cảm biến)  |
+---------------------------------------------------------------------------------+
                                         | (API / RTE Ports)
+---------------------------------------------------------------------------------+
|                          RUNTIME ENVIRONMENT (RTE)                              |
|  - Ánh xạ Runnable vào Task, kết nối Port, gọi dịch vụ BSW (Rte_Read/Write)     |
+---------------------------------------------------------------------------------+
                                         |
+---------------------------------------------------------------------------------+
|                             BASIC SOFTWARE (BSW)                                |
|  +-------------------------------------+  +----------------------------------+  |
|  |       DIAGNOSTIC STACK              |  |         OS & MODE MANAGEMENT     |  |
|  |  - DCM (DSL, DSD, DSP)              |  |  - FreeRTOS (Task Scheduler)     |  |
|  |  - DEM (Fault Lifecycle, Freeze)    |  |  - BswM (Mode Management)        |  |
|  |  - NvM (Persistent Storage)         |  |  - EcuM (ECU State Management)   |  |
|  +-------------------------------------+  +----------------------------------+  |
+---------------------------------------------------------------------------------+
                                         |
+---------------------------------------------------------------------------------+
|                             HARDWARE ABSTRACTION & MCAL                         |
|  - ADC Driver (Cảm biến)   - GPIO Driver (LED)   - UART/CAN Driver (Tester)     |
+---------------------------------------------------------------------------------+
```

**3 Luồng dữ liệu End-to-End (Data Flows):**
- **Luồng Điều khiển (Control Flow):** Cảm biến $\to$ ADC Driver $\to$ `Task_Sens_10ms` $\to$ RTE $\to$ `Task_Ctrl_20ms` $\to$ GPIO Driver $\to$ Xuất lệnh LED.
- **Luồng Sự cố (Fault Flow):** SWC Monitor phát hiện bất thường $\to$ `Dem_SetEventStatus(PREFAILED)` $\to$ DEM Debounce $\to$ `ConfirmedDTC` + Freeze Frame $\to$ NvM $\to$ Flash.
- **Luồng Chẩn đoán (Diagnostic Flow):** Tester gửi UDS Request qua UART/CAN $\to$ DCM (`DSL → DSD → DSP`) $\to$ Đọc DEM/NvM/SWC $\to$ Phản hồi Tester.

---

### 2.2. Ánh xạ Runnable, Ma trận Ưu tiên & Vòng đời ECU (EcuM / BswM)
- **Ánh xạ Runnable vào OS Tasks:**
  - `Task_Sens_10ms`: `Runnable_ReadLightSensor()` — đọc ADC & báo lỗi sơ bộ cho DEM.
  - `Task_Ctrl_20ms`: `Runnable_LightControl()` — kiểm tra FiM/Failsafe & tính toán lệnh điều khiển.
  - `Task_Act_50ms`: `Runnable_LEDOutput()` — xuất PWM/GPIO ra phần cứng.
  - `Task_Diag_100ms`: `Dcm_MainFunction()` — xử lý yêu cầu UDS từ Tester.
  - `Task_NvM_Background`: `NvM_MainFunction()` — xử lý hàng đợi đọc/ghi Flash ở mức ưu tiên thấp nhất.
- **Ma trận Ưu tiên Task (Task Priority Matrix Pyramid):**
  1. **Level 1 (Highest):** Tác vụ an toàn khẩn cấp (Emergency Braking, Steering).
  2. **Level 2 (High):** Điều khiển động cơ & đọc cảm biến chu kỳ nhanh (10 ms – 20 ms).
  3. **Level 3 (Medium/Low):** Chẩn đoán DCM & DEM (50 ms – 100 ms).
  4. **Level 4 (Lowest):** Ghi nhớ NvM background, HMI & logging.
- **Vòng đời ECU (EcuM & BswM):**
  - **Startup:** EcuM khởi tạo MCU/OS/Memory $\to$ BswM gọi `NvM_Init()` $\to$ `NvM_ReadAll()` khôi phục DTC, Freeze Frame & Calibration vào RAM $\to$ Khởi động DEM, DCM & OS Scheduler.
  - **Shutdown:** Dừng Task ứng dụng $\to$ BswM gọi `NvM_WriteAll()` ghi các *dirty blocks* xuống Flash $\to$ Hoàn tất mới ngắt nguồn ECU.

---

### 2.3. So sánh On-board Diagnostics (OBD-II) vs. Off-board Diagnostics (UDS)

| Tiêu chí | On-Board Diagnostics (OBD-II) | Off-Board Diagnostics (UDS — ISO 14229) |
| :--- | :--- | :--- |
| **Vị trí thực thi** | Hoàn toàn nội bộ bên trong xe (On-Board). | Thực hiện từ bên ngoài qua máy chẩn đoán (Tester). |
| **Cơ chế hoạt động** | ECU tự giám sát liên tục, phát hiện lỗi và lưu DTC. | Kỹ thuật viên phát lệnh đọc/ghi DID, chạy Routine, nạp phần mềm. |
| **Điều kiện thực thi** | Xe đang vận hành trên đường (Driving Cycle). | Xe dừng hẳn: Bật điện (Ignition ON), Tắt máy (Engine OFF). |
| **Tiêu chuẩn áp dụng** | OBD-II (ISO 15031 / SAE J1979). | UDS on CAN (ISO 14229-1 / ISO 15765-2). |

---

### 2.4. Chẩn đoán Nâng cao: Security Access `0x27` & Failsafe Mode
- **Security Access (`0x27` Seed/Key):** Bảo vệ các dịch vụ nhạy cảm (`0x2E` WriteDID, `0x31` RoutineControl, Flashing):
  1. Tester gửi `0x27 0x01` (*Request Seed*) $\to$ ECU trả mã Seed ngẫu nhiên.
  2. Tester tính $\text{Key} = f(\text{Seed}, \text{SecretKey})$ rồi gửi `0x27 0x02 [Key]`.
  3. ECU kiểm tra: Đúng $\to$ Unlock Security Level; Sai $\to$ NRC `0x35` (*InvalidKey*); Sai quá 3 lần $\to$ NRC `0x36` (*ExceededNumberOfAttempts*) và khóa tạm thời 10 giây.
- **Chế độ An toàn Sự cố (Failsafe Mode / Rescue Mode):** Khi SWC Monitor báo lỗi cảm biến và DEM xác nhận `ConfirmedDTC` (Bit 3 = 1), SWC Control không tắt đèn hay dùng dữ liệu lỗi mà cưỡng bức độ sáng LED lên 100% liên tục để bảo đảm an toàn.

---

### 2.5. Bảo vệ Dữ liệu Chia sẻ & Kiểm thử Hiệu năng Hệ thống
- **Shared Data Protection:** Bao bọc đoạn mã truy cập biến chia sẻ (`VehicleSpeed`, `LightSensorValue`) bằng **Mutex** (`xSemaphoreCreateMutex()`) để ngăn *Race Condition*.
- **Chống Priority Inversion:** Cơ chế **Priority Inheritance** trong FreeRTOS Mutex tự động nâng tạm thời ưu tiên của Task thấp ($T_L$) đang giữ Mutex lên bằng Task cao ($T_H$) cho đến khi nhả khóa.
- **Chỉ số Kiểm thử Hiệu năng (SEGGER SystemView & FreeRTOS):**
  - **CPU Load:** Lý tưởng $< 60\%$; cảnh báo $60\%\text{–}80\%$; nguy hiểm $> 80\%$.
  - **Jitter:** Với Task 10 ms, Jitter cho phép trong khoảng $\pm 0.5\text{ ms}$.
  - **Stack Overflow Detection:** Đo mức Stack còn lại nhỏ nhất bằng `uxTaskGetStackHighWaterMark()` và bật `configCHECK_FOR_STACK_OVERFLOW = 2`.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ tiếng Anh | Viết tắt | Giải thích tiếng Việt chuẩn theo tài liệu nguồn |
| :--- | :---: | :--- |
| **Non-Interference** | — | Nguyên tắc bảo đảm chức năng chẩn đoán/NvM không làm nhiễu tác vụ điều khiển real-time. |
| **Task Priority Matrix** | — | Ma trận phân bổ độ ưu tiên tác vụ trong RTOS theo tầm quan trọng an toàn. |
| **Diagnostic Session Layer** | DSL | Submodule DCM quản lý Session, trạng thái bảo mật và timer ($P2, P2^*, S3$). |
| **Diagnostic Service Dispatcher** | DSD | Submodule DCM giải mã request, kiểm tra quyền truy cập và phân phối tới DSP. |
| **Diagnostic Service Processor** | DSP | Submodule DCM trực tiếp thực thi các mã dịch vụ UDS SID. |
| **Security Access** | `0x27` | Dịch vụ UDS mở khóa bảo mật ECU theo cơ chế Seed/Key. |
| **Failsafe Mode** | — | Chế độ an toàn dự phòng ép hệ thống về trạng thái an toàn khi có lỗi confirmed. |
| **Fault Injection** | — | Tiêm lỗi giả lập (VD: gán `0xFFFF`) để kiểm thử chuỗi DEM/NvM/DCM. |
| **Priority Inheritance** | — | Tự động nâng tạm thời ưu tiên Task thấp đang giữ Mutex để giải phóng Task cao. |
| **Race Condition** | — | Xung đột dữ liệu khi nhiều Task cùng đọc/ghi biến chia sẻ mà không khóa. |
| **Stack High Water Mark** | — | Dung lượng Stack khả dụng nhỏ nhất còn lại của một Task từ lúc khởi tạo. |
| **Response Pending** | `NRC 0x78` | Mã phản hồi âm báo ECU cần thêm thời gian xử lý và reset timer $P2^*_{\text{Server}}$. |
| **ECU State Manager** | EcuM | Module BSW quản lý chuyển trạng thái nguồn ECU (Startup, Run, Shutdown). |
| **BSW Mode Manager** | BswM | Module BSW điều phối mode hệ thống, gọi `NvM_ReadAll` và `NvM_WriteAll`. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Đặt Priority của Diagnostic Task cao hơn Control Task**
  - *Sai lầm:* Cho DCM/DEM chạy ưu tiên cao hơn Task điều khiển cảm biến 10 ms.
  - *Sự thật:* Tác vụ điều khiển an toàn luôn phải có priority cao nhất; Diagnostic Task chạy ở mức trung bình/thấp để bảo đảm **Non-Interference**.
- **Bẫy 2: Bỏ qua `NvM_ReadAll()` lúc Startup hoặc ngắt nguồn trước khi `NvM_WriteAll()` xong**
  - *Sai lầm:* Ngắt nguồn ngay khi nhận lệnh Shutdown.
  - *Sự thật:* Sẽ làm mất toàn bộ mã lỗi DTC, Freeze Frame và Calibration chưa kịp ghi xuống Flash.
- **Bẫy 3: Gửi Send Key (`0x27 0x02`) trước khi gọi Request Seed (`0x27 0x01`)**
  - *Sai lầm:* Gửi thẳng mã Key lên ECU mà không xin Seed.
  - *Sự thật:* ECU từ chối và trả về **NRC `0x24` (`RequestSequenceError`)**.
- **Bẫy 4: Dùng Binary Semaphore thay cho Mutex bảo vệ biến chia sẻ**
  - *Sai lầm:* Dùng Binary Semaphore cho critical section của biến `VehicleSpeed`.
  - *Sự thật:* Binary Semaphore không hỗ trợ Priority Inheritance, dễ gây **Priority Inversion**.
- **Bẫy 5: Không gửi NRC `0x78` (`ResponsePending`) khi tác vụ chẩn đoán vượt quá $P2_{\text{ServerMax}}$ (50 ms)**
  - *Sai lầm:* Để ECU im lặng ghi Flash quá 50 ms.
  - *Sự thật:* Tester sẽ báo Timeout; DSL bắt buộc gửi NRC `0x78` để reset timer $P2^*_{\text{Server}}$ và báo Tester tiếp tục chờ.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** When integrating application tasks and diagnostic tasks into a Real-Time Operating System (FreeRTOS), what is the mandatory rule for task priority allocation?  
A. Diagnostic tasks (DCM/DEM) must have higher priority than control tasks to ensure fast fault reporting.  
B. Safety-critical control tasks must have higher priority than diagnostic tasks to prevent diagnostic traffic from interrupting the main control loop.  
C. All tasks must be assigned the exact same priority level using Round-Robin scheduling.  
D. NvM background write tasks must have the highest priority in the system.

- **Correct Answer:** **B**
- **Explanation:** Theo nguyên tắc Non-Interference, các tác vụ điều khiển an toàn luôn có mức ưu tiên cao hơn tác vụ chẩn đoán background để giữ tính thời gian thực.

---

**Question 2:** What Negative Response Code (NRC) is returned by the ECU if a Tester sends a SecurityAccess Send Key (`0x27 0x02`) request with an incorrect key value?  
A. `0x11` (`ServiceNotSupported`)  
B. `0x22` (`ConditionsNotCorrect`)  
C. `0x24` (`RequestSequenceError`)  
D. `0x35` (`InvalidKey`)

- **Correct Answer:** **D**
- **Explanation:** Khi Tester gửi mã Key sai trong dịch vụ `0x27`, ECU từ chối và phản hồi NRC `0x35` (`InvalidKey`).

---

**Question 3:** During the ECU startup sequence managed by EcuM and BswM, what is the primary purpose of executing `NvM_ReadAll()`?  
A. To erase all DTCs stored in non-volatile memory.  
B. To restore stored DTCs, Freeze Frame records, and calibration parameters from NV memory into RAM blocks.  
C. To test the baud rate of the CAN communication bus.  
D. To format the Flash EEPROM Emulation (FEE) sector.

- **Correct Answer:** **B**
- **Explanation:** `NvM_ReadAll()` được BswM gọi lúc khởi động để nạp lại toàn bộ dữ liệu bền vững (DTC, Freeze Frame, Calibration) từ Flash vào RAM.

---

**Question 4:** How does FreeRTOS resolve the Priority Inversion problem when multiple tasks share a resource protected by a Mutex (`xSemaphoreCreateMutex`)?  
A. By automatically terminating the lower-priority task holding the mutex.  
B. By disabling all hardware interrupts globally during mutex access.  
C. By temporarily elevating the priority of the low-priority task holding the mutex to match the high-priority waiting task.  
D. By switching the OS scheduler from preemptive to cooperative mode.

- **Correct Answer:** **C**
- **Explanation:** FreeRTOS Mutex tích hợp cơ chế Priority Inheritance, tạm nâng ưu tiên của Task thấp lên bằng Task cao đang chờ Mutex để nhanh chóng giải phóng tài nguyên.

---

**Question 5:** If an ECU requires more time to process a long-running diagnostic request (exceeding $P2_{\text{ServerMax}}$), what action must the Diagnostic Session Layer (DSL) perform?  
A. Immediately reset the ECU using Service `0x11`.  
B. Transmit Negative Response Code `0x78` (`ResponsePending`) to reset the $P2^*_{\text{Server}}$ timer and request the Tester to wait.  
C. Drop the request frame silently without sending any response.  
D. Return NRC `0x13` (`InvalidMessageLengthOrFormat`).

- **Correct Answer:** **B**
- **Explanation:** Khi thời gian xử lý vượt quá $P2_{\text{ServerMax}}$, DSL phải gửi NRC `0x78` (`ResponsePending`) để reset timer $P2^*_{\text{Server}}$ và báo Tester chờ tiếp.
