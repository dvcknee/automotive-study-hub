# Chương 7: Ignition Systems (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 7_ Ignition.pptx`  
> **Phạm vi:** Sessions 23–27 • **Chuẩn đầu ra:** `CLO4`

---

## 1. Tổng quan & Mục tiêu chương (CLO4 Mapping)

### Vai trò của Chương 7
Trên động cơ đốt trong cháy cưỡng bức (*SI — Spark Ignition*), hệ thống đánh lửa tạo xung cao áp ($20{,}000 - 50{,}000\text{ V}$) phóng tia lửa qua khe hở bugi đúng thời điểm cuối kỳ nén. Chương 7 đi trọn lộ trình tiến hóa: từ đánh lửa má vít cơ khí $\rightarrow$ đánh lửa điện tử bán dẫn $\rightarrow$ đánh lửa sớm điện tử (**ESA**) $\rightarrow$ không bộ chia điện (**DIS / Wasted Spark**) $\rightarrow$ trực tiếp trên bugi (**COP**), đặc tính nhiệt bugi, cùng các công nghệ nâng cao (**CDI, Ion-Sensing, MSI**).

### Chuẩn đầu ra (`CLO4`)
- **CLO4:** Phân tích cảm ứng tương hỗ trong bô-bin, điều khiển góc ngậm điện (*Dwell Control*), bản đồ đánh lửa 3D (*ESA*), dải nhiệt bugi và chẩn đoán bỏ lửa (*Misfire*).

### Cấu trúc 9 mục con (`7.1 → 7.9`)
`7.1` Fundamentals • `7.2` Electronic ignition • `7.3` Electronic spark advance (ESA) • `7.4` Distributorless ignition (DIS) • `7.5` Coil on plug (COP) • `7.6` Spark plugs • `7.7` Summary • `7.8` Advanced ignition technology • `7.9` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`7.1 → 7.9`)

### 7.1 Ignition system fundamentals
- **Ảnh hưởng của thời điểm đánh lửa:**
  - *Quá sớm (Advanced):* Áp suất đạt đỉnh trước **ĐCT (TDC)** $\rightarrow$ **gõ động cơ (*Knock/Detonation*)**, tăng $\text{NO}_x$, nguy cơ vỡ pít-tông.
  - *Quá trễ (Retarded):* Cháy kéo dài sang kỳ xả $\rightarrow$ giảm công suất, tốn xăng, quá nhiệt ống xả, tăng $\text{HC}$.
- **Mạch đánh lửa má vít cơ khí (Contact Breaker):**
  - *Mạch sơ cấp (12V):* Ắc quy $\rightarrow$ Khóa điện $\rightarrow$ Cuộn sơ cấp ($\approx 200$ vòng dây to) $\rightarrow$ Má vít $\rightarrow$ Mass; **Tụ điện (*Condenser* $0.15 - 0.35\ \mu\text{F}$)** mắc song song má vít để dập hồ quang và làm sụp đổ từ trường cực nhanh.
  - *Mạch thứ cấp (Cao áp):* Cuộn thứ cấp ($\approx 20{,}000$ vòng dây mảnh, tỷ số biến áp $N_2/N_1 \approx 100:1$) $\rightarrow$ Bộ chia điện $\rightarrow$ Dây cao áp $\rightarrow$ Bugi.
  - *Điều chỉnh sớm cơ khí:* **Ly tâm (*Centrifugal/Governor*)** theo tốc độ RPM + **Chân không (*Vacuum*)** theo tải động cơ.

### 7.2 Electronic ignition (Đánh lửa điện tử bán dẫn)
- Thay má vít bằng **Transistor công tắc (*Igniter*)** + **Cảm biến phát xung** (3 loại: **Inductive Reluctor**, **Hall Effect**, **Optical**), khắc phục mài mòn và hiện tượng nẩy má vít (*Point bounce*) ở vòng tua cao.
- **Điều khiển góc ngậm điện (*Dwell Control*):**
  - *Constant Dwell:* Vòng tua càng cao $\rightarrow$ thời gian nạp (ms) càng ngắn $\rightarrow$ tia lửa yếu dần.
  - *Constant Energy / Variable Dwell:* IC/ECU tự động **tăng góc Dwell (độ)** khi RPM tăng để giữ **thời gian nạp cố định ($2 - 4\text{ ms}$)** giúp bô-bin luôn bão hòa từ trường.

### 7.3 Electronic spark advance (ESA)
- Loại bỏ hoàn toàn cơ cấu sớm cơ khí; ECU tra **bản đồ đánh lửa 3D (*3D Lookup Table*)** theo **Tốc độ (CKP/CMP)** và **Tải (MAP/MAF/TPS)**, hiệu chỉnh thêm theo ECT/IAT.
- **Closed-loop Knock Control:** Cảm biến kích nổ phát hiện rung động siêu âm ($6 - 8\text{ kHz}$) $\rightarrow$ ECU lập tức **lùi góc đánh lửa $1^\circ - 2^\circ$** đến khi hết gõ rồi mới tăng dần lại.

### 7.4 Distributorless ignition (DIS — Wasted Spark)
- Loại bỏ bộ chia điện cơ khí; dùng **bô-bin đôi (*Double-ended Coil Pack*)** nối 2 bugi của 2 xy-lanh đồng pha (VD: `1–4`, `2–3`).
- Mỗi lần phóng điện bật tia lửa đồng thời ở cả 2 bugi: 1 tia lửa sinh công ở **kỳ nén (*Power Spark*)** và 1 tia lửa ở **kỳ xả (*Wasted Spark*)** tốn rất ít năng lượng do áp suất thấp.

### 7.5 Coil on plug (COP)
- Mỗi xy-lanh có **1 bô-bin độc lập cắm thẳng lên đầu bugi** (giắc 3–4 chân: `B+`, Mass, `IGT`, `IGF`).
- **Triệt tiêu hoàn toàn dây cao áp (HT Leads)** $\rightarrow$ loại bỏ tổn hao điện áp, dập nhiễu RFI và cho thời gian nạp cực dài ngay cả ở $> 8{,}000\text{ rpm}$.

### 7.6 Spark plugs (Bugi & Dải nhiệt)
- Chịu tới $50{,}000\text{ V}$, $100\text{ bar}$, $2{,}500^\circ\text{C}$; thân gốm Alumina ($\text{Al}_2\text{O}_3$) có gờ lượn sóng chống rò điện bề mặt (*Flashover*); tích hợp **điện trở gốm $5\text{ k}\Omega$** dập nhiễu RFI; khe hở chuẩn $0.7 - 1.1\text{ mm}$ (COP hiện đại tới $1.3 - 1.5\text{ mm}$).
- **Dải nhiệt độ (*Heat Range*):**
  - **Bugi Nóng (*Hot Plug*):** Chân gốm dài, tản nhiệt chậm $\rightarrow$ giữ đầu bugi $> 450^\circ\text{C}$ để tự đốt sạch muội than (*Self-cleaning*), dùng cho động cơ tải nhỏ / chạy chậm.
  - **Bugi Lạnh (*Cold Plug*):** Chân gốm ngắn, tản nhiệt nhanh ra nắp máy $\rightarrow$ giữ đầu bugi $< 870^\circ\text{C}$ tránh tự cháy sớm (*Pre-ignition*), dùng cho động cơ công suất cao / chạy tốc độ cao.

### 7.7 Summary — So sánh 4 thế hệ đánh lửa

| Tiêu chí | Má vít | Điện tử | DIS (Wasted Spark) | COP (Direct) |
| :--- | :--- | :--- | :--- | :--- |
| **Bộ chia điện** | Cơ khí | Cơ khí | Không | Không |
| **Đóng ngắt sơ cấp** | Má vít | Transistor/Igniter | ECU | ECU + Igniter tích hợp |
| **Điều chỉnh góc sớm** | Quả văng + Chân không | Quả văng + Chân không | ECU Map 3D | ECU Map 3D |
| **Dây cao áp** | Có | Có | Có | **Không có** |
| **Điện áp thứ cấp max** | $15 - 20\text{ kV}$ | $25 - 35\text{ kV}$ | $35 - 45\text{ kV}$ | $> 50\text{ kV}$ |

### 7.8 Advanced ignition technology
- **CDI (Capacitor Discharge Ignition):** Mạch DC–DC nâng lên **$400\text{ V}$** nạp vào tụ, kích **SCR (Thyristor)** phóng cực nhanh qua cuộn sơ cấp (thời gian tăng áp $< 10\ \mu\text{s}$), đánh lửa mạnh ngay cả khi bugi bám muội.
- **Ion-Sensing Ignition:** Sau khi đánh lửa, ECU đặt áp DC ($\sim 80\text{ V}$) lên bugi đo dòng Ion ($\mu\text{A}$) của vùng cháy để phát hiện trực tiếp **Misfire** và **Knock** mà không cần cảm biến kích nổ rời.

### 7.9 Updates
- **Multi-Spark Ignition (MSI):** Phóng nhiều tia lửa liên tiếp trong vài ms ở tốc độ thấp để đốt triệt để hòa khí siêu nhạt (*Lean-burn* / GDI).
- **Chẩn đoán bỏ lửa OBD-II:** ECU theo dõi dao động tốc độ góc trục khuỷu qua CKP $\rightarrow$ báo **`P0300`** (bỏ lửa ngẫu nhiên nhiều xy-lanh) hoặc **`P0301–P0308`** (xy-lanh cụ thể).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 7)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Ignition Coil** | Bô-bin đánh lửa | Biến áp nâng áp từ 12V lên $20 - 50\text{ kV}$ theo cảm ứng tương hỗ. |
| **Condenser / Capacitor** | Tụ điện dập hồ quang | Mắc song song má vít để chống cháy má vít và sụp đổ từ trường nhanh. |
| **Dwell Angle / Time** | Góc / Thời gian ngậm điện | Khoảng đóng mạch sơ cấp để nạp bão hòa từ trường cho bô-bin. |
| **ESA** | Đánh lửa sớm điện tử | ECU tính góc đánh lửa tối ưu theo bản đồ 3D (RPM × Load). |
| **DIS (Wasted Spark)** | Đánh lửa không bộ chia | Bô-bin đôi đánh lửa cùng lúc ở kỳ nén và kỳ xả của 2 xy-lanh đồng pha. |
| **Coil on Plug (COP)** | Đánh lửa trực tiếp | Mỗi xy-lanh có 1 bô-bin cắm thẳng đầu bugi, bỏ dây cao áp. |
| **Heat Range** | Dải nhiệt độ bugi | Khả năng tản nhiệt của bugi (*Hot* vs. *Cold plug*). |
| **Pre-ignition / Knock** | Tự cháy sớm / Kích nổ | Cháy bất thường do điểm quá nhiệt hoặc đánh lửa quá sớm. |
| **CDI** | Đánh lửa tụ điện | Tích điện $400\text{ V}$ vào tụ rồi phóng cực nhanh qua SCR. |
| **Ion-Sensing** | Cảm biến dòng Ion | Dùng chính bugi đo dòng ion hóa sau cháy để phát hiện Misfire/Knock. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Chiều phóng điện của 2 bugi trong hệ DIS (Wasted Spark):** Do mắc nối tiếp 2 đầu cuộn thứ cấp, 1 bugi phóng từ **cực trung tâm $\rightarrow$ cực mass**, bugi còn lại phóng **ngược chiều (mass $\rightarrow$ trung tâm)**.
2. **Bugi Nóng vs. Bugi Lạnh:** **Bugi Lạnh (*Cold*)** dùng cho **động cơ công suất cao/xe đua** (tản nhiệt nhanh chống tự cháy sớm); **Bugi Nóng (*Hot*)** dùng cho xe chạy chậm/tải nhẹ (giữ nóng tự đốt muội than).
3. **Vai trò tụ điện (*Condenser*):** Không phóng tia lửa ra bugi mà **dập hồ quang ở má vít** và **làm sụp đổ từ trường nhanh hơn**.
4. **Variable Dwell khi tăng RPM:** Khi tốc độ động cơ tăng, **góc Dwell (độ) phải TĂNG** để giữ thời gian nạp (ms) không đổi.
5. **Điện trở $5\text{ k}\Omega$ trong bugi:** Chỉ dập nhiễu RFI cho radio/ECU, không làm yếu năng lượng tia lửa đốt cháy hòa khí.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What is the primary function of the ignition capacitor (condenser) connected in parallel with the contact breaker points in a conventional ignition system?  
- A. Store high voltage for direct spark delivery  
- B. Absorb primary self-induction voltage, preventing contact arcing and accelerating magnetic field collapse  
- C. Automatically advance ignition timing with RPM  
- D. Step up 12V to 50,000V  
> **Đáp án:** **B** — Dập hồ quang tại má vít và gia tốc sụp đổ từ trường sơ cấp.

**Question 2:** In a Distributorless Ignition System (DIS) operating on the wasted-spark principle, how many spark plugs are typically fired simultaneously by a single double-ended ignition coil?  
- A. One | B. Two | C. Three | D. Four  
> **Đáp án:** **B** — Mỗi bô-bin đôi phóng tia lửa đồng thời ở 2 bugi đồng pha.

**Question 3:** Which type of spark plug design features a shorter insulator nose path to rapidly transfer combustion heat away to the cylinder head cooling jacket?  
- A. Hot spark plug | B. Cold spark plug | C. Resistorless spark plug | D. Wide-gap spark plug  
> **Đáp án:** **B** — Bugi lạnh có chân gốm ngắn để tản nhiệt nhanh ra áo nước làm mát.

**Question 4:** What is the main operational advantage of a Coil-on-Plug (COP) direct ignition system compared to earlier distributor-based systems?  
- A. Completely eliminates high-tension (HT) spark plug wires, reducing capacitive losses and RFI interference  
- B. Eliminates the crankshaft position sensor  
- C. Reduces secondary voltage below 12V  
- D. Uses mechanical advance weights  
> **Đáp án:** **A** — COP loại bỏ hoàn toàn dây cao áp HT, triệt tiêu tổn hao và nhiễu RFI.

**Question 5:** How does a Capacitor Discharge Ignition (CDI) system store its ignition energy prior to firing the ignition coil?  
- A. As a magnetic field in secondary windings  
- B. As an electrostatic charge of approximately 400 volts in a high-voltage capacitor  
- C. As chemical energy inside the igniter  
- D. As mechanical spring tension  
> **Đáp án:** **B** — CDI nạp năng lượng vào tụ điện ở mức xấp xỉ $400\text{ V}$ trước khi phóng qua SCR.
