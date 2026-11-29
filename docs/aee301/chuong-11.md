# Chương 11: Auxiliary Systems (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 11_Auxiliaries .pptx`  
> **Phạm vi:** Sessions 40–42 • **Chuẩn đầu ra:** `CLO5–6`

---

## 1. Tổng quan & Mục tiêu chương (CLO5–6 Mapping)

### Vai trò của Chương 11
Các hệ thống phụ trợ (*Auxiliary Systems*) đảm bảo tầm nhìn, cảnh báo an toàn chủ động và tiện nghi trên ô tô: gạt nước – rửa kính, còi, đèn báo rẽ, quạt làm mát, sấy kính, cửa sổ điện, khóa cửa, gương chống chói, cảm biến mưa quang học và điều khiển qua mạng ghép kênh **CAN/LIN Bus**.

### Chuẩn đầu ra (`CLO5–6`)
- **CLO5:** Phân tích, vận hành và cấu hình rơ-le, mô-tơ, mạch điều khiển điện tử phụ trợ.
- **CLO6:** Đánh giá các xu hướng công nghệ mới: cảm biến mưa quang học, sấy kính cao áp và điều khiển qua mạng CAN/LIN.

### Cấu trúc 4 mục con (`11.1 → 11.4`)
`11.1` Windscreen washers and wipers • `11.2` Signalling circuits • `11.3` Other auxiliary systems • `11.4` Advanced auxiliary systems technology.

---

## 2. Kiến thức cốt lõi chi tiết (`11.1 → 11.4`)

### 11.1 Windscreen washers and wipers
- **Tiêu chuẩn kỹ thuật bắt buộc của hệ thống gạt nước:**
  - Dải nhiệt độ vận hành: **$-30^\circ\text{C}$ đến $+80^\circ\text{C}$**.
  - Tuổi thọ: **$\approx 1.5$ triệu chu kỳ quét** (*1.5 million wipe cycles*).
  - Vượt qua bài thử quá tải kẹt/tải tuyết (*Stall & Snow Load Test*) và chống ăn mòn axit/kiềm/ozone.
- **Mô-tơ gạt nước nam châm vĩnh cửu 3 chổi than:**
  - *Chổi than chung (Common):* Nối mass cố định.
  - *Chổi than tốc độ thấp (Low-speed):* Dòng đi qua **toàn bộ cuộn dây rô-to** $\rightarrow$ sức điện động ngược (**CEMF**) lớn $\rightarrow$ quay chậm, mô-men cao.
  - *Chổi than tốc độ cao (High-speed):* Đặt lệch góc, dòng đi qua **ít vòng dây rô-to hơn** $\rightarrow$ **CEMF giảm** $\rightarrow$ quay nhanh hơn.
- **Park Switch (Công tắc tự dừng):** Cam giữ tiếp điểm ở `RUN` $90\%$ chu kỳ và `PARK` $10\%$ chu kỳ $\rightarrow$ khi tắt công tắc về `OFF`, mạch *Park Switch* vẫn cấp điện cho mô-tơ chạy về sát mép dưới kính rồi mới ngắt hẳn.
- **Depressed-Park (Gạt ẩn):** Đảo chiều mô-tơ khoảng **$15^\circ$** khi dừng để giấu cần gạt dưới mép ca-pô (tối ưu tầm nhìn & khí động học).
- **Bơm rửa kính mạch cầu H (*H-Bridge Driver*):** 1 bơm duy nhất phun kính trước khi cấp dòng thuận và phun kính sau khi đảo chiều dòng điện (nhờ van một chiều).

### 11.2 Signalling circuits (Còi & Xi-nhan)
- **Còi điện (*Electric Horn*):** Cuộn cảm + nam châm động (*Armature*) + màng rung (*Diaphragm*) + tiếp điểm thường đóng (NC) nối tiếp $\rightarrow$ đóng/ngắt hàng trăm lần/giây làm rung cột không khí tạo âm thanh.
- **Điều khiển còi qua mạng CAN/LIN hiện đại:**
  $$\text{Công tắc Còi} \xrightarrow{\text{Clockspring}} \text{Hộp phím vô-lăng (LIN Slave)} \xrightarrow{\text{LIN}} \text{SCM (LIN Master)} \xrightarrow{\text{CAN B}} \text{FCM} \xrightarrow{\text{HSD}} \text{Còi điện}$$
- **Bộ chớp Xi-nhan (*Bimetallic Flasher*):** Thanh lưỡng kim quấn dây may-so tạo nhịp $60 - 120$ lần/phút; bộ chớp điện tử **tăng gấp đôi tần số chớp** khi 1 bóng bị đứt để cảnh báo tài xế.

### 11.3 Other auxiliary systems
- **Quạt làm mát két nước:** Dùng **cánh quạt xếp không đối xứng (*Asymmetrically placed blades*)** — vẫn cân bằng động nhưng phá vỡ cộng hưởng âm thanh, giảm mạnh tiếng ồn khí động học.
- **Sấy kính sau (*Electric Rear Defogger*):** Lưới điện trở hợp kim bạc–gốm (*Ceramic silver*) tự giảm điện trở khi trời rất lạnh giúp nóng nhanh; có rơ-le hẹn giờ **$10 - 15\text{ phút}$** bảo vệ ắc quy.
- **Cửa sổ điện & Khóa cửa điện:** Mô-tơ PM đảo chiều + công tắc khóa trẻ em (*Lock-out switch*); khóa cửa tự động (*ADL*) khi chuyển cần số khỏi `P` sang `D`.
- **Gương chống chói điện hóa (*Electrochromic Mirror*):** 2 cảm biến quang (*Photocell* hướng trước & sau) $\rightarrow$ khi xe sau chiếu lóa, cấp áp DC làm lớp gel điện hóa tối màu lại.

### 11.4 Advanced auxiliary systems technology
- **Cảm biến mưa quang học (*Optical Rain Sensor*):** Gắn sau gương chiếu hậu, dựa trên **Phản xạ toàn phần nội tại (*Total Internal Reflection*)**:
  - *Kính khô:* Tia hồng ngoại từ LED phản xạ **100%** về Photodiode $\rightarrow$ cường độ max $\rightarrow$ **TẮT gạt**.
  - *Kính ướt:* Giọt nước làm khúc xạ/tán xạ tia ra ngoài $\rightarrow$ cường độ về Photodiode **giảm** $\rightarrow$ BCM **BẬT gạt** theo tốc độ tương ứng.
- **Gạt nước theo tốc độ xe (*Speed-Sensitive Wipers*):** BCM đọc VSS qua CAN ($10 - 65\text{ mph}$) tự rút ngắn thời gian trễ gạt gián đoạn; khi gạt $> 5$ chu kỳ trong 60 giây tự bật đèn cốt.
- **Sấy kính chắn gió điện cao áp (*Electronically Heated Windshield* — Ford/GM):** Tan băng nhanh gấp $3 - 5\times$; máy phát CS144 (3 pha AC riêng) qua Power Module cấp **$30 - 70\text{ V}$ DC** vào màng kim loại trong suốt trong kính, tích hợp **cảm biến vết nứt kính (*Crack detector*)** ngắt nguồn tức thì chống giật.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 11)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Park Switch** | Công tắc tự dừng gạt nước | Duy trì nguồn cho lưỡi gạt về mép dưới kính rồi mới ngắt. |
| **Depressed-Park** | Chức năng gạt ẩn | Đảo chiều mô-tơ $15^\circ$ giấu cần gạt dưới mép ca-pô. |
| **H-Bridge Driver** | Mạch cầu H | Đảo chiều dòng qua 1 bơm rửa kính để phun trước hoặc sau. |
| **Clockspring** | Cuộn cáp lò xo vô-lăng | Cáp cuộn tròn cho phép xoay vô-lăng mà không đứt mạch còi/túi khí. |
| **Bimetallic Flasher** | Bộ chớp lưỡng kim | Tạo nhịp chớp xi-nhan nhờ thanh lưỡng kim uốn cong theo nhiệt. |
| **Asymmetric Fan Blades** | Cánh quạt không đối xứng | Khoảng cách góc lệch nhau phá cộng hưởng tần số âm, giảm ồn. |
| **Electrochromic Mirror** | Gương chống chói điện hóa | Lớp gel tự tối màu khi 2 photocell phát hiện đèn pha xe sau. |
| **Total Internal Reflection** | Phản xạ toàn phần nội tại | Nguyên lý quang học hồng ngoại của cảm biến mưa trên kính lái. |
| **Heated Windshield** | Sấy kính trước cao áp | Dùng $30 - 70\text{ V}$ DC nung màng dẫn điện trong suốt làm tan băng. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Tắt công tắc gạt nước về `OFF`:** Mô-tơ **KHÔNG dừng ngay giữa kính** — mạch *Park Switch* tiếp tục cấp điện đến khi lưỡi gạt về đúng vị trí nghỉ.
2. **Nguyên lý Cảm biến mưa:** Dùng **quang học hồng ngoại (Phản xạ toàn phần)**, nước làm **GIẢM** cường độ tia phản xạ về Photodiode (không phải nước làm chập tiếp điểm điện).
3. **Chổi than tốc độ cao của mô-tơ gạt nước:** Dòng qua **ÍT vòng dây rô-to hơn** $\rightarrow$ **CEMF giảm** $\rightarrow$ quay nhanh hơn (rất dễ hiểu ngược!).
4. **Điện áp sấy kính chắn gió trước (Ford/GM):** Dùng **$30 - 70\text{ V}$ DC** (không phải 12V như sấy kính sau).
5. **Cánh quạt két nước xếp không đối xứng:** Thiết kế cố ý để **phá cộng hưởng âm thanh, giảm ồn**, không phải lỗi cân bằng.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** According to standard automotive engineering specifications, what is the required service life durability for a functional windshield wiper system assembly?  
- A. 150,000 cycles | B. 500,000 cycles | C. 1.5 million wipe cycles | D. 5.0 million cycles  
> **Đáp án:** **C** — Tiêu chuẩn tuổi thọ hệ thống gạt nước là khoảng $1.5$ triệu chu kỳ quét.

**Question 2:** How does an optical rain sensor mounted on the inside of the windshield detect the presence of raindrops on the outer glass surface?  
- A. Raindrops complete an electrical circuit between copper strips  
- B. Raindrops cause refraction that reduces the intensity of the infrared light beam reflected back to the photodiode collector  
- C. Raindrops increase total internal reflection back to the detector  
- D. Raindrops alter glass capacitance  
> **Đáp án:** **B** — Giọt nước làm khúc xạ/tán xạ tia hồng ngoại, giảm cường độ phản xạ về Photodiode.

**Question 3:** In a permanent magnet two-speed windshield wiper motor, why does the motor rotate at a higher speed when power is supplied to the high-speed brush?  
- A. Fewer armature windings are connected between the high-speed and common brushes, resulting in lower CEMF  
- B. It increases battery voltage from 12V to 24V  
- C. It applies reverse current to permanent magnets  
- D. Additional field coils are energized  
> **Đáp án:** **A** — Ít vòng dây rô-to hơn $\rightarrow$ CEMF thấp hơn $\rightarrow$ mô-tơ quay nhanh hơn.

**Question 4:** What is the primary purpose of designing engine cooling fan assemblies with asymmetrically placed fan blades?  
- A. Increase airflow by 50%  
- B. Reduce aerodynamic operational noise by disrupting harmonic sound resonance  
- C. Allow AC operation  
- D. Prevent oil splatter  
> **Đáp án:** **B** — Phá vỡ cộng hưởng âm thanh, giảm tiếng ồn khí động học.

**Question 5:** In an advanced electronically heated windshield system (such as Ford or GM systems), what output voltage range is supplied by the power module to rapidly melt ice from the front glass?  
- A. 5–12 V DC | B. 12–14.5 V AC | C. 30–70 V DC | D. 120–240 V AC  
> **Đáp án:** **C** — Bộ nguồn biến đổi AC 3 pha từ máy phát CS144 thành $30 - 70\text{ V}$ DC.
