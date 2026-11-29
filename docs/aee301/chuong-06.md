# Chương 6: Starting Systems (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.2 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 6_ Starting.pptx`  
> **Phạm vi:** Sessions 20–22 • **Chuẩn đầu ra:** `CLO4`

---

## 1. Tổng quan & Mục tiêu chương (CLO4 Mapping)

### Vai trò của Chương 6
Khởi động động cơ là giai đoạn tiêu thụ dòng điện lớn nhất từ ắc quy. Hệ thống khởi động biến đổi điện năng ắc quy thành cơ năng qua mô-tơ khởi động (*Starter / Cranking motor*) để quay trục khuỷu đạt tốc độ nổ tối thiểu.

### Chuẩn đầu ra (`CLO4`)
- **CLO4:** Phân tích nguyên lý hoạt động, cấu tạo mô-tơ khởi động, solenoid kép, mạch động lực & điều khiển, các loại mô-tơ (PMGR, Gear Reduction), công nghệ hiện đại (`ISG/BAS`, `Keyless Start`) và quy trình đo kiểm chẩn đoán.

### Cấu trúc 5 mục con (`6.1 → 6.5`)
`6.1` Requirements of the starting system • `6.2` Starter motors and circuits • `6.3` Types of starter motor • `6.4` Advanced starting system technology • `6.5` Updates.

---

## 2. Kiến thức cốt lõi chi tiết (`6.1 → 6.5`)

### 6.1 Requirements of the starting system
- **4 điều kiện để động cơ đốt trong tự khởi động:** (1) Hòa khí cháy được; (2) Kỳ nén; (3) Nguồn đánh lửa; (4) **Tốc độ quay khởi động tối thiểu: $100 - 200\text{ rpm}$** (động cơ xăng).
- **Yêu cầu thiết kế:** Tuổi thọ cao, miễn bảo dưỡng, luôn sẵn sàng, chịu tải/rung/ăn mòn/nhiệt khắc nghiệt, kích thước & khối lượng nhỏ nhất.

### 6.2 Starter motors and circuits
- **Nguyên lý mô-tơ DC:** Tương tác từ trường cuộn cảm (*Field Coils*) và dòng qua rô-to (*Armature*). **Cổ góp (Commutator)** và **Chổi than (Brushes)** liên tục đảo chiều dòng qua rô-to để vượt qua điểm trung tính tĩnh (*Static Neutral Point*). Lõi rô-to ghép từ lá thép (*Laminated core*) giảm dòng xoáy (*Eddy currents*); quấn sóng (*Wave winding*) phổ biến hơn quấn xếp (*Lap winding*) do điện trở thấp.
- **Sức điện động ngược (CEMF — Counter Electromotive Force):**
  - Ở $0\text{ rpm}$: $\text{CEMF} = 0\text{ V} \Rightarrow$ dòng khởi động cực đại (*Initial Inrush Current*: $300 - 400\text{ A}$).
  - Khi rô-to quay nhanh dần $\Rightarrow$ CEMF tăng $\Rightarrow$ dòng xả và mô-men xoắn giảm dần.
- **2 mạch điện chính:**
  - **Motor Feed Circuit (Mạch động lực):** Dây cáp tiết diện lớn chịu dòng $125 - 400\text{ A}$ từ ắc quy qua tiếp điểm solenoid vào mô-tơ.
  - **Starter Control Circuit (Mạch điều khiển):** Dòng nhỏ (vài A) qua khóa điện, công tắc an toàn (**Neutral Safety Switch** `P/N` ở xe AT hoặc **Clutch Interlock Switch** ở xe MT), cuộn dây rơ-le/solenoid.
- **Starter-Mounted Solenoid (Công tắc từ kép — 2 chức năng):** (1) Đóng đĩa tiếp điểm công suất cấp điện vào mô-tơ; (2) Đẩy cần gạt (*Shift lever*) đưa bánh răng chủ động **Pinion** ăn khớp vành răng bánh đà.
  - **Pull-in Winding (Cuộn hút, $\sim 50\text{ A}$):** Nối mass qua cuộn dây mô-tơ; khi đĩa tiếp điểm đóng, 2 đầu cuộn hút đều nối dương ắc quy nên **bị ngắn mạch và ngắt dòng**.
  - **Hold-in Winding (Cuộn giữ):** Nối mass trực tiếp vỏ solenoid, duy trì giữ lõi *Plunger* ở vị trí đóng.
- **Tỷ số truyền & Ly hợp một chiều (Overrunning Clutch):**
  - Tỷ số răng **Bánh đà : Pinion = $15:1$ đến $20:1$** (mô-tơ quay nhanh gấp $15 - 20$ lần động cơ).
  - **Overrunning Clutch:** Khóa truyền mô-men từ mô-tơ sang bánh đà khi đề, nhưng tự động quay trơn (*freewheel*) khi động cơ đã nổ để ngăn bánh đà kéo ngược phá hỏng mô-tơ.

### 6.3 Types of starter motor

| Loại Mô-tơ | Cấu tạo đặc trưng | Ưu / Nhược điểm |
| :--- | :--- | :--- |
| **Direct Drive** | Cuộn cảm nối tiếp/hỗn hợp, trục rô-to dẫn thẳng Pinion | Mô-men ban đầu lớn, cấu tạo đơn giản nhưng nặng |
| **Gear Reduction** | Rô-to nhỏ tốc độ cao qua cặp bánh răng giảm tốc ($2:1 - 3.5:1$) | Tăng mô-men, giảm dòng xả ắc quy, gọn hơn |
| **Positive-Engagement** | Dùng cuộn dây phụ (*Drive coil*) và chấu cực di động | Không cần solenoid rời, kéo Pinion ăn khớp trước khi quay |
| **PMGR** *(Permanent Magnet Gear Reduction)* | Nam châm vĩnh cửu (Boron–Neodymium–Iron) + **bộ bánh răng hành tinh ($4.5:1$)** | **Giảm $50\%$ khối lượng**, triệt tiêu lỗi chập cuộn cảm ra vỏ, dòng tiêu thụ thấp |

### 6.4 Advanced starting system technology
- **Brushless DC Motor:** Rô-to nam châm vĩnh cửu, stato điều khiển vi xử lý kèm cảm biến Hall $\rightarrow$ không tia lửa chổi than, giảm EMI, tuổi thọ cực cao.
- **ISG / BAS (Hệ thống Máy phát – Khởi động tích hợp):**
  - **ISG:** Mô-tơ/máy phát AC 3 pha ($6 - 15\text{ kW}$) lắp trực tiếp trên trục khuỷu giữa động cơ & hộp số (thay bánh đà).
  - **BAS:** Gắn ngoài động cơ nối qua dây đai ($\sim 5\text{ kW}$).
  - *Chức năng:* Khởi động siêu nhanh ($< 0.1\text{ s}$), **Start-Stop tự động**, hỗ trợ tăng tốc (*Power assist*), phanh tái tạo (*Regenerative braking*).

### 6.5 Updates & Chẩn đoán hệ thống khởi động
- **Keyless Start (Khởi động nút bấm):** Yêu cầu Key Fob trong cabin + cần số ở `P` + đạp phanh (hoặc ly hợp) + nhấn `START/STOP`.
- **Double-Start Override:** PCM theo dõi cảm biến trục khuỷu, tự ngắt rơ-le đề nếu động cơ đã nổ để tránh vỡ bánh răng.
- **Các phép đo chẩn đoán tiêu chuẩn:**
  - **Starter Voltage Drop Test:** Đường dương **$\le 0.5\text{ V}$**; đường mass **$\le 0.2\text{ V}$**.
  - **Free Speed (No-load) Test:** Cấp $10\text{ V}$ trên ê-tô $\rightarrow$ tốc độ $6{,}000 - 12{,}000\text{ rpm}$, dòng $60 - 85\text{ A}$.
  - **Current Draw Test (khi đề máy 10–15 giây):** Động cơ 4 xy-lanh $\approx 125\text{ A}$, 6 xy-lanh $\approx 150\text{ A}$, V8 $\approx 200\text{ A}$; điện áp ắc quy phải duy trì **$\ge 9.6\text{ V}$**.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 6)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Armature** | Rô-to (Phần ứng) | Cuộn dây quay làm từ lá thép ghép chồng chống dòng xoáy. |
| **Commutator & Brushes** | Cổ góp & Chổi than | Dẫn điện vào rô-to và đảo chiều dòng liên tục. |
| **Starter Solenoid** | Solenoid khởi động | Vừa đẩy bánh răng Pinion ăn khớp, vừa đóng tiếp điểm nguồn. |
| **Pull-in / Hold-in Winding** | Cuộn hút / Cuộn giữ | Cuộn hút ($\sim 50\text{ A}$) ngắt khi đóng tiếp điểm; cuộn giữ duy trì lõi. |
| **Overrunning Clutch** | Ly hợp một chiều | Truyền lực 1 chiều khi đề, tự quay trơn khi động cơ đã nổ. |
| **PMGR Starter** | Mô-tơ PMGR | Nam châm vĩnh cửu + bánh răng hành tinh ($4.5:1$), nhẹ hơn $50\%$. |
| **ISG / BAS** | Máy phát – Khởi động tích hợp | Cụm kết hợp đề + phát điện hỗ trợ Start-Stop và phanh tái tạo. |
| **Neutral Safety Switch** | Công tắc an toàn số P/N | Chỉ cho phép đề máy xe AT khi cần số ở `P` hoặc `N`. |
| **CEMF** | Sức điện động ngược | Áp cảm ứng ngược trong rô-to khi quay giúp hạn dòng khi tốc độ tăng. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Cuộn Hút (`Pull-in`) vs. Cuộn Giữ (`Hold-in`):** Ngay khi tiếp điểm công suất đóng, **cuộn Pull-in bị ngắt điện** (2 đầu cùng mức dương), chỉ còn cuộn **Hold-in** hoạt động.
2. **Điện áp ắc quy khi đề máy (Current Draw Test):** Không giữ ở $12.6\text{ V}$ mà sụt xuống nhưng phải đạt **$\ge 9.6\text{ V}$**.
3. **Tỷ số truyền Bánh đà : Pinion:** **$15:1$ đến $20:1$** — mô-tơ quay nhanh gấp $15 - 20$ lần trục khuỷu.
4. **Ưu điểm mô-tơ PMGR:** **Giảm $50\%$ khối lượng** và triệt tiêu lỗi chập cuộn cảm ra vỏ nhờ dùng nam châm vĩnh cửu.
5. **Giới hạn thời gian đề máy liên tục:** **KHÔNG quá 15 giây**; nếu không nổ phải chờ tối thiểu **2 phút** cho mô-tơ nguội.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What minimum engine cranking speed is typically required for a standard internal combustion engine to start and run under its own power?  
- A. 10 to 20 rpm | B. 100 to 200 rpm | C. 800 to 1000 rpm | D. 2000 to 3000 rpm  
> **Đáp án:** **B** — Tốc độ quay khởi động tối thiểu khoảng $100 - 200\text{ rpm}$.

**Question 2:** In a starter-mounted solenoid switch, what happens to the pull-in winding once the internal contact disc closes the circuit from the battery to the starter motor?  
- A. It receives double the battery voltage  
- B. It is de-energized because battery voltage is applied to both of its ends  
- C. It remains fully energized alongside the hold-in winding  
- D. It reverses magnetic polarity to push the pinion back  
> **Đáp án:** **B** — Cả 2 đầu cuộn Pull-in đều nối dương ắc quy nên mất dòng; chỉ còn cuộn Hold-in giữ lõi.

**Question 3:** Which mechanical component in a starter motor drive allows the starter pinion to transmit torque to the engine flywheel during cranking, but freewheels when the engine starts running on its own power?  
- A. Planetary gear carrier | B. Overrunning clutch | C. Commutator split-ring | D. Shift lever plunger  
> **Đáp án:** **B** — Ly hợp một chiều (*Overrunning clutch*) bảo vệ mô-tơ khi động cơ đã nổ.

**Question 4:** What primary design advantage is achieved by using a Permanent Magnet Gear Reduction (PMGR) starter motor compared to a conventional field-coil starter motor?  
- A. Eliminates the starter solenoid  
- B. Reduces starter motor weight by approximately 50% and eliminates field-to-housing shorts  
- C. Runs directly on alternating current  
- D. Eliminates the overrunning clutch  
> **Đáp án:** **B** — PMGR nhẹ hơn khoảng $50\%$ và loại bỏ sự cố chập cuộn cảm ra vỏ.

**Question 5:** During a starter motor current draw test on a healthy 4-cylinder engine, what is the minimum acceptable battery voltage reading while cranking for 10 to 15 seconds?  
- A. 12.6 V | B. 11.5 V | C. 9.6 V | D. 6.0 V  
> **Đáp án:** **C** — Điện áp tối thiểu cho phép khi đề máy là $9.6\text{ V}$.
