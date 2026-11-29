# Chương 9: Engine Management (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 9_ Engine management.pptx`  
> **Phạm vi:** Sessions 32–34 • **Chuẩn đầu ra:** `CLO5`

---

## 1. Tổng quan & Mục tiêu chương (CLO5 Mapping)

### Vai trò của Chương 9
Tích hợp toàn diện hệ thống đánh lửa, phun xăng và kiểm soát khí thải dưới một ECU trung tâm duy nhất (**Engine Management System — EMS**), đảm bảo phối hợp từng mili-giây giữa góc đánh lửa, xung phun, tuần hoàn khí thải (**EGR**), thu hồi hơi xăng (**EVAP / Canister Purge**) và ổn định tốc độ cầm chừng (**ISC**).

### Chuẩn đầu ra (`CLO5`)
- **CLO5:** Thiết kế, mô phỏng, vận hành và cấu hình các cụm cảm biến, ECU và cơ cấu chấp hành trong hệ thống quản lý động cơ.

### Cấu trúc 6 mục con (`9.1 → 9.6`)
`9.1` Combined ignition and fuel introduction • `9.2` Exhaust emission control • `9.3` Engine management systems • `9.4` Other aspects (EGR, Canister purge, Idle speed) • `9.5` Advanced engine management technology • `9.6` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`9.1 → 9.6`)

### 9.1 Combined ignition and fuel introduction
- **Mô hình 3 khối chuẩn:**
  $$\text{Input Sensors (CKP, CMP, MAF/MAP, ECT, Knock, }\lambda\text{, TPS/APP)} \longrightarrow \text{ECU (3D Lookup Tables)} \longrightarrow \text{Output Actuators (Injectors, Coils, EGAS, EGR, EVAP)}$$
- **Lợi ích tích hợp:** Dùng chung cảm biến (đặc biệt tốc độ trục khuỷu & tải), giảm dây dẫn, cho phép ECU hiệu chỉnh tương hỗ góc đánh lửa và xung phun theo thời gian thực.
- **Air-shrouded Fuel Injector:** Luồng khí phụ bọc quanh đầu kim phun xé mịn hạt xăng, giảm phát thải $\text{HC}$.

### 9.2 Exhaust emission control
- **Điều khiển vòng kín Lambda (*Closed-loop Lambda Control*):**
  - Cảm biến Oxy ($\lambda$-sensor) phát điện áp $0.1\text{ V}$ (nhạt) $\rightarrow 0.9\text{ V}$ (đậm) về ECU; ECU so sánh với ngưỡng $\lambda = 1.0$ ($\approx 0.45\text{ V}$) và hiệu chỉnh xung phun kéo hòa khí về $14.7 : 1$.
- **Bộ trung hòa khí thải 3 thành phần (*Three-Way Catalytic Converter — TWC*):**
  - Chất xúc tác kim loại quý: **Platinum (Pt), Palladium (Pd), Rhodium (Rh)**.
  - *Phản ứng Khử:* $2\text{NO}_x \rightarrow x\text{O}_2 + \text{N}_2$.
  - *Phản ứng Oxy hóa:* $2\text{CO} + \text{O}_2 \rightarrow 2\text{CO}_2$ và $\text{HC} + \text{O}_2 \rightarrow \text{CO}_2 + \text{H}_2\text{O}$.
  - **Điều kiện bắt buộc:** TWC chỉ đạt hiệu suất **$> 98\%$** khi chạy vòng kín trong **"Cửa sổ Lambda" (*Lambda Window*): $\lambda = 1.0 \pm 0.005$**.

### 9.3 Engine management systems
- **Bosch Motronic M3 (MPI + Đánh lửa điện tử):**
  - **Thông số chuẩn kim phun Motronic M3:** Nguồn **$12\text{ V}$**, điện trở cuộn dây **$16\ \Omega$** (*High impedance*), lưu lượng phun tĩnh **$150\text{ cc/phút}$ ở $3\text{ bar}$**.
  - **7 thuật toán hiệu chỉnh:** Làm đậm sau khởi động (*After-start*), làm đậm theo nhiệt độ (*Operational*), làm đậm tăng tốc (*Acceleration*), làm nhạt giảm tốc (*Deceleration*), ngắt phun thả trôi (*Overrun cut-off*), phục hồi phun (*Reinstatement*), và bù biến thiên điện áp ắc quy.
- **Bosch DI-Motronic (Phun xăng trực tiếp GDI):** Bơm cao áp ($50 - 200+\text{ bar}$) + van điều áp + cảm biến áp suất Rail + kim phun GDI + MAF dây nhiệt + bướm ga điện tử EGAS + cảm biến Oxy dải rộng LSU + bầu xúc tác $\text{NO}_x$.

### 9.4 Other aspects (EGR, Canister Purge, Idle Speed)
- **EGR (*Exhaust Gas Recirculation*):** Trích **$5\% - 15\%$** khí thải trơ quay lại đường nạp để hạ nhiệt độ đỉnh buồng cháy xuống **$< 1{,}370^\circ\text{C}$**, triệt tiêu **$\text{NO}_x$**.
- **Canister Purge / EVAP:** Bình than hoạt tính (*Carbon canister*) hấp thụ hơi xăng từ bình nhiên liệu; ECU cấp xung **PWM** mở van *Canister purge valve* hút hơi xăng vào đường nạp đốt cháy khi tải phù hợp.
- **Idle Speed Control (ISC / IAC):** ECU giữ tốc độ cầm chừng ổn định, tự động bù vòng tua khi bật A/C, đánh lái trợ lực, vào số `D` hoặc bật tải điện lớn.

### 9.5 Advanced engine management technology
- **Drive-by-Wire / Electronic Throttle Control (ETC / EGAS):** Loại bỏ dây cáp ga cơ khí; cảm biến bàn đạp ga (**APP**) gửi tín hiệu về ECU $\rightarrow$ ECU tính mô-men yêu cầu (phối hợp ESP/TC) và điều khiển mô-tơ xoay bướm ga.
- **Kiến trúc phần cứng lái tải ECU:**
  - **Low-side Driver:** Transistor đóng/ngắt phía mass của rơ-le/kim phun.
  - **High-side Driver (MOSFET thông minh):** Đóng/ngắt nguồn $12\text{ V}$, tích hợp **tự ngắt bảo vệ như cầu chì tự phục hồi** khi ngắn mạch hoặc quá nhiệt ($> 150^\circ\text{C} / 300^\circ\text{F}$), phát hiện hở mạch qua dòng phản hồi $5\text{ V} / 50\ \mu\text{A}$ và lưu DTC.

### 9.6 Updates
- **OBD-II / EOBD:** Giám sát liên tục TWC, Misfire, rò rỉ EVAP, cảm biến Oxy $\rightarrow$ bật đèn **MIL (*Check Engine Light*)** và lưu DTC vào **KAM/EEPROM**.
- **Mạng ghép kênh CAN Bus (CAN C — $500\text{ kbps}$):** Kết nối thời gian thực giữa `PCM`, `TCM`, `ABS/ESP` và `Central Gateway (CGW)`.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 9)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **EMS** | Hệ thống quản lý động cơ | ECU tích hợp điều khiển đồng thời phun xăng, đánh lửa & khí thải. |
| **Closed-loop Lambda** | Điều khiển Lambda vòng kín | Phản hồi từ cảm biến Oxy giữ hòa khí ở $\lambda = 1.0$. |
| **Three-Way Catalyst (TWC)** | Bộ xúc tác 3 thành phần | Xử lý đồng thời $\text{CO}, \text{HC}, \text{NO}_x$ bằng Pt, Pd, Rh. |
| **Lambda Window** | Cửa sổ Lambda | Dải $\lambda = 1.0 \pm 0.005$ để TWC đạt hiệu suất $> 98\%$. |
| **EGR** | Tuần hoàn khí thải | Đưa khí thải trơ về đường nạp hạ nhiệt cháy $< 1{,}370^\circ\text{C}$ giảm $\text{NO}_x$. |
| **Canister Purge (EVAP)** | Thu hồi hơi xăng | Hấp thụ hơi xăng vào than hoạt tính rồi xả vào đường nạp bằng van PWM. |
| **EGAS / Drive-by-Wire** | Bướm ga điện tử | Thay dây cáp ga bằng cảm biến APP + ECU + mô-tơ bướm ga. |
| **High-side Driver** | Mạch lái cực dương | MOSFET thông minh tự ngắt khi ngắn mạch hoặc nhiệt $> 150^\circ\text{C}$. |
| **MIL (Check Engine Light)** | Đèn báo lỗi động cơ | Đèn cảnh báo bật sáng khi OBD-II ghi nhận sự cố tăng phát thải. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Điều kiện TWC đạt hiệu suất $> 98\%$:** Phải chạy **vòng kín trong Cửa sổ Lambda ($\lambda = 1.0 \pm 0.005$)** (không phải hòa khí đậm).
2. **Thông số kim phun Bosch Motronic M3:** **$16\ \Omega$** và **$150\text{ cc/phút}$ ở $3\text{ bar}$** (rất hay ra câu trắc nghiệm số liệu!).
3. **EGR vs. EVAP (Canister Purge):** **EGR** giảm **$\text{NO}_x$** (hạ nhiệt buồng cháy); **EVAP** thu hồi **hơi xăng** chống phát tán $\text{HC}$.
4. **Drive-by-Wire (EGAS):** **Không có dây cáp ga cơ khí**; bàn đạp ga chỉ gửi tín hiệu điện từ cảm biến APP.
5. **High-side Driver khi ngắn mạch:** **Không cháy hỏng vĩnh viễn ECU** — MOSFET thông minh tự ngắt bảo vệ như cầu chì tự phục hồi và ghi mã DTC.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** In a closed-loop engine management system, what primary input sensor is utilized by the ECU to maintain the air-fuel mixture within the narrow "Lambda window" required for maximum Three-Way Catalyst (TWC) efficiency?  
- A. MAP Sensor | B. Exhaust Gas Oxygen ($\lambda$) Sensor | C. ECT Sensor | D. Knock Sensor  
> **Đáp án:** **B** — Cảm biến Oxy ($\lambda$) phản hồi để giữ hòa khí trong Cửa sổ Lambda.

**Question 2:** According to technical specifications for the Bosch Motronic M3 engine management system, what is the nominal coil resistance and static fuel delivery output of a standard fuel injector?  
- A. $2\ \Omega$; 300 cc/min @ 3 bar | B. $8\ \Omega$; 200 cc/min @ 2 bar | C. $16\ \Omega$; 150 cc/min @ 3 bar | D. $30\ \Omega$; 100 cc/min @ 5 bar  
> **Đáp án:** **C** — Kim phun Motronic M3 có điện trở $16\ \Omega$ và lưu lượng tĩnh $150\text{ cc/phút}$ ở $3\text{ bar}$.

**Question 3:** What is the primary engineering objective of recirculating inert exhaust gas back into the engine intake manifold via the Exhaust Gas Recirculation (EGR) valve?  
- A. Increase peak combustion temp $> 2000^\circ\text{C}$  
- B. Lower peak combustion chamber temperature below $1370^\circ\text{C}$, suppressing $\text{NO}_x$ formation  
- C. Enrich air-fuel mixture during hard acceleration  
- D. Increase oxygen content during cold start  
> **Đáp án:** **B** — EGR hạ nhiệt độ đỉnh buồng cháy xuống dưới $1{,}370^\circ\text{C}$ để giảm $\text{NO}_x$.

**Question 4:** In an Electronic Throttle Control (EGAS / Drive-by-Wire) system, how is the throttle plate movement actuated when the driver depresses the accelerator pedal?  
- A. Direct mechanical steel cable | B. Vacuum diaphragm servo | C. Electric motor controlled by the ECU based on APP sensor torque demand | D. Power steering hydraulic pressure  
> **Đáp án:** **C** — ECU nhận tín hiệu cảm biến bàn đạp ga APP và điều khiển mô-tơ điện xoay bướm ga.

**Question 5:** Which diagnostic function is performed by an advanced High-Side Driver circuit inside a modern Engine Control Unit if a short circuit condition or high internal junction temperature is detected?  
- A. Automatically opens the circuit as a resettable fuse while setting a DTC  
- B. Permanently burns the PCM  
- C. Increases voltage to 50V to burn off the short  
- D. Switches to open-loop without storing DTCs  
> **Đáp án:** **A** — Mạch High-side Driver tự ngắt bảo vệ như cầu chì tự phục hồi và lưu DTC.
