# Chương 5: Charging Systems (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.3 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 5_ Charging.pptx`  
> **Phạm vi:** Sessions 18–19 • **Chuẩn đầu ra:** `CLO2–3`

---

## 1. Tổng quan & Mục tiêu chương (CLO2–3 Mapping)

### Vai trò của Chương 5
Khi động cơ hoạt động, máy phát điện xoay chiều (**Alternator / AC Generator**) trở thành nguồn điện chính cấp cho toàn bộ phụ tải và nạp bù năng lượng cho ắc quy. Chương 5 bao quát yêu cầu thiết kế hệ thống nạp, nguyên lý cảm ứng điện từ 3 pha, mạch tiết chế điện áp, cấu tạo máy phát, công nghệ máy phát nâng cao (*Bosch Compact, làm mát bằng nước, IPM*) và quy trình chẩn đoán 6 bước.

### Chuẩn đầu ra (`CLO2–3`)
- **CLO2:** Phân tích nguyên lý cảm ứng điện từ, cấu trúc Stato/Rô-to, cầu đi-ốt nắn điện và cơ chế tiết chế điện áp.
- **CLO3:** Thực hiện chẩn đoán 6 bước hệ thống nạp (dòng ra cực đại, điện áp hiệu chỉnh, độ sụt áp mạch nạp và dạng sóng nhiễu đi-ốt).

### Cấu trúc 3 mục con (`5.1 → 5.3`)
`5.1` Requirements of the charging system • `5.2` Charging system principles • `5.3` Alternators.

---

## 2. Kiến thức cốt lõi chi tiết (`5.1 → 5.3`)

### 5.1 Requirements of the charging system
Biến đổi cơ năng từ trục khuỷu động cơ (qua dây đai truyền động) thành điện năng. **8 yêu cầu vận hành cốt lõi:**
1. Cấp đủ dòng điện cho toàn bộ phụ tải khi động cơ chạy.
2. Cấp dòng nạp phù hợp theo trạng thái sạc (SOC) của ắc quy.
3. Phát đủ điện ngay ở **tốc độ cầm chừng (*idle speed*)**.
4. Duy trì **điện áp hiệu chỉnh ổn định ($14.2 \pm 0.2\text{ V}$**, dải chuẩn $13.5 - 14.5\text{ V}$) dưới mọi điều kiện tải và tốc độ.
5. Tỷ số công suất/khối lượng cao (*power-to-weight ratio*).
6. Bền bỉ, êm ái, chống bụi/dầu/nhiệt khoang động cơ.
7. Yêu cầu bảo dưỡng thấp.
8. Có đèn/đồng hồ chỉ thị trạng thái nạp trên bảng táp-lô.

### 5.2 Charging system principles
- **Cảm ứng điện từ:** Điện áp cảm ứng tỷ lệ với 3 yếu tố: (1) tốc độ quay rô-to, (2) cường độ từ trường (dòng kích từ qua rô-to), (3) số vòng dây stato.
- **Tạo dòng xoay chiều 3 pha (3-Phase AC):** Rô-to (nam châm điện quay bên trong) quét qua 3 cuộn dây Stato cố định đặt lệch nhau $120^\circ$.
- **Tỷ số truyền Puly (Pulley Ratio):**
  $$\text{Ratio} = \frac{\text{Max Alternator RPM}}{\text{Max Engine RPM}}$$
  *(VD: Động cơ max $6{,}000\text{ rpm}$, máy phát max $15{,}000\text{ rpm} \Rightarrow 2.5 : 1$, thường từ $2:1$ đến $3:1$ để đủ điện ở tốc độ cầm chừng).*
- **Tiết chế điện áp (Voltage Regulation):** Không có tiết chế, áp có thể vọt $> 30\text{ V}$ làm cháy thiết bị. Bộ tiết chế giám sát *Sensing Voltage* và điều chỉnh dòng kích từ rô-to ($1.5 - 3.0\text{ A}$) bằng xung **PWM**.
  - **A-Circuit (External Grounded Field):** Tiết chế nằm phía âm (mass) của cuộn kích từ.
  - **B-Circuit (Internal Grounded Field):** Tiết chế nằm phía dương (`B+`), đầu còn lại cuộn kích từ nối mass trong máy phát.

### 5.3 Alternators (Cấu tạo, Công nghệ nâng cao & Chẩn đoán)
- **3 cụm linh kiện chính:**
  - **Rô-to (Rotor):** Cuộn kích từ + chấu cực hình mỏ quạ (*Claw poles*) đan kẽ cực N–S + 2 vành góp (*Slip rings*) + chổi than (*Carbon brushes*).
  - **Stato (Stator):** Lõi thép lá ghép chồng (*Laminated core*) giảm dòng xoáy (*Eddy currents*); 2 kiểu đấu dây:
    - **Hình Sao (*Wye / Y-Wound*):** 3 đầu nối chung điểm trung tính $\rightarrow$ **điện áp cao ở tốc độ thấp** (phổ biến nhất).
    - **Tam Giác (*Delta-Wound*):** Nối vòng kín $\rightarrow$ **dòng điện ra lớn ở tốc độ cao**.
  - **Bộ nắn điện cầu (Rectifier Bridge):** **6 đi-ốt công suất** (3 dương, 3 âm) nắn toàn sóng 3 pha AC $\rightarrow$ DC; thường kèm **Diode Trio** (3 đi-ốt phụ) cấp dòng tự kích từ và điều khiển đèn báo nạp.
- **Công nghệ nâng cao:**

| Công nghệ | Đặc điểm kỹ thuật | Thông số nổi bật |
| :--- | :--- | :--- |
| **Bosch Compact** | 2 quạt làm mát bên trong (*twin interior fans*) | Tăng công suất $20 - 70\%$, max $20{,}000\text{ rpm}$, dòng $70 - 170\text{ A}$ |
| **Water-cooled Alternator** | Khoang nước làm mát động cơ tuần hoàn qua vỏ | Tăng hiệu suất $10 - 25\%$, **giảm ồn $10 - 12\text{ dB}$**, chịu tới $130^\circ\text{C}$, $120 - 190\text{ A}$ |
| **IPM (Intelligent Power Management)** | PCM điều khiển kích từ qua CAN theo RPM, SOC, tải | Tạm ngắt tải phụ (sưởi kính/ghế) khi tăng tốc/idle để tiết kiệm nhiên liệu |

- **Quy trình chẩn đoán 6 bước hệ thống nạp:**
  1. Kiểm tra trực quan dây đai (độ căng, nứt) & cọc tiếp xúc.
  2. Kiểm tra ắc quy: **bắt buộc đạt $\ge 70\%$ SOC** trước khi test máy phát.
  3. Đo điện áp cấp chân `B+` máy phát (phải bằng điện áp cực ắc quy).
  4. **Maximum Output Current Test:** Bật tải + tăng ga, dòng ra phải nằm trong khoảng $\pm 10\%$ định mức ghi trên vỏ.
  5. **Regulated Voltage Test:** Khi dòng tải $\le 10\text{ A}$, áp tại cọc bình duy trì **$14.2 \pm 0.2\text{ V}$**.
  6. **Circuit Voltage Drop Test:** Đường dây dương (`B+` $\rightarrow$ cọc `+` bình) **$\le 0.5\text{ V}$**; đường mass **$\le 0.2\text{ V}$**.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 5)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Alternator / AC Generator** | Máy phát điện xoay chiều | Biến cơ năng trục khuỷu thành điện năng DC cấp cho xe và nạp bình. |
| **Regulated Voltage** | Điện áp hiệu chỉnh | Điện áp đầu ra ổn định của hệ thống nạp ($14.2 \pm 0.2\text{ V}$). |
| **Stator Assembly** | Cụm Stato | Cuộn dây 3 pha cố định nơi cảm ứng ra dòng xoay chiều. |
| **Rotor / Claw Pole** | Cụm Rô-to mỏ quạ | Nam châm điện quay gồm cuộn kích từ và chấu cực N–S đan kẽ. |
| **Rectifier Bridge** | Cầu đi-ốt nắn điện | 6 đi-ốt công suất nắn toàn sóng AC 3 pha thành DC. |
| **Diode Trio** | Bộ ba đi-ốt kích từ | 3 đi-ốt phụ cấp nguồn tự kích từ và điều khiển đèn báo nạp. |
| **Voltage Regulator** | Bộ tiết chế điện áp | Điều khiển dòng kích từ bằng PWM để giữ áp đầu ra ổn định. |
| **Wye / Delta Connection** | Đấu Sao / Tam giác | Sao cho áp cao ở tốc độ thấp; Tam giác cho dòng lớn ở tốc độ cao. |
| **Water-cooled Alternator** | Máy phát làm mát nước | Bỏ quạt gió ngoài, giảm $10 - 12\text{ dB}$ tiếng ồn, chịu nhiệt $130^\circ\text{C}$. |
| **Voltage Drop Test** | Đo độ sụt áp mạch nạp | Đường dây dương tối đa $0.5\text{ V}$, đường mass tối đa $0.2\text{ V}$. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Điện áp nạp chuẩn hệ 12V:** Là **$14.2 \pm 0.2\text{ V}$** (dải $13.5 - 14.5\text{ V}$), **KHÔNG phải** $12.0\text{ V}$ hay $12.6\text{ V}$.
2. **Điều kiện ắc quy trước khi test máy phát:** Bắt buộc đạt tối thiểu **$70\%$ SOC** (máy phát không được thiết kế để nạp bình cạn $0\%$).
3. **Sụt áp tối đa đường dây dương nạp (`B+` $\rightarrow$ `+` bình):** Chỉ cho phép **$\le 0.5\text{ V}$** (không phải $1.2\text{ V}$).
4. **Cấm rút cọc bình khi động cơ đang nổ:** Gây hiện tượng *[Mentor bổ sung]* **Load Dump** (xung áp vọt $60 - 100\text{ V}$) phá hủy ngay ECU và bộ tiết chế bán dẫn.
5. **Máy phát làm mát bằng nước:** **Giảm tiếng ồn $10 - 12\text{ dB}$** (do bỏ quạt gió ngoài), không phải tăng tiếng ồn.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What is the specified regulated voltage output range for a properly operating 12-volt automotive charging system under light electrical load conditions?  
- A. 12.0 V to 12.6 V | B. 13.0 V to 13.2 V | C. $14.2\text{ V} \pm 0.2\text{ V}$ | D. 15.5 V to 16.5 V  
> **Đáp án:** **C** — Điện áp hiệu chỉnh tiêu chuẩn là $14.2 \pm 0.2\text{ V}$ khi dòng tải $\le 10\text{ A}$.

**Question 2:** What minimum State of Charge (SOC) must the vehicle battery possess before a technician can perform a valid charging system output diagnostic test?  
- A. 30% SOC | B. 50% SOC | C. 70% SOC | D. 100% SOC  
> **Đáp án:** **C** — Ắc quy bắt buộc đạt tối thiểu $70\%$ SOC trước khi test máy phát.

**Question 3:** What is the maximum allowable total voltage drop permitted across the positive insulated output circuit between the alternator output terminal (B+) and the positive battery post?  
- A. 0.1 V | B. 0.2 V | C. 0.5 V | D. 1.2 V  
> **Đáp án:** **C** — Độ sụt áp đường dây dương nạp không được vượt quá $0.5\text{ V}$.

**Question 4:** Compared to conventional air-cooled units, what operational noise reduction is achieved by utilizing a water-cooled automotive alternator?  
- A. 1 to 2 dB | B. 5 to 7 dB | C. 10 to 12 dB | D. 20 to 25 dB  
> **Đáp án:** **C** — Loại bỏ quạt gió ngoài giúp giảm $10 - 12\text{ dB}$ tiếng ồn.

**Question 5:** Which electronic component assembly inside an AC generator is responsible for converting three-phase Alternating Current (AC) into Direct Current (DC)?  
- A. Rotor field coil | B. Diode rectifier bridge | C. Slip ring carbon brushes | D. Stator laminated core  
> **Đáp án:** **B** — Cầu đi-ốt nắn điện (6 đi-ốt công suất) chuyển AC 3 pha thành DC.
