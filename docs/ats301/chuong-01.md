# ATS301 — Chương 1: Classic AUTOSAR Architecture & SWC Modeling (Mentor Audited)

> **Môn học:** ATS301 — AUTOSAR Design and Modeling  
> **Nguồn chuẩn:** `ATS301_AUTOSAR_Overview_Part1.pdf` + `ATS301_Part1-AUTOSAR Design and Modeling(Session1-15).pptx` (Sessions 1–15, NotebookLM — Targeted Sources `(2)`)  
> **Trạng thái:** ✅ Mentor Audited (đã kiểm chứng kiến trúc 3 lớp Classic/Adaptive, BSW/MCAL, SWC/VFB/RTE & công thức Scaling)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Bối cảnh & Lý do ra đời của AUTOSAR
Trong các hệ thống ô tô hiện đại, số lượng dòng mã nguồn phần mềm đã vượt mốc 100 triệu dòng, một chiếc xe cao cấp có thể chứa từ 70 đến hơn 150 ECU kết nối qua nhiều mạng truyền thông (CAN, LIN, FlexRay, Ethernet). Ở kiến trúc truyền thống trước AUTOSAR, phần mềm bị phụ thuộc chặt chẽ vào phần cứng vi điều khiển (MCU), nhà cung cấp linh kiện (supplier) và từng dự án cụ thể. Cùng một chức năng điều khiển (như đèn, cửa, phanh) phải viết lại từ đầu khi thay đổi chip hoặc chuyển sang dòng xe mới, làm tăng chi phí và kéo dài thời gian đưa sản phẩm ra thị trường.

**AUTOSAR (AUTomotive Open System ARchitecture)** ra đời từ năm 2003 dưới dạng một chuẩn kiến trúc phần mềm mở toàn cầu nhằm giải quyết bài toán phức tạp này, dựa trên triết lý cốt lõi: **"Cooperate on standards, compete on implementation"** *(Hợp tác xây dựng chuẩn chung, cạnh tranh ở năng lực triển khai)*.

### 2. Mục tiêu kỹ thuật cốt lõi
- **Modularity (Tính module hóa):** Chia nhỏ hệ thống thành các module có trách nhiệm rõ ràng (SWC chứa logic, RTE xử lý giao tiếp, BSW cung cấp dịch vụ/driver).
- **Scalability (Khả năng mở rộng):** Dễ dàng mở rộng từ ECU đơn lẻ đến toàn bộ hệ thống E/E nhiều xe mà không phá vỡ kiến trúc cũ.
- **Transferability (Khả năng chuyển dịch):** Cho phép phân bổ lại vị trí thực thi của SWC giữa các ECU khác nhau trong quá trình cấu hình hệ thống.
- **Reusability (Tính tái sử dụng):** Tái sử dụng độc lập phần mềm ứng dụng qua nhiều dòng xe và dự án, giảm tối đa rủi ro kiểm thử và chi phí phát triển dài hạn.

### 3. Sơ đồ ánh xạ mục tiêu học tập (CLO Mapping — Sessions 1–15)
- **Sessions 1–3:** Tổng quan ngành ô tô, lý do ra đời AUTOSAR, phương pháp luận (Methodology) và thiết lập môi trường phát triển.
- **Sessions 4–8:** Thiết kế thành phần phần mềm (SWC), cấu trúc Port, chuẩn giao tiếp Sender-Receiver (S/R) và Client-Server (C/S), lý thuyết Bus chức năng ảo (VFB).
- **Sessions 9–10:** Thực hành Lab 1: Mô hình hóa hệ thống AUTOSAR bằng ARXML Editor / MaaZ Edu SDK.
- **Sessions 11–12:** Nguyên lý hoạt động của môi trường thực thi RTE và quy trình tự động sinh mã (RTE Code Generation).
- **Sessions 13–15:** Thực hiện Assignment 1 (Thiết kế hệ thống chiếu sáng tự động — Automatic Lighting System) & Đánh giá Milestone 1.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Khung kiến trúc 3 lớp của Classic AUTOSAR

Classic AUTOSAR chia toàn bộ phần mềm nhúng ECU thành 3 lớp trừu tượng hóa chính chạy trên vi điều khiển:

```text
+-------------------------------------------------------------------+
|                  APPLICATION LAYER (ASW)                          |
|  - Chứa các Software Components (SWCs) chứa logic nghiệp vụ       |
|  - Hoàn toàn độc lập với phần cứng vi điều khiển & mạng truyền    |
+-------------------------------------------------------------------+
                                  | (API: Rte_Read, Rte_Write, Rte_Call)
+-------------------------------------------------------------------+
|                   RUNTIME ENVIRONMENT (RTE)                       |
|  - Lớp cầu nối trung gian ("Glue Layer"), sinh mã tự động         |
|  - Cung cấp cơ chế giao tiếp chuẩn hóa giữa SWC-SWC & SWC-BSW     |
+-------------------------------------------------------------------+
                                  |
+-------------------------------------------------------------------+
|                    BASIC SOFTWARE (BSW)                           |
|  +-------------------------------------------------------------+  |
|  | Services Layer: System, Memory (NvM), COM, Diag (DEM/DCM)   |  |
|  +-------------------------------------------------------------+  |
|  | ECU Abstraction Layer: IoHwAb, CanIf, LinIf, WdgIf          |  |
|  +-------------------------------------------------------------+  |
|  | Microcontroller Abstraction Layer (MCAL): Dio, Adc, Pwm, Can|  |
|  +-------------------------------------------------------------+  |
|  | Complex Device Drivers (CDD): Xử lý phần cứng thời gian thực|  |
+-------------------------------------------------------------------+
                                  |
+-------------------------------------------------------------------+
|                    MICROCONTROLLER HARDWARE (MCU)                 |
+-------------------------------------------------------------------+
```

#### Bảng so sánh Classic Platform vs. Adaptive Platform

| Tiêu chí | Classic AUTOSAR Platform (CP) | Adaptive AUTOSAR Platform (AP) |
| :--- | :--- | :--- |
| **Hệ thống đích** | ECU điều khiển nhúng nhạy cảm thời gian thực | ECU hiệu năng cao (ADAS, HPC, Xe tự lái) |
| **Hệ điều hành (OS)** | OSEK/AUTOSAR OS (cấu hình tĩnh) | POSIX OS (Linux, QNX, PikeOS) |
| **Thực thi mã** | Chạy trực tiếp từ ROM/Flash | Nạp ứng dụng từ bộ nhớ vào RAM |
| **Không gian địa chỉ** | Dùng chung một không gian địa chỉ (MPU bảo vệ) | Mỗi ứng dụng có không gian địa chỉ ảo riêng (MMU) |
| **Mô hình giao tiếp** | Signal-based (CAN, LIN, FlexRay) | Service-oriented (SOME/IP, `ara::com`) |
| **Ngôn ngữ lập trình** | C | C++14 / C++17 |

---

### 2.2. Chi tiết phân lớp của Basic Software (BSW)
- **Services Layer (Lớp dịch vụ):** Lớp trên cùng của BSW, cung cấp các dịch vụ hệ thống cho ứng dụng thông qua RTE:
  - **System Services:** AUTOSAR OS (quản lý task, priority, interrupts), EcuM (quản lý trạng thái ECU startup/sleep/shutdown), BswM, WdgM.
  - **Memory Services:** NvM (Non-Volatile Memory Manager) quản lý lưu trữ dữ liệu không mất nguồn (EEPROM/Flash) qua các khối Native, Redundant, Dataset Block.
  - **Communication Services:** COM (đóng gói Signal thành PDU), PduR (định tuyến PDU), ComM, CanSM.
  - **Diagnostic Services:** DEM (quản lý lỗi, lưu mã DTC, Freeze Frame), DCM (xử lý chuẩn chẩn đoán UDS ISO 14229 từ tester), FiM.
  - **Crypto Services:** Csm, SecOC (bảo mật truyền thông).
- **ECU Abstraction Layer (EAL):** Trừu tượng hóa các linh kiện/thiết bị ngoại vi trên board mạch ECU (external EEPROM, external Watchdog, CAN transceiver). Lớp **IoHwAb** giúp SWC đọc/ghi tín hiệu vật lý mà không cần biết chi tiết đấu nối trên board.
- **Microcontroller Abstraction Layer (MCAL):** Lớp thấp nhất của BSW, chứa các driver trực tiếp tương tác với thanh ghi (registers) của chip MCU do nhà sản xuất chip (NXP, Infineon, Renesas, ST) cung cấp. Gồm: $\mu\text{C Drivers}$ (Mcu, Gpt, Wdg), I/O Drivers (Dio, Port, Adc, Pwm, Icu), Communication Drivers (Can, Lin, Spi, Eth), Memory Drivers (Fls, Eep).
- **Complex Device Drivers (CDD):** Lớp nằm song song BSW, dùng khi cần truy cập phần cứng đặc biệt, yêu cầu thời gian thực siêu khắt khe hoặc code cũ chưa chuẩn hóa.

---

### 2.3. Mô hình hóa SWC, Port và Interface
- **Atomic SWC vs. Composition SWC:**
  - **Atomic SWC:** Đơn vị chức năng cơ bản không thể chia nhỏ hơn, gắn cố định với một ECU ở bước System Configuration, trực tiếp chứa mã C và các Runnable Entities (gồm Application SWC, Sensor-Actuator SWC).
  - **Composition SWC:** Container chứa nhiều SWC con nhằm tổ chức kiến trúc phân cấp, không chứa mã C trực tiếp.
- **Phân loại Port & Connector:**
  - **P-Port (Provided Port):** Cung cấp dữ liệu (Sender) hoặc cung cấp dịch vụ (Server).
  - **R-Port (Required Port):** Yêu cầu nhận dữ liệu (Receiver) hoặc yêu cầu gọi dịch vụ (Client).
  - **Assembly Connector:** Nối trực tiếp P-Port của một SWC với R-Port của SWC khác **bên trong** cùng một Composition.
  - **Delegation Connector:** Nối Port của một SWC nội bộ với Port ngoài bề mặt của Composition để ủy quyền giao tiếp ra ngoài.

```text
+---------------------------------------------------------------------------------+
| Composition SWC: BodyControl                                                    |
|                                                                                 |
|   +-------------------+    Assembly Connector     +-------------------+         |
|   | SWC_LightSensor   |                           | SWC_LightController|        |
|   |  [P-Port: Light]=============================>[R-Port: Light]     |         |
|   +-------------------+                           |  [P-Port: Cmd]----+         |
|                                                   +--------||---------+         |
|                                                            ||                   |
|                                                 Delegation || Connector         |
|                                                            \/                   |
+======================================================[P-Port: ExtCmd]===========+
```

- **Sender-Receiver (S/R) vs. Client-Server (C/S) Interface:**
  - **S/R Interface:** Giao tiếp truyền dữ liệu (Data-driven), 1 chiều, 1-đến-nhiều (1:N). Dùng cơ chế **Last-Is-Best** (ghi đè dữ liệu mới nhất) hoặc FIFO Queue.
  - **C/S Interface:** Giao tiếp gọi dịch vụ/hàm (Service-driven), 2 chiều có phản hồi, hỗ trợ tham số IN, OUT, INOUT. Có thể gọi đồng bộ (Synchronous — chặn chờ kết quả) hoặc bất đồng bộ (Asynchronous).

---

### 2.4. VFB và Luồng truyền dữ liệu Intra-ECU / Inter-ECU
**Virtual Function Bus (VFB)** là bus chức năng ảo ở mức thiết kế hệ thống, giúp kết nối các SWC mà không phụ thuộc vào hạ tầng phần cứng. Sau bước System Configuration:
- **Intra-ECU Communication:** 2 SWC nằm trên cùng 1 ECU $\to$ RTE tối ưu hóa giao tiếp bằng bộ nhớ dùng chung (Shared Memory).
- **Inter-ECU Communication:** 2 SWC nằm trên 2 ECU khác nhau $\to$ Dữ liệu đi qua chuỗi module BSW truyền thông:

$$\text{SWC\_A} \xrightarrow{\text{Rte\_Write}} \text{RTE} \to \text{COM} \to \text{PduR} \to \text{CanTp/CanIf} \to \text{CanDrv} \to \text{CAN Bus} \to \text{CanDrv} \to \text{CanIf} \to \text{PduR} \to \text{COM} \to \text{RTE} \xrightarrow{\text{Rte\_Read}} \text{SWC\_B}$$

---

### 2.5. RTE, Runnable Entity & Cơ chế Chuyển đổi dữ liệu (Scaling)
- **Runnable Entity:** Đơn vị thực thi nhỏ nhất của SWC (hàm C) được OS/RTE kích hoạt.
- **Trigger Events:** `TimingEvent` (kích hoạt định kỳ 10ms, 100ms), `DataReceivedEvent` (kích hoạt ngay khi có dữ liệu mới), `InitEvent`, `SwcModeSwitchEvent`, `BackgroundEvent`.
- **Explicit vs. Implicit Communication:**
  - **Explicit (`Rte_Read`/`Rte_Write`):** Đọc/ghi trực tiếp vào bộ nhớ đệm RTE ngay tại thời điểm gọi hàm API.
  - **Implicit (`Rte_IRead`/`Rte_IWrite`):** RTE tự động tạo bản sao (*snapshot*) dữ liệu vào bộ nhớ đệm cục bộ khi Runnable bắt đầu và commit ghi lại khi Runnable kết thúc, đảm bảo tính nhất quán dữ liệu xuyên suốt quá trình tính toán.
- **Công thức Chuyển đổi dữ liệu (AUTOSAR Data Scaling):**
  $$\text{Physical Value} = (\text{Raw Value} \times \text{Scaling Factor}) + \text{Offset}$$

---

### 2.6. Quy trình phát triển AUTOSAR Methodology
1. **System Design:** Định nghĩa kiến trúc hệ thống, các SWC, VFB, Port, Interface $\to$ Xuất file System Description ARXML.
2. **System Configuration:** Mapping các SWC xuống từng ECU cụ thể, cấu hình chuỗi truyền thông $\to$ Xuất các file ECU Extract ARXML.
3. **ECU Configuration:** Cấu hình chi tiết các module BSW (OS tasks, COM parameters, NvM blocks, DEM events) trên từng ECU.
4. **RTE Code Generation:** Sử dụng công cụ RTE Generator để tự động tạo mã nguồn `Rte.c` và `Rte.h`.
5. **Application Development & Build:** Viết mã C cho các Runnable, biên dịch và liên kết toàn bộ (VD: SCons) để tạo file nhị phân chạy trên ECU.

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ tiếng Anh | Viết tắt | Giải thích tiếng Việt chuẩn theo tài liệu nguồn |
| :--- | :---: | :--- |
| **Automotive Open System Architecture** | AUTOSAR | Chuẩn kiến trúc phần mềm mở toàn cầu cho ngành ô tô. |
| **Classic Platform** | CP | Nền tảng AUTOSAR cho ECU điều khiển nhúng, tài nguyên hạn chế, thời gian thực cứng. |
| **Adaptive Platform** | AP | Nền tảng AUTOSAR cho ECU hiệu năng cao (ADAS, xe tự lái) dựa trên POSIX OS. |
| **Application Software Layer** | ASW | Lớp phần mềm ứng dụng chứa các SWC thực thi logic nghiệp vụ. |
| **Software Component** | SWC | Đơn vị đóng gói chức năng phần mềm ứng dụng tái sử dụng được. |
| **Atomic SWC** | — | SWC cơ bản không thể chia nhỏ, trực tiếp chứa mã C và Runnable. |
| **Composition SWC** | — | SWC đóng vai trò container tổ chức phân cấp các SWC con, không chứa code C. |
| **Runtime Environment** | RTE | Lớp trung gian ("Glue Layer") sinh mã tự động nối ASW với BSW. |
| **Basic Software** | BSW | Lớp phần mềm nền tảng cung cấp dịch vụ hệ thống và driver. |
| **Microcontroller Abstraction Layer** | MCAL | Lớp thấp nhất của BSW, truy cập trực tiếp thanh ghi vi điều khiển. |
| **ECU Abstraction Layer** | EAL | Lớp che giấu chi tiết thiết kế phần cứng board mạch ECU. |
| **Virtual Function Bus** | VFB | Bus chức năng ảo mô hình hóa giao tiếp giữa các SWC ở mức thiết kế. |
| **AUTOSAR XML** | ARXML | Định dạng file XML chuẩn để mô tả kiến trúc và cấu hình AUTOSAR. |
| **Sender-Receiver Interface** | S/R | Interface truyền dữ liệu tín hiệu 1 chiều (Data-driven). |
| **Client-Server Interface** | C/S | Interface gọi dịch vụ 2 chiều có phản hồi (Service-driven). |
| **Provided / Required Port** | P-Port / R-Port | Port cung cấp (P-Port) hoặc yêu cầu (R-Port) dữ liệu/dịch vụ. |
| **Assembly Connector** | — | Đầu nối trực tiếp giữa P-Port và R-Port của các SWC nội bộ. |
| **Delegation Connector** | — | Đầu nối ủy quyền giữa Port nội bộ và Port bề mặt của Composition. |
| **Runnable Entity** | Runnable | Hàm C nhỏ nhất thực thi logic của SWC, do OS/RTE kích hoạt. |
| **Non-Volatile Memory Manager** | NvM | Module BSW quản lý đọc/ghi dữ liệu không mất nguồn (EEPROM/Flash). |
| **Diagnostic Event Manager** | DEM | Module BSW quản lý, xử lý và lưu trữ sự cố lỗi (DTC, Freeze Frame). |
| **Diagnostic Communication Manager** | DCM | Module BSW quản lý truyền thông chẩn đoán chuẩn UDS với tester. |
| **PDU Router** | PduR | Module BSW định tuyến các đơn vị dữ liệu giao thức (PDU). |
| **IO Hardware Abstraction** | IoHwAb | Module trừu tượng hóa tín hiệu I/O phần cứng trên board ECU. |
| **Automotive Safety Integrity Level** | ASIL | Mức độ nghiêm ngặt an toàn chức năng theo chuẩn ISO 26262 (A đến D). |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Nhầm lẫn giữa Virtual Function Bus (VFB) và Runtime Environment (RTE)**
  - *Sai lầm:* Cho rằng VFB là một module phần mềm chạy trên ECU.
  - *Sự thật:* VFB chỉ là mô hình trừu tượng hóa ảo ở giai đoạn thiết kế (System Design). **RTE** mới là hiện thực cụ thể của VFB trên từng ECU thật được sinh mã tự động từ file ARXML.
- **Bẫy 2: Cho rằng phần mềm ứng dụng (ASW / SWC) phụ thuộc trực tiếp vào dòng chip MCU**
  - *Sai lầm:* Khi đổi vi điều khiển (ví dụ từ NXP sang Infineon), phải sửa lại mã nguồn C trong SWC.
  - *Sự thật:* SWC hoàn toàn độc lập với MCU. Khi thay đổi MCU, **chỉ có lớp MCAL phải thay đổi**, các lớp ứng dụng phía trên giữ nguyên 100%.
- **Bẫy 3: Hiểu sai vai trò của Delegation Connector**
  - *Sai lầm:* Nghĩ rằng Delegation Connector dùng để nối 2 SWC con với nhau hoặc trực tiếp xử lý truyền dữ liệu.
  - *Sự thật:* **Assembly Connector** mới nối 2 SWC con. Delegation Connector chỉ làm nhiệm vụ ủy quyền (*expose*) biến một Port nội bộ của SWC con thành Port đại diện bên ngoài của Composition SWC.
- **Bẫy 4: Nhầm lẫn cơ chế Explicit Communication và Implicit Communication trong RTE API**
  - *Sai lầm:* Cho rằng `Rte_Read`/`Rte_Write` và `Rte_IRead`/`Rte_IWrite` hoạt động giống hệt nhau.
  - *Sự thật:* `Rte_Read`/`Write` (**Explicit**) đọc/ghi trực tiếp vào bộ nhớ đệm RTE tại thời điểm gọi API. `Rte_IRead`/`IWrite` (**Implicit**) tạo bản sao (*snapshot*) vào bộ nhớ đệm cục bộ khi Runnable bắt đầu và chỉ commit lại khi kết thúc, đảm bảo tính nhất quán dữ liệu.
- **Bẫy 5: Nhầm lẫn giữa chiều của Port (P-Port / R-Port) và mô hình Interface (S/R / C/S)**
  - *Sai lầm:* Cho rằng P-Port luôn dùng với S/R và R-Port luôn dùng với C/S.
  - *Sự thật:* P-Port xác định vai trò cung cấp (Sender trong S/R, Server trong C/S); R-Port xác định vai trò yêu cầu (Receiver trong S/R, Client trong C/S). Gọi sai API (VD: gọi `Rte_Read` trên P-Port) sẽ gây lỗi biên dịch.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** What is the primary objective of the Microcontroller Abstraction Layer (MCAL) in the AUTOSAR Classic Architecture?  
A. To handle diagnostic protocols such as UDS and manage DTC fault codes.  
B. To provide direct register-level access to the MCU peripherals and isolate higher software layers from microcontroller hardware dependencies.  
C. To map application Software Components to specific ECUs across the vehicle network.  
D. To manage inter-thread execution and scheduling of Application SWCs.

- **Correct Answer:** **B**
- **Explanation:** MCAL là lớp thấp nhất trong BSW, tương tác trực tiếp với thanh ghi của vi điều khiển (MCU), giúp cách ly toàn bộ các lớp phần mềm phía trên khỏi sự phụ thuộc vào dòng chip cụ thể.

---

**Question 2:** Which AUTOSAR connector type is specifically used to link a Port of an internal SWC inside a Composition to an external boundary Port of that Composition SWC?  
A. Assembly Connector  
B. Delegation Connector  
C. Signal Flow Connector  
D. VFB Inter-ECU Connector

- **Correct Answer:** **B**
- **Explanation:** Delegation Connector nối Port của SWC con bên trong Composition với Port đại diện bên ngoài bề mặt của Composition đó để ủy quyền giao tiếp ra ngoài.

---

**Question 3:** How does Classic AUTOSAR Platform differ fundamentally from Adaptive AUTOSAR Platform regarding operating system and execution environment?  
A. Classic Platform relies on a POSIX-compliant OS, while Adaptive Platform uses an OSEK-based OS.  
B. Classic Platform executes code strictly from RAM, whereas Adaptive Platform runs code directly from ROM.  
C. Classic Platform is optimized for hard real-time control ECUs running from ROM/Flash using OSEK/AUTOSAR OS, while Adaptive Platform targets high-performance ECUs based on POSIX OS and Service-Oriented Architecture.  
D. Classic Platform relies on C++17, while Adaptive Platform strictly uses C language.

- **Correct Answer:** **C**
- **Explanation:** Classic Platform tối ưu cho các ECU điều khiển thời gian thực cứng chạy trực tiếp từ ROM/Flash dựa trên OSEK OS, trong khi Adaptive Platform dành cho các ECU hiệu năng cao (ADAS, xe tự lái) dựa trên POSIX OS và kiến trúc SOA.

---

**Question 4:** In AUTOSAR RTE data communication, what is the main characteristic of Implicit Communication (`Rte_IRead` / `Rte_IWrite`)?  
A. It directly reads or writes data from/to the RTE buffer at the exact moment the API function is invoked.  
B. It takes a data snapshot into a local buffer when the Runnable starts and commits it when the Runnable ends, ensuring data consistency throughout execution.  
C. It requires a Client-Server interface to trigger synchronous function calls.  
D. It bypasses the RTE layer and writes directly to hardware registers.

- **Correct Answer:** **B**
- **Explanation:** Implicit Communication (`Rte_IRead`/`Rte_IWrite`) tự động chụp bản sao (snapshot) dữ liệu vào bộ nhớ đệm cục bộ của Runnable khi bắt đầu và commit lại khi kết thúc, đảm bảo tính nhất quán dữ liệu.

---

**Question 5:** During which phase of the AUTOSAR Methodology are Software Components mapped to physical ECUs and the ECU Extract ARXML generated?  
A. System Design  
B. System Configuration  
C. ECU Configuration  
D. RTE Code Generation

- **Correct Answer:** **B**
- **Explanation:** Ở bước System Configuration, các SWC được ánh xạ (mapping) xuống từng ECU cụ thể và xuất ra file ECU Extract ARXML chứa cấu hình riêng cho từng ECU.
