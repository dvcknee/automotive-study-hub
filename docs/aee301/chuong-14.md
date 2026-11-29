# Chương 14: Chassis Electrical (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 14 Chassis electrical.pptx`  
> **Phạm vi:** Sessions 50–53 • **Chuẩn đầu ra:** `CLO5–6`

---

## 1. Tổng quan & Mục tiêu chương (CLO5–6 Mapping)

### Vai trò của Chương 14
Hệ thống điện – điện tử gầm (*Chassis Electrical*) quyết định an toàn chủ động (*Active Safety*), ổn định quỹ đạo và độ êm dịu của xe: **ABS**, **TCS**, **ESP**, treo tích cực (**MagneRide**), hộp số tự động điện tử (**ECAT**), trợ lực lái điện (**EPS**), phanh tay điện tử (**EPB**), **X-by-Wire** và **TPMS**. *(Liên hệ Capstone `Mini-AEB/FCW`: các ECU gầm trao đổi dữ liệu tốc độ bánh xe và phanh thời gian thực qua mạng **CAN C $500\text{ kbps}$**).*

### Chuẩn đầu ra (`CLO5–6`)
- **CLO5:** Phân tích, vận hành và chẩn đoán cảm biến gầm (`WSS, SAS, Yaw, G-sensor`), ECU và bộ điều áp thủy lực.
- **CLO6:** Đánh giá công nghệ mới: giảm chấn điện từ `MagneRide`, `X-by-Wire`, `EPB`, `TPMS` và phanh tái sinh HEV/EV.

### Cấu trúc 7 mục con (`14.1 → 14.7`)
`14.1` Anti-lock brakes (ABS) • `14.2` Traction and stability control (TCS/ESP) • `14.3` Active suspension • `14.4` Automatic transmission (ECAT) • `14.5` Other chassis systems (EPS, EPB, X-by-Wire) • `14.6` Advanced chassis technology • `14.7` Updates (TPMS, Regenerative Braking).

---

## 2. Kiến thức cốt lõi chi tiết (`14.1 → 14.7`)

### 14.1 Anti-lock brakes (ABS)
- **Mục đích cốt lõi:** Ngăn bánh xe khóa cứng (*wheel lockup*) khi phanh gấp để **duy trì khả năng kiểm soát hướng lái (*steering control*)**.
- **Hệ số trượt phanh (*Brake Slip Ratio*):**
  $$S = \frac{v - v_w}{v} \times 100\%$$
  - $S = 0\%$: lăn thuần túy; $S = 100\%$: bó cứng trượt lết.
  - **Vùng trượt tối ưu (*Optimal Slip Window*):** **$15\% - 20\%$** (dải $10\% - 30\%$) cho lực bám dọc & bám ngang cực đại đồng thời.
- **3 cấu phần chính:** **Wheel Speed Sensors (WSS)** $\rightarrow$ **ECU / ECBM** $\rightarrow$ **Hydraulic Modulator** (van điện từ + bơm hồi + bình tích áp).
- **3 chu kỳ điều áp thủy lực:**
  1. **Tăng áp (*Build*):** Van nạp MỞ, van xả ĐÓNG.
  2. **Giữ áp (*Hold*):** Van nạp ĐÓNG, van xả ĐÓNG.
  3. **Giảm áp (*Release*):** Van nạp ĐÓNG, van xả MỞ $\rightarrow$ bơm hồi đẩy dầu về xi-lanh chính (gây rung chân phanh).

### 14.2 Traction & Stability Control (TCS & ESP)
- **TCS / ASR (Kiểm soát lực kéo):** Chống quay trơn bánh chủ động bằng 3 cách: (1) phanh riêng bánh trượt, (2) giảm công suất động cơ (khép bướm ga ETC / trễ lửa / ngắt phun), (3) gửi lệnh giảm mô-men tới PCM qua CAN.
- **ESP / ESC (Cân bằng điện tử — kiểm tra 25 lần/giây):** Dùng thêm cảm biến góc lái (**SAS**), **Yaw Rate Sensor** và cảm biến gia tốc ngang (**Lateral Acceleration**).

| Trạng thái mất lái | Hiện tượng vật lý | Cơ chế can thiệp của ESP |
| :--- | :--- | :--- |
| **Thiếu lái (*Understeer*)** | Đầu xe văng rộng ra ngoài cua | Phanh **bánh sau phía TRONG cua** (*Inside rear wheel*) để kéo đầu xe vào quỹ đạo |
| **Thừa lái (*Oversteer*)** | Đuôi xe xoay văng ra ngoài cua | Phanh **bánh trước phía NGOÀI cua** (*Outside front wheel*) để triệt tiêu xoay đuôi |

### 14.3 Active suspension & Delphi MagneRide
- **Active Suspension:** ECU đọc vị trí thân xe, gia tốc dọc/ngang, góc lái, tốc độ để chỉnh độ cứng/giảm chấn trong vài ms, chống nhào đầu/nghiêng ngang.
- **Delphi MagneRide (Chất lỏng từ tính — *MR Fluid*):** Dầu tổng hợp pha hạt sắt siêu nhỏ + cuộn dây điện từ trong pít-tông (**KHÔNG có van cơ khí chuyển động**). Khi tắt dòng $\rightarrow$ hạt sắt phân tán $\rightarrow$ mềm (*Comfort*); khi cấp dòng $\rightarrow$ từ trường xếp hạt sắt thành chuỗi tăng độ nhớt tức thì $\rightarrow$ cứng (*Sport*).

### 14.4 Automatic transmission (ECAT)
- **TCM** nhận tín hiệu tốc độ động cơ, TPS, PRNDL, tốc độ trục vào/ra, Kick-down, Overdrive, ECT, công tắc phanh $\rightarrow$ điều khiển các van solenoid chuyển số, khóa biến mô (*Lock-up*) và điều áp ly hợp.
- **Adaptive Shift Strategy:** TCM tự học độ mòn đĩa ma sát qua thời gian chuyển số (ms) để tự hiệu chỉnh áp suất solenoid giữ chuyển số luôn êm.

### 14.5–14.7 EPS, EPB, X-by-Wire, Domain Controller & Updates
- **EPS (*Electric Power Steering*):** Mô-tơ DC/BLDC (Column / Pinion / Rack) tính mô-men trợ lực theo cảm biến mô-men vô-lăng và VSS (nhẹ khi đỗ xe, đầm chắc ở tốc độ cao).
- **EPB (*Electronic Parking Brake*):** Mô-tơ điện trên 2 heo phanh sau, hỗ trợ *Auto Hold*.
- **X-by-Wire:** *Brake-by-Wire* và *Steer-by-Wire* bỏ liên kết cơ khí/thủy lực trực tiếp.
- **Chẩn đoán gầm:** Mã lỗi OBD-II bắt đầu bằng **`C**`** (VD: `C0035` lỗi WSS trước trái).
- **TPMS:** *Direct TPMS* (cảm biến áp suất/nhiệt độ tại van lốp phát RF) vs. **Indirect TPMS** (dùng cảm biến WSS của ABS — lốp non có bán kính lăn nhỏ hơn nên **quay nhanh hơn** các bánh còn lại).
- **Phanh tái sinh HEV/EV (*Regenerative Braking*):** Ưu tiên biến mô-tơ điện thành máy phát hãm xe và nạp pin; phanh thủy lực chỉ bổ sung khi phanh gấp hoặc tốc độ gần $0\text{ km/h}$.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 14)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **ABS** | Phanh chống bó cứng | Nhấp nhả áp suất dầu chống khóa bánh, duy trì hướng lái. |
| **Wheel Speed Sensor (WSS)** | Cảm biến tốc độ bánh xe | Đo tốc độ quay từng bánh gửi về ECU ABS/ESP. |
| **TCS / ASR** | Kiểm soát lực kéo | Chống quay trơn bánh chủ động khi tăng tốc. |
| **ESP / ESC** | Cân bằng điện tử | Phanh độc lập từng bánh để xử lý *Understeer / Oversteer*. |
| **Yaw Rate Sensor** | Cảm biến tốc độ góc xoay | Đo tốc độ xoay thân xe quanh trục thẳng đứng. |
| **MagneRide (MR Fluid)** | Giảm chấn chất lỏng từ tính | Thay đổi độ nhớt bằng từ trường, không dùng van cơ khí. |
| **ECAT / TCM** | Hộp số tự động điện tử | Điều khiển chuyển số bằng van solenoid và bộ nhớ thích ứng. |
| **EPS / EPB** | Trợ lực lái / Phanh tay điện | Thay thế bơm dầu trợ lực và cần kéo phanh tay bằng mô-tơ điện. |
| **TPMS (Direct / Indirect)** | Giám sát áp suất lốp | Cảm biến RF tại van lốp hoặc so sánh tốc độ quay WSS của ABS. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Mục đích cốt lõi của ABS:** Là **giữ khả năng đánh lái (*steering control*)** bằng cách chống khóa bánh (trên tuyết xốp/cát dày quãng đường phanh thậm chí có thể dài hơn chút ít).
2. **ESP xử lý Understeer vs. Oversteer:** **Understeer (văng đầu)** $\rightarrow$ phanh **bánh sau phía TRONG cua**; **Oversteer (văng đuôi)** $\rightarrow$ phanh **bánh trước phía NGOÀI cua**.
3. **Delphi MagneRide:** **KHÔNG dùng van cơ khí chuyển động** — đổi độ nhớt chất lỏng MR bằng từ trường cuộn dây.
4. **Khe hở Air-Gap của cảm biến WSS:** Nếu quá lớn, ở tốc độ thấp ($\sim 10\text{ mph}$) tín hiệu AC suy yếu gây mất tín hiệu (*sensor dropout*) và báo lỗi ABS chập chờn.
5. **Indirect TPMS:** Không có cảm biến áp suất trong lốp; phát hiện lốp non vì lốp non có bán kính nhỏ hơn nên **quay nhanh hơn** qua tín hiệu WSS của ABS.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What is the primary operational objective of an Anti-lock Braking System (ABS) during an emergency panic braking maneuver?  
- A. Lock all four wheels simultaneously  
- B. Prevent wheel lockup, allowing the driver to maintain directional steering control  
- C. Disconnect the torque converter  
- D. Increase hydraulic pressure above 500 bar  
> **Đáp án:** **B** — Ngăn khóa bánh để tài xế duy trì khả năng đánh lái né tránh chướng ngại vật.

**Question 2:** When an Electronic Stability Program (ESP) detects a severe VEHICLE UNDERSTEER condition while negotiating a turn, which specific wheel brake does the ECU automatically apply to bring the vehicle back onto its intended path?  
- A. Inside front wheel | B. Outside front wheel | C. Inside rear wheel | D. Outside rear wheel  
> **Đáp án:** **C** — Khi thiếu lái (*Understeer*), ESP phanh **bánh sau phía trong cua**.

**Question 3:** How does the Delphi MagneRide active suspension system adjust damper stiffness in real-time without using conventional mechanical control valves?  
- A. Stepper motor bypass orifice  
- B. Varying an electromagnetic field to align microscopic iron particles suspended in MR fluid  
- C. Altering pneumatic air pressure  
- D. Heating hydraulic oil  
> **Đáp án:** **B** — Từ trường cuộn dây định hướng các hạt sắt trong chất lỏng MR làm thay đổi độ nhớt tức thì.

**Question 4:** Which group of sensor inputs is continuously processed by the Transmission Control Module (TCM) to determine optimal gear shift timing and clutch pressure in an ECAT system?  
- A. Oxygen, knock, and fuel level sensors  
- B. Vehicle speed sensors, throttle position sensor, and engine speed sensor  
- C. Ambient temp, rain, and sunload sensors  
- D. SAS, yaw rate, and crash sensors  
> **Đáp án:** **B** — TCM dùng tốc độ xe, vị trí bướm ga (TPS) và tốc độ động cơ làm đầu vào chính.

**Question 5:** How does an Indirect Tire Pressure Monitoring System (Indirect TPMS) detect that a vehicle tire has lost inflation pressure without using a dedicated pressure sensor mounted inside the wheel valve stem?  
- A. Measuring RF waves from rubber  
- B. Monitoring individual wheel rotational speed differences via the ABS wheel speed sensors  
- C. Checking BCM voltage drop  
- D. Analyzing steering vibration  
> **Đáp án:** **B** — Lốp non có bán kính nhỏ hơn nên quay nhanh hơn, được phát hiện qua WSS của ABS.
