# ATS301 — Chương 3: Diagnostics and Memory Management (Mentor Audited)

> **Môn học:** ATS301 — AUTOSAR Design and Modeling  
> **Nguồn chuẩn:** `ATS301_AUTOSAR_Diagnostic_Part3.pdf` + `ATS301_Part3-Diagnostics and Memory Management(Session37-50).pptx` (Sessions 37–50, NotebookLM — Targeted Sources `(2)`)  
> **Trạng thái:** ✅ Mentor Audited (đã kiểm chứng UDS ISO 14229 SID/NRC, DEM/DCM/FiM, DTC Status Byte 8-bit & NvM/FEE/EA Stack)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Bối cảnh & Lý do ra đời của Diagnostic & Memory Stack
Trong các hệ thống ô tô hiện đại, ECU không chỉ thực hiện logic điều khiển mà còn phải liên tục tự giám sát sức khỏe hệ thống, phát hiện sự cố, ghi nhớ mã lỗi và hỗ trợ kỹ thuật viên chẩn đoán/sửa chữa. Hệ thống chẩn đoán (**Diagnostics**) xuất hiện xuyên suốt toàn bộ vòng đời sản phẩm: từ kiểm tra chất lượng lắp ráp tại nhà máy (*Manufacturing*), sửa chữa tại xưởng (*Service Workshop*), đến tự giám sát an toàn khi vận hành (*Operation*). Chẩn đoán chia thành **On-board Diagnostics (OBD)** (ECU tự phát hiện & lưu lỗi nội bộ) và **Off-board Diagnostics (UDS)** (máy chẩn đoán/tester ngoài kết nối qua cổng OBD).

Để dữ liệu chẩn đoán (mã lỗi DTC, thông số Freeze Frame) và các cấu hình hệ thống (VIN, hệ số hiệu chỉnh calibration) không bị mất khi tắt nguồn, AUTOSAR thiết kế **Memory Stack (NvM Stack)** phối hợp chặt chẽ cùng **DCM**, **DEM** và **FiM**.

### 2. Mục tiêu kỹ thuật cốt lõi
- **Standardized Diagnostic Communication:** Chuẩn hóa giao tiếp chẩn đoán giữa Tester và mọi ECU theo chuẩn **ISO 14229 (UDS)**.
- **Robust Fault Lifecycle Management:** Lọc nhiễu lỗi (**Debouncing**), quản lý vòng đời lỗi (`Active`, `Pending`, `Confirmed`), ghi bối cảnh (**Freeze Frame**) và kiểm soát chức năng qua **FiM**.
- **Hardware-Independent Memory Abstraction:** Trừu tượng hóa phần cứng lưu trữ (Internal Flash, External EEPROM) qua `MemIf`, `FEE`, `EA`.
- **Data Integrity & Wear Leveling:** Bảo toàn dữ liệu bằng **CRC**, phục hồi lỗi và phân bổ đều độ mòn Flash (**Wear Leveling**).

### 3. Sơ đồ ánh xạ mục tiêu học tập (CLO Mapping — Sessions 37–50)
- **Sessions 37–38:** Tổng quan Chẩn đoán ô tô & Chuẩn UDS (ISO 14229).
- **Sessions 39–40:** Quản lý bộ nhớ không mất nguồn NvM (Memory Stack, NVRAM Blocks, `ReadAll`/`WriteAll`).
- **Sessions 41–44:** Module DCM và các dịch vụ UDS cốt lõi (Session, Security Access, Read/Write DID, Routine Control, Data Download).
- **Session 45:** Quản lý sự cố lỗi với DEM và kết nối FiM.
- **Sessions 46–47 (Lab 3):** Thực hành giao tiếp UDS trên CAN & Tiêm lỗi tự động (*Fault Injection*) bằng MaaZ Diag Simulator.
- **Sessions 48–50 (Assignment 3 & Milestone 3):** Thiết kế hoàn chỉnh hệ thống chẩn đoán tự động cho ECU.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Kiến trúc Diagnostic Stack & Memory Stack trong AUTOSAR BSW

```text
+---------------------------------------------------------------------------------+
|                         APPLICATION LAYER (SWCs)                                |
|  - SWC_Diagnostic (Monitor)   - SWC_Memory (Calib)   - Application SWCs         |
+---------------------------------------------------------------------------------+
                                         | (API / RTE)
+---------------------------------------------------------------------------------+
|                          RUNTIME ENVIRONMENT (RTE)                              |
+---------------------------------------------------------------------------------+
                                         |
+---------------------------------------------------------------------------------+
|                             BASIC SOFTWARE (BSW)                                |
|  +-------------------------------------+  +----------------------------------+  |
|  |       DIAGNOSTIC SERVICES           |  |         MEMORY SERVICES          |  |
|  |  - DCM (DSL, DSD, DSP)              |  |  - NvM (Non-Volatile Memory Mgr) |  |
|  |  - DEM (Fault Mgr, Debounce, DTC)   |  +----------------------------------+  |
|  |  - FiM (Function Inhibition Manager)|                     |                  |
|  +-------------------------------------+                     | (MemIf API)      |
|                     |                     +----------------------------------+  |
|                     v (PDU)               |  ECU ABSTRACTION LAYER (EAL)     |  |
|  +-------------------------------------+  |  - FEE (Flash EEPROM Emulation)  |  |
|  | PduR -> CAN-TP -> CAN Driver (Tester)| |  - EA (EEPROM Abstraction)       |  |
|  +-------------------------------------+  +----------------------------------+  |
|                                                          | (MCAL Driver API)    |
|                                           +----------------------------------+  |
|                                           | MCAL: Fls Driver / Eep Driver    |  |
|                                           +----------------------------------+  |
+---------------------------------------------------------------------------------+
                                         |
+---------------------------------------------------------------------------------+
|                HARDWARE: Flash Memory | EEPROM Chip | RAM | CAN Bus             |
+---------------------------------------------------------------------------------+
```

---

### 2.2. Chi tiết các module trong Diagnostic Stack (DCM, DEM, FiM)
- **DCM (Diagnostic Communication Manager):** Cổng giao tiếp UDS giữa Tester và ECU, gồm 3 submodule:
  - **DSL (Diagnostic Session Layer):** Quản lý Session (`Default 0x01`, `Programming 0x02`, `Extended 0x03`), cấp độ Security Access, kết nối PduR/ComM và các timer định thời ($P2_{\text{ServerMax}} = 50\text{ ms}$, $P2^*_{\text{ServerMax}} = 5000\text{ ms}$, $S3_{\text{Server}}$).
  - **DSD (Diagnostic Service Dispatcher):** Kiểm tra tính hợp lệ của Request (SID, độ dài, quyền Session/Security), xử lý cờ **SPRMIB** (*Suppress Positive Response*) và định tuyến sang DSP.
  - **DSP (Diagnostic Service Processor):** Thực thi logic chi tiết cho từng dịch vụ UDS, gọi callback sang DEM, SWC hoặc NvM.
- **DEM (Diagnostic Event Manager):** Quản lý vòng đời lỗi hệ thống; tiếp nhận báo cáo `Dem_SetEventStatus()`, lọc nhiễu (**Debouncing**), cập nhật **DTC Status Byte**, lưu **Freeze Frame / Extended Data** vào Event Memory.
- **FiM (Function Inhibition Manager):** Lắng nghe lỗi từ DEM để cho phép hoặc vô hiệu hóa chức năng SWC (VD: cảm biến nhiệt độ nước làm mát hỏng $\to$ FiM vô hiệu hóa điều khiển quạt thường, ép chạy chế độ an toàn).

---

### 2.3. Chuẩn giao thức UDS (ISO 14229) & Bảng dịch vụ SID / NRC
UDS vận hành theo mô hình **Client–Server** (Tester = Client, ECU = Server):
- **Positive Response:** $\text{Response SID} = \text{Request SID} + \text{0x40}$ (VD: Request `0x22` $\to$ Response `0x62`).
- **Negative Response:** `0x7F + Request SID + NRC` (VD: Request `0x22` ngoài phạm vi $\to$ `7F 22 31`).

#### Bảng danh mục các dịch vụ UDS SID quan trọng (ISO 14229)

| SID | Tên dịch vụ (UDS Service) | Mô tả chức năng & Điều kiện thực thi |
| :---: | :--- | :--- |
| `0x10` | `DiagnosticSessionControl` | Chuyển đổi Session: Default (`0x01`), Programming (`0x02`), Extended (`0x03`). |
| `0x11` | `ECUReset` | Khởi động lại ECU: Hard Reset (`0x01`), Soft Reset (`0x03`). |
| `0x14` | `ClearDiagnosticInformation` | Xóa dữ liệu lỗi DTC và Freeze Frame trong Event Memory của DEM. |
| `0x19` | `ReadDTCInformation` | Truy xuất danh sách DTC (`0x02`), Freeze Frame (`0x04`), Extended Data (`0x06`). |
| `0x22` | `ReadDataByIdentifier` | Đọc dữ liệu từ ECU theo mã DID (VD: DID `0xF190` đọc số VIN). |
| `0x27` | `SecurityAccess` | Mở khóa bảo mật theo cơ chế Seed/Key. |
| `0x2E` | `WriteDataByIdentifier` | Ghi dữ liệu/cấu hình theo DID (yêu cầu Extended Session + Security Level). |
| `0x31` | `RoutineControl` | Điều khiển thuật toán: `startRoutine` (`0x01`), `stopRoutine` (`0x02`), `requestResults` (`0x03`). |
| `0x3E` | `TesterPresent` | Gửi tín hiệu duy trì Session hiện tại, reset timer $S3_{\text{Server}}$. |
| `0x34/36/37` | `RequestDownload / TransferData / Exit` | Chuỗi dịch vụ nạp phần mềm / dữ liệu dung lượng lớn vào Flash ECU. |

#### Bảng mã lỗi phản hồi âm (Negative Response Codes — NRC)

| Mã NRC | Tên chuẩn (Standard Name) | Ý nghĩa thực tế |
| :---: | :--- | :--- |
| `0x11` | `ServiceNotSupported` | ECU không hỗ trợ dịch vụ UDS này. |
| `0x12` | `SubFunctionNotSupported` | Subfunction trong request không được hỗ trợ. |
| `0x13` | `InvalidMessageLengthOrFormat` | Độ dài hoặc định dạng khung tin UDS không hợp lệ. |
| `0x22` | `ConditionsNotCorrect` | Điều kiện hệ thống không thỏa mãn (VD: xe đang chạy không cho ghi cấu hình). |
| `0x31` | `RequestOutOfRange` | Tham số DID/Address vượt quá phạm vi cấu hình. |
| `0x33` | `SecurityAccessDenied` | Chưa mở khóa Security Access (`0x27`). |
| `0x35` | `InvalidKey` | Mã Key gửi lên không khớp thuật toán kiểm tra của ECU. |
| `0x78` | `ResponsePending` | ECU đã nhận request nhưng cần thêm thời gian xử lý (tránh Tester Timeout). |
| `0x7E / 0x7F` | `SubFunction / Service Not Supported In Active Session` | Subfunction/Service không được phép chạy trong Session hiện tại. |

---

### 2.4. Quản lý lỗi DTC, Status Byte, Freeze Frame & Debouncing trong DEM
- **Diagnostic Event vs. DTC:**
  - **Diagnostic Event:** Sự cố nội bộ do Monitor phát hiện, định danh bằng `EventId`.
  - **DTC (Diagnostic Trouble Code):** Mã lỗi chuẩn hóa 3 byte (ISO 14229-1 / SAE J2012). Byte 2 (High Byte) mã hóa nhóm hệ thống: **P** (`00` — Powertrain), **C** (`01` — Chassis), **B** (`10` — Body), **U** (`11` — Network).
- **Cấu trúc 8 bit của DTC Status Byte:**
  - **Bit 0 (`TestFailed`):** Lỗi đang active tại chu kỳ test gần nhất.
  - **Bit 1 (`TestFailedThisOperationCycle`):** Lỗi đã từng xuất hiện trong chu kỳ vận hành hiện tại.
  - **Bit 2 (`PendingDTC`):** Lỗi xuất hiện trong chu kỳ lái hiện tại nhưng chưa đủ điều kiện xác nhận.
  - **Bit 3 (`ConfirmedDTC`):** Lỗi đã xác nhận kiên cố và lưu vào NvM (chỉ xóa khi gọi UDS `0x14`).
  - **Bit 6 (`TestFailedSinceLastClear`):** Lỗi từng xuất hiện ít nhất 1 lần từ lần xóa DTC gần nhất.
  - **Bit 7 (`WarningIndicatorRequested`):** Yêu cầu bật đèn cảnh báo MIL trên bảng đồng hồ.
- **Lọc nhiễu lỗi (Debouncing):** Tránh DTC giả do nhiễu EMI:
  - **Counter-based Debounce:** Tăng/giảm bộ đếm FDC (*Fault Detection Counter*) chạm ngưỡng FAILED.
  - **Time-based Debounce:** Lỗi duy trì liên tục suốt thời gian $T$ (ms).
  - Monitor gọi `DEM_EVENT_STATUS_PREFAILED` / `PREPASSED` (đang debounce) thay vì `FAILED` / `PASSED` trực tiếp.
- **Freeze Frame & Extended Data:** Freeze Frame chụp toàn bộ bối cảnh xe (*Vehicle Speed, Battery Voltage, Coolant Temp*) tại đúng thời điểm lỗi; Extended Data lưu thống kê lịch sử (*Occurrence Counter, Aging Counter*).

---

### 2.5. Kiến trúc Memory Stack (NvM Stack) & Quản lý Bộ nhớ bền vững

```text
Application SWC / DEM / DCM
           |
           v
NVM (Non-Volatile Memory Manager) ---> Quản lý RAM Block, NV Block, ReadAll/WriteAll, CRC
           |
           v
MEMIF (Memory Abstraction Interface) -> Ảo hóa địa chỉ, điều hướng FEE hoặc EA
        /   \
       v     v
     FEE     EA  --------------------> FEE (Flash EEPROM Emulation - Wear Leveling)
      |       |                        EA (EEPROM Abstraction - External EEPROM)
      v       v
   FLS Driver / EEP Driver (MCAL) ---> Driver điều khiển trực tiếp thanh ghi Flash/EEPROM
```

- **3 loại NvRAM Block:**
  - **Native Block:** 1 NV Block + 1 RAM Block — đơn giản, nhanh, overhead thấp (dữ liệu ít quan trọng).
  - **Redundant Block:** 2 NV Block dự phòng + 1 RAM Block — tự phục hồi khi 1 bản hỏng CRC (dữ liệu an toàn / chìa khóa security).
  - **Dataset Block:** $m$ NV Block + 1 RAM Block — truy xuất nhiều bản ghi cùng cấu trúc theo Index (Freeze Frame, User Profile).
- **Đồng bộ Startup & Shutdown (BswM điều phối):**
  - **Startup:** `NvM_ReadAll()` chép dữ liệu từ Flash/EEPROM vào RAM $\to$ hoàn tất 100% mới gọi `DEM_Init()`.
  - **Shutdown:** `NvM_WriteAll()` ghi các RAM Block có cờ thay đổi (*dirty flag*) xuống Flash $\to$ hoàn tất mới ngắt nguồn ECU.
- **Wear Leveling:** Flash giới hạn ~100.000 chu kỳ ghi/xóa; lớp **FEE** xoay vòng sector (*Sector Rotation*) và thu gom rác (*Garbage Collection*) để kéo dài tuổi thọ chip.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ tiếng Anh | Viết tắt | Giải thích tiếng Việt chuẩn theo tài liệu nguồn |
| :--- | :---: | :--- |
| **Diagnostic Communication Manager** | DCM | Module BSW đóng vai trò cổng giao tiếp chẩn đoán UDS với Tester. |
| **Diagnostic Event Manager** | DEM | Module BSW quản lý sự cố lỗi, debounce, trạng thái DTC và Freeze Frame. |
| **Function Inhibition Manager** | FiM | Module BSW kiểm soát cho phép hoặc vô hiệu hóa chức năng SWC dựa trên lỗi từ DEM. |
| **Non-Volatile Memory Manager** | NvM | Module BSW quản lý đọc/ghi dữ liệu bền vững xuống Flash/EEPROM. |
| **Memory Abstraction Interface** | MemIf | Tầng trừu tượng hóa giao diện bộ nhớ điều phối giữa NvM và FEE/EA. |
| **Flash EEPROM Emulation** | FEE | Module mô phỏng EEPROM trên Flash nội bộ, hỗ trợ Wear Leveling. |
| **EEPROM Abstraction** | EA | Module trừu tượng hóa bộ nhớ EEPROM ngoại vi (SPI/I2C). |
| **Unified Diagnostic Services** | UDS | Chuẩn giao thức chẩn đoán quốc tế ISO 14229 trên đường truyền ô tô. |
| **Diagnostic Trouble Code** | DTC | Mã lỗi chẩn đoán chuẩn hóa 3 byte hiển thị cho kỹ thuật viên. |
| **Negative Response Code** | NRC | Mã giải thích lý do ECU từ chối hoặc hoãn thực thi request chẩn đoán. |
| **Diagnostic Session Layer** | DSL | Submodule của DCM quản lý Session, Security và định thời P2/S3. |
| **Diagnostic Service Dispatcher** | DSD | Submodule của DCM kiểm tra tính hợp lệ request và điều phối dịch vụ. |
| **Diagnostic Service Processor** | DSP | Submodule của DCM trực tiếp xử lý logic thực thi các dịch vụ UDS. |
| **Freeze Frame** | — | Dữ liệu snapshot trạng thái xe tại đúng thời điểm xảy ra lỗi. |
| **Fault Detection Counter** | FDC | Bộ đếm tích lũy trong quá trình lọc nhiễu lỗi (Debouncing) của DEM. |
| **Suppress Positive Response Bit** | SPRMIB | Bit 7 trong Subfunction cho phép bỏ qua phản hồi tích cực để giảm tải bus CAN. |
| **Wear Leveling** | — | Thuật toán dàn đều số lần ghi/xóa trên các sector Flash để tăng tuổi thọ chip. |
| **Native / Redundant / Dataset Block** | — | 3 loại khối NvRAM cơ bản, dự phòng 2 bản và dạng mảng bản ghi của NvM. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Gọi `DEM_Init()` trước khi `NvM_ReadAll()` hoàn tất lúc Startup**
  - *Sai lầm:* Khởi tạo DEM trước khi NvM khôi phục dữ liệu từ Flash vào RAM.
  - *Sự thật:* BswM bắt buộc phải đợi `NvM_ReadAll()` hoàn tất 100% rồi mới gọi `DEM_Init()` để DEM phục hồi chính xác lịch sử DTC & Status Byte.
- **Bẫy 2: Gọi trực tiếp `FAILED`/`PASSED` trong SWC Monitor thay vì `PREFAILED`/`PREPASSED`**
  - *Sai lầm:* Báo `DEM_EVENT_STATUS_FAILED` ngay khi tín hiệu bất thường 1 lần.
  - *Sự thật:* Báo `FAILED` trực tiếp sẽ bỏ qua lọc nhiễu (Debouncing) gây DTC giả; phải báo `PREFAILED`/`PREPASSED` để DEM tích lũy FDC.
- **Bẫy 3: Nghĩ rằng `NvM_WriteBlock()` ghi xong Flash ngay khi trả về `E_OK`**
  - *Sai lầm:* Coi `NvM_WriteBlock()` là hàm đồng bộ.
  - *Sự thật:* API của NvM là **bất đồng bộ (Asynchronous)** — chỉ đẩy job vào hàng đợi và thực thi dần trong `NvM_MainFunction()`.
- **Bẫy 4: Gọi `NvM_WriteBlock()` bên trong ISR hoặc Task ưu tiên cao**
  - *Sai lầm:* Ghi Flash/EEPROM trực tiếp trong ISR hoặc Task điều khiển an toàn.
  - *Sự thật:* Ghi Flash mất vài ms đến vài chục ms, sẽ làm trễ deadline real-time; NvM phải chạy ở **Background / Low Priority Task**.
- **Bẫy 5: Nhầm lẫn giữa Active Fault (Bit 0) và Confirmed DTC (Bit 3)**
  - *Sai lầm:* Nghĩ khi cảm biến hết lỗi thì DTC tự xóa khỏi bộ nhớ ECU.
  - *Sự thật:* Khi hết lỗi chỉ Bit 0 (`TestFailed`) về 0; Bit 3 (`ConfirmedDTC`) vẫn lưu trong NvM cho đến khi Tester gửi UDS `0x14`.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** Which module in the AUTOSAR Diagnostic Stack is directly responsible for managing Diagnostic Trouble Codes (DTCs), fault status bytes, debouncing algorithms, and Freeze Frame storage?  
A. DCM (Diagnostic Communication Manager)  
B. DEM (Diagnostic Event Manager)  
C. FiM (Function Inhibition Manager)  
D. PduR (PDU Router)

- **Correct Answer:** **B**
- **Explanation:** DEM là module trung tâm quản lý sự cố lỗi, xử lý lọc nhiễu (debouncing), cập nhật DTC Status Byte và lưu trữ Freeze Frame/Extended Data.

---

**Question 2:** What is the correct UDS Positive Response message format when a Tester sends a `ReadDataByIdentifier` request with Service ID `0x22`?  
A. `0x22 + Data`  
B. `0x7F + 0x22 + NRC`  
C. `0x62 + Data`  
D. `0x10 + 0x22 + Data`

- **Correct Answer:** **C**
- **Explanation:** Theo chuẩn UDS (ISO 14229), Positive Response SID = Request SID + `0x40` $\implies$ `0x22 + 0x40 = 0x62`.

---

**Question 3:** During ECU Startup, why must `NvM_ReadAll()` complete BEFORE `DEM_Init()` is called by the BswM module?  
A. To ensure the CAN transceiver hardware is fully powered on.  
B. To allow DEM to restore persistent DTC states, status bytes, and event memory from Flash/EEPROM into RAM.  
C. To enable the execution of ISR Category 1 interrupts.  
D. To clear all active DTCs automatically before application tasks begin.

- **Correct Answer:** **B**
- **Explanation:** `NvM_ReadAll()` khôi phục dữ liệu từ Flash vào RAM giúp `DEM_Init()` lấy lại trạng thái lỗi chuẩn xác từ chu kỳ vận hành trước.

---

**Question 4:** Which NvRAM Block type in the NvM module stores two physical copies of data to provide high fault tolerance for critical safety data?  
A. Native Block  
B. Dataset Block  
C. Redundant Block  
D. Administrative Block

- **Correct Answer:** **C**
- **Explanation:** Redundant Block chứa 2 bản NV Block dự phòng ở 2 vùng nhớ độc lập; nếu bản 1 hỏng CRC, NvM tự động phục hồi từ bản 2.

---

**Question 5:** What Negative Response Code (NRC) is returned by an ECU when a diagnostic request requires an active Extended Diagnostic Session (`0x03`), but the ECU is currently in the Default Session (`0x01`)?  
A. `0x11` (Service Not Supported)  
B. `0x31` (Request Out Of Range)  
C. `0x7F` (Service Not Supported In Active Session)  
D. `0x78` (Response Pending)

- **Correct Answer:** **C**
- **Explanation:** Mã NRC `0x7F` (hoặc `0x7E` cho Subfunction) chỉ định rằng dịch vụ yêu cầu không được phép chạy trong Session hiện tại của ECU.
