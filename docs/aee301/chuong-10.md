# Chương 10: Lighting Systems (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 10 _Lighting.pptx`  
> **Phạm vi:** Sessions 35, 38–39 • **Chuẩn đầu ra:** `CLO5`

---

## 1. Tổng quan & Mục tiêu chương (CLO5 Mapping)

### Vai trò của Chương 10
Hệ thống chiếu sáng và tín hiệu là hệ thống an toàn chủ động trọng yếu trên ô tô, bao gồm hơn 50 bóng đèn và hàng trăm mét dây dẫn, được quản lý trên xe hiện đại bởi **BCM**, cảm biến quang, camera và mạch bán dẫn công suất cao (**HSD**).

### Chuẩn đầu ra (`CLO5`)
- **CLO5:** Phân tích, thiết kế, chẩn đoán mạch chiếu sáng, công nghệ HID/Xenon, LED, tầm nhìn đêm hồng ngoại, và hệ thống đèn pha thông minh (`HLS`, `AHS`, `SmartBeam`).

### Cấu trúc 6 mục con (`10.1 → 10.6`)
`10.1` Lighting fundamentals • `10.2` Lighting circuits • `10.3` Gas discharge, LED and infrared lighting • `10.4` Other lighting techniques • `10.5` Advanced lighting technology • `10.6` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`10.1 → 10.6`)

### 10.1 Lighting fundamentals
- **4 loại đèn pha chính:**
  1. **Standard Sealed-beam:** Khối thủy tinh đúc kín nạp khí Argon; vonfram bay hơi đọng thành vệt đen (*black spots*) làm mờ dần.
  2. **Halogen:** Bóng thạch anh chứa hơi I-ốt/Halogen giúp nguyên tử vonfram bay hơi **tái lắng đọng trở lại sợi đốt**, triệt tiêu vệt đen, **tăng $25\%$ độ sáng** và tăng tuổi thọ.
  3. **Composite Headlights:** Bóng Halogen tháo rời trong cụm vỏ khí động học có lỗ thông hơi (*Vented*) — **đọng hơi nước nhẹ là bình thường** và tự bay hơi khi bật đèn *(trừ thiết kế kín của Ford)*.
  4. **HID / Xenon:** Phóng hồ quang cao áp, **không có dây tóc**.
- **Quang học:** Chóa parabol (*Parabolic Reflector*) gom tia song song; thấu kính lăng kính (*Prism Lens*) bẻ dẹt chùm sáng chống lóa; chóa đa bề mặt (*Complex Shape / PES*) kết hợp kính trong suốt.

### 10.2 Lighting circuits
- **Công tắc đèn pha (`OFF – PARK – HEADLIGHT`):** Vị trí `HEADLIGHT` dùng **Circuit Breaker** (rơ-le nhiệt) tích hợp — khi quá tải sẽ **đóng/ngắt lặp lại (nhấp nháy đèn)** để cảnh báo mà **không làm mất sáng hoàn toàn** như cầu chì đứt hẳn.
- **2 kiểu đấu công tắc:** *Insulated-side switch* (đóng/ngắt dương) vs. *Ground-side switch* (đóng/ngắt mass — phổ biến trên xe Nhật/Châu Á).
- **Mạch phụ trợ:** *Flash-to-Pass* (nháy pha xin đường ngay cả khi công tắc ở `OFF/PARK`), *Dim-Dip* (hạ công suất đèn cốt xuống $10 - 20\%$), *CHMSL* (đèn phanh trên cao có đi-ốt chống dòng ngược từ xi-nhan ở mạch 2 bóng), *Flasher* (bộ chớp dùng thanh lưỡng kim gia nhiệt).

### 10.3 Gas discharge (HID), LED & Infrared lighting
- **HID / Xenon:** Không dây tóc — hồ quang phóng giữa 2 điện cực vonfram trong ống thạch anh chứa Xenon/muối kim loại. Quang thông gấp $3\times$, dải sáng gấp $2\times$, công suất chỉ **$35\text{ W}$**, tuổi thọ gấp $2 - 3\times$ Halogen.
  - **Ignitor:** Tạo xung cao áp khởi mồi **$15{,}000 - 25{,}000\text{ V}$**.
  - **Ballast:** Duy trì hồ quang ổn định ở **$70 - 110\text{ V}$ AC ($\sim 300\text{ Hz}$)**, công suất $35\text{ W}$.
  - **Bi-Xenon:** 1 bóng Xenon duy nhất dùng màn chắn solenoid (*Shutter*) chuyển đổi Pha/Cốt.
- **LED:** Phát sáng tức thời (**$< 1\text{ ms}$** so với $100 - 200\text{ ms}$ của bóng dây tóc $\rightarrow$ rút ngắn quãng đường phản ứng phanh xe sau); áp mở thuận $\approx 1.2\text{ V}$ (đỏ), $2.4\text{ V}$ (vàng).
- **Night Vision (Hồng ngoại):** Camera hồng ngoại đầu xe phát hiện vật thể phát nhiệt (người đi bộ, động vật) ngoài tầm đèn pha, hiển thị lên táp-lô hoặc HUD.

### 10.4 Other lighting techniques
- **Pop-up / Concealed Headlights:** Đóng/mở bằng mô-tơ/chân không, tự ngắt nhờ **Limit switches** (có núm mở tay dự phòng).
- **Cornering Lights (Đèn liếc góc):** Sáng cố định theo hướng xi-nhan. **Fog Lights (Đèn sương mù):** Chỉ bật được khi đèn chính ở `PARK` hoặc `LOW BEAM`.

### 10.5 Advanced lighting technology
- **4 đại lượng quang học:** Quang thông $\Phi$ (**Lumen — lm**), Cường độ sáng $I$ (**Candela — cd**), Độ chiếu sáng $E$ (**Lux — $\text{lm/m}^2$**), Độ chói $L$ (**$\text{cd/m}^2$**).
- **Single Light-Source & Fiber Optics:** Dẫn sáng bằng phản xạ toàn phần qua cáp sợi quang.
- **HLS (*Headlight Leveling System*):** Mô-tơ **nâng/hạ góc chiếu theo chiều dọc** (4 mức) bù tải trọng xe.
- **AHS (*Adaptive Headlight System*):** Xoay chùm sáng **theo chiều ngang** ôm cua tới **$15^\circ$** (bên trong cua $\sim 15^\circ$, bên ngoài $\sim 7^\circ$) dựa trên **tốc độ xe, góc vô-lăng và yaw rate**.
- **Twilight Sentinel & SmartBeam:**
  - *Twilight Sentinel:* Photocell tự bật đèn khi độ sáng $< 1{,}000\text{ LUX}$, có trễ tắt (*Exit delay*).
  - *SmartBeam:* Camera $5{,}000$-pixel sau gương chiếu hậu; khi xe $> 20\text{ mph}$ ($32\text{ km/h}$) và môi trường $\le 5\text{ LUX}$ tự bật pha, gặp xe ngược chiều hoặc đèn đuôi đỏ thì dùng PWM giảm mượt về cốt.

### 10.6 Updates
- **High-Side Drivers (HSD):** MOSFET công suất trong BCM/IPM thay cầu chì & rơ-le; phát **PWM $90\text{ Hz}$** giữ điện áp đèn cố định **$13.5\text{ V}$** để kéo dài tuổi thọ bóng; tự ngắt khi quá nhiệt ($> 150^\circ\text{C}$) hoặc ngắn mạch.
- **DRL (*Daytime Running Lamps*):** Giảm công suất $50 - 75\%$ bằng điện trở/PWM ban ngày, tự tắt khi kéo phanh tay.
- **Lamp Outage Indicators:** Dùng **Reed Switch** (2 cuộn dây quấn ngược chiều triệt tiêu từ trường) hoặc **Cold-Bulb HSD** (đo dòng chẩn đoán cực nhỏ ngay cả khi đèn tắt).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 10)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Sealed-Beam** | Đèn pha dán kín | Khối thủy tinh đúc liền sợi đốt, chóa và thấu kính. |
| **HID / Xenon** | Đèn xả khí cao áp | Phát sáng bằng hồ quang qua khí Xenon, không dây tóc ($35\text{ W}$). |
| **Ignitor / Ballast** | Bộ kích / Bộ chấn lưu | Ignitor tạo xung $15 - 25\text{ kV}$; Ballast giữ áp AC $70 - 110\text{ V}$. |
| **Bi-Xenon** | Đèn Bi-Xenon | 1 bóng HID kết hợp màn chắn solenoid chuyển đổi Pha/Cốt. |
| **HLS** | Nâng/hạ góc chiếu đèn | Chỉnh chùm sáng theo chiều **dọc** bù tải trọng xe. |
| **AHS** | Đèn pha thích ứng góc lái | Xoay chùm sáng theo chiều **ngang** (tới $15^\circ$) khi vào cua. |
| **SmartBeam** | Đèn pha thông minh | Camera tự động chuyển Pha/Cốt mượt mà bằng PWM. |
| **High-Side Driver (HSD)** | Mạch lái cực dương | MOSFET phát PWM $90\text{ Hz}$ ổn áp $13.5\text{ V}$ và tự bảo vệ quá nhiệt. |
| **DRL** | Đèn chạy ban ngày | Sáng giảm công suất vào ban ngày tăng độ nhận diện. |
| **CHMSL** | Đèn phanh trên cao | Đèn phanh giữa phía sau, thường dùng LED phản hồi $< 1\text{ ms}$. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Cấu tạo đèn HID/Xenon:** **KHÔNG có dây tóc** — ánh sáng sinh ra từ hồ quang điện cao áp.
2. **Circuit Breaker trong công tắc đèn pha:** Khi quá tải sẽ **nhấp nháy (đóng/ngắt lặp lại)** chứ không đứt hẳn làm mất toàn bộ ánh sáng.
3. **Hơi nước trong đèn Composite:** Hầu hết có lỗ thông hơi (*Vented*) nên đọng sương nhẹ là **bình thường** (tự hết khi bật đèn).
4. **HLS vs. AHS:** **HLS** chỉnh **lên/xuống (dọc)** theo tải; **AHS** xoay **trái/phải (ngang)** theo góc lái.
5. **Mạch HSD:** Dùng **PWM $90\text{ Hz}$** ổn định điện áp ra bóng đèn ở **$13.5\text{ V}$** (không xả thẳng áp biến thiên $12 - 14.5\text{ V}$).

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What electrical component is required in a High-Intensity Discharge (HID) headlight system to generate the initial high-voltage pulse of 15,000 to 25,000 volts needed to arc across the tungsten electrodes?  
- A. Step-down transformer | B. Ignitor | C. Rheostat | D. High-side driver  
> **Đáp án:** **B** — Bộ kích (*Ignitor*) tạo xung $15 - 25\text{ kV}$ mồi hồ quang ban đầu.

**Question 2:** Why are halogen headlamp bulbs filled with iodine vapor inside their high-temperature quartz glass envelopes?  
- A. Prevent glass cracking  
- B. Cause evaporated tungsten atoms to redeposit onto the filament, eliminating glass blackening  
- C. Reduce operating voltage below 5V  
- D. Filter ultraviolet radiation  
> **Đáp án:** **B** — Chu trình Halogen giúp vonfram tái lắng đọng về sợi đốt, chống ố đen kính.

**Question 3:** In an Adaptive Headlight System (AHS), what primary sensor inputs are processed by the control module to swivel the headlamp beams into a turn?  
- A. ECT and MAP | B. Vehicle speed, steering angle, and yaw rate | C. Lux level and rain sensor | D. Brake pressure and charging voltage  
> **Đáp án:** **B** — AHS dùng tốc độ xe, góc vô-lăng và tốc độ góc quay thân xe (*yaw rate*).

**Question 4:** What is the main operational behavior of an internal thermal circuit breaker built inside a conventional dash-mounted headlight switch during a circuit overload?  
- A. Permanently melts like a fuse  
- B. Cycles open and closed repeatedly, causing the headlights to flicker while preserving visibility  
- C. Steps up voltage to 100V  
- D. Disables starter motor via CAN  
> **Đáp án:** **B** — Đóng/ngắt lặp lại tạo nhấp nháy cảnh báo mà vẫn giữ tầm nhìn an toàn.

**Question 5:** How does a smart High-Side Driver (HSD) module control the output voltage supplied to the headlamp bulbs to extend their operating life?  
- A. Series rheostat dropping to 6V  
- B. Applying PWM at 90 Hz to maintain a constant 13.5 volts  
- C. Converting DC to 400 Hz AC  
- D. Grounding the insulated side  
> **Đáp án:** **B** — HSD phát PWM $90\text{ Hz}$ giữ điện áp ổn định ở $13.5\text{ V}$.
