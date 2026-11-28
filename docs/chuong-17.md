# Chương 17. Quy trình phát triển phần mềm ô tô

## 1. Mục tiêu chương

- Nắm các pha phát triển: requirements, analysis, architecting, design, implementation, testing.
- Hiểu V-model và Agile trong bối cảnh automotive.
- Biết requirements, variant management, integration stages và testing strategies.

## 2. Nội dung bài giảng

### 2.1. Software development process

Quy trình phát triển phần mềm cung cấp cấu trúc và kỷ luật cho việc phát triển. Nó mô tả phases, activities, tasks và actors, giúp đội ngũ lớn cùng làm việc có kiểm soát.

Các pha chính gồm requirements engineering, software analysis, software architecting, software design, implementation và testing. Trong ô tô, mỗi pha cần traceability vì lỗi có thể ảnh hưởng an toàn và chi phí thay đổi cao.

### 2.2. Requirements engineering

Requirement là điều kiện hoặc khả năng mà người dùng/hệ thống cần để đạt mục tiêu, hoặc yêu cầu phải thỏa hợp đồng, tiêu chuẩn, specification. Trong ô tô, specification có thể rất dài và phải rõ ràng vì OEM và supplier phụ thuộc vào nó.

Requirements được phân rã từ mức xe xuống subsystem, ECU, software component và test case. Một requirement mơ hồ có thể gây hiểu nhầm giữa OEM và supplier, dẫn tới sửa đổi tốn kém.

### 2.3. V-model

V-model thể hiện phát triển và kiểm thử tương ứng. Bên trái là phân tích và thiết kế từ mức hệ thống xuống component; bên phải là kiểm thử từ unit/component lên integration/system/acceptance.

Ưu điểm của V-model là rõ traceability giữa requirement và test. Nó phù hợp ngành cần an toàn và kiểm soát thay đổi. Nhược điểm là kém linh hoạt nếu requirement thay đổi liên tục.

### 2.4. Agile trong automotive

Agile giúp phát triển lặp, phản hồi nhanh và linh hoạt. Tuy nhiên trong automotive, Agile phải kết hợp với requirement management, safety, hardware dependency và release plan dài hạn. Không thể áp dụng tùy tiện như web software.

Thực tế thường dùng hybrid process: mức hệ thống vẫn giữ kiểm soát kiểu V-model, còn nhóm software có thể dùng iterative/agile cho component, tool hoặc function development.

### 2.5. Variant management

Một nền tảng xe có nhiều biến thể theo thị trường, động cơ, hộp số, option, luật khí thải, cấu hình cảm biến và trim level. Variant management quản lý sự khác nhau này để tránh tạo quá nhiều codebase riêng lẻ.

Cần configuration, feature model, parameterization và build management để đảm bảo đúng phần mềm cho đúng xe.

### 2.6. Integration và testing

Integration diễn ra nhiều cấp: software component integration, ECU integration, network integration, vehicle integration. Testing gồm unit test, component test, integration test, system test, regression test, HIL/SIL/MIL và road test.

Chiến lược kiểm thử phải bao phủ normal cases, boundary cases, fault injection, timing, communication, safety và variant configurations.

## 3. Công thức / ý cần nhớ

- Phases: requirements → analysis → architecture → design → implementation → testing.
- V-model nhấn mạnh traceability giữa thiết kế và kiểm thử.
- Automotive requirement phải rõ, kiểm chứng được và quản lý thay đổi chặt chẽ.
- Variant management cực kỳ quan trọng trong xe.
- Testing nhiều cấp: unit, integration, system, vehicle, HIL/SIL/MIL.

## 4. Lỗi hay nhầm

- Nghĩ requirement là mô tả chung chung; requirement tốt phải atomic, rõ và testable.
- Áp Agile mà bỏ traceability/safety.
- Chỉ test trên máy tính mà không nghĩ tới integration với ECU và xe thật.


