# Chương 1: Electrical and Electronic Principles (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — Pilot `AEE301`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf` (Tom Denton, 5th Ed.), `Chapter 1_Electrical and electronic principles (1).pptx`  
> **Phạm vi:** Sessions 1–5 • **Chuẩn đầu ra:** `CLO1`

---

## 1. Tổng quan & Mục tiêu chương (CLO1 Mapping)

### Vai trò của Chương 1
Chương 1 là nền tảng lý thuyết cốt lõi cho toàn bộ môn **AEE301**, đi từ bản chất nguyên tử của dòng điện, các định luật mạch điện cơ bản, linh kiện bán dẫn, điện tử số, kiến trúc vi xử lý/vi điều khiển cho đến lý thuyết đo lường, cảm biến, cơ cấu chấp hành và phương pháp đo kiểm trên ô tô hiện đại.

### Chuẩn đầu ra học phần (`CLO1`)
- **CLO1:** Hiểu và vận dụng được các nguyên lý điện, điện tử, lý thuyết mạch và đo lường cơ bản để phân tích, tính toán và giải thích cơ chế hoạt động của linh kiện, cảm biến, cơ cấu chấp hành và ECU trên ô tô.

### Danh mục 9 mục con (`1.1 → 1.9`)
1. `1.1` Safe Working Practices *(Thực hành làm việc an toàn)*
2. `1.2` Basic electrical principles *(Nguyên lý điện cơ bản)*
3. `1.3` Electronic components and circuits *(Linh kiện và mạch điện tử)*
4. `1.4` Digital Electronics *(Điện tử kỹ thuật số)*
5. `1.5` Microprocessor systems *(Hệ thống vi xử lý)*
6. `1.6` Measurement *(Lý thuyết đo lường và sai số)*
7. `1.7` Sensors *(Cảm biến ô tô)*
8. `1.8` Actuators *(Cơ cấu chấp hành)*
9. `1.9` Testing electronic components, sensors and actuators *(Kiểm tra linh kiện, cảm biến và cơ cấu chấp hành)*

---

## 2. Kiến thức cốt lõi chi tiết (`1.1 → 1.9`)

### 1.1 Safe Working Practices (Thực hành làm việc an toàn)
- **Các mối nguy hiểm điện chính trong xưởng:**
  - **Điện giật cao áp (Electric shock):** Hệ thống đánh lửa cao áp (*HT Ignition*, lên tới $50{,}000\text{ V}$) và hệ thống pin/mô-tơ cao áp trên xe Hybrid/EV ($> 300\text{ V}$ AC/DC).
  - **Axit ắc quy (Battery acid):** Dung dịch $H_2SO_4$ ăn mòn mạnh. Dính mắt phải rửa ngay bằng nước sạch và đến cơ sở y tế; dính da rửa nước sạch hoặc dung dịch baking soda để trung hòa.
  - **Khí cháy nổ (Hydrogen gas):** Quá trình nạp/xả ắc quy sinh khí $H_2$ dễ nổ — cấm tia lửa, lửa hở, hút thuốc hoặc đặt dụng cụ kim loại bắc ngang 2 cọc bình.
  - **Ngắn mạch & cơ khí:** Tháo trang sức kim loại (nhẫn, đồng hồ) tránh bỏng nhiệt do chạm cực dương; cẩn thận cánh quạt và dây đai khi động cơ chạy.
- **Quy tắc tháo/lắp ắc quy 12V:** **Tháo cực Âm (`-` / Ground) TRƯỚC**, **Lắp cực Âm SAU CÙNG** để tránh cờ-lê chạm vào thân xe gây đoản mạch, phát tia lửa điện và bỏng nhiệt.
- **An toàn xe Hybrid / EV (HEV/EV):**
  - Đeo găng tay cách điện **Class 0** (chịu $1{,}000\text{ V}$), kiểm tra độ kín hơi trước mỗi lần dùng.
  - Sau khi rút **High-Voltage Service Plug** (cầu chì ngắt cao áp), chờ **tối thiểu 5 phút** để tụ điện trong Inverter xả hết điện.
  - Cáp cao áp có **màu cam** đặc trưng — tuyệt đối không cắt/trích dây.
  - Áp dụng **Quy tắc một tay (One-hand rule)** khi đo hệ thống chưa xác nhận hạ áp để tránh dòng điện đi qua tim.
  - Xác nhận bằng DMM (dải $400\text{ VDC}$ hoặc $1{,}000\text{ VDC}$) về $0\text{ V}$ trước khi thao tác cơ khí.
- **An toàn túi khí (SRS Airbag):** Kích nổ bằng hạt nổ *pyrotechnic*. Sau khi ngắt ắc quy, tụ dự phòng trong ECU túi khí vẫn giữ điện — *[Mentor bổ sung]* thời gian chờ xả tùy hãng OEM (thường từ 90 giây đến 10 phút, một số tài liệu khuyến nghị tới 30 phút để an toàn tuyệt đối; luôn tra cứu hướng dẫn hãng).

---

### 1.2 Basic electrical principles (Nguyên lý điện cơ bản)
- **Cấu trúc nguyên tử & Vòng hóa trị (Valence ring):**
  - $\le 3$ electron ngoài cùng: **Vật liệu dẫn điện (Conductor)** — VD: Đồng ($\rho \approx 1.7 \times 10^{-8}\ \Omega\cdot\text{m}$).
  - $\ge 5$ electron ngoài cùng: **Vật liệu cách điện (Insulator)** — VD: PVC, thủy tinh.
  - Đúng $4$ electron ngoài cùng: **Vật liệu bán dẫn (Semiconductor)** — VD: Silicon, Germanium.
- **Dòng điện ($I$):** $1\text{ A} = 6.25 \times 10^{18}\text{ electron/giây} = 1\text{ C/s}$.
  - *Chiều quy ước (Conventional flow):* từ Dương (`+`) sang Âm (`-`).
  - *Chiều electron thực tế (Electron drift):* từ Âm (`-`) sang Dương (`+`).
- **3 hiệu ứng thuận nghịch của dòng điện:**
  1. **Hiệu ứng Nhiệt (Heating):** Bóng đèn dây tóc, sấy kính.
  2. **Hiệu ứng Từ (Magnetic):** Cuộn hút rơ-le, máy khởi động, máy phát.
  3. **Hiệu ứng Hóa học (Chemical):** Phản ứng nạp/xả trong ắc quy chì–axit.
- **Các công thức & định luật cốt lõi:**
  - **Điện trở dây dẫn:** $R = \rho \dfrac{L}{A}$ (phụ thuộc 4 yếu tố: chiều dài $L$, tiết diện $A$, vật liệu $\rho$, và nhiệt độ $T$).
  - **Định luật Ohm:** $V = I \cdot R \iff I = \dfrac{V}{R},\; R = \dfrac{V}{I}$.
  - *[Mentor bổ sung]* **Công suất điện (Electrical Power):** $P = V \cdot I = I^2 R = \dfrac{V^2}{R}$ (đơn vị: Watt, $\text{W}$).
  - *[Mentor bổ sung]* **Độ sụt áp (Voltage Drop):** $V_{\text{drop}} = I \cdot R_{\text{wire/contact}}$ — nền tảng để chẩn đoán tiếp xúc kém, dây mass bẩn trên ô tô.
  - **Định luật Kirchhoff:** **KVL** ($\sum V = 0$ trong vòng kín) và **KCL** ($\sum I_{\text{in}} = \sum I_{\text{out}}$ tại nút mạng).
  - **Định luật bổ trợ:** Faraday, Lenz, Ampère, Quy tắc bàn tay phải Fleming.
- **So sánh mạch Nối tiếp vs. Song song:**
  - **Nối tiếp (Series):** $I$ bằng nhau mọi điểm; $R_{\text{total}} = R_1 + R_2 + \dots + R_n$; $V_{\text{source}} = V_1 + V_2 + \dots + V_n$.
  - **Song song (Parallel):** $V$ bằng nhau trên các nhánh; $I_{\text{total}} = I_1 + I_2 + \dots + I_n$; $\dfrac{1}{R_{\text{total}}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots + \dfrac{1}{R_n}$ (dòng ưu tiên qua nhánh có $R$ nhỏ hơn).
- **3 sự cố mạch cơ bản:** Mạch hở (*Open circuit*), Đoản mạch (*Short circuit*), và Điện trở cao bất thường (*High resistance circuit* — gây sụt áp lớn).

---

### 1.3 Electronic components and circuits (Linh kiện và mạch điện tử)
- **Linh kiện thụ động & chủ động (Passive & Active Components):**
  - **Resistor (Điện trở):** Hạn dòng / phân áp; gồm cố định (*Fixed*), biến trở (*Potentiometer / Rheostat*), điện trở nhiệt (*Thermistor*).
  - **Capacitor (Tụ điện):** Tích trữ năng lượng dạng điện trường giữa 2 bản cực cách nhau bởi chất điện môi (*Dielectric*).
  - **Diode (Đi-ốt):** Van bán dẫn một chiều (tiếp giáp P–N); dẫn khi phân cực thuận (*Forward bias*, sụt áp $\approx 0.6 - 0.7\text{ V}$ với Si), chặn khi phân cực ngược (*Reverse bias*).
  - *[Mentor bổ sung]* **Clamping / Flyback Diode:** Đi-ốt mắc song song ngược cực với cuộn dây rơ-le hoặc kim phun để dập xung điện áp ngược (*Inductive spike / Back-EMF*) bảo vệ transistor trong ECU.
  - **Zener Diode:** Dẫn ngược ổn định khi điện áp ngược đạt ngưỡng *Zener breakdown voltage* $\rightarrow$ dùng để ổn áp.
  - **Transistor (BJT / MOSFET):** Đóng vai trò công tắc bán dẫn tốc độ cao (*Solid-state switch*) hoặc bộ khuếch đại (*Amplifier*). *[Mentor bổ sung]* BJT điều khiển bằng dòng điện chân Base; MOSFET điều khiển bằng điện áp chân Gate (rất phổ biến trong mạch lái tải Low-side / High-side của ECU).
  - **IC (Integrated Circuit):** Tích hợp hàng nghìn tới hàng triệu linh kiện trên một chip silicon.
- **Op-Amp (Bộ khuếch đại thuật toán — VD: IC 741):** Bộ khuếch đại vi sai, trở kháng vào cực cao, hệ số khuếch đại DC rất lớn (tới $100{,}000$), dùng làm *buffer* hoặc khuếch đại tín hiệu cảm biến yếu.
- **Mạch xử lý tín hiệu đặc thù trên ô tô:**
  - **Wheatstone Bridge (Cầu Wheatstone):** 4 điện trở đo biến thiên điện trở cực nhỏ (cảm biến biến dạng *strain gauge*, cảm biến áp suất MAP).
  - **Schmitt Trigger:** Mạch so sánh có tính trễ (*hysteresis*), biến sóng tương tự/sóng sin thành **xung vuông kỹ thuật số** sắc nét cho MCU.
  - **Mạch định thời CR & Bộ lọc (Low-pass / High-pass Filter):** Điện áp nạp tụ tuân theo:
    $$V_c = V \cdot \left(1 - e^{-\frac{t}{C \cdot R}}\right)$$
  - **ADC & DAC:** **ADC** (*Analogue-to-Digital Converter*) số hóa tín hiệu cảm biến cho ECU; **DAC** (*Digital-to-Analogue Converter*) chuyển ngược lại thành điện áp tương tự.

---

### 1.4 Digital Electronics (Điện tử kỹ thuật số)
- **Hệ nhị phân:** 2 mức logic **HIGH (`1`)** và **LOW (`0`)**; mỗi chữ số là 1 **Bit**.
- **Bảng cổng Logic cơ bản:**

| Cổng Logic | Biểu thức | Quy tắc đầu ra | Tương đương cơ điện |
| :--- | :---: | :--- | :--- |
| **NOT (Inverter)** | $F = \bar{X}$ | Đảo ngược trạng thái vào | Công tắc thường đóng (NC) |
| **AND** | $F = X \cdot Y$ | Ra `1` chỉ khi TẤT CẢ vào là `1` | 2 công tắc mắc **Nối tiếp** |
| **OR** | $F = X + Y$ | Ra `1` khi ÍT NHẤT MỘT vào là `1` | 2 công tắc mắc **Song song** |
| **NAND** | $F = \overline{X \cdot Y}$ | Đảo của AND | — |
| **NOR** | $F = \overline{X + Y}$ | Đảo của OR | — |
| **XOR** | $F = X \oplus Y$ | Ra `1` khi 2 đầu vào **KHÁC NHAU** | — |

- **Combinational vs. Sequential Logic:**
  - **Combinational Logic (Tổ hợp):** Đầu ra chỉ phụ thuộc đầu vào hiện tại — **KHÔNG có bộ nhớ**.
  - **Sequential Logic (Tuần tự):** Đầu ra phụ thuộc cả đầu vào hiện tại và trạng thái trước đó — **CÓ bộ nhớ** (dùng **Flip-Flop / Bistable** làm ô nhớ 1-bit, ghép thành **Registers**).
- **Bộ nhớ:**
  - **RAM:** Ghi/đọc tạm thời, khả biến (*Volatile* — mất dữ liệu khi tắt nguồn).
  - **ROM:** Chỉ đọc, bất biến (*Non-volatile* — giữ chương trình khi tắt nguồn).
  - *[Mentor bổ sung]* **Flash / EEPROM:** Bộ nhớ bất biến có thể xóa và ghi lại bằng điện — dùng trong ECU ô tô để lưu firmware, bảng map hiệu chỉnh và mã lỗi chẩn đoán (DTC).

---

### 1.5 Microprocessor systems (Hệ thống vi xử lý)
- **Kiến trúc Microcomputer:** Gồm 3 khối **CPU**, **Memory**, **I/O Ports** nối qua 3 tuyến Bus: **Data Bus**, **Address Bus**, **Control Bus**.
- **Microcontroller (Vi điều khiển — nền tảng của ECU ô tô):** Tích hợp toàn bộ CPU, RAM, ROM/Flash, I/O, Clock, Timer, ADC/DAC lên **một chip silicon duy nhất** *(liên hệ thực hành: dòng STM32 trên lộ trình Embedded của bạn chính là Microcontroller)*.
- **Chu kỳ Fetch – Decode – Execute:** CPU lấy lệnh từ bộ nhớ qua Address/Data Bus (*Fetch*) $\rightarrow$ Control Unit giải mã (*Decode*) $\rightarrow$ ALU tính toán và xuất kết quả ra thanh ghi/ngoại vi (*Execute*).
- **6 giai đoạn phát triển phần mềm (theo slide):** Phân tích yêu cầu $\rightarrow$ Xác định nhiệm vụ $\rightarrow$ Thiết kế sơ đồ khối $\rightarrow$ Lập mã (*Coding*) $\rightarrow$ Kiểm thử/gỡ lỗi (*Debugging*) $\rightarrow$ Bảo trì.

---

### 1.6 Measurement (Lý thuyết đo lường và sai số)
- **Nguyên lý:** Biến đổi đại lượng vật lý (*Measurand*) thành tín hiệu điện qua cảm biến (*Transducer*).
- **Đo lường xâm nhập (Invasive Measurement):** Thiết bị đo làm thay đổi chính mạch đang đo (VD: vôn kế có nội trở thấp gây sụt áp giả trên mạch cảm biến $\rightarrow$ DMM dùng cho ô tô phải có trở kháng đầu vào $\ge 10\text{ M}\Omega$).
- **8 thông số đặc tính & sai số đo lường:**
  1. **Accuracy (Độ chính xác):** Mức độ gần với giá trị thực.
  2. **Resolution (Độ phân giải):** Độ biến thiên nhỏ nhất hiển thị được.
  3. **Hysteresis (Độ trễ):** Sai khác giữa chiều tăng và chiều giảm qua cùng một điểm đo.
  4. **Repeatability (Độ lặp lại):** Mức độ trùng khớp khi đo lặp lại cùng điều kiện.
  5. **Zero error / Zero shift (Sai số điểm 0):** Lệch khác 0 khi đầu vào bằng 0.
  6. **Linearity (Độ tuyến tính):** Mức độ bám sát đường thẳng tỷ lệ thuận.
  7. **Sensitivity / Scale factor (Độ nhạy):** $\Delta \text{Output} / \Delta \text{Input}$.
  8. **Response time (Thời gian đáp ứng):** Thời gian tín hiệu ra đạt ổn định sau khi đầu vào đổi.

---

### 1.7 Sensors (Cảm biến ô tô)
- **Cảm biến nhiệt độ:**
  - **Thermistor:** Oxit kim loại bán dẫn. **NTC** (*Negative Temperature Coefficient*): Nhiệt độ TĂNG $\rightarrow$ Điện trở GIẢM (dùng cho ECT — nước làm mát, IAT — khí nạp). **PTC**: Nhiệt độ TĂNG $\rightarrow$ Điện trở TĂNG.
  - **Thermocouple:** Hiệu ứng Seebeck tại mối nối 2 kim loại khác nhau, dùng đo nhiệt độ cực cao (khí thải).
- **Cảm biến vị trí & tốc độ (Trọng tâm thi FE):**
  - **Inductive Sensor (Cảm ứng từ / Từ trở):** Cuộn dây + nam châm vĩnh cửu. Bánh răng thép quay làm biến thiên từ thông $\rightarrow$ phát sóng **AC hình sin** có **cả biên độ lẫn tần số tăng tỷ lệ với tốc độ quay**.
  - **Hall Effect Sensor (Hiệu ứng Hall):** Phiến bán dẫn *Gallium Arsenate* + nam châm + cánh chắn (*shutter wheel*) + mạch *Schmitt Trigger*. Phát ra **xung vuông kỹ thuật số** có **biên độ CỐ ĐỊNH** (VD: $0 - 5\text{ V}$ hoặc $0 - 12\text{ V}$) **không phụ thuộc tốc độ quay** (đo được từ tốc độ bằng 0 — *zero speed*).
- *[Mentor bổ sung — Mở rộng nhanh theo Tom Denton Ch. 1.7]* Một số cảm biến phổ biến khác cũng hay gặp ở Chương 1 & các chương sau: **Potentiometer** (cảm biến vị trí bướm ga TPS), **Piezoelectric** (cảm biến kích nổ Knock sensor), **Strain gauge** (cảm biến áp suất MAP).

---

### 1.8 Actuators (Cơ cấu chấp hành)
Chuyển tín hiệu điều khiển điện tử từ ECU thành chuyển động cơ học:
- **Solenoid (Cuộn hút điện từ):** Hút lõi sắt (*plunger*) di chuyển tuyến tính — VD: kim phun nhiên liệu (*Fuel injector*), van EGR, van điều khiển áp suất.
- **Motorized Actuators (Động cơ điện):** Động cơ DC nam châm vĩnh cửu (PM DC Motor), đảo chiều dòng điện để đổi chiều quay — VD: gạt mưa, nâng hạ kính, gập gương, chỉnh ghế.
- **Stepper Motor (Động cơ bước):** Rô-to nam châm vĩnh cửu + nhiều cuộn stato; ECU cấp xung tuần tự để quay các góc bước chính xác — VD: van tốc độ cầm chừng (IAC), cửa gió điều hòa.

---

### 1.9 Testing electronic components, sensors and actuators
- **Linh kiện rời:**
  - *Resistor:* Đo $\Omega$ bằng DMM **khi đã ngắt nguồn và tách mạch**.
  - *Diode:* Chế độ Diode Test — chiều thuận $\approx 0.5 - 0.7\text{ V}$, chiều ngược hiển thị `OL`.
  - *Capacitor:* Kiểm tra nạp/xả hoặc đo điện dung.
- **Cảm biến:**
  - *NTC Thermistor:* Đo $\Omega$ ở nhiều mức nhiệt ($0^\circ\text{C}$, $25^\circ\text{C}$, $100^\circ\text{C}$) và đối chiếu biểu đồ chuẩn của hãng.
  - *Inductive Sensor:* Đo điện trở cuộn dây (thường $200 - 1{,}500\ \Omega$) + dùng **Oscilloscope** kiểm tra sóng sin AC tăng biên độ theo tốc độ.
  - *Hall Sensor:* Cấp nguồn $5\text{ V}/12\text{ V}$ + dùng **Oscilloscope** kiểm tra xung vuông sạch, cạnh sắc nét.
- **Cơ cấu chấp hành:**
  - Đo điện trở cuộn dây solenoid/kim phun (VD: kim phun Motronic M3 có $R \approx 16\ \Omega$).
  - Động cơ bước: đo cân bằng điện trở giữa các cuộn pha.
  - Kiểm tra tín hiệu lái **PWM** (*Pulse Width Modulation*) bằng Oscilloscope hoặc DMM có chế độ *Duty Cycle / Pulse Width*.
- *[Mentor bổ sung — Quy tắc vàng thực hành]*:
  1. **Tuyệt đối không đo điện trở ($\Omega$) trên mạch đang có điện** (gây sai số nghiêm trọng hoặc cháy cầu chì/hỏng DMM).
  2. **Dùng kỹ thuật Back-probing** (chọc que đo kim mảnh từ mặt sau giắc nối) thay vì đâm thủng lớp vỏ cách điện dây dẫn (tránh nước/ẩm lọt vào gây ăn mòn lõi đồng).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 1)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Electromotive Force (EMF)** | Sức điện động / Điện áp | Áp suất điện tạo lực đẩy các electron tự do giữa 2 điểm. |
| **Valence Ring** | Vòng hóa trị | Lớp electron ngoài cùng quyết định tính dẫn/cách/bán dẫn. |
| **Conventional Current Flow** | Chiều dòng điện quy ước | Chiều dòng điện quy ước từ cực Dương (`+`) sang Âm (`-`). |
| **Kirchhoff's Voltage Law (KVL)** | Định luật áp Kirchhoff | Tổng đại số nguồn và các độ sụt áp trong vòng kín bằng 0. |
| **Zener Breakdown Voltage** | Điện áp đánh thủng Zener | Ngưỡng áp ngược mà tại đó Zener diode dẫn để ổn áp. |
| **Operational Amplifier (Op-Amp)** | Khuếch đại thuật toán | IC khuếch đại vi sai, trở kháng vào cao, độ lợi DC rất lớn. |
| **Schmitt Trigger** | Mạch kích Schmitt | Mạch có độ trễ biến tín hiệu tương tự thành xung vuông sắc nét. |
| **NTC Thermistor** | Điện trở nhiệt hệ số âm | Bán dẫn có điện trở **giảm** khi nhiệt độ **tăng**. |
| **Hall Effect Sensor** | Cảm biến hiệu ứng Hall | Phát xung vuông biên độ cố định, không phụ thuộc tốc độ quay. |
| **Inductive Sensor** | Cảm biến cảm ứng từ | Phát sóng sin AC có biên độ và tần số tỷ lệ với tốc độ quay. |
| **Combinational Logic** | Logic tổ hợp | Đầu ra chỉ phụ thuộc đầu vào hiện tại (không bộ nhớ). |
| **Sequential Logic** | Logic tuần tự | Có bộ nhớ (Flip-Flop), đầu ra phụ thuộc cả trạng thái trước. |
| **Invasive Measurement** | Đo lường xâm nhập | Phép đo làm biến đổi chính giá trị mạch đang đo. |
| **High-Voltage Service Plug** | Cầu chì ngắt cao áp | Thiết bị ngắt vật lý khối pin cao áp trên xe HEV/EV. |
| **Back-probing** *(Mentor bổ sung)* | Đo mặt sau giắc | Kỹ thuật đo tín hiệu bằng kim chuyên dụng từ phía sau connector. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Biên độ sóng Hall vs. Inductive:** Cảm biến **Inductive** có biên độ áp tăng theo tốc độ; cảm biến **Hall** có **biên độ áp KHÔNG ĐỔI** (VD: cố định $0 - 5\text{ V}$) ở mọi tốc độ (chỉ tần số thay đổi).
2. **NTC vs. PTC trên cảm biến nhiệt độ nước làm mát (ECT):** ECT dùng **NTC** $\rightarrow$ nóng lên thì **điện trở GIẢM** (nhiều bạn hay nhầm thành tăng theo kim loại).
3. **Thứ tự tháo/lắp ắc quy 12V:** Luôn **tháo cực Âm (`-`) TRƯỚC**, **lắp cực Âm SAU CÙNG**.
4. **Đo lường xâm nhập (Invasive Measurement):** Đo mạch ECU/cảm biến bắt buộc dùng DMM có trở kháng đầu vào tối thiểu **$10\text{ M}\Omega$** (đồng hồ kim trở kháng thấp sẽ làm sụt áp sai lệch tín hiệu).
5. **Logic Tổ hợp vs. Tuần tự:** Cổng `AND`/`OR`/`NOT` thuộc *Combinational* (không nhớ); chỉ *Sequential Logic* (dùng *Flip-Flop*) mới lưu được trạng thái trước đó.
6. *[Mentor bổ sung]* **Đo điện trở khi mạch còn nguồn:** Luôn ngắt nguồn và cô lập linh kiện trước khi chuyển DMM sang thang đo $\Omega$.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What happens to the electrical resistance of a Negative Temperature Coefficient (NTC) thermistor as the measured engine coolant temperature increases?  
- A. The resistance increases proportionally with temperature  
- B. The resistance decreases as temperature increases  
- C. The resistance remains completely constant at all temperatures  
- D. The resistance drops instantly to zero ohms above $50^\circ\text{C}$  
> **Đáp án:** **B** — NTC giảm điện trở khi nhiệt độ tăng; đây là nguyên lý chuẩn của cảm biến ECT.

**Question 2:** Which sensor type generates an Alternating Current (AC) output signal whose voltage amplitude and frequency are both directly proportional to the rotational speed of the target wheel?  
- A. Hall effect sensor  
- B. Inductive pulse generator (Reluctance sensor)  
- C. Potentiometer position sensor  
- D. Piezoelectric pressure transducer  
> **Đáp án:** **B** — Cảm biến cảm ứng từ tạo sóng sin AC có cả biên độ và tần số tỷ lệ thuận tốc độ quay.

**Question 3:** When servicing a 12 V automotive battery, which cable terminal must ALWAYS be disconnected first to minimize the risk of accidental short circuits?  
- A. The positive (`+`) terminal cable  
- B. The negative (`-`) ground terminal cable  
- C. The starter solenoid signal wire  
- D. The alternator output terminal wire  
> **Đáp án:** **B** — Tháo cọc âm trước để tránh cờ-lê chạm thân xe gây đoản mạch.

**Question 4:** What is the primary operational characteristic that distinguishes Sequential Logic circuits from Combinational Logic circuits?  
- A. Sequential logic circuits contain no transistors  
- B. Sequential logic circuits incorporate memory elements to retain previous input states  
- C. Combinational logic circuits require an analog-to-digital converter  
- D. Combinational logic circuits operate exclusively on alternating current  
> **Đáp án:** **B** — Mạch tuần tự có phần tử nhớ (Flip-Flop) lưu trạng thái trước đó.

**Question 5:** What minimum waiting period is mandatory after removing the High-Voltage Service Plug on a Hybrid Electric Vehicle (HEV) before attempting to service high-voltage components?  
- A. 10 seconds  
- B. 1 minute  
- C. 5 minutes  
- D. 30 minutes  
> **Đáp án:** **C** — Phải chờ tối thiểu 5 phút để tụ điện trong bộ biến tần (Inverter) xả hết điện áp cao.
