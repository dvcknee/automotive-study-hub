# Chương 18. Tiêu chuẩn AUTOSAR

## 1. Mục tiêu chương

- Hiểu AUTOSAR là kiến trúc phần mềm ô tô mở và chuẩn hóa.
- Nắm kiến trúc ba lớp: Application Software, RTE, Basic Software trên ECU hardware.
- Biết vai trò OEM, Tier1, Tier2, Tier3 và mục tiêu transferability, scalability, maintainability.

## 2. Nội dung bài giảng

### 2.1. Vấn đề trước AUTOSAR

Xe hiện đại có nhiều ECU, sensor, actuator và microcontroller. Nếu software được viết gắn cứng vào hardware, khi thay vi điều khiển hoặc nhà cung cấp, phần mềm ứng dụng phải sửa nhiều và kiểm thử lại rất tốn kém.

AUTOSAR giải quyết bằng cách tách phần application software khỏi hardware-dependent basic software, đồng thời chuẩn hóa interface, configuration và methodology.

### 2.2. AUTOSAR là gì

AUTOSAR là Automotive Open System Architecture, một kiến trúc phần mềm chuẩn mở trong ngành ô tô, ra đời năm 2003. Mục tiêu là transferability of software, scalability to different vehicles, maintainability, product modification flexibility và hỗ trợ yêu cầu an toàn.

AUTOSAR không phải một phần mềm duy nhất mà là tiêu chuẩn kiến trúc, methodology, meta-model, interfaces và cách cấu hình cho ECU software.

### 2.3. Reference architecture

AUTOSAR Classic thường mô tả ECU software theo ba lớp trên ECU hardware: Application Software, Runtime Environment và Basic Software.

Application Software gồm các software components thực hiện chức năng xe, giao tiếp qua ports và interfaces. RTE là lớp trung gian điều phối giao tiếp giữa software components, che giấu việc chúng nằm cùng ECU hay khác ECU. Basic Software chứa các module không thuộc ứng dụng như communication, memory, diagnostics, OS, services, ECU abstraction và microcontroller abstraction.

### 2.4. RTE

RTE giống như cầu nối giữa application software và basic software cũng như giữa các components. Nó thường được generated tự động từ mô tả interface và mapping. Nhờ RTE, software component có thể ít phụ thuộc phần cứng cụ thể hơn.

Khi component được chuyển sang ECU khác, nếu interface và configuration phù hợp, phần logic ứng dụng có thể tái sử dụng nhiều hơn so với cách viết trực tiếp vào driver/hardware.

### 2.5. BSW

Basic Software cung cấp các dịch vụ nền như communication stack, diagnostic stack, memory services, OS, mode management, ECU state management, watchdog, I/O drivers và abstraction layers.

BSW giúp chuẩn hóa cách application truy cập phần cứng. Tier2 hoặc nhà cung cấp phần mềm nền có thể cung cấp BSW, còn Tier1 tích hợp ECU và software components theo yêu cầu OEM.

### 2.6. Roles trong methodology

OEM chịu trách nhiệm logical và physical system design ở mức xe. Tier1 chịu trách nhiệm thiết kế vật lý ECU và tích hợp/triển khai software components cho ECU đó. Tier2 có thể triển khai ECU basic software. Tier3 cung cấp hardware, drivers và compiler/toolchain.

AUTOSAR methodology dùng các description/model như system description, ECU extract, software component description và configuration để trao đổi giữa các bên.

### 2.7. Xu hướng

AUTOSAR Classic phù hợp ECU embedded real-time truyền thống. AUTOSAR Adaptive hướng tới nền tảng tính toán mạnh, service-oriented communication, update linh hoạt và các ứng dụng như ADAS/automated driving. Xe hiện đại thường cần kết hợp nhiều nền tảng.

## 3. Công thức / ý cần nhớ

- AUTOSAR = Automotive Open System Architecture.
- Ba lớp chính: Application Software, RTE, Basic Software.
- RTE abstract communication giữa SWC cùng ECU hoặc khác ECU.
- BSW chịu trách nhiệm chức năng nền không thuộc ứng dụng.
- OEM/Tier1/Tier2/Tier3 có vai trò khác nhau trong chuỗi phát triển.

## 4. Lỗi hay nhầm

- Nghĩ AUTOSAR là một thư viện code duy nhất; thực tế là tiêu chuẩn/methodology/architecture.
- Nhầm RTE với operating system; RTE là lớp runtime communication, OS là module trong BSW.
- Bỏ qua configuration và generated code trong AUTOSAR.


