# Chương 8: Fuel Control (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.3 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 8 _Fuel control.pptx`  
> **Phạm vi:** Sessions 28–31 • **Chuẩn đầu ra:** `CLO4`

---

## 1. Tổng quan & Mục tiêu chương (CLO4 Mapping)

### Vai trò của Chương 8
Hệ thống điều khiển nhiên liệu quyết định công suất, mức tiêu hao nhiên liệu và phát thải ô nhiễm của động cơ. Chương 8 trình bày bản chất quá trình cháy (Xăng SI vs. Diesel CI), tỷ lệ hòa khí lý thuyết (**AFR $14.7:1$**), hệ số dư không khí **Lambda ($\lambda$)**, tiêu chuẩn khí thải Euro, phun xăng điện tử (`SPI, MPI, GDI`), phun Diesel điện tử (`CRDi, EDC, EUI`) và công nghệ xử lý khí thải hiện đại (`SCR, DPF/GPF, WLTP/RDE`).

### Chuẩn đầu ra (`CLO4`)
- **CLO4:** Phân tích cơ chế định lượng nhiên liệu, tỷ lệ hòa khí, điều khiển vòng kín Lambda, thời điểm phun, thành phần khí thải và tiêu chuẩn phát thải.

### Cấu trúc 8 mục con (`8.1 → 8.8`)
`8.1` Combustion • `8.2` Engine fuelling and exhaust emissions • `8.3` Emissions and driving cycles • `8.4` Fuel injection • `8.5` Diesel fuel injection • `8.6` Summary • `8.7` Advanced fuel control technology • `8.8` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`8.1 → 8.8`)

### 8.1 Combustion (Quá trình cháy)
- **Động cơ Xăng (*SI — Spark Ignition*):** Hòa khí được nén và kích cháy cưỡng bức bằng tia lửa bugi ở cuối kỳ nén.
- **Động cơ Diesel (*CI — Compression Ignition*):** Nén không khí thuần túy ở tỷ số nén cao $\rightarrow$ phun sương nhiên liệu Diesel áp suất cao để **tự bốc cháy** (không cần bugi đánh lửa).
- **3 yêu cầu thiết kế buồng cháy Diesel:** (1) Đủ tỷ số nén tự cháy; (2) Tạo độ xoáy lốc (*Turbulence*) trộn đều nhiên liệu; (3) Bố trí chính xác vị trí xu-páp và kim phun.

### 8.2 Engine fuelling and exhaust emissions
- **Tỷ lệ hòa khí lý thuyết (Stoichiometric AFR — Xăng):** **$14.7 : 1$** ($14.7\text{ kg}$ không khí / $1\text{ kg}$ xăng).
- **Hệ số dư không khí Lambda ($\lambda$):**
  $$\lambda = \frac{\text{Lượng không khí thực tế (Actual air)}}{\text{Lượng không khí lý thuyết (Theoretical air)}}$$
  - $\lambda = 1.0$: Hòa khí lý thuyết (*Stoichiometric*).
  - $\lambda < 1.0$: **Hòa khí đậm (*Rich*)** — dùng khi **khởi động lạnh** (bù xăng ngưng tụ thành ống nạp) và **tăng tốc/tải lớn**.
  - $\lambda > 1.0$: **Hòa khí nhạt (*Lean/Weak*)** — dùng khi **chạy hành trình/tải nhẹ**; khi giảm tốc (*Overrun*) thực hiện **ngắt nhiên liệu (*Fuel cut-off*)**.
- **Thành phần khí thải độc hại:**
  - **$\text{CO}$:** Thiếu oxy / cháy không hoàn toàn (hòa khí đậm).
  - **$\text{HC}$:** Nhiên liệu sống chưa cháy hết (bỏ lửa, dập màng lửa thành buồng cháy).
  - **$\text{NO}_x$:** Sinh ra khi nhiệt độ buồng cháy **$> 1{,}370^\circ\text{C}$**.
  - **$\text{PM}$ (Hạt bồ hóng):** Đặc trưng động cơ Diesel ở vùng cháy thiếu oxy cục bộ.

### 8.3 Emissions and driving cycles (Tiêu chuẩn Euro)

| Tiêu chuẩn | PM Diesel (mg/km) | PM Petrol (mg/km) | $\text{NO}_x$ Diesel (mg/km) | $\text{NO}_x$ Petrol (mg/km) | HC Petrol (mg/km) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Euro 2 (1996)** | $80 - 100$ | — | — | — | — |
| **Euro 3 (2000)** | $50$ | — | $500$ | $150$ | $200$ |
| **Euro 4 (2005)** | $25$ | — | $250$ | $80$ | $100$ |
| **Euro 5 (2009)** | $5$ | $5$ | $180$ | $70$ | $100$ |
| **Euro 6 (2014)** | $5$ | $5$ | **$80$** | $70$ | $100$ |

### 8.4 Fuel injection (Phun xăng điện tử)
- **Nguyên lý cốt lõi:** Khi áp suất chênh lệch qua kim phun được giữ không đổi (*constant differential pressure*), **lượng nhiên liệu phun tỷ lệ thuận trực tiếp với thời gian mở kim phun (*Injector Open Time / Pulse Width*)**.
- **Phân loại:** **SPI (*Single-Point / TBI*)** — 1 kim phun chung trên bướm ga vs. **MPI (*Multipoint / Port Injection*)** — mỗi xy-lanh 1 kim phun riêng đặt trước xu-páp nạp (phân phối đồng đều hơn).
- **Cảm biến lưu lượng khí nạp cánh gạt (*Flap-type AFM*):** Cánh đo (*Measuring flap*), cánh giảm chấn (*Compensator flap*), lò xo xoắn, vít chỉnh garanti, cảm biến IAT và chiết áp gửi điện áp về ECU.

### 8.5 Diesel fuel injection
- **CRDi (*Common Rail Diesel Injection*):** Bơm cao áp nén nhiên liệu vào ống tích áp chung (*Common Rail*); ECU điều khiển trực tiếp kim phun Solenoid/Piezo về áp suất và thời điểm phun.
- **EDC (*Electronic Diesel Control*):** Thu thập 9 nhóm tín hiệu cảm biến (tốc độ, ECT, CKP/CMP, áp suất/nhiệt độ nạp, APP, hành trình kim phun, tốc độ xe, lưu lượng khí) $\rightarrow$ điều khiển van solenoid, cơ cấu chấp hành và bugi sấy (*Glow plug*). **9 ưu điểm:** định lượng chuẩn, chính xác thời điểm phun, ổn định garanti, điều khiển EGR, bướm ga điện tử, chống giật (*anti-surge*), xuất dữ liệu chẩn đoán, bù nhiệt môi trường, tích hợp Cruise Control.
- **EUI (*Electronic Unit Injection / Pumpe-Düse*):** Tích hợp bơm cao áp + kim phun thành 1 cụm cho từng xy-lanh, hỗ trợ phun mồi (*pilot injection*).
- **Diesel Lambda Sensor:** Cảm biến $\text{ZrO}_2$, $\text{TiO}_2$ hoặc Broadband đo oxy dư để tinh chỉnh nạp & EGR.

### 8.6–8.8 Summary, Advanced Technology & Updates
- **GDI (*Gasoline Direct Injection*):** Phun trực tiếp vào buồng cháy ở áp suất **$50 - 200+\text{ bar}$** với 2 chế độ: **Phân tầng (*Stratified Lean-Burn*, $\lambda > 2.0$)** ở tải nhẹ và **Đồng nhất (*Homogeneous*, $\lambda = 1.0$)** ở tải lớn.
- **Kim phun thạch anh (*Piezoelectric Injectors*):** Đóng/mở trong vài $\mu\text{s}$, cho phép $5 - 7$ lần phun/chu kỳ (*Pre-injection, Main-injection, Post-injection* — phục vụ tái sinh DPF).
- **Xử lý khí thải & chuẩn mới:** **SCR** (phun dung dịch *AdBlue/Ure* khử $\text{NO}_x \rightarrow \text{N}_2 + \text{H}_2\text{O}$), bộ lọc hạt **DPF / GPF**, và chu trình thử nghiệm **WLTP & RDE** thay cho NEDC.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 8)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Stoichiometric AFR** | Tỷ lệ hòa khí lý thuyết | $14.7:1$ theo khối lượng đối với xăng ($\lambda = 1.0$). |
| **Lambda ($\lambda$)** | Hệ số dư không khí | Tỷ số không khí thực tế / không khí lý thuyết. |
| **SPI / MPI** | Phun đơn điểm / đa điểm | 1 kim phun chung ở bướm ga vs. mỗi xy-lanh 1 kim phun riêng. |
| **GDI** | Phun xăng trực tiếp | Phun trực tiếp vào buồng cháy áp suất $50 - 200+\text{ bar}$. |
| **CRDi** | Phun Diesel ống chung | Tích áp nhiên liệu trong *Common Rail*, phun điều khiển điện tử. |
| **EDC** | Điều khiển Diesel điện tử | Hệ thống ECU quản lý toàn diện quá trình phun và vận hành Diesel. |
| **EUI** | Bơm – kim phun điện tử | Cụm bơm cao áp tích hợp kim phun riêng cho từng xy-lanh. |
| **Injector Pulse Width** | Độ rộng xung mở kim phun | Thời gian (ms) mở kim phun quyết định lượng nhiên liệu phun. |
| **SCR (AdBlue)** | Khử $\text{NO}_x$ chọn lọc | Phun dung dịch Ure vào ống xả khử $\text{NO}_x$ thành $\text{N}_2 + \text{H}_2\text{O}$. |
| **DPF / GPF** | Bộ lọc hạt bồ hóng | Bẫy và đốt tái sinh các hạt mịn PM trên động cơ Diesel / Xăng. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Tỷ lệ $14.7 : 1$:** Chỉ áp dụng chuẩn cho **Xăng (*Petrol*)**, không phải mọi nhiên liệu (Ethanol $\approx 9:1$).
2. **Cách ECU chỉnh lượng phun:** **KHÔNG đổi điện áp** cấp kim phun; ECU giữ áp suất chênh lệch không đổi và chỉ thay đổi **thời gian mở kim phun (*Pulse Width*)**.
3. **Nến sấy (*Glow plug*) trên Diesel:** Chỉ sấy nóng khí hỗ trợ **khởi động lạnh**, **KHÔNG tạo tia lửa đánh lửa** (Diesel cháy do áp suất & nhiệt độ nén).
4. **Dấu của $\lambda$:** **$\lambda > 1.0$ = Hòa khí NHẠT (*Lean*)** (thừa khí); **$\lambda < 1.0$ = Hòa khí ĐẬM (*Rich*)** (thiếu khí) — rất dễ bị nhớ ngược!
5. **Giới hạn $\text{NO}_x$ Diesel chuẩn Euro 6:** Bị siết xuống còn **$80\text{ mg/km}$** (giảm mạnh từ $180\text{ mg/km}$ của Euro 5).

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What is the theoretical stoichiometric air-fuel ratio by weight required for the complete combustion of conventional petrol (gasoline)?  
- A. 10.5 : 1 | B. 12.8 : 1 | C. 14.7 : 1 | D. 18.2 : 1  
> **Đáp án:** **C** — Tỷ lệ lý thuyết chuẩn cho xăng là $14.7:1$ ($\lambda = 1.0$).

**Question 2:** Under which engine operating condition is a richer air-fuel mixture ($\lambda < 1.0$) specifically required to compensate for fuel condensation on cold intake manifold walls?  
- A. High-speed cruising | B. Engine overrun | C. Cold starting | D. Light-load idling  
> **Đáp án:** **C** — Khởi động lạnh cần hòa khí đậm bù lượng xăng ngưng tụ trên thành ống nạp.

**Question 3:** On an electronic gasoline fuel injection system with a constant differential fuel pressure, how is the quantity of fuel delivered by an injector controlled by the ECU?  
- A. Varying operating voltage | B. Adjusting nozzle diameter mechanically | C. Controlling the duration of the electrical pulse width (injector open time) | D. Changing ignition advance  
> **Đáp án:** **C** — Lượng xăng phun tỷ lệ thuận với thời gian mở kim phun (*Pulse Width*).

**Question 4:** According to Euro 6 emission standards for passenger vehicles, what is the maximum allowable emission limit for Oxides of Nitrogen ($\text{NO}_x$) produced by diesel engines?  
- A. 250 mg/km | B. 180 mg/km | C. 80 mg/km | D. 5 mg/km  
> **Đáp án:** **C** — Giới hạn $\text{NO}_x$ Diesel theo Euro 6 là $80\text{ mg/km}$.

**Question 5:** Which component in an Electronic Diesel Control (EDC) Common Rail system stores high-pressure fuel continuously before delivering it to the individual electronically controlled injectors?  
- A. Mechanical governor housing | B. Common distributor rail | C. Low-pressure lift pump tank | D. Vacuum surge tank  
> **Đáp án:** **B** — Đường ống phân phối chung (*Common Rail*) tích áp liên tục cấp cho các kim phun.
