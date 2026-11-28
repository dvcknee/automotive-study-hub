# Lời mở đầu — DIC201 (Digital Circuits)

**Hello mấy đứa,**

**Môn DIC201 – Digital Circuits (Kỹ thuật số), có thể nói đây là một trong những môn nền tảng quan trọng nhất của khối ngành IC/Digital. Đây không phải môn “học cho biết”, mà là môn xây nền cho toàn bộ hướng đi digital sau này, đặc biệt nếu mấy đứa theo chuyên ngành BIT\_IC hoặc các hướng thiết kế mạch số, FPGA, SoC, Embedded.**

**Về nội dung, môn học đi từ những khái niệm cơ bản nhất như: hệ đếm, cổng logic, đại số Boolean, rút gọn biểu thức, Karnaugh Map… cho đến thiết kế mạch tổ hợp, mạch tuần tự, flip-flop, thanh ghi, bộ đếm, FSM. Sau đó mở rộng sang programmable logic (SPLD, CPLD, FPGA), bộ nhớ (RAM, ROM, Flash), xử lý và truyền dữ liệu, chuyển đổi ADC/DAC, vi điều khiển, SoC và cả công nghệ IC như CMOS, TTL, ECL. Nghĩa là mấy đứa sẽ đi một vòng từ mức logic cơ bản cho tới cách một hệ thống số hoàn chỉnh hoạt động trong thực tế.**

**Ngoài kiến thức kỹ thuật, syllabus cũng nhấn mạnh kỹ năng thực hành và tư duy hệ thống. Mấy đứa sẽ có 3 lab lớn (mỗi lab 10%), 2 assignment (mỗi cái 7.5%), 3 progress test, và final chiếm 40%. Đặc biệt final gồm 50 câu trắc nghiệm, bao phủ toàn bộ 15 chương. Vì vậy nếu chỉ học “chống cháy” theo từng giai đoạn mà không hệ thống lại tổng thể thì rất dễ hổng kiến thức.**

**Chính vì tính chất đó, anh sẽ không làm tài liệu tóm tắt ngắn gọn kiểu “học nhanh qua môn”. Thay vào đó, anh cung cấp bộ slide tổng hợp dựa trên nội dung chương trình và các giáo trình chính**  ***Digital Fundamentals*** **– Thomas L. Floyd**

**Các slide này không chỉ để ôn thi, mà để mấy đứa hiểu được bản chất: tại sao phải rút gọn biểu thức? Tại sao synchronous counter tốt hơn asynchronous trong nhiều trường hợp? Vì sao CMOS dần thay thế TTL? FPGA thực chất bên trong gồm những gì?**

**Riêng môn này, anh khuyến khích bạn nào đã xác định theo mảng digital thì nên học thật kỹ, đọc kỹ textbook, làm đầy đủ bài tập Edunext, lab và assignment. Đây là nền móng cho Digital IC Design, RTL design, verification, FPGA implementation, và cả embedded system sau này. Nếu phần này yếu, lên các môn sau sẽ rất vất vả.**

**Về kỳ thi final, theo kinh nghiệm thì sẽ có link câu hỏi ôn tập riêng, và nếu ôn kỹ thì tỉ lệ trúng rất cao > 90 % .Mấy đứa có thể sử dụng bộ slide này để tham khảo khi thầy cô yêu cầu thuyết trình hoặc làm assignment. Trong tài liệu, anh sẽ:**

**Gợi ý khi thuyết trình thì cần nói được những ý chính nào (ví dụ: với K-map phải nói được mục tiêu tối giản; với flip-flop phải nói được bảng trạng thái và đặc tính kích).**

**Mục tiêu cuối cùng không phải chỉ qua môn, mà là xây được một nền tảng digital đủ vững để sau này khi học FPGA, VHDL, thiết kế SoC hay làm project thực tế, mấy đứa không bị “ngợp”. Môn này học kỹ một lần, lợi cả 3–4 năm sau.**