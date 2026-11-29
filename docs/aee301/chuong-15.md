# Chương 15: Comfort and Safety Systems (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 15_ Comfort and safety.pptx`  
> **Phạm vi:** Sessions 54–57 • **Chuẩn đầu ra:** `CLO5–6`

---

## 1. Tổng quan & Mục tiêu chương (CLO5–6 Mapping)

### Vai trò của Chương 15
Kết hợp công nghệ tiện nghi ca-bin (*Comfort*: ghế nhớ điện, gương điện hóa, khóa cửa, điều khiển hành trình, giải trí đa phương tiện) với công nghệ bảo vệ an toàn thụ động & chủ động (*Safety*: chống trộm **Immobilizer**, túi khí **SRS**, bộ căng dây đai **Pretensioners**, phân loại người ngồi **OCS**, **ADAS** và AI Deep Learning).

### Chuẩn đầu ra (`CLO5–6`)
- **CLO5:** Phân tích, vận hành và chẩn đoán mô-tơ tiện nghi, *Clockspring*, cảm biến va chạm và hộp điều khiển túi khí **ORC**.
- **CLO6:** Đánh giá xu hướng công nghệ mới: `ACC`, `OCS`, `ADAS` (`AEB, LKA, BSM`), Camera Stereo và AI Deep Learning.

### Cấu trúc 9 mục con (`15.1 → 15.9`)
`15.1` Seats, mirrors & sun-roofs • `15.2` Central locking & electric windows • `15.3` Cruise control • `15.4` In-car multimedia • `15.5` Security • `15.6` Airbags & belt tensioners • `15.7` Other safety & comfort • `15.8` Advanced technology • `15.9` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`15.1 → 15.9`)

### 15.1 Seats, mirrors and sun-roofs
- **Power Seats & Memory Seats:** Ghế chỉnh 2/4/6 hướng dùng mô-tơ 3 rô-to nam châm vĩnh cửu đảo chiều (*Reversible PM Trimotor*).
  - **Điều kiện an toàn bắt buộc:** Mạch nhớ ghế (**Memory Seats**) **CHỈ hoạt động khi cần số ở vị trí `PARK (P)`** (ngắt nguồn từ *Neutral safety switch* khi vào số chạy để tránh ghế dịch chuyển gây tai nạn).
  - Đo vị trí bằng đếm xung mô-tơ hoặc cảm biến Hall/biến trở; hỗ trợ *Easy Exit* và bơm khí đệm thắt lưng (*Lumbar Support*).
- **Power Mirrors & Electrochromic Mirror:** 2 mô-tơ PM chỉnh 4 hướng; gương chống chói điện hóa dùng **2 cảm biến quang (*Photocells*)** trước/sau cấp điện áp DC làm lớp gel điện hóa tối màu.
- **Electronic Sunroof:** Mô-tơ kéo cáp + **Limit switches** tự ngắt cuối hành trình.

### 15.2 Central locking and electric windows
- **Central Locking & ADL:** Solenoid hoặc mô-tơ PM đảo chiều; *Automatic Door Locks (ADL)* tự khóa cửa khi chuyển số từ `P` sang `D` và mở khi trả về `P`.
- **Power Windows:** Công tắc chính cửa lái (*Master switch*) + khóa trẻ em (*Lock-out*) + mạch **chống kẹt (*Anti-trap / Pinch protection*)** tự dừng và đảo chiều khi gặp vật cản.

### 15.3 Cruise control & ACC
- **Mạch vòng kín:** Đầu vào (`VSS`, nút `SET/RESUME/COAST/CANCEL`, công tắc phanh, công tắc ly hợp, `P/N`) $\rightarrow$ ECU/PCM $\rightarrow$ *Vacuum Servo* hoặc *ETC*.
- **3 chế độ ngắt an toàn tự động (*Safety Cutoff Modes*):** (1) *Rapid Deceleration Cutoff* (giảm tốc đột ngột/phanh gấp); (2) *Wheelspin Cutoff* (trượt bánh trên đường trơn); (3) *System Malfunction Cutoff* (lỗi cảm biến/đường dây).
- **Adaptive Cruise Control (ACC):** Thêm Radar/Lidar (*Headway sensor*) đầu xe tự động duy trì khoảng cách an toàn với xe trước.

### 15.4 In-car multimedia
- Kết nối qua mạng cáp quang **MOST** hoặc **CAN Bus**; Bluetooth + micro kép lọc ồn (**DEMM**) cho nhận diện giọng nói; định vị kết hợp **GPS + Con quay hồi chuyển (*Gyroscope*)**.

### 15.5 Security (Chống trộm & Immobilizer)
- **Báo động chống trộm:** 3 loại cảm biến (công tắc cửa/ca-pô/cốp; cảm biến dòng/áp; **cảm biến thể tích siêu âm $40\text{ kHz}$**). 3 cách vô hiệu hóa xe: ngắt đánh lửa, ngắt khởi động (*Starter Inhibitor*), khóa mã ECU.
- **Immobilizer (`SKIM / SKIS`):** Chip **Transponder** thụ động trong chìa khóa nhận năng lượng từ cuộn anten ổ khóa, phát mã bí mật đối chiếu với **PCM qua CAN Bus**. Sai mã $\rightarrow$ PCM **ngắt phun xăng/đánh lửa sau 2 giây**.

### 15.6 Airbags and belt tensioners (SRS)
- **Bản chất:** **SRS (*Supplemental Restraint System*)** là hệ thống bảo vệ **thụ động & bổ trợ** — **dây an toàn mới là bảo vệ chính**.
- **Các cấu phần cốt lõi:**
  - **Airbag Module:** Túi nylon (túi tài xế $\approx 65\text{ L} / 2.3\text{ cu.ft}$) + **Squib** chứa *ZPP* đốt chất tạo khí *Sodium Azide* sinh ra **$99.2\%$ khí Nitơ ($\text{N}_2$)**.
  - **Clockspring:** Cuộn cáp dẹt giữ thông suốt mạch túi khí khi xoay vô-lăng.
  - **ORC / ACM:** Hộp điều khiển trung tâm tích hợp **tụ nguồn dự phòng** giữ điện nổ túi khí nếu ắc quy bị văng khi va chạm.
  - **Crash Sensors + Safing Sensor:** Cần cả 2 loại cùng kích hoạt để tránh nổ nhầm.
  - **Shorting Bars (Thanh ngắn mạch):** Lưỡi gà tự động **nối tắt 2 chân ngòi nổ (Squib)** khi rút giắc cắm để triệt tiêu điện áp nhiễu, chống nổ nhầm khi sửa chữa.
- **Diễn biến va chạm ($30\text{ mph} / 48\text{ km/h}$):** `0–15 ms` (cảm biến đóng) $\rightarrow$ **`40 ms`** (bơm căng $100\%$) $\rightarrow$ `100–120 ms` (hãm chấn, xả khí qua lỗ sau) $\rightarrow$ `2.0 s` (xẹp hoàn toàn).
- **Seat Belt Pretensioners:** Nổ đồng thời túi khí để siết chặt dây đai trong vài ms.
- **Occupant Classification System (OCS — chuẩn FMVSS 208):** Bảo vệ trẻ em & người nhẹ cân ($< 100\text{ lbs} / 45\text{ kg}$) bằng đệm silicone *Delphi Bladder* hoặc cảm biến ứng suất *TRW Strain Gauges* $\rightarrow$ tự tắt túi khí phụ và bật đèn **PADL** (*Passenger Airbag Disable Lamp*).

### 15.7–15.9 Park Assist, ADAS & AI Updates
- **Park Assist (Cảm biến lùi):** Sóng siêu âm trên cản sau; **IKB (*Inflatable Knee Blocker*):** Túi khí đầu gối giữ tư thế người lái thẳng đứng.
- **ADAS:** Radar bước sóng milimet, Lidar, Camera góc rộng điều khiển **AEB** (phanh khẩn cấp tự động), **LKA** (giữ làn), **BSM** (điểm mù) qua *Safety Domain Controller* (CAN C / FlexRay).
- **AI & Stereo Camera:** Vi xử lý học sâu (**NVIDIA DRIVE PX 2**) + **Stereo Video Camera** dựng không gian 3D nhận diện đối tượng phức tạp theo thời gian thực.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 15)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **SRS** | Hệ thống an toàn bổ trợ | Túi khí & căng đai hoạt động thụ động bổ trợ cho dây an toàn. |
| **ORC / ACM** | Hộp điều khiển túi khí | ECU xử lý va chạm, lưu DTC và tích hợp tụ nguồn dự phòng. |
| **Clockspring** | Cuộn cáp lò xo vô-lăng | Cáp dẹt giữ mạch túi khí thông suốt khi xoay vô-lăng. |
| **Squib / Inflator** | Hạt nổ / Bộ tạo khí | Đốt chất tạo khí sinh $99.2\%$ khí $\text{N}_2$ bơm căng túi khí trong $40\text{ ms}$. |
| **Shorting Bars** | Thanh ngắn mạch an toàn | Tự nối tắt 2 chân ngòi nổ khi rút giắc chống nổ nhầm khi sửa. |
| **Pretensioners** | Bộ căng dây đai tự động | Siết chặt dây đai ôm sát thân người ngay khi xảy ra va chạm. |
| **OCS & PADL** | Phân loại người ngồi & Đèn tắt túi khí | Đo trọng lượng ghế phụ ($< 45\text{ kg}$), ngắt túi khí phụ và bật PADL. |
| **Immobilizer (SKIM)** | Mã hóa chìa khóa chống trộm | Đọc chip Transponder đối chiếu PCM qua CAN, sai mã ngắt máy sau 2s. |
| **ACC & ADAS** | Ga tự động thích ứng & Hỗ trợ lái | Radar/Camera điều khiển giữ khoảng cách, AEB, LKA, BSM. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Túi khí SRS vs. Dây an toàn:** Túi khí chỉ là **hệ thống bổ trợ**; **dây an toàn là bảo vệ chính** (không thắt dây có thể bị chấn thương nặng do lực bung túi khí).
2. **Điều kiện bật Memory Seats:** **CHỈ hoạt động khi cần số ở vị trí `PARK (P)`** (vô hiệu hóa hoàn toàn khi đang chạy xe).
3. **Vai trò Shorting Bars (Thanh ngắn mạch) trong giắc SRS:** Tự **nối tắt 2 chân ngòi nổ** khi rút giắc để triệt tiêu tĩnh điện/nhiễu, **chống nổ nhầm** khi kỹ thuật viên tháo lắp *(KHÔNG phải để cấp nguồn!)*.
4. **Hành vi của hệ thống Immobilizer khi sai mã chìa:** Động cơ vẫn có thể đề nổ chớp nhoáng rồi **bị PCM ngắt phun xăng/đánh lửa sau 2 giây**.
5. **Khí bơm căng túi khí SRS:** Là **$99.2\%$ khí Nitơ ($\text{N}_2$)** bơm đầy chỉ trong **$\sim 40\text{ ms}$** (không phải khí nén từ bình oxy).

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301 — *[Mentor biên soạn từ nguồn Ch.15]*)

**Question 1:** Under what transmission gear selector condition is a vehicle's Memory Seat recall function legally and safely permitted to operate?  
- A. At any speed below 30 mph | B. Only when the transmission is in PARK (P) | C. In Drive (D) or Reverse (R) | D. Only when Cruise Control is active  
> **Đáp án:** **B** — Mạch nhớ ghế chỉ cho phép hoạt động khi cần số ở `PARK (P)` để tránh dịch chuyển bất ngờ khi lái xe.

**Question 2:** What is the safety purpose of the spring-loaded shorting bars integrated inside SRS airbag electrical connectors?  
- A. To boost battery voltage to the squib  
- B. To automatically short the two squib terminals together when disconnected, preventing accidental deployment from stray voltage  
- C. To permanently disable the seatbelt pretensioners  
- D. To recharge the ORC backup capacitor  
> **Đáp án:** **B** — Thanh ngắn mạch tự nối tắt 2 cực ngòi nổ khi rút giắc để triệt tiêu nhiễu/tĩnh điện, chống nổ nhầm.

**Question 3:** Approximately how long after a severe frontal impact (30 mph) does a driver's SRS airbag take to reach full inflation?  
- A. 4 milliseconds | B. 40 milliseconds | C. 400 milliseconds | D. 2.0 seconds  
> **Đáp án:** **B** — Cảm biến đóng trong `0–15 ms` và túi khí bơm căng $100\%$ ở mốc **`40 ms`** (xẹp hoàn toàn sau `2.0 s`).

**Question 4:** What action does the Powertrain Control Module (PCM) take if the Immobilizer module (SKIM) detects an invalid transponder key code during starting?  
- A. Disables the ABS system  
- B. Shuts off fuel injection / ignition after approximately 2 seconds  
- C. Deploys the passenger airbag  
- D. Locks the steering column at highway speed  
> **Đáp án:** **B** — Khi sai mã Transponder, PCM ngắt phun xăng/đánh lửa sau khoảng 2 giây.

**Question 5:** What does the illumination of the Passenger Airbag Disable Lamp (PADL) indicate in a vehicle equipped with an Occupant Classification System (OCS)?  
- A. The driver's airbag has deployed  
- B. The front passenger airbag has been intentionally suppressed due to an empty seat, child seat, or lightweight occupant (< 100 lbs / 45 kg)  
- C. The battery voltage is below 9.6 V  
- D. The ultrasonic intruder alarm is triggered  
> **Đáp án:** **B** — OCS phát hiện ghế trống, ghế trẻ em hoặc người nhẹ cân nên tự động ngắt túi khí phụ và bật đèn PADL.
