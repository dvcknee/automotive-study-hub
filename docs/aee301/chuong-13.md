# Chương 13: Heating, Ventilation and Air Conditioning — HVAC (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 13_ Heating ventilation and air conditioning.pptx`  
> **Phạm vi:** Sessions 46–48 • **Chuẩn đầu ra:** `CLO5–6`

---

## 1. Tổng quan & Mục tiêu chương (CLO5–6 Mapping)

### Vai trò của Chương 13
Hệ thống **HVAC** (*Heating, Ventilation and Air Conditioning*) duy trì nhiệt độ, độ ẩm, thông gió tươi và khử sương mờ kính chắn gió cho ca-bin. Trên xe hiện đại và xe điện (EV/HEV), HVAC được điều khiển tự động bởi ECU khí hậu (**ACC/ATC**), máy nén điện cao áp và hệ thống **Bơm nhiệt (Heat Pump)**.

### Chuẩn đầu ra (`CLO5–6`)
- **CLO5:** Phân tích chu trình làm lạnh, 5 cấu phần điều hòa, quạt gió, sưởi điện và chẩn đoán HVAC.
- **CLO6:** Đánh giá công nghệ điều hòa tự động đa vùng, máy nén điện, thuật toán dự phòng *Fail-soft*, bơm nhiệt EV và môi chất `R1234yf`.

### Cấu trúc 5 mục con (`13.1 → 13.5`)
`13.1` Conventional heating and ventilation • `13.2` Air conditioning • `13.3` Other heating systems • `13.4` Advanced temperature control technology • `13.5` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`13.1 → 13.5`)

### 13.1 Conventional heating and ventilation
- **6 yêu cầu HVAC:** Điều chỉnh nhiệt độ linh hoạt, cấp nhiệt nhanh sau khởi động, phân phối nhiệt tối ưu, thông gió tươi êm ái, khử sương/băng kính (*Demisting/Defrosting*), dễ thao tác.
- **Plenum Chamber (Hộp gió áp lực):** Khoang dưới kính chắn gió giữ áp suất không khí cao hơn khí quyển khi xe chạy, đẩy khí tươi qua lọc gió vào quạt sưởi.
- **Heater Blower Motor:** Mô-tơ PM 2 chổi than kéo quạt lồng sóc ly tâm có **cánh xếp không đối xứng (*Asymmetrically placed blades*)** để phá cộng hưởng âm thanh, giảm ồn. Điều tốc bằng cụm điện trở phân nấc (cơ khí) hoặc **MOSFET PWM** (điện tử).

### 13.2 Air conditioning (Điều hòa không khí)
- **4 trạng thái môi chất trong chu trình kín:**
  - **Trạng thái A** *(ra khỏi Giàn nóng Condenser)*: **Lỏng ấm, áp suất cao** (*High-pressure warm liquid*).
  - **Trạng thái B** *(ra khỏi Van tiết lưu TXV)*: **Lỏng sương lạnh, áp suất thấp** (*Low-pressure cool liquid*).
  - **Trạng thái C** *(ra khỏi Giàn lạnh Evaporator)*: **Khí lạnh, áp suất thấp** (*Low-pressure cool gas*).
  - **Trạng thái D** *(ra khỏi Máy nén Compressor)*: **Khí siêu nhiệt nóng, áp suất cao** (*High-pressure hot gas*).
- **5 cấu phần chính:**
  1. **Compressor (Máy nén):** Nén hơi áp thấp thành hơi siêu nhiệt áp cao.
  2. **Condenser (Giàn nóng — đầu xe):** Xả nhiệt ra ngoài, **ngưng tụ** hơi thành lỏng áp cao.
  3. **Receiver-Drier / Accumulator (Bình lọc hút ẩm):** Lọc cặn và hút ẩm bằng hạt *Zeolite desiccant*.
  4. **TXV / Orifice Tube (Van tiết lưu):** Hạ áp đột ngột và điều tiết lưu lượng lỏng vào giàn lạnh.
  5. **Evaporator (Giàn lạnh — trong ca-bin):** Môi chất **bay hơi** hấp thụ nhiệt và rút ẩm không khí ca-bin.
- **Automatic Climate Control (ACC/ATC):** ECU đọc cảm biến nhiệt độ ca-bin, nhiệt độ ngoài trời (*Ambient*), **cảm biến bức xạ mặt trời (*Sunlight photodiode*)** và nhiệt độ nước $\rightarrow$ điều khiển các **Stepper motor** cánh trộn gió (*Blend-air door*), cánh hướng gió (*Mode door*) và tốc độ quạt.
- **Máy nén điều hòa dẫn động điện (HEV/EV — nguồn DC ~300V):** **5 ưu điểm:** (1) Đúc kín triệt tiêu rò gas qua phớt trục; (2) Gọn nhẹ; (3) Lắp đặt linh hoạt (không dây đai trục khuỷu); (4) **Đạt $100\%$ công suất làm lạnh ở mọi tốc độ, kể cả khi tắt máy (*Idle Stop-Start*)**; (5) Điều khiển chính xác bằng biến tần Inverter/PWM.

### 13.3 Other heating systems
- **Sấy ghế điện:** Dây may-so tích hợp Thermistor / công tắc nhiệt tự ngắt ở $35 - 42^\circ\text{C}$.
- **Sấy kính chắn gió điện:** Tan băng nhanh gấp $3 - 5\times$ so với thổi gió.
- **Bơm nước phụ chạy điện:** Duy trì tuần hoàn nước nóng qua két sưởi khi động cơ tắt tạm thời (*Stop-Start*).

### 13.4 Advanced temperature control technology
- **Dual / Multi-Zone Climate Control:** Nhiều cánh trộn gió và van nước sưởi riêng cho từng vùng.
- **Fail-Soft Action (Chế độ dự phòng khi lỗi cảm biến):** Khi cảm biến đứt/hỏng, ECU **không tắt toàn bộ điều hòa** mà thay bằng **giá trị mặc định cố định lưu trong ROM** (VD: giả định ngoài trời $20^\circ\text{C}$) hoặc chuyển sang chế độ an toàn (*Defrost / High fan*) để giữ tầm nhìn.
- **Tự chẩn đoán ECC:** Nhấn tổ hợp phím trên bảng điều hòa (VD: `OFF + WARMER`) để đọc **Hard Codes** (lỗi hiện hành) và **Intermittent Codes** (lỗi chập chờn).

### 13.5 Updates
- **Heat Pump (Bơm nhiệt xe điện):** Dùng van đảo chiều (*Reversing valve*) đảo chu trình điều hòa để sưởi ấm ca-bin mùa đông $\rightarrow$ **tiết kiệm tới $60\%$ điện năng pin** so với sấy điện trở.
- **Môi chất lạnh mới `R1234yf`:** Chỉ số làm nóng toàn cầu **$\text{GWP} < 1$** (thay cho `R134a` có $\text{GWP} = 1{,}430$).
- **AQS (*Air Quality Sensor*) & Ionizer:** AQS phát hiện khí độc ($\text{CO}, \text{NO}_x, \text{HC}$) tự động đóng cửa gió tươi chuyển sang lấy gió trong (*Recirculation*); *Ionizer* diệt khuẩn/bụi mịn.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 13)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Plenum Chamber** | Hộp gió áp lực | Khoang dưới kính lái giữ áp suất cao đẩy khí tươi vào quạt. |
| **Compressor** | Máy nén điều hòa | Nén môi chất khí áp thấp thành hơi siêu nhiệt áp cao. |
| **Condenser** | Giàn nóng | Xả nhiệt ra ngoài, ngưng tụ hơi nóng thành lỏng áp cao. |
| **Evaporator** | Giàn lạnh | Bay hơi lỏng môi chất để hấp thụ nhiệt làm mát ca-bin. |
| **TXV** | Van tiết lưu nhiệt | Hạ áp đột ngột và điều tiết lưu lượng môi chất vào giàn lạnh. |
| **Receiver-Drier** | Bình lọc hút ẩm | Tích trữ môi chất, lọc tạp chất và hút ẩm bằng Zeolite. |
| **Sunlight Sensor** | Cảm biến bức xạ mặt trời | Photodiode trên táp-lô đo nắng chiếu vào xe cho ACC. |
| **Fail-Soft Action** | Chế độ dự phòng lỗi | ECU thay tín hiệu cảm biến hỏng bằng giá trị mặc định trong ROM. |
| **Heat Pump** | Bơm nhiệt xe điện | Đảo chu trình điều hòa để sưởi ấm, tiết kiệm tới $60\%$ điện năng. |
| **R1234yf** | Môi chất lạnh thế hệ mới | Môi chất thân thiện môi trường ($\text{GWP} < 1$) thay `R134a`. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Giàn nóng (*Condenser*) vs. Giàn lạnh (*Evaporator*):** *Condenser* (đầu xe) **ngưng tụ** hơi $\rightarrow$ lỏng; *Evaporator* (trong ca-bin) **bay hơi** lỏng $\rightarrow$ khí để làm lạnh.
2. **Trạng thái môi chất ra khỏi Van tiết lưu TXV:** Là **lỏng sương lạnh, áp suất thấp** (*Trạng thái B*), không phải khí nóng áp cao.
3. **Cánh quạt ly tâm quạt gió sưởi:** Thiết kế **không đối xứng (*Asymmetrically placed*)** để triệt tiêu cộng hưởng âm thanh.
4. **Fail-Soft Action khi hỏng cảm biến:** ECU **không tắt hẳn hệ thống**, mà dùng **giá trị mặc định cố định** để tiếp tục vận hành an toàn.
5. **Máy nén điện trên HEV/EV:** Làm lạnh **$100\%$ công suất ngay cả khi động cơ xăng tắt** (*Idle Stop-Start*) vì chạy nguồn pin cao áp độc lập.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** In a standard automotive air conditioning refrigeration cycle, what is the thermodynamic state and pressure condition of the refrigerant as it exits the condenser and enters the receiver-drier?  
- A. Low-pressure, cool gas | B. High-pressure, warm liquid | C. High-pressure, super-heated vapor | D. Low-pressure, cold mist  
> **Đáp án:** **B** — Ra khỏi giàn nóng (*Condenser*), môi chất là lỏng ấm áp suất cao (*Trạng thái A*).

**Question 2:** What design feature is incorporated into the centrifugal blades of an HVAC heater blower fan to minimize aerodynamic sound resonance during operation?  
- A. Symmetrical spacing | B. Asymmetrically placed blades | C. Flat metallic blades | D. Hydraulic pitch actuators  
> **Đáp án:** **B** — Cánh xếp không đối xứng giúp dập tắt tần số cộng hưởng âm thanh.

**Question 3:** What main operational advantage is provided by an electrically driven air conditioning compressor used in hybrid and electric vehicles compared to conventional belt-driven compressors?  
- A. Requires magnetic clutch on crankshaft  
- B. Delivers full cooling capacity regardless of engine speed, even when the ICE is stopped  
- C. Eliminates the expansion valve and evaporator  
- D. Increases refrigerant GWP  
> **Đáp án:** **B** — Hoạt động độc lập với động cơ xăng, giữ $100\%$ công suất lạnh cả khi dừng Idle Stop.

**Question 4:** How does the Automatic Climate Control (ACC) ECU maintain programmed cabin temperature when encountering a failed in-car temperature sensor circuit?  
- A. Permanently shuts down HVAC  
- B. Implements a fail-soft action substituting a pre-programmed fixed value  
- C. Overcharges battery to 50V  
- D. Opens all power windows  
> **Đáp án:** **B** — Thuật toán *Fail-soft action* thay cảm biến hỏng bằng giá trị mặc định trong ROM.

**Question 5:** Which HVAC system component is responsible for metering the flow of liquid refrigerant into the evaporator while drastically dropping its pressure to induce boiling and heat absorption?  
- A. Condenser | B. Thermostatic Expansion Valve (TXV) | C. High-pressure cutoff switch | D. Blower resistor block  
> **Đáp án:** **B** — Van tiết lưu nhiệt (TXV) hạ áp đột ngột và điều tiết lưu lượng vào giàn lạnh.
