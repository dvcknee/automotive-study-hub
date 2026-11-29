# Chương 4: Batteries (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.3 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 4_ Batteries.pptx`  
> **Phạm vi:** Sessions 15–17 • **Chuẩn đầu ra:** `CLO2–3`

---

## 1. Tổng quan & Mục tiêu chương (CLO2–3 Mapping)

### Vai trò của Chương 4
Trang bị kiến thức nền tảng và chẩn đoán chuyên sâu về ắc quy ô tô: vai trò nguồn điện hóa học, cấu tạo và phản ứng hóa học ắc quy Chì–Axit, các thông số định mức (`CCA, CA, RC, Ah`), quy trình nạp và 6 bước kiểm tra chẩn đoán, công nghệ ắc quy nâng cao (`AGM, Gel, VRLA`), lưu trữ năng lượng trên xe HEV/EV (`NiMH, Li-ion, Ultra-capacitor, PEMFC`) và hệ thống quản lý pin (`BMS`).

### Chuẩn đầu ra (`CLO2–3`)
- **CLO2:** Phân tích phản ứng điện hóa, cấu tạo và biến thiên tỷ trọng dung dịch điện phân khi nạp/xả.
- **CLO3:** Thực hiện chính xác các phép đo chẩn đoán ắc quy (tỷ trọng, OCV, thử tải nặng Capacity test, nạp 3 phút, độ dẫn điện Conductance test).

### Cấu trúc 6 mục con (`4.1 → 4.6`)
`4.1` Vehicle batteries • `4.2` Lead-acid batteries • `4.3` Maintenance, charging and testing • `4.4` Advanced battery technology • `4.5` Developments in electrical storage • `4.6` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`4.1 → 4.6`)

### 4.1 Vehicle batteries (Nhiệm vụ & Thông số định mức)
- **5 nhiệm vụ chính:** (1) Cấp dòng xả cực lớn cho máy khởi động và hệ thống đánh lửa/phun xăng khi đề máy (*cranking*); (2) Cấp điện đèn đỗ xe; (3) Cấp điện phụ tải khi tắt máy hoặc cầm chừng thấp; (4) Ổn định điện áp (*Voltage stabilizer*) dập xung áp từ máy phát bảo vệ ECU; (5) Nuôi bộ nhớ ECU, radio, báo động (dòng rò tĩnh *Parasitic load* $< 50\text{ mA}$).
- **4 thông số định mức dung lượng:**
  - **CCA (Cold Cranking Amps):** Dòng xả cực đại trong **30 giây** ở **$0^\circ\text{F}\ (-17.7^\circ\text{C})$** mà điện áp không tụt dưới **$7.2\text{ V}$** ($1.2\text{ V}/\text{ngăn}$).
  - **CA (Cranking Amps):** Đo tương tự ở **$32^\circ\text{F}\ (0^\circ\text{C})$**; quy đổi: $\text{CA} = \text{CCA} \times 1.25$.
  - **RC (Reserve Capacity):** Số **phút** ắc quy nạp đầy xả liên tục dòng **$25\text{ A}$** ở $80^\circ\text{F}\ (26.7^\circ\text{C})$ trước khi áp tụt xuống $10.5\text{ V}$ (thường $\approx 120\text{ phút}$).
  - **Ah (Ampere-Hour):** Dòng xả liên tục trong **20 giờ** ở $80^\circ\text{F}$ đến khi áp giảm còn $10.5\text{ V}$ (VD: $4\text{ A} \times 20\text{ h} = 80\text{ Ah}$).
- **Cọc bình:** Cọc đỉnh (*Top post* — cọc dương `+` luôn **to hơn** cọc âm `-` để chống lắp ngược), cọc sườn (*Side*), cọc chữ L.

### 4.2 Lead-acid batteries (Cấu tạo & Phản ứng hóa học)
- **Cấu tạo bình 12V:** Gồm **6 ngăn (cells)** mắc nối tiếp, mỗi ngăn $\approx 2.1\text{ V}$ $\rightarrow$ tổng OCV đầy bình $= 12.6 - 12.8\text{ V}$.
  - **Cực dương (`+`):** Chì đi-ô-xít ($\text{PbO}_2$, màu nâu thẫm).
  - **Cực âm (`-`):** Chì xốp ($\text{Pb}$, màu xám; nhóm cực âm nhiều hơn cực dương 1 tấm).
  - **Dung dịch điện phân:** **$64\%$ nước cất ($\text{H}_2\text{O}$) + $36\%$ axit sunfuric ($\text{H}_2\text{SO}_4$)** theo khối lượng; tỷ trọng đầy bình $1.265 - 1.280$ ở $80^\circ\text{F}\ (27^\circ\text{C})$.
- **Phản ứng hóa học thuận nghịch:**
  $$\text{PbO}_2\ (+)\ +\ \text{Pb}\ (-)\ +\ 2\text{H}_2\text{SO}_4 \;\underset{\text{Nạp (Charge)}}{\overset{\text{Xả (Discharge)}}{\rightleftharpoons}}\; 2\text{PbSO}_4\ (\text{cả 2 cực})\ +\ 2\text{H}_2\text{O}$$
- **Bảng Tỷ trọng (Specific Gravity) & OCV theo SOC (ở $27^\circ\text{C}$):**

| Trạng thái nạp (SOC) | Tỷ trọng (Specific Gravity) | Điện áp hở mạch (OCV) |
| :---: | :---: | :---: |
| **100%** | $1.265 - 1.280$ | $\ge 12.68\text{ V}$ |
| **75%** | $1.225$ | $12.40\text{ V}$ |
| **50%** | $1.190$ | $12.20\text{ V}$ |
| **25%** | $1.155$ | $12.00\text{ V}$ |
| **0%** | $\le 1.120$ | $\le 11.70\text{ V}$ |

- **Hiệu chỉnh tỷ trọng theo nhiệt độ (chuẩn $80^\circ\text{F} / 27^\circ\text{C}$):** Mỗi $10^\circ\text{F}\ (5.5^\circ\text{C})$ **trên** $80^\circ\text{F}$ thì **cộng $+0.004$**; **dưới** $80^\circ\text{F}$ thì **trừ $-0.004$**.

### 4.3 Maintenance, charging and testing
- **4 phương pháp nạp:**
  1. **Constant Voltage:** Giới hạn áp $\le 14.4\text{ V}$ (nạp đầy trong $\le 7\text{ giờ}$).
  2. **Constant Current:** Dòng sạc lý tưởng $= \frac{1}{10}\text{Ah}$ (hoặc $\frac{1}{16}\text{RC}$, $\frac{1}{40}\text{CCA}$) trong $10 - 12\text{ giờ}$ — an toàn nhất cho tuổi thọ bình.
  3. **Boost / Fast Charging:** Dòng tới $5\times$ chuẩn, áp tối đa $15.5\text{ V}$, nhiệt độ tối đa $51.7^\circ\text{C}\ (125^\circ\text{F})$ — đạt $70\%$ trong $\sim 1\text{ giờ}$ (không quá 2 giờ).
  4. **Smart Charging:** Vi xử lý tự động điều chỉnh đa giai đoạn.
- **Chuỗi 6 bước kiểm tra chẩn đoán ắc quy:**
  1. **Visual Inspection:** Kiểm tra nứt vỏ, mức dung dịch, muối sunfat ăn mòn cọc bình.
  2. **Battery Leakage Test:** Đo giữa cực âm và bề mặt vỏ nhựa bằng DMM; nếu $> 0.0\text{ V}$ $\rightarrow$ rửa sạch bằng dung dịch *baking soda* pha nước.
  3. **Specific Gravity Test:** Đo từng ngăn bằng tỷ trọng kế; nếu chênh lệch giữa ngăn cao nhất và thấp nhất **$> 0.050$** $\rightarrow$ hỏng/chập ngăn (*shorted cell*), thay mới.
  4. **Open Circuit Voltage (OCV):** Khử điện áp bề mặt (*surface charge* — bật đèn pha 15 giây) rồi đo DMM.
  5. **Capacity / Heavy Discharge Test (Thử tải nặng):** Xả dòng $= 50\%\text{ CCA}$ (hoặc $3 \times \text{Ah}$) trong **15 giây** ở $21^\circ\text{C}\ (70^\circ\text{F})$ $\rightarrow$ điện áp phải đạt **$\ge 9.6\text{ V}$**.
  6. **3-Minute Charge Test (Kiểm tra Sunfat hóa):** Nạp dòng $40\text{ A}$ ($20 - 25\text{ A}$ với bình miễn bảo dưỡng) trong 3 phút: nếu điện áp **$> 15.5\text{ V}$** $\rightarrow$ bị **sunfat hóa nặng (hỏng)**; nếu $\le 15.5\text{ V}$ $\rightarrow$ bình còn tốt, nạp lại được.
  - **Conductance Test:** Gửi xung AC tần số thấp đo diện tích bản cực hoạt động mà không cần nạp đầy bình trước.

### 4.4 Advanced battery technology
- **Maintenance-Free (Lead–Calcium):** Thay Antimon ($\text{Sb}$) bằng Canxi ($\text{Ca}$) giảm thoát khí (*gassing*) tới $97\%$; có mắt thần chỉ thị (Xanh = OK $>65\%$, Đen = cần nạp, Vàng/Trắng = thay mới).
- **VRLA (Valve-Regulated Lead-Acid):**
  - **AGM (Absorbed Glass Mat):** Axit thấm hút hoàn toàn vào tấm sợi thủy tinh nén chặt — nội trở cực thấp, nạp nhanh, chống rung tốt.
  - **Gel Cell:** Dung dịch cố định dạng keo Gel Silica. **Giới hạn nạp bắt buộc: $13.8\text{ V} - 14.1\text{ V}$ ở $20^\circ\text{C}$** (vượt quá $14.1\text{ V}$ sẽ mở van xả khí làm khô gel và hỏng bình vĩnh viễn).

### 4.5 Developments in electrical storage
- **Pin cao áp HEV/EV:** **NiMH** (dung dịch $\text{KOH}$, bộ pin $270 - 300\text{ V}$) và **Lithium-Ion** (Anode Graphite, mật độ năng lượng cao nhất, nội trở thấp).
- **Ultra-capacitors (Siêu tụ điện):** Tích trữ tĩnh điện, mật độ công suất cực cao, nạp/xả tức thời cho phanh tái tạo (*Regenerative braking*) và hỗ trợ tăng tốc.
- **Pin nhiên liệu Hydro (PEMFC):**
  - *Anode (xúc tác Platinum):* $\text{H}_2 \rightarrow 2\text{H}^+ + 2e^-$
  - *Cathode:* $\frac{1}{2}\text{O}_2 + 2\text{H}^+ + 2e^- \rightarrow \text{H}_2\text{O}$
  - Mỗi cell $\approx 0.7\text{ V}$, mắc nối tiếp thành *Fuel Cell Stack* (có biến thể Methanol: RMFC và DMFC).

### 4.6 Updates (BMS & Chẩn đoán điện tử)
- **BMS (Battery Management System / Battery ECU):** Giám sát SOC (duy trì tối ưu $\sim 60\%$ trên HEV), SOH, điện áp từng module, dòng, nhiệt độ, điều khiển quạt làm mát và công-tắc-tơ cao áp (*Contactors*).
- Ắc quy 12V suy yếu (dù vẫn đề được) là nguyên nhân hàng đầu gây ra **mã lỗi DTC ảo** trên mạng CAN và ECU.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 4)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **CCA** | Dòng khởi động lạnh | Dòng xả cực đại 30 giây ở $-17.7^\circ\text{C}$ giữ áp $\ge 7.2\text{ V}$. |
| **Reserve Capacity (RC)** | Dung lượng dự trữ | Số phút xả liên tục $25\text{ A}$ ở $26.7^\circ\text{C}$ đến $10.5\text{ V}$. |
| **Specific Gravity** | Tỷ trọng dung dịch | Tỷ số khối lượng dung dịch điện phân so với nước cất. |
| **Lead Dioxide ($\text{PbO}_2$)** | Chì đi-ô-xít | Chất hoạt tính màu nâu ở tấm cực dương. |
| **Sponge Lead ($\text{Pb}$)** | Chì xốp | Chất hoạt tính màu xám ở tấm cực âm. |
| **AGM / VRLA** | Ắc quy sợi thủy tinh / van kín | Ắc quy kín khí, nội trở thấp, có van xả áp an toàn. |
| **Sulfation** | Sunfat hóa | Kết tinh cứng $\text{PbSO}_4$ trên bản cực làm chai bình. |
| **PEMFC** | Pin nhiên liệu màng proton | Chuyển hóa trực tiếp $\text{H}_2 + \text{O}_2 \rightarrow \text{H}_2\text{O}$ + điện năng. |
| **Ultra-capacitor** | Siêu tụ điện | Tích trữ tĩnh điện, nạp/xả dòng cực nhanh. |
| **BMS** | Hệ thống quản lý pin | ECU giám sát SOC, SOH, dòng và nhiệt độ khối pin. |
| **Conductance Testing** | Đo độ dẫn điện | Đo sức khỏe bản cực bằng xung AC không cần nạp đầy trước. |
| **Parasitic Drain** | Dòng tiêu thụ tĩnh | Dòng rò nuôi bộ nhớ ECU khi đã tắt khóa điện ($< 50\text{ mA}$). |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Ngưỡng điện áp thử tải nặng (Capacity Test):** Xả $50\%\text{ CCA}$ trong 15 giây ở $21^\circ\text{C}$, điện áp chỉ cần **$\ge 9.6\text{ V}$** (không phải $12.0\text{ V}$).
2. **Điện áp nạp tối đa cho ắc quy Gel:** Khống chế nghiêm ngặt **$13.8 - 14.1\text{ V}$** (vượt $14.1\text{ V}$ sẽ hỏng vĩnh viễn).
3. **Phân biệt CCA và CA:** CCA đo ở **$0^\circ\text{F}\ (-17.7^\circ\text{C})$**, CA đo ở **$32^\circ\text{F}\ (0^\circ\text{C})$**; $\text{CA} = 1.25 \times \text{CCA}$.
4. **Đọc kết quả 3-Minute Charge Test:** Điện áp **$> 15.5\text{ V}$** = **bình bị sunfat hóa/hỏng** (áp cao do nội trở lớn, không phải nạp tốt!).
5. **Tỷ lệ dung dịch điện phân:** **$64\%$ nước cất ($\text{H}_2\text{O}$) + $36\%$ axit ($\text{H}_2\text{SO}_4$)** theo khối lượng (không phải 50–50).

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What chemical active material forms the positive plates of a fully charged conventional lead-acid automotive battery?  
- A. Pure spongy lead (Pb) | B. Lead dioxide ($\text{PbO}_2$) | C. Lead sulfate ($\text{PbSO}_4$) | D. Calcium hydroxide  
> **Đáp án:** **B** — Bản cực dương khi nạp đầy là chì đi-ô-xít ($\text{PbO}_2$).

**Question 2:** How is the Cold Cranking Amperage (CCA) rating of a 12-volt lead-acid battery defined according to SAE standards?  
- A. The current supplied for 20 hours at $80^\circ\text{F}$ without falling below 10.5 volts  
- B. The current delivered at $0^\circ\text{F}\ (-17.7^\circ\text{C})$ for 30 seconds while maintaining terminal voltage above 7.2 volts  
- C. The minutes a battery can supply 25 amperes at $80^\circ\text{F}$ before dropping below 10.5 volts  
- D. The maximum charging current acceptable at $32^\circ\text{F}$ for 3 minutes  
> **Đáp án:** **B** — CCA đo dòng xả trong 30 giây ở $0^\circ\text{F}\ (-17.7^\circ\text{C})$ giữ áp $\ge 7.2\text{ V}$.

**Question 3:** During a battery capacity (load) test, a specified electrical load equal to 50% of the CCA rating is applied for 15 seconds. What is the minimum acceptable terminal voltage for a good 12V battery at $70^\circ\text{F}\ (21^\circ\text{C})$?  
- A. 12.6 V | B. 10.5 V | C. 9.6 V | D. 7.2 V  
> **Đáp án:** **C** — Ngưỡng đạt tối thiểu là $9.6\text{ V}$.

**Question 4:** What strict maximum charging voltage limit must be observed when recharging a Gel Cell (recombination) lead-acid battery at $20^\circ\text{C}$ to prevent drying out the electrolyte?  
- A. 12.6 V | B. 14.1 V | C. 15.5 V | D. 16.8 V  
> **Đáp án:** **B** — Ắc quy Gel giới hạn nạp tối đa $14.1\text{ V}$.

**Question 5:** In a Proton Exchange Membrane (PEM) fuel cell, what chemical reaction occurs at the anode electrode?  
- A. Oxygen gas combines with water to form hydroxyl ions  
- B. Hydrogen gas is catalyzed into hydrogen ions (protons) and free electrons  
- C. Carbon dioxide is converted directly into liquid methanol  
- D. Lead sulfate splits into lead dioxide and sulfuric acid  
> **Đáp án:** **B** — Tại Anode, $\text{H}_2$ tách thành $2\text{H}^+ + 2e^-$.
