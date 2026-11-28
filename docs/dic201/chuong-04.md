# Chương 4 — Đại số Boolean & Karnaugh Map

<SlideViewer url="https://docs.google.com/presentation/d/16-3NwRa1bNxK_LJWPwenJLNufuDbj9NrZ6emMD7wWEw/edit?usp=drive_link" title="Slide Chương 4 — Đại số Boolean & Karnaugh Map" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

Tốt, bây giờ chúng ta đi vào phần Đại số Boolean và các phương pháp tối giản logic — đây là phần cực kỳ quan trọng trong thiết kế mạch số. Các em cần nắm thật chắc vì nó xuất hiện trong cả thi lý thuyết lẫn thiết kế thực tế.

# 1️ Đại số Boolean – Nền tảng của Logic số

Đại số Boolean do nhà toán học George Boole xây dựng.

Đây là hệ toán học chỉ làm việc với hai giá trị:

- 0 (LOW)
- 1 (HIGH)

Trong mạch điện tử số:

- 0 ↔ mức điện áp thấp
- 1 ↔ mức điện áp cao

 Đại số Boolean dùng để:

- Mô tả hoạt động cổng logic
- Phân tích mạch tổ hợp
- Thiết kế và tối ưu mạch số

Nếu không hiểu phần này, chúng ta sẽ không thể rút gọn mạch hoặc thiết kế PLD hiệu quả.

## 2️ Các Định Luật và 12 Quy Tắc Quan Trọng

Đây là công cụ để rút gọn biểu thức logic.

Các nhóm định luật cần nhớ:

###  Luật cơ bản

- A + 0 = A
- A · 1 = A
- A + 1 = 1
- A · 0 = 0

###  Luật lũy đẳng

- A + A = A
- A · A = A

###  Luật bù

- A + A’ = 1
- A · A’ = 0

###  Luật giao hoán

- A + B = B + A
- A · B = B · A

###  Luật kết hợp

- (A + B) + C = A + (B + C)
- (A · B) · C = A · (B · C)

###  Luật phân phối

- A(B + C) = AB + AC
- A + BC = (A + B)(A + C)

 Các em phải thuộc và hiểu bản chất, vì đây là chìa khóa để rút gọn bằng tay.

## 3️ Định lý De Morgan – Cực kỳ quan trọng

Định lý này cho phép biến đổi giữa AND và OR khi có phủ định.

Hai công thức cần nhớ:

- (AB)’ = A’ + B’
- (A + B)’ = A’B’

Ý nghĩa quan trọng:

- Cổng NAND tương đương với OR có đầu vào bị đảo (Negative-OR)
- Cổng NOR tương đương với AND có đầu vào bị đảo (Negative-AND)

 Nhờ định lý này, chúng ta có thể:

- Phân tích mạch chỉ dùng NAND
- Phân tích mạch chỉ dùng NOR
- Chuyển đổi dạng mạch để tối ưu phần cứng


## 4️ K-Map (Karnaugh Map) – Tối giản trực quan

Bản đồ Karnaugh do Maurice Karnaugh đề xuất.

Dùng để:

- Tối giản biểu thức SOP (Sum of Products)
- Tối giản biểu thức POS (Product of Sums)

Phù hợp nhất cho:

- Hàm có tối đa 4 biến (2, 3, 4 biến)

Nguyên tắc:

- Nhóm các ô 1 theo lũy thừa của 2 (1,2,4,8)
- Nhóm càng lớn → biểu thức càng đơn giản
- Ưu tiên nhóm lớn nhất trước

 K-Map giúp giảm số cổng logic → giảm IC → giảm chi phí.


## 5️ Phương pháp Quine–McCluskey

Đây là phương pháp đại số hóa K-map.

Được phát triển bởi:

- Willard Quine
- Edward J. McCluskey

Ưu điểm:

- Có thể áp dụng cho nhiều biến (>4 biến)
- Phù hợp cho máy tính xử lý

Nhược điểm:

- Làm tay khá dài
- Không trực quan như K-map

Phương pháp này là nền tảng cho các công cụ tối ưu hóa tự động.

---

## 6️ Ứng dụng trong thiết kế bằng HDL (VHDL)

Trong thực tế, chúng ta không rút gọn bằng tay khi thiết kế hệ lớn.

Thay vào đó, ta dùng:

- VHDL
- Verilog

Các phần mềm tổng hợp (synthesis tools) sẽ:

- Tự động tối giản logic
- Áp dụng thuật toán tương tự Quine–McCluskey
- Tạo netlist tối ưu cho FPGA hoặc ASIC

Vì vậy, hiểu Boolean giúp:

- Viết HDL đúng
- Phân tích mạch sau khi tổng hợp
- Debug khi thiết kế sai