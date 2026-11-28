# Chương 16. Kiến trúc phần mềm: góc nhìn và tài liệu hóa

## 1. Mục tiêu chương

- Hiểu định nghĩa software architecture là cấu trúc cấp cao, discipline tạo cấu trúc và documentation của cấu trúc.
- Biết các high-level structures: software components, ECUs, functions, requirements.
- Nắm các architectural views và mối liên hệ với mô hình 4+1 view.

## 2. Nội dung bài giảng

### 2.1. Vì sao cần kiến trúc

Hệ thống càng lớn, con người càng khó nhìn toàn bộ chức năng, subsystem, component và module. Kiến trúc giúp chia hệ thống thành các cấu trúc cấp cao để suy luận, giao tiếp và ra quyết định.

Trong ô tô, kiến trúc còn khó hơn vì phần mềm phân tán trên nhiều ECU, liên quan an toàn, thời gian thực, phần cứng, mạng truyền thông và nhiều nhà cung cấp.

### 2.2. Định nghĩa software architecture

Software architecture là các cấu trúc cấp cao của hệ thống phần mềm, ngành tạo ra các cấu trúc đó và tài liệu hóa chúng. Các cấu trúc này giúp ta reason about the system: hiểu chức năng, phụ thuộc, phân bố, giới hạn và rủi ro.

Architecture không chỉ là sơ đồ đẹp. Nó là tập hợp quyết định: component nào tồn tại, interface nào dùng, chức năng phân bổ ra sao, ECU nào chạy gì, dữ liệu đi qua bus nào và nguyên tắc thiết kế nào phải tuân thủ.

### 2.3. High-level structures

Software components/blocks có thể là class, module C, XML configuration hoặc subsystem logic. Hardware components gồm ECU, sensor, actuator, communication bus. Functions mô tả chức năng hoặc property người dùng/xe cần.

Một chức năng cấp xe có thể phân tán trên nhiều ECU. Ví dụ tính tốc độ xe có thể dùng wheel speed sensors, ABS ECU, gateway, instrument cluster và software component hiển thị.

### 2.4. Architectural views

Một hệ thống phức tạp cần nhiều view. Logical view mô tả chức năng và software components. Physical view mô tả ECU, bus, sensor, actuator. Development view mô tả module/code organization. Process/runtime view mô tả tiến trình, task, timing và communication.

Mô hình 4+1 view giúp tách góc nhìn cho stakeholder khác nhau. OEM, supplier, tester, safety engineer và software developer không cần cùng một sơ đồ chi tiết, nhưng cần các view nhất quán với nhau.

### 2.5. Documentation

Kiến trúc phải được tài liệu hóa đủ rõ để người khác hiểu, phát triển, kiểm thử và bảo trì. Tài liệu tốt phải nêu context, assumptions, decisions, interfaces, constraints, rationale và traceability tới requirements.

## 3. Công thức / ý cần nhớ

- Architecture = high-level structures + discipline + documentation.
- Views giúp nhìn hệ thống từ nhiều góc: logical, physical, development, runtime/process.
- Automotive architecture phải xét ECU, bus, sensor, actuator và safety.
- Tài liệu kiến trúc cần ghi cả quyết định và lý do.

## 4. Lỗi hay nhầm

- Nghĩ architecture là vẽ một sơ đồ duy nhất.
- Bỏ qua physical allocation: component chạy trên ECU nào rất quan trọng trong xe.
- Không cập nhật tài liệu khi architecture thay đổi.


