# Chương 3: Electrical Systems and Circuits (AEE301)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.2 / 10`)  
> **Nguồn NotebookLM (3 nguồn):** `AEE301-SyllabusDetailed.docx`, `Automotive Electricity And Electronics.pdf`, `Chapter 3_ Electrical systems and circuits (1).pptx`  
> **Phạm vi:** Sessions 10–14 • **Chuẩn đầu ra:** `CLO2–3`

---

## 1. Tổng quan & Mục tiêu chương (CLO2–3 Mapping)

### Vai trò của Chương 3
Xây dựng kiến trúc tổng thể về hệ thống và mạch điện ô tô: từ tư duy tiếp cận hệ thống (*Systems Approach*), dây dẫn – đầu nối – bảo vệ mạch, sơ đồ mạch điện tiêu chuẩn, đến mạng truyền thông ghép kênh (**Multiplexing / CAN Bus**, **MOST**, **Automotive Ethernet**), tương thích điện từ (**EMC**), bộ điều khiển điện trung tâm (**BCM/CGW**) và xe kết nối (**Connected Cars**).

### Chuẩn đầu ra (`CLO2–3`)
- **CLO2:** Phân tích cấu trúc hệ thống điện thân xe, mạch bảo vệ, mã màu dây dẫn và nguyên lý mạng truyền thông dữ liệu trên ô tô.
- **CLO3:** Đọc hiểu sơ đồ mạch điện (*Wiring Diagrams*), chân rơ-le/terminal và áp dụng giải pháp xử lý nhiễu điện từ (EMC/EMI).

### Cấu trúc 9 mục con (`3.1 → 3.9`)
`3.1` The systems approach • `3.2` Electrical wiring, terminals and switching • `3.3` Multiplexing • `3.4` MOST • `3.5` Automotive Ethernet • `3.6` Circuit diagrams and symbols • `3.7` Electromagnetic compatibility (EMC) • `3.8` Central electrical control • `3.9` Connected cars.

---

## 2. Kiến thức cốt lõi chi tiết (`3.1 → 3.9`)

### 3.1 The systems approach (Phương pháp tiếp cận hệ thống)
- **Mô hình 3 khối:** **Inputs (Sensors)** $\rightarrow$ **Control Unit (ECU)** $\rightarrow$ **Outputs (Actuators)**.
- **Open-loop (Vòng hở):** Không có phản hồi từ đầu ra (VD: công tắc đèn pha truyền thống).
- **Closed-loop (Vòng kín):** Có vòng phản hồi (*feedback loop*) liên tục đo đầu ra để hiệu chỉnh (VD: điều hòa tự động *Automatic Climate Control*).

### 3.2 Electrical wiring, terminals and switching
- **Dây dẫn ô tô:** Lõi đồng nhiều sợi bện (*Stranded copper wire*), điện trở suất $\rho \approx 1.7 \times 10^{-8}\ \Omega\cdot\text{m}$, bọc PVC. **Lưu ý sụt áp:** Sụt áp $10\%$ ($1.2\text{ V}$) trên mạch đèn pha làm giảm tới **$30\%$ quang thông**.
- **Mã màu dây dẫn chuẩn BS AU 7:**

| Mã màu | Màu dây | Chức năng mạch chỉ định |
| :---: | :--- | :--- |
| **N** | Brown (Nâu) | Nguồn dương chính từ ắc quy (**Unfused** — chưa qua cầu chì) |
| **P** | Purple (Tím) | Nguồn dương cố định có cầu chì (*Constant fused supply*) |
| **G** | Green (Xanh lá) | Nguồn dương qua khóa đánh lửa có cầu chì (*Ignition fused*) |
| **B** | Black (Đen) | Toàn bộ dây tiếp mass (*All earth connections*) |
| **R** | Red (Đỏ) | Nguồn cấp đèn đờ-mi / kích thước (*Side light main feed*) |
| **U / UW / UR** | Blue / Blue-White / Blue-Red | Mạch đèn pha / Chiếu xa (*Main beam*) / Chiếu gần (*Dip beam*) |
| **W / WB** | White / White-Black | Khóa đánh lửa $\rightarrow$ điện trở bô-bin / Chân âm cuộn sơ cấp bô-bin |
| **LG / S / O** | Light Green / Slate / Orange | Bảng đồng hồ / Cửa kính điện / Gạt nước có cầu chì |
| **GN / GP** | Green-Brown / Green-Purple | Đèn lùi (*Reverse*) / Đèn phanh (*Stop lights*) |

- **Thiết bị bảo vệ mạch:**
  - **Blade Fuses (Mini / Standard / Maxi):** Violet (`3A`), Tan (`5A`), Brown (`7.5A`), Red (`10A`), Blue (`15A`), Yellow (`20A`), White (`25A`), Green (`30A`).
  - **Fusible Links (Dây chảy):** Đoạn dây nhỏ hơn dây chính **4 cấp AWG**, bọc vỏ chịu nhiệt, bảo vệ nguồn tổng gần ắc quy/máy đề.
  - **Circuit Breakers (Cầu chì nhiệt):** Thanh lưỡng kim (*bimetallic strip*) tự ngắt khi quá nhiệt và tự đóng lại khi nguội (cửa kính, gạt mưa).
- **Rơ-le tiêu chuẩn ISO (5 chân):**
  - **Chân `30`:** Nguồn dương chính vào (*Battery positive input*).
  - **Chân `87`:** Đầu ra Thường mở (**NO** — nối với `30` khi cuộn dây có điện).
  - **Chân `87a`:** Đầu ra Thường đóng (**NC** — nối với `30` khi cuộn dây ngắt điện).
  - **Chân `86` / `85`:** Hai đầu cuộn dây điều khiển (`86` dương / `85` mass).

### 3.3 Multiplexing (Truyền thông ghép kênh / Mạng CAN Bus)
- Cho phép nhiều ECU (*Nodes*) chia sẻ dữ liệu số qua bus chung, giảm mạnh khối lượng bó dây và tăng khả năng chẩn đoán.
- **Phân lớp tốc độ SAE:**
  - **Class A ($\le 10\text{ kbps}$):** Tiện nghi đơn giản (UART, nút bấm).
  - **Class B ($10 - 125\text{ kbps}$):** Thông tin chung (J1850, LIN, CAN B).
  - **Class C ($125\text{ kbps} - 1\text{ Mbps}$):** Điều khiển thời gian thực (*Real-time*: CAN C cho động cơ, ABS, ESP).
- **Mạng CAN (Controller Area Network — Bosch):**
  - **CAN C (High-Speed CAN — $500\text{ kbps}$):**
    - Cặp dây xoắn đôi `CAN-H` / `CAN-L` ($33 - 50$ vòng xoắn/mét).
    - **Điện trở đầu cuối (Termination):** 2 điện trở $120\ \Omega$ mắc song song ở 2 đầu bus $\rightarrow$ **tổng trở đo được = $60\ \Omega$**.
    - **Mức điện áp:** Trạng thái rảnh (*Recessive*, bit `1`): `CAN-H = CAN-L = 2.5 V` ($\Delta V < 50\text{ mV}$). Trạng thái tích cực (*Dominant*, bit `0`): `CAN-H = 3.5 V`, `CAN-L = 1.5 V` ($\Delta V \approx 2.0\text{ V}$, chuẩn $1.5 - 3.0\text{ V}$).
    - Không chịu lỗi (*Not Fault-Tolerant*) khi đứt/ngắn mạch 1 dây.
  - **CAN B (Medium-Speed — $10.4 - 125\text{ kbps}$):** Điện thân xe, **có chịu lỗi (*Fault-Tolerant*)** — vẫn truyền được khi 1 dây chạm mass.
  - *[Mentor bổ sung — Liên hệ Capstone `Mini-AEB/FCW`]* CAN sử dụng cơ chế phân xử theo bit không phá hủy (**Non-destructive bitwise arbitration**): khung tin có **CAN ID nhỏ hơn** (nhiều bit Dominant `0` hơn) tự động thắng quyền phát mà không làm hỏng dữ liệu.

### 3.4 MOST (Media Oriented Systems Transport)
- Mạng giải trí đa phương tiện (*Infotainment*) dùng **Cáp quang nhựa POF** (*Plastic Optic Fibre*), truyền bằng ánh sáng (LED $\rightarrow$ Photodiode), miễn nhiễm hoàn toàn EMI/RFI.
- **Tốc độ chuẩn:** **$21.2\text{ Mbps}$** (tới $25\text{ Mbps}$), cấu trúc vòng kín (**Ring topology**), truyền một chiều, lấy mẫu đồng bộ $44.1\text{ kHz}$.

### 3.5 Automotive Ethernet
- Mạng Ethernet công nghiệp $10/100\text{ Mbps}$ tối ưu cho ô tô; đáp ứng băng thông lớn cho ADAS, camera $360^\circ$, chẩn đoán tốc độ cao và rút ngắn thời gian nạp phần mềm ECU.

### 3.6 Circuit diagrams and symbols
- Ký hiệu chuẩn trên sơ đồ dây: `C...` (giắc nối *In-line connector*), `S...` (điểm nối chung *Splice*), `G...` (điểm nối mass *Ground/Earth*). Đường liền = linh kiện trọn bộ; đường đứt = chỉ vẽ một phần mạch.

### 3.7 Electromagnetic compatibility (EMC)
- **EMC:** Khả năng hoạt động ổn định trong môi trường điện từ mà không phát nhiễu gây hại cho thiết bị khác. **EMI:** Nhiễu điện từ làm sai lệch tín hiệu vi xử lý.
- **3 yếu tố hình thành EMI:** (1) **Nguồn phát** (bô-bin, chổi than mô-tơ, máy phát, van PWM) $\rightarrow$ (2) **Đường truyền** (dẫn truyền *Conducted* hoặc bức xạ *Radiated*) $\rightarrow$ (3) **Thiết bị chịu nhiễu** (ECU, cảm biến, radio).
- **Biện pháp dập nhiễu:** Điện trở $5\text{ k}\Omega$ trên dây cao áp bugi; tụ dập nhiễu song song tiếp điểm/cuộn dây; xoắn đôi dây CAN ($33 - 50$ vòng/m); dây bọc kim (*Shielded cable*) và dây đai tiếp mass (*Ground straps*).

### 3.8 Central electrical control
- Quản lý tập trung điện thân xe qua **BCM** (*Body Control Module* — còn gọi là GEM, CCU, CCM).
- **Central Gateway (CGW):** Đóng vai trò *Router* chuyển tiếp bản tin giữa các mạng khác tốc độ (CAN B, CAN C, LIN, Diagnostic CAN).

### 3.9 Connected cars
- Tích hợp 3G/4G/5G/WiFi/Bluetooth/Telematics phục vụ **V2V** (*Vehicle-to-Vehicle* — chạy theo đoàn *platooning*), **V2I** (*Vehicle-to-Infrastructure*), quản lý đội xe (*Fleet Management*) và chẩn đoán từ xa.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary Chương 3)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Open-loop System** | Hệ thống vòng hở | Không có phản hồi từ đầu ra về bộ điều khiển. |
| **Closed-loop System** | Hệ thống vòng kín | Có vòng phản hồi (*feedback*) tự điều chỉnh đầu ra. |
| **Multiplexing (MUX)** | Truyền thông ghép kênh | Truyền nhiều tín hiệu số nối tiếp qua một bus chung. |
| **CAN Bus** | Mạng vùng điều khiển | Bus 2 dây xoắn đôi chuẩn công nghiệp nối các ECU. |
| **Termination Resistor** | Điện trở đầu cuối | Điện trở $120\ \Omega$ ở 2 đầu bus CAN (tổng $60\ \Omega$) chống phản xạ sóng. |
| **MOST** | Mạng đa phương tiện | Mạng cáp quang nhựa POF tốc độ $21.2\text{ Mbps}$ cho giải trí. |
| **EMC / EMI** | Tương thích / Nhiễu điện từ | Khả năng chống chịu và hạn chế phát nhiễu điện từ. |
| **BCM** | Hộp điều khiển thân xe | ECU trung tâm điều khiển đèn, khóa cửa, gạt mưa, tiện nghi. |
| **Central Gateway (CGW)** | Cổng chuyển tiếp mạng | Bộ định tuyến nối các mạng CAN/LIN khác tốc độ trên xe. |
| **ISO Relay** | Rơ-le tiêu chuẩn ISO | Rơ-le 4/5 chân chuẩn hóa ký hiệu `30, 85, 86, 87, 87a`. |
| **Fusible Link** | Dây chảy bảo vệ | Đoạn dây nhỏ hơn 4 cấp AWG dùng làm cầu chì nguồn tổng. |
| **POF** | Cáp quang nhựa | *Plastic Optic Fibre* — sợi dẫn ánh sáng dùng trong mạng MOST. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Tổng trở mạng CAN C khi ngắt nguồn:** Phải là **$60\ \Omega$** (hai điện trở $120\ \Omega$ mắc song song). Nếu đo ra $120\ \Omega$ nghĩa là **đứt 1 điện trở đầu cuối**.
2. **Mã màu BS AU 7 — dây dương trực tiếp ắc quy:** Là màu **Brown (`N`)** (chưa cầu chì), **KHÔNG phải Red (`R`)** (`Red` là dây đèn đờ-mi).
3. **Chân rơ-le ISO:** `85 & 86` là cuộn dây điều khiển; `30` là nguồn vào; `87` là Thường mở (NO); `87a` là Thường đóng (NC).
4. **Mạng MOST:** Dùng **cáp quang nhựa POF** tốc độ **$21.2\text{ Mbps}$** (không dùng dây đồng xoắn đôi).
5. **Open-loop vs. Closed-loop:** Điều hòa tự động có cảm biến phản hồi = **Closed-loop**; đèn pha bật/tắt công tắc = **Open-loop**.

---

## 5. Bộ câu hỏi ôn tập trắc nghiệm (5 câu MCQ chuẩn FE AEE301)

**Question 1:** What is the nominal electrical resistivity of pure copper wire commonly used for automotive electrical wiring harnesses?  
- A. $1.7 \times 10^{-8}\ \Omega\cdot\text{m}$ | B. $5.5 \times 10^{-5}\ \Omega\cdot\text{m}$ | C. $1.0 \times 10^{-2}\ \Omega\cdot\text{m}$ | D. $4.2 \times 10^{3}\ \Omega\cdot\text{m}$  
> **Đáp án:** **A** — Đồng có điện trở suất cực thấp $\approx 1.7 \times 10^{-8}\ \Omega\cdot\text{m}$.

**Question 2:** According to the British Standard BS AU 7 color coding system, which color designation is specified for an un-fused main battery positive feed?  
- A. Red (R) | B. Black (B) | C. Brown (N) | D. Green (G)  
> **Đáp án:** **C** — Dây màu Brown (`N`) là nguồn dương chính trực tiếp từ ắc quy (unfused).

**Question 3:** On a standard 5-pin ISO automotive relay, which terminal number is connected to the constant battery power supply input?  
- A. Terminal 85 | B. Terminal 86 | C. Terminal 87a | D. Terminal 30  
> **Đáp án:** **D** — Chân `30` là chân cấp nguồn dương chính đầu vào của rơ-le ISO.

**Question 4:** What is the total equivalent terminal resistance measured across the CAN-High and CAN-Low lines on a fully operational, unpowered High-Speed CAN C network?  
- A. $120\ \Omega$ | B. $60\ \Omega$ | C. $30\ \Omega$ | D. $0\ \Omega$  
> **Đáp án:** **B** — Hai điện trở đầu cuối $120\ \Omega$ mắc song song tạo tổng trở $60\ \Omega$.

**Question 5:** Which transmission medium and standard data transfer rate are utilized by the Media Oriented Systems Transport (MOST) automotive network?  
- A. Shielded twisted pair copper wire at 1 Mbps  
- B. Plastic Optic Fibre (POF) cable at 21.2 Mbps  
- C. Coaxial aluminum cable at 100 Mbps  
- D. Unshielded copper wire at 10 Kbps  
> **Đáp án:** **B** — MOST dùng cáp quang nhựa POF tốc độ chuẩn $21.2\text{ Mbps}$.
