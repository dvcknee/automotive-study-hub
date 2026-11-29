# Chương 12: Instrumentation & Warning Systems (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.3 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 12_ Instrumentation.pptx`  
> **Phạm vi:** Sessions 43–45 • **Chuẩn đầu ra:** `CLO5–6`

---

## 1. Tổng quan & Mục tiêu chương (CLO5–6 Mapping)

### Vai trò của Chương 12
Bảng đồng hồ và hệ thống cảnh báo là giao diện trực tiếp giữa xe và người lái, chuyển đổi các đại lượng vật lý (tốc độ, RPM, nhiệt độ nước, áp suất dầu, mức nhiên liệu) thành hiển thị trực quan/âm thanh qua cụm đồng hồ điều khiển vi xử lý (**IPC**), màn hình số (`LED/LCD/VFD`), **HUD**, **GPS** và **Telematics**.

### Chuẩn đầu ra (`CLO5–6`)
- **CLO5:** Phân tích nguyên lý đồng hồ cơ-điện, cảm biến gửi tín hiệu (*Sending units*), mạch đệm, động cơ bước và chẩn đoán sự cố đồng hồ.
- **CLO6:** Đánh giá công nghệ hiển thị hiện đại (`HUD`, `GPS`, `Telematics`, mạng CAN/IPC).

### Cấu trúc 6 mục con (`12.1 → 12.6`)
`12.1` Gauges and sensors • `12.2` Visual displays • `12.3` GPS • `12.4` Driver information • `12.5` Advanced instrumentation technology • `12.6` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`12.1 → 12.6`)

### 12.1 Gauges and sensors
- **Đồng hồ kiểu Nhiệt (*Thermal / Bimetallic Gauge*):** Thanh lưỡng kim chữ U quấn dây may-so gia nhiệt. Có **độ trễ nhiệt cố ý** giúp kim không rung lắc khi xăng dập dềnh lúc xe xóc; bắt buộc dùng **Bộ ổn áp (*Voltage Stabilizer*) cố định $10\text{ V}$**.
- **Đồng hồ Điện từ (*Electromagnetic Gauges* — phản ứng nhanh hơn):**
  - *d'Arsonval:* Cuộn dây quay trong từ trường nam châm móng ngựa.
  - *Three-Coil (Magnetic Bobbin):* Cuộn Low-reading, Bucking (ngược chiều) và High-reading ($90^\circ$).
  - *Two-Coil:* 2 cuộn tạo từ trường đối kháng (`E/F` hoặc `C/H`).
  - **Air-Core Gauge (Phổ biến nhất hiện nay):** Nam châm vĩnh cửu gắn trục kim nằm trong 2 cuộn dây quấn vuông góc không lõi sắt $\rightarrow$ xoay kim cực kỳ chính xác theo từ trường tổng hợp.
- **Cảm biến gửi tín hiệu (*Sending Units*):** Mức nhiên liệu (biến trở phao nổi), Nhiệt độ nước (NTC thermistor), Áp suất dầu (màng biến trở/công tắc), Mức chất lỏng (phao + *Reed switch*), Tốc độ xe (xung từ/quang), Tốc độ động cơ (Hall/xung lửa trục khuỷu), Mòn má phanh (vòng dây dẫn điện bị đứt/chạm mass).

### 12.2 Visual displays & Quy trình chẩn đoán 6 bước
- **3 công nghệ màn hình kỹ thuật số:**
  - **LED (`GaAsP`):** Ghép 7 đoạn (*7-segment*) hoặc thanh (*Bar graph*).
  - **LCD:** Tinh thể lỏng giữa 2 kính phân cực $\rightarrow$ **tiêu thụ điện cực thấp**, nhưng cần đèn nền ban đêm và **chậm khi trời lạnh**.
  - **VFD (*Vacuum Fluorescent Display*):** An-ốt phủ phốt-pho phát sáng rực rỡ dưới chùm electron $\rightarrow$ độ tương phản cực cao, **hoạt động xuất sắc ở nhiệt độ thấp**.
- **Quy trình 6 bước chẩn đoán đồng hồ kiểu nhiệt (*Thermal Gauge*):**
  1. Kiểm tra trực quan dây/giắc.
  2. Tháo giắc cảm biến, mắc điện trở chuẩn **$200\ \Omega$** xuống mass $\rightarrow$ kiểm tra phản hồi.
  3. **Nối tắt dây cảm biến xuống mass (*Short to earth*):** Kim bắt buộc vọt lên mức **Cực đại (`Full / Hot`)**.
  4. Đo thông mạch dây tín hiệu: điện trở chuẩn **$0 - 0.5\ \Omega$**.
  5. Đo điện áp cấp đồng hồ: phải đạt **$10\text{ V}$ ổn định**.
  6. Nếu bước 1–5 đều đạt $\rightarrow$ hỏng cụm đồng hồ (*Gauge head*).

### 12.3 GPS (Global Positioning System)
- **Mạng vệ tinh hoàn chỉnh:** **24 vệ tinh** phân bố trên **6 quỹ đạo** (4 vệ tinh/quỹ đạo), phủ sóng toàn cầu 24/7.
- **Nguyên lý Tam giác đạc (*Trilateration*):** Cần tối thiểu **3 vệ tinh** để định vị **2D** (kinh độ, vĩ độ) và **$\ge 4$ vệ tinh** để định vị **3D** (thêm độ cao).

### 12.4 Driver information (VCM & Trip Computer)
- **VCM (*Vehicle Condition Monitoring*):** Giám sát 10 cảnh báo an toàn (nhiệt độ nước cao, nhiên liệu thấp, dầu phanh thấp, mòn má phanh, nước làm mát thấp, áp suất/mức dầu thấp, nước rửa kính thấp, nhiệt độ ngoài thấp/đóng băng, cháy bóng đèn, cửa/ca-pô/cốp mở).
- **Trip Computer:** Nhận VSS, lượng xăng tiêu thụ (từ xung kim phun), mức xăng, thời gian $\rightarrow$ tính *Elapsed time, ETA, AVG/INST Fuel Consumption* (cập nhật 0.5s/lần), *Range / DTE (Distance to Empty)* và *Trip Distance*.

### 12.5 Advanced instrumentation technology
- **HUD (*Head-Up Display*):** Nguồn chiếu **VFD** + màng phản xạ toàn hình (*Holographic combiner*) trong kính lái chiếu hình ảnh ảo tốc độ, xi-nhan, pha, cảnh báo ngay tầm mắt tài xế.
- **Telematics & Fleet Tracking:** Kết hợp GPS + mạng di động để định tuyến, điều phái, chống trộm và tự động hiển thị điểm dừng/phát loa trên xe buýt.

### 12.6 Updates (IPC, Pinion Factor & Odometer EEPROM)
- **Cụm đồng hồ vi xử lý (*Computer-Driven IPC*):** Nhận dữ liệu qua CAN Bus; đồng hồ tốc độ thạch anh dùng **Buffer Circuit** đổi sóng AC thành xung vuông điều khiển **Stepper Motor** qua mạch cầu H.
- **Pinion Factor (Hệ số Pinion):** TCM/BCM tính theo **tỉ số truyền cuối + chu vi lốp** để chuẩn hóa tín hiệu tốc độ thành **$8{,}000\text{ xung/dặm}$** lên CAN Bus. Khi thay đổi cỡ lốp phải lập trình lại *Pinion Factor* bằng Scan Tool.
- **Odometer EEPROM (*Nonvolatile RAM*):** Lưu số km mỗi $10\text{ dặm}$ ($16\text{ km}$) và mỗi khi tắt khóa điện; dung lượng lưu theo luật lên tới **$500{,}000\text{ dặm}$**; khi lỗi hiển thị `ERROR` hoặc `- - - -`.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 12)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Air-Core Gauge** | Đồng hồ lõi không khí | Nam châm vĩnh cửu quay trong 2 cuộn dây vuông góc không lõi sắt. |
| **Voltage Stabilizer** | Bộ ổn áp đồng hồ | Duy trì điện áp cấp cố định $10\text{ V}$ cho đồng hồ kiểu nhiệt. |
| **VFD** | Màn hình huỳnh quang chân không | Sáng rực rỡ, tương phản cao, chạy tốt ở nhiệt độ thấp (dùng trong HUD). |
| **HUD** | Hiển thị trên kính lái | Chiếu thông số vận hành lơ lửng trên kính chắn gió. |
| **Trilateration** | Tam giác đạc vệ tinh | Định vị GPS cần $\ge 3$ vệ tinh (2D) và $\ge 4$ vệ tinh (3D). |
| **VCM** | Giám sát điều kiện xe | Hệ thống cảnh báo 10 trạng thái an toàn trọng yếu của xe. |
| **Trip Computer** | Máy tính hành trình | Tính mức tiêu hao nhiên liệu, ETA và quãng đường còn đi được (DTE). |
| **Pinion Factor** | Hệ số Pinion | Hệ số quy đổi theo tỉ số truyền & cỡ lốp chuẩn hóa $8{,}000\text{ xung/dặm}$. |
| **Nonvolatile EEPROM** | Bộ nhớ bất biến | Lưu dữ liệu Odometer không mất khi tháo ắc quy (tới $500{,}000\text{ dặm}$). |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Độ trễ của đồng hồ kiểu nhiệt (*Thermal Gauge*):** Không phải lỗi — đó là **độ trễ nhiệt cố ý** để kim xăng không rung lắc khi xe đi qua đường xóc.
2. **Nối tắt dây cảm biến xuống mass (*Short to Earth Test*):** Kim phải vọt lên **Cực đại (`Full / Hot`)** (vì điện trở $= 0\ \Omega \Rightarrow$ dòng max), không phải tụt về `Empty/Cold`.
3. **Số vệ tinh GPS tối thiểu:** **3 vệ tinh** cho 2D và **4 vệ tinh** cho 3D (trong mạng hoàn chỉnh 24 vệ tinh / 6 quỹ đạo).
4. **Thay lốp khác kích thước:** Làm sai lệch đồng hồ tốc độ $\rightarrow$ phải cài lại **Pinion Factor** trong TCM/BCM bằng Scan Tool.
5. **LCD vs. VFD trong trời lạnh:** **LCD** bị chậm đáp ứng khi trời lạnh; **VFD** sáng rực rỡ và hoạt động tốt ở nhiệt độ thấp.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301 — *[Mentor biên soạn từ nguồn Ch.12]*)

**Question 1:** Why do thermal (bimetallic) fuel gauges intentionally exhibit a slow response time (thermal lag)?  
- A. To reduce battery voltage from 12V to 5V  
- B. To prevent the gauge needle from fluctuating rapidly due to fuel sloshing on rough roads  
- C. Because bimetallic strips only operate on alternating current  
- D. To increase the speed of the stepper motor  
> **Đáp án:** **B** — Độ trễ nhiệt giúp kim không rung lắc khi xăng dập dềnh trên đường xóc.

**Question 2:** During a thermal gauge diagnostic test, if the technician grounds (shorts to earth) the sending unit signal wire, where should a properly functioning gauge needle move?  
- A. Stay at Empty / Cold  
- B. Sweep to Maximum (Full / Hot)  
- C. Oscillate at the midpoint  
- D. Blow the 10V voltage stabilizer immediately  
> **Đáp án:** **B** — Nối mass làm điện trở bằng $0\ \Omega$, dòng cực đại đẩy kim lên mức `Full / Hot`.

**Question 3:** What is the minimum number of GPS satellites a vehicle receiver must lock onto to calculate a full 3D position (latitude, longitude, and altitude)?  
- A. 2 satellites | B. 3 satellites | C. 4 satellites | D. 6 satellites  
> **Đáp án:** **C** — Định vị 2D cần tối thiểu 3 vệ tinh; định vị 3D cần tối thiểu 4 vệ tinh.

**Question 4:** Which type of electromagnetic gauge is most widely used in modern analog clusters and consists of a permanent magnet attached to the pointer shaft surrounded by two perpendicular coils without an iron core?  
- A. d'Arsonval gauge | B. Bimetallic thermal gauge | C. Air-core gauge | D. Reed relay gauge  
> **Đáp án:** **C** — Đồng hồ lõi không khí (*Air-core gauge*) dùng nam châm vĩnh cửu quay trong 2 cuộn dây vuông góc.

**Question 5:** When a vehicle is fitted with tires of a different outer circumference, what parameter must be reprogrammed in the TCM/BCM using a scan tool to restore speedometer accuracy?  
- A. Lambda window | B. Pinion factor | C. Dwell angle | D. Zener breakdown voltage  
> **Đáp án:** **B** — Phải cập nhật lại *Pinion Factor* (tỉ số truyền cuối + chu vi lốp) để chuẩn hóa $8{,}000\text{ xung/dặm}$.
