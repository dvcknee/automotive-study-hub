# Chương 2: Tools and Equipment (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.0 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 2_Tools and equipment.pptx`  
> **Phạm vi:** Sessions 6–9 • **Chuẩn đầu ra:** `CLO1`

---

## 1. Tổng quan & Mục tiêu chương (CLO1 Mapping)

### Vai trò của Chương 2
Chương 2 trang bị năng lực thực hành và tư duy chẩn đoán hệ thống điện – điện tử ô tô hiện đại: từ dụng cụ đo cơ bản đến đồng hồ vạn năng số (DMM), máy hiện sóng số (DSO), máy quét chẩn đoán (Scan tools / OBD-II), máy phân tích khí thải, cảm biến đo áp suất dạng sóng, quy trình chẩn đoán 6 bước và công nghệ nạp phần mềm ECU **Pass-through SAE J2534**.

### Chuẩn đầu ra học phần (`CLO1`)
- **CLO1:** Vận dụng nguyên lý điện – điện tử và đo lường để thao tác an toàn với thiết bị chẩn đoán; đọc, phân tích dạng sóng, mã lỗi (DTC), thông số khí thải và áp suất nhằm khoanh vùng chính xác lỗi trên ô tô.

### Cấu trúc 7 mục con (`2.1 → 2.7`)
1. `2.1` Basic equipment *(Dụng cụ và thiết bị đo cơ bản)*
2. `2.2` Oscilloscopes *(Máy hiện sóng)*
3. `2.3` Scanners/fault code readers and analysers *(Máy quét chẩn đoán, đọc mã lỗi và bộ phân tích)*
4. `2.4` Emission testing *(Kiểm tra và phân tích khí thải)*
5. `2.5` Pressure testing *(Kiểm tra áp suất)*
6. `2.6` Diagnostic procedures *(Quy trình chẩn đoán sự cố)*
7. `2.7` Pass-through technology *(Công nghệ nạp phần mềm Pass-through SAE J2534)*

---

## 2. Kiến thức cốt lõi chi tiết (`2.1 → 2.7`)

### 2.1 Basic equipment (Dụng cụ và thiết bị đo cơ bản)
- **Đèn thử (Test Lights):**
  - *Đèn thử không nguồn (Non-powered test light):* Bóng đèn + kim đo + kẹp mass; kiểm tra sự có mặt của điện áp dương.
  - *Đèn thử có nguồn (Self-powered continuity tester):* Có pin nội bộ bên trong.
  - **Cảnh báo an toàn tuyệt đối:** **KHÔNG BAO GIỜ** dùng đèn thử có nguồn cho hệ thống túi khí (**SRS Airbag**) vì dòng từ pin nội bộ có thể kích nổ ngòi nổ túi khí (*pyrotechnic squib*).
- **Dây cầu nhảy (Jumper Wires):** Dùng nối tắt kiểm tra đoạn dây/công tắc; **luôn dùng loại có cầu chì bảo vệ** (*Fused jumper wire*). Cấm nối trực tiếp qua 2 cực ắc quy.
- **Bút thử logic (Logic Probe):** Kiểm tra mạch vi xử lý/cảm biến, hiển thị 3 trạng thái: **HIGH (`1`)**, **LOW (`0`)**, hoặc **PULSED** (xung). Trở kháng rất cao nên an toàn cho ECU (khác đèn thử sợi đốt truyền thống dễ làm hỏng transistor đầu ra ECU).
- **Đồng hồ vạn năng (Multimeters):**
  - *Analog Multimeter (kim chỉ):* Cơ cấu cuộn dây quay *D'Arsonval*, nội trở thấp $\rightarrow$ dễ gây quá tải và làm cháy IC trong ECU.
  - *Digital Multimeter (DMM / DVOM):* **Thông số bắt buộc cho ô tô: Trở kháng đầu vào (Input Impedance) tối thiểu $10\text{ M}\Omega$** để tránh hiệu ứng tải mạch (*loading effect*) làm sai lệch tín hiệu cảm biến/ECU.
  - *[Mentor bổ sung]* **Ampe kìm cảm ứng (Current / Amp Clamp):** Dùng hiệu ứng Hall đo dòng lớn (dòng đề $150 - 400\text{ A}$) hoặc dòng rò (*parasitic draw*) mà không cần ngắt mạch hay qua cầu chì $10\text{ A}$ của DMM.
- **Kỹ thuật Backprobing:** Luồn kim đo mảnh từ mặt sau giắc nối (giữa dây và gioăng chống nước) để tiếp xúc chân terminal mà không làm rách vỏ cách điện.
- **Quy tắc độ sụt áp tối đa (Maximum Voltage Drop — hệ 12V):**
  - Tổng sụt áp tối đa trên dây dẫn & giắc nối: $\le 10\%$ nguồn ($\le 1.2\text{ V}$).
  - Nhánh dương nguồn chính: $\le 0.5\text{ V}$; đường tiếp mass (Ground): $\le 0.2\text{ V}$.

---

### 2.2 Oscilloscopes (Máy hiện sóng)
- **Bản chất:** Là một vôn kế hiển thị đồ thị với **Trục đứng Y (Vertical) = Điện áp (Voltage)** và **Trục ngang X (Horizontal) = Thời gian (Time)**.
- **Dạng hiển thị:** *Waveform / Pattern / Trace*.
- **Digital Storage Oscilloscope (DSO):**
  - Số hóa điện áp và lưu vào bộ nhớ; hỗ trợ **Đóng băng/Ghi hình (Freeze/Snapshot)** để soi lỗi chập chờn xảy ra cực nhanh.
  - Tốc độ lấy mẫu rất cao (nhanh hơn khoảng $47{,}000$ lần so với thiết bị phân tích thông thường), bắt được nhiễu RFI (*glitches*) và sụt áp tức thời mà DMM bỏ sót.
  - **Triggering:** Đặt ngưỡng kích hoạt vẽ sóng theo sườn lên (*Rising slope*) hoặc sườn xuống (*Falling slope*).

---

### 2.3 Scanners / Fault code readers and analysers
- **OBD / OBD-II:** Giám sát ECU, đọc mã lỗi DTC và dữ liệu thực (*Live Data*) qua cổng **DLC 16 chân** (*Diagnostic Link Connector*).
- **5 giao thức OBD-II:** Chuẩn **ISO 15765 CAN** là **bắt buộc pháp lý** trên tất cả xe con bán tại Mỹ từ **năm 2008**. *(Liên hệ Embedded: giao thức chẩn đoán **UDS ISO 14229** chạy trực tiếp trên nền ISO 15765 CAN).*
- **Cấu trúc mã lỗi DTC (1 chữ cái + 4 chữ số):**
  - `P` (*Powertrain*): Động cơ & hộp số.
  - `B` (*Body*): Thân xe, điều hòa, túi khí.
  - `C` (*Chassis*): Khung gầm, ABS, ESP, phanh.
  - `U` (*Network/User*): Mạng truyền thông CAN Bus & giao tiếp ECU.
- **Freeze Frame (Dữ liệu đóng băng):** Lưu "ảnh chụp" các thông số động cơ (RPM, tốc độ xe, nhiệt độ nước, áp suất cổ hút) đúng thời điểm phát sinh DTC.

---

### 2.4 Emission testing (Kiểm tra và phân tích khí thải)
- **Máy phân tích 4 khí / 5 khí (4-gas / 5-gas Analyzer):**
  - **$\text{CO}$ (%):** Chỉ thị độ đậm nhạt hòa khí ($\text{CO}$ cao = hòa khí quá đậm / thiếu khí).
  - **$\text{CO}_2$ (%):** Chỉ thị hiệu suất cháy hoàn toàn (tối ưu đạt cực đại $\approx 14 - 15\%$).
  - **$\text{HC}$ (ppm):** Nhiên liệu sống chưa cháy hết ($\text{HC}$ cao = bỏ máy, mất nén, hỏng bugi).
  - **$\text{O}_2$ (%):** Oxy dư thừa ($\text{O}_2$ cao = hòa khí quá nhạt hoặc hở ống xả).
  - **$\text{NO}_x$ (ppm — máy 5 khí):** Hình thành khi nhiệt độ buồng cháy $> 1{,}370^\circ\text{C}$.
- **Hệ số dư không khí Lambda ($\lambda$) & AFR:** Điều kiện cháy lý tưởng (stoichiometric) cho xăng: **$\lambda = 1.0$**, **$\text{AFR} = 14.7 : 1$**.

---

### 2.5 Pressure testing (Kiểm tra áp suất)
- **Fuel pressure gauge kit:** Đo áp suất ống rail nhiên liệu, kiểm tra bơm xăng và van điều áp.
- **Compression tester:** Lắp vào lỗ bugi đo áp suất nén xi-lanh khi đề máy (*cranking*).
- **Automotive Pressure Transducer:** Chuyển áp suất cơ học động thành tín hiệu điện áp hiển thị sóng trên DSO; **dải đo chuẩn: $0.07\text{ psi}$ đến $500\text{ psi}$** (đo nén động, áp suất nhiên liệu, chân không cổ hút, xung khí thải).
- **Breakout Box:** Cắm nối tiếp giữa giắc ECU và bó dây xe, cung cấp các chân đo đánh số an toàn để đo DMM/DSO mà không làm hỏng vỏ dây.

---

### 2.6 Diagnostic procedures (Quy trình chẩn đoán 6 bước)
1. **Verify the customer complaint:** Xác nhận triệu chứng lỗi thực tế.
2. **Collect data / inspect system:** Đọc DTC, Freeze Frame, kiểm tra trực quan dây dẫn/ống chân không.
3. **Evaluate data / narrow down causes:** Phân tích sơ đồ mạch, Live Data để khoanh vùng nghi vấn.
4. **Isolate the fault:** Đo kiểm chính xác bằng DMM, DSO, Breakout Box.
5. **Repair the fault:** Thay thế/khắc phục đúng tiêu chuẩn kỹ thuật.
6. **Verify the repair:** Xóa DTC và chạy thử xe (*road test*) xác nhận hết lỗi hoàn toàn.

---

### 2.7 Pass-through technology (SAE J2534)
- **Khái niệm:** Thiết bị **VCI** (*Vehicle Communication Interface*) chuẩn **SAE J2534 / J2534-1** đóng vai trò cầu nối giữa PC/Laptop (chạy phần mềm OEM qua API chuẩn) và cổng OBD-II/CAN của xe.
- **Ứng dụng:** Cho phép xưởng độc lập **nạp lại phần mềm (*reprogramming / re-flashing*)**, cập nhật firmware và cấu hình ECU mà không cần mua máy chẩn đoán độc quyền của từng hãng.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 2)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Digital Multimeter (DMM)** | Đồng hồ vạn năng số | Thiết bị đo V, A, $\Omega$ hiển thị số trên màn hình LCD. |
| **Input Impedance** | Trở kháng đầu vào | Nội trở thiết bị đo; DMM ô tô yêu cầu $\ge 10\text{ M}\Omega$. |
| **Backprobing** | Đo cắm ngược giắc | Luồn kim đo mặt sau giắc nối để không làm rách vỏ dây. |
| **Digital Storage Oscilloscope (DSO)** | Máy hiện sóng số lưu trữ | Vẽ đồ thị áp theo thời gian và lưu/đóng băng dạng sóng. |
| **Diagnostic Trouble Code (DTC)** | Mã lỗi chẩn đoán | Mã 5 ký tự (P/B/C/U + 4 số) định danh sự cố hệ thống. |
| **Diagnostic Link Connector (DLC)** | Cổng kết nối chẩn đoán | Giắc OBD-II tiêu chuẩn 16 chân trên xe. |
| **Freeze Frame** | Dữ liệu đóng băng | Ảnh chụp thông số động cơ ngay tại thời điểm phát sinh DTC. |
| **Exhaust Gas Analyzer** | Máy phân tích khí thải | Đo nồng độ $\text{HC}, \text{CO}, \text{CO}_2, \text{O}_2, \text{NO}_x$ và tính $\lambda$. |
| **Pressure Transducer** | Cảm biến áp suất dạng sóng | Đổi áp suất động ($0.07 - 500\text{ psi}$) sang sóng điện áp cho DSO. |
| **Breakout Box** | Hộp kết nối chẩn đoán | Hộp cắm nối tiếp giắc ECU tạo các điểm đo an toàn. |
| **Six-stage Diagnostic Process** | Quy trình chẩn đoán 6 bước | Phương pháp chẩn đoán logic từ xác nhận lỗi đến kiểm tra sau sửa. |
| **Pass-Through (SAE J2534)** | Công nghệ nạp phần mềm J2534 | Chuẩn kết nối PC–OBD2 để re-flash/cập nhật firmware ECU. |
| **Logic Probe** | Bút thử logic | Đo trạng thái HIGH/LOW/PULSED an toàn cho mạch vi xử lý. |
| **Self-Powered Test Light** | Đèn thử có nguồn | Đèn thử có pin bên trong; **cấm dùng cho hệ thống túi khí SRS**. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Trở kháng DMM tối thiểu cho mạch ECU:** Bắt buộc $\ge 10\text{ M}\Omega$ (không dùng đồng hồ kim nội trở thấp gây sụt áp và cháy IC).
2. **Đèn thử có nguồn (Self-powered Test Light) & Túi khí SRS:** Tuyệt đối cấm dùng vì pin nội bộ có thể kích nổ túi khí.
3. **Trục tọa độ Oscilloscope:** **Trục đứng Y = Điện áp (Voltage)**, **Trục ngang X = Thời gian (Time)** — rất hay bị hỏi ngược.
4. **Mốc năm bắt buộc CAN OBD-II tại Mỹ:** Giao thức **ISO 15765 CAN** bắt buộc từ năm **2008** (không phải 1996 — năm 1996 là năm bắt đầu OBD-II nói chung).
5. **Breakout Box vs. Pass-Through (J2534):** *Breakout Box* để **trích chân đo điện bằng DMM/DSO**; *Pass-Through J2534* để **nạp/re-flash phần mềm ECU qua OBD-II**.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What is the recommended minimum internal input resistance (impedance) for a Digital Multimeter (DMM) used to diagnose sensitive automotive electronic control unit circuits?  
- A. $100\text{ k}\Omega$ | B. $1\text{ M}\Omega$ | C. $10\text{ M}\Omega$ | D. $100\text{ M}\Omega$  
> **Đáp án:** **C** — DMM cho mạch ECU ô tô bắt buộc có trở kháng đầu vào tối thiểu $10\text{ M}\Omega$ để tránh tải mạch và hỏng IC.

**Question 2:** On a Digital Storage Oscilloscope (DSO) display screen, what parameter is displayed on the vertical Y-axis?  
- A. Time duration in milliseconds | B. Signal frequency in Hertz | C. Voltage amplitude | D. Current amperage  
> **Đáp án:** **C** — Trục đứng Y hiển thị biên độ điện áp, trục ngang X hiển thị thời gian.

**Question 3:** In which year did the ISO 15765 Controller Area Network (CAN) protocol become legally mandatory for all OBD2-compliant passenger vehicles sold in the United States?  
- A. 1996 | B. 2001 | C. 2008 | D. 2014  
> **Đáp án:** **C** — Chuẩn ISO 15765 CAN bắt buộc pháp lý trên toàn bộ xe con mới tại Mỹ từ năm 2008.

**Question 4:** An automotive pressure oscilloscope transducer used with a lab scope can accurately measure dynamic pressures across what operational range?  
- A. 0.01 psi to 50 psi | B. 0.07 psi to 500 psi | C. 10 psi to 1000 psi | D. 50 psi to 5000 psi  
> **Đáp án:** **B** — Cảm biến áp suất dạng sóng ô tô hoạt động trong dải chuẩn từ $0.07\text{ psi}$ đến $500\text{ psi}$.

**Question 5:** What is the primary function of a Pass-Through device compliant with the SAE J2534 standard?  
- A. To measure maximum ignition spark voltage surges  
- B. To allow a PC/laptop to reprogram or re-flash vehicle Electronic Control Modules via the OBD-II port  
- C. To isolate high-voltage battery packs on hybrid electric vehicles  
- D. To analyze exhaust gas emissions before entering the catalytic converter  
> **Đáp án:** **B** — SAE J2534 là giao diện phần cứng cho phép PC nạp lại phần mềm (reprogram/re-flash) cho ECU qua cổng OBD-II.
