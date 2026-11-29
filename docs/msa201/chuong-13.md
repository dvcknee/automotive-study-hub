# MSA201 — Chương 13: Model of a Typical Complex Complete Vehicle (Mentor Audited)

> **Môn học:** MSA201 — Modeling and Simulation for Automotive Systems  
> **Nguồn chuẩn:** `15_Session_54_55_56 - Chapter13_ Model of a Typical Complex Complete.pptx` (NotebookLM — Targeted Source `(1)`)  
> **Trạng thái:** ✅ Mentor Audited (đã kiểm chứng kiến trúc `FASIM_C++`/MOBILE, Verification vs. Validation, 4 tinh chỉnh bờ đê & 8 tham số thống trị)

---

## PHẦN 1: TỔNG QUAN & MỤC TIÊU CHƯƠNG (CLO MAPPING)

### 1. Tổng quan vị trí chương
**Chapter 13: Model of a Typical Complex Complete Vehicle** là chương tổng kết thực hành ứng dụng toàn bộ lý thuyết động học và động lực học của môn học MSA201. Chương này trình bày quy trình mô hình hóa một dòng xe con tầm trung điển hình (**typical mid-range vehicle**) theo tiếp cận mechatronics phân mô-đun trong phần mềm **`FASIM_C++`**. Đồng thời, chương thiết lập quy trình kiểm chứng toán học (**Verification**), đối chiếu thực nghiệm (**Validation**) trên các kịch bản thử nghiệm khắc nghiệt (chạy qua dốc *ramp*, băng qua bờ đê *embankment* gây lật xe *rollover*), và xây dựng mô hình tham chiếu chuẩn hóa đại diện cho 95% thị phần xe.

### 2. Chuẩn đầu ra bài học (Course Learning Outcomes — CLO Mapping)
- **CLO1**: Trình bày phương pháp mô hình hóa xe nguyên chiếc phức tạp theo kiến trúc mechatronics phân mô-đun chuẩn hóa giao diện trong môi trường `FASIM_C++`.
- **CLO2**: Tích hợp các mô-đun động học cơ cấu treo chuyên biệt (MacPherson, Five-link, Twist-beam, Four-link, Double wishbone) và hệ truyền lực vào mô hình tổng thể.
- **CLO3**: Thiết lập khung kiểm định tính hợp lý (**Verification**) thông qua các bài thử nghiệm đặc tính góc đặt bánh xe, trạng thái dừng 30 km/h, chạy vòng tròn tĩnh 50 km/h và mô phỏng hình ảnh đồ họa 3D.
- **CLO4**: Thực hiện đối chiếu thực nghiệm (**Validation**) với dữ liệu thử nghiệm thực tế từ các bài test dốc thép (SAE J857, ADAC-screw) và bài test băng bờ đê (*embankment crossing*) gây lật xe.
- **CLO5**: Nhận diện và tinh chỉnh 4 sai lệch lớn của mô hình bằng cách tích hợp vấu cao su chặn (*bump stops*), độ cứng vành xe (*rim stiffness*) và đặc tính lò xo phi tuyến.
- **CLO6**: Xác định 8 tham số thống trị (*dominant parameters*) quyết định độ ổn định chống lật và xây dựng mô hình tham chiếu chuẩn hóa (*average mid-range vehicle model*) đại diện cho 95% thị phần xe con.

---

## PHẦN 2: KIẾN THỨC CỐT LÕI CHI TIẾT

### 2.1. Cấu trúc Mô-đun Xe Nguyên chiếc trong `FASIM_C++` & MOBILE

#### a. Nguyên lý Phân Mô-đun & Phân loại Phương trình Vi phân
Môi trường `FASIM_C++` mô hình hóa hệ nhiều vật phức tạp bằng cách chia xe thành các mô-đun lớn có giao diện chuẩn hóa (**standardized interfaces**) dựa trên công cụ Vi phân Động học (**Kinematic Differentials**). `FASIM_C++` phân biệt rõ bản chất toán học của hai nhóm thành phần:
- **Các Mô-đun Cơ khí (Mechanical Modules)**: Bao gồm thân xe (*chassis*), cầu trước (*front axle*), cầu sau (*rear axle*), và hệ truyền lực (*drivetrain*). Được mô tả toán học bằng **Phương trình vi phân bậc hai (Second-order Differential Equations — 2nd ODEs)**.
- **Các Thành phần Phi Cơ khí (Non-Mechanical Components)**: Bao gồm hệ thống phanh thủy lực (*braking hydraulics*), người lái (*driver*), động cơ (*engine*), và môi trường (*environment*). Được mô tả toán học bằng **Phương trình vi phân bậc nhất (First-order Differential Equations — 1st ODEs)**.

```text
                 SƠ ĐỒ CẤU TRÚC MÔ-ĐUN XE NGUYÊN CHIẾC TRONG FASIM_C++
                 =====================================================

                                ┌──────────────────┐
                                │   Environment    │
                                └────────┬─────────┘
                                         │
     ┌───────────────────────────────────┼───────────────────────────────────┐
     │                      MÔ-ĐUN CƠ KHÍ (2nd ODEs)                         │
     │                                                                       │
     │      ┌──────────────────┐               ┌──────────────────┐          │
     │      │   Chassis Body   ├──────────────►│   Engine Mount   │          │
     │      └────────┬─────────┘               └────────┬─────────┘          │
     │               │                                  │                    │
     │      ┌────────┴─────────┐               ┌────────┴─────────┐          │
     │      │  Front Suspension│               │    Drivetrain    │          │
     │      │  (Shell/MOBILE)  │               │   & Wheels R1..4 │          │
     │      └────────┬─────────┘               └────────┬─────────┘          │
     │               │                                  │                    │
     │               └─────────────────┬────────────────┘                    │
     │                                 ▼                                     │
     │                         ┌───────────────┐                             │
     │                         │   Rear Axle   │                             │
     │                         └───────────────┘                             │
     └─────────────────────────────────┼─────────────────────────────────────┘
                                       │
     ┌─────────────────────────────────┴─────────────────────────────────────┐
     │                    MÔ-ĐUN PHI CƠ KHÍ (1st ODEs)                       │
     │  ┌──────────────┐       ┌──────────────┐        ┌──────────────────┐  │
     │  │ Hydraulics   │       │ Driver Model │        │ Engine Controller│  │
     │  └──────────────┘       └──────────────┘        └──────────────────┘  │
     └───────────────────────────────────────────────────────────────────────┘
```

#### b. Vai trò của Phần mềm MOBILE & Giao diện "Shells"
- **Gói phần mềm MOBILE**: Cung cấp các khối xây dựng nền tảng trong C++ như hệ tọa độ tham chiếu, các loại khớp nối (khớp lăng trụ prismatic, khớp quay revolute), liên kết cứng và thuật toán giải vòng kín động học (**kinematic loops**).
- **Cấu trúc Vỏ bọc (Gateway "Shells")**: `FASIM_C++` sử dụng các cấu trúc vỏ bọc trung gian ("shells") để hoàn thiện mô tả động học không gian toàn cục.
- **Luồng tính toán**: Tín hiệu từ hệ thống lái và thân xe kích hoạt mô-đun MOBILE $\to$ Tính toán động học hệ thống treo trong MOBILE $\to$ Tính toán tương tác thanh cân bằng (*anti-roll bar*) $\to$ Lan truyền động học tổng thể từ hệ quy chiếu quán tính đến các hệ thống con.

#### c. Tập lệnh Cấu hình Pointer File & 3 Bước Mô phỏng
Mô hình xe hoàn chỉnh được lắp ghép thông qua một tập tin cấu hình văn bản gọi là **Vehicle Pointer File**. Quá trình mô phỏng trải qua 3 bước nối tiếp:
1. **Initialization (Khởi tạo)**: Đọc tham số mô hình từ dữ liệu và thực hiện các tính toán sơ bộ.
2. **Kinematics (Động học)**: Tính toán vị trí và vận tốc chuyển động của từng mô-đun.
3. **Dynamics (Động lực học)**: Xác định lực và mô-men tác dụng để thiết lập phương trình chuyển động.

---

### 2.2. Phân loại Cấu hình Treo & Mô hình Lốp HSRI

#### a. Bảng Phân loại Cấu hình Động học Treo 4 Dòng Xe Tầm trung (Table 13.1)

| Dòng Xe (Vehicle) | Hệ thống Treo Bánh Trước (Front Suspension) | Hệ thống Treo Bánh Sau (Rear Suspension) |
| :--- | :--- | :--- |
| **Vehicle A** | MacPherson (Damper strut — Dầm giảm chấn) | Five-link (Đa liên kết 5 điểm) |
| **Vehicle B** | MacPherson (Spring strut — Dầm lò xo) | Twist-beam (Dầm xoắn bán độc lập) |
| **Vehicle C** | MacPherson (Spring strut — Dầm lò xo) | Four-link (Đa liên kết 4 điểm) |
| **Vehicle D** | Four-link (Đa liên kết 4 điểm) | Double wishbone (Tay đòn kép) |

Bốn dòng xe này chia sẻ chung các mô-đun nền tảng nhưng khác biệt về bộ dữ liệu hình học và động học treo.

#### b. Mô hình Lốp & Tiếp xúc Bánh xe (HSRI Tire Model)
- Bánh xe đóng vai trò là phần tử tiếp xúc duy nhất giữa xe và mặt đường, được mô hình hóa là mô-đun con của hệ truyền lực.
- **Vết tiếp xúc (Contact Patch Formulation)**: Cho phép tính toán độ trượt dọc ($s$) và góc trượt ngang ($\alpha$) từ chuyển động moay-ơ.
- **Mô hình Lốp HSRI**: Được ứng dụng để tính toán lực bám dọc $F_x$ và lực bám ngang $F_y$ phi tuyến theo đặc tính trượt. Dữ liệu lốp thiếu hụt được trích xuất nội suy từ các mô hình xe đã được kiểm chứng chuẩn xác.

---

### 2.3. Quy trình Kiểm chứng Mô hình: Verification vs. Validation

Quy trình kiểm tra chất lượng mô hình xe nguyên chiếc được chia thành 2 giai đoạn độc lập:

#### a. Giai đoạn 1: Kiểm định Tính Hợp lý Nội tại (Verification)
Giai đoạn này đảm bảo mô hình toán học và mã nguồn phần mềm không chứa lỗi logic:
- **Plausibility Tests (Thử nghiệm tính hợp lý)**: Kiểm tra đồ thị đặc tính góc chụm (toe angle) và góc nghiêng bánh xe (camber angle) theo hành trình nhún đứng bánh trước/sau.
- **Bài test chạy thẳng không trượt ở 30 km/h**: Xe ở trạng thái ngắt ly hợp (*unclutched*) phải lăn ổn định, không xuất hiện dao động giả hoặc mất ổn định số.
- **Bài test quay vòng tĩnh ở 50 km/h**: Xe phải thiết lập được đường tròn quay vòng ổn định. Khi ngắt thanh cân bằng (*anti-roll bar*), góc nghiêng ngang (*roll angle*) phải tăng lên tương ứng.
- **Visual Inspection & Animation**: Quan sát hoạt họa 3D mô phỏng để phát hiện sớm các sai lệch hình học.

```text
                    QUY TRÌNH KIỂM CHỨNG & TỐI ƯU HÓA MÔ HÌNH XE 3D
                    =================================================

    Mô hình Xe Nguyên chiếc (Pointer File)
                     │
                     ├────────► GIAI ĐOẠN 1: VERIFICATION
                     │          ├── Đồ thị Camber / Toe
                     │          ├── Chạy thẳng tĩnh 30 km/h
                     │          └── Quay vòng tĩnh 50 km/h (Test ngắt Anti-roll bar)
                     │
                     └────────► GIAI ĐOẠN 2: VALIDATION (Đối chiếu Thực nghiệm)
                                ├── Răng dốc SAE J857 & ADAC-screw (Ramp 50–100 cm, 18–72 km/h)
                                └── Băng bờ đê Embankment (57 km/h, góc nghiêng 11°)
                                         │
                                         ▼ (Phát hiện 4 sai lệch lớn)
                                ┌────────────────────────────────────────┐
                                │     TINH CHỈNH MÔ HÌNH (REFINEMENT)    │
                                │ 1. Thêm vấu cao su nén/nảy (Bump stop) │
                                │ 2. Mở rộng độ cứng vành xe (Rim stiff) │
                                │ 3. Tăng độ cứng cơ cấu lái             │
                                │ 4. Calib độ cứng thanh chống lắc       │
                                └──────────────────┬─────────────────────┘
                                                   │
                                                   ▼
                                Mô hình Validated (Giới hạn Roll Angle ≤ 60°)
```

#### b. Giai đoạn 2: Đối chiếu Thực nghiệm (Validation)
Tái cấu trúc chính xác các bài thử nghiệm thực tế khắc nghiệt:
- **Ramp Crossing (SAE J857)**: Xe được gia tốc trên ray dẫn hướng thẳng, ngắt ray và tự do lăn qua dốc nghiêng.
- **Ramp Crossing (ADAC-screw)**: Thử nghiệm trên dốc thép điều chỉnh chiều cao từ 50 cm đến 100 cm (bước nhảy 10 cm) ở dải tốc độ 18 – 72 km/h.
- **Embankment Crossing**: Xe lăn tự do ở vận tốc 57 km/h đâm lệch một góc $11^\circ$ trực tiếp vào mép bờ đê đất sét khô (độ cao đê $2.2\text{ m}$, góc dốc $\beta = 36^\circ$).

#### c. 4 Sai lệch Mô hình & Giải pháp Tinh chỉnh (Discrepancies & Improvements)
Qua đối chiếu video thực nghiệm bài test lật xe trên bờ đê (Fig. 13.8), 4 sai lệch lớn được phát hiện và khắc phục:
1. **Chuyển vị nhún và hiện tượng bánh nảy (*hopping*) quá mạnh**: Do thiếu định nghĩa vấu cao su chặn hành trình nén/nảy (*bump/rebound stops*). $\to$ **Khắc phục**: Tích hợp đường cong lực lò xo phi tuyến lũy tiến (*progressive spring curves*).
2. **Biến dạng lốp thẳng đứng quá lớn**: Do giả định độ cứng lốp tuyến tính. $\to$ **Khắc phục**: Mở rộng độ cứng đứng lốp bao hàm cả độ cứng vành xe (*rim stiffness*) bằng hằng số vật liệu nhôm hoặc thép.
3. **Chuyển động lái ngoài ý muốn**: Do độ cứng cơ cấu lái trong mô hình quá mềm. $\to$ **Khắc phục**: Tăng độ cứng cản của hệ thống liên kết lái.
4. **Góc nghiêng thân xe (*roll angle*) quá lớn**: Do độ cứng thanh cân bằng quá nhỏ. $\to$ **Khắc phục**: Calib lại độ cứng xoắn thanh cân bằng.

#### d. Giới hạn Hợp lệ của Mô hình Lật xe (Validation Limit)
Mô hình xe nguyên chiếc được xác nhận đạt độ chính xác cao trong các kịch bản động lực học ngặt. Tuy nhiên, đối với góc nghiêng ngang **$\text{Roll Angle} > 60^\circ$**, **mô hình không còn hợp lệ (*not validated*)**. Nguyên nhân cốt lõi: khi xe bị nghiêng quá $60^\circ$, mô hình lốp không thể tính toán lực dọc/ngang có ý nghĩa cơ học và xuất hiện va chạm vật lý trực tiếp giữa vỏ thân xe với mặt đất.

---

### 2.4. Mô hình Tham chiếu Chuẩn hóa & 8 Tham số Thống trị (Parameterized Reference Model)

#### a. Khái niệm Mô hình Tham chiếu Đại diện 95% Thị phần
Để hỗ trợ giai đoạn phát triển xe sớm khi chưa có dữ liệu xe thực tế, một **Mô hình Tham chiếu Chuẩn hóa (Average Mid-range Vehicle Model)** được xây dựng dựa trên dữ liệu thống kê đăng ký xe (KBA 2006), đại diện cho **95% thị phần xe con tầm trung**. Mô hình sử dụng cấu hình động học treo của **Vehicle C** (MacPherson trước, Four-link sau) làm khung chuẩn.

**Đặc tính Topology của Mô hình Tham chiếu (Fig. 13.14)**:
- **101** Bậc tự do khớp nối (*Joint DoF*).
- **33** Vật cứng (*Bodies*).
- **15** Vòng kín động học độc lập (*Independent loops*).
- **11** DoF suy rộng độc lập cho thân xe và các cầu.
- **8** DoF suy rộng cho hệ truyền lực và 4 bánh xe.

#### b. 8 Tham số Thống trị Quyết định Độ Ổn định Chống Lật (8 Dominant Parameters)
Từ việc phân tích độ nhạy (*parameter variation*) trên 23 tham số của xe, nghiên cứu rút ra **8 tham số thống trị (Dominant Parameters)** đóng vai trò quyết định đến hành vi lật xe (*rollover*):
1. **Mass of chassis**: Khối lượng thân xe (Tham số 1).
2. **Mass center location of empty vehicle**: Vị trí trọng tâm xe không tải (Tham số 2).
3. **Inertia tensor of chassis**: Tensor mô-men quán tính thân xe (Tham số 3).
4. **Spring characteristics of front axle**: Đặc tính lò xo cầu trước (Tham số 7).
5. **Track width of front axle**: Độ rộng vệt bánh xe cầu trước (Tham số 9).
6. **Spring characteristics of rear axle**: Đặc tính lò xo cầu sau (Tham số 13).
7. **Track width of rear axle**: Độ rộng vệt bánh xe cầu sau (Tham số 15).
8. **Wheelbase**: Chiều dài cơ sở xe (Tham số 16).

15 tham số còn lại (như khối lượng moay-ơ, mô-men quán tính bánh xe...) có ảnh hưởng thứ yếu và có thể giữ cố định ở giá trị trung bình.

#### c. Kết luận Quan trọng nhất về Động học Cầu trước vs. Cầu sau
Một phát hiện mang tính bước ngoặt của chương: **Động học hệ thống treo cầu trước (*Front wheel suspension kinematics*) có ảnh hưởng vượt trội và quyết định tới độ ổn định chống lật của xe so với động học cầu sau!**

---

## PHẦN 3: TỪ ĐIỂN THUẬT NGỮ ANH – VIỆT (GLOSSARY)

| Thuật ngữ Tiếng Anh | Khái niệm Tiếng Việt | Định nghĩa chuẩn theo Tài liệu nguồn |
| :--- | :--- | :--- |
| **`FASIM_C++`** | Phần mềm mô phỏng FASIM | Môi trường phần mềm mô phỏng hệ nhiều vật mechatronics phân mô-đun dựa trên vi phân động học. |
| **MOBILE Package** | Gói thư viện MOBILE | Thư viện C++ cung cấp các khối động học, khớp nối và thuật toán giải vòng kín. |
| **Vehicle Pointer File** | Tập tin cấu hình xe | Tập tin văn bản quản lý việc định nghĩa mô-đun và liên kết dữ liệu mô phỏng xe. |
| **Shell (Gateway Structure)** | Cấu trúc vỏ bọc | Cấu trúc trung gian nối các mô-đun MOBILE với `FASIM_C++` để hoàn thiện mô tả động học. |
| **HSRI Tire Model** | Mô hình lốp HSRI | Mô hình lốp vật lý/thực nghiệm tính toán lực dọc và lực ngang theo độ trượt. |
| **Verification** | Kiểm định tính hợp lý | Quy trình kiểm tra tính đúng đắn nội tại của mô hình toán và phần mềm. |
| **Validation** | Đối chiếu thực nghiệm | Quy trình so sánh kết quả mô phỏng với dữ liệu đo đạc thực tế từ xe thật. |
| **SAE J857 / ADAC-screw** | Thử nghiệm dốc nghiêng | Các nghiệm pháp lái xe lăn qua dốc nghiêng để đánh giá nguy cơ lật xe. |
| **Embankment Crossing** | Thử nghiệm băng bờ đê | Bài test xe đâm góc $11^\circ$ ở 57 km/h vào bờ đê đất sét để kích hoạt hiện tượng lật xe. |
| **Bump Stop / Rebound Stop** | Vấu cao su chặn hành trình | Phần tử đàn hồi phi tuyến ngăn chặn sự nén/nảy quá mức của lò xo treo. |
| **Rim Stiffness** | Độ cứng vành xe | Độ cứng vật liệu (thép/nhôm) của vành đĩa kim loại tích hợp vào lốp khi lực nén lớn. |
| **Dominant Parameters** | Các tham số thống trị | Tập hợp 8 tham số xe có ảnh hưởng chi phối đến độ ổn định lắc ngang và lật xe. |
| **Parameterized Model** | Mô hình tham chiếu chuẩn hóa | Mô hình xe trung bình đại diện cho 95% thị phần dùng cho giai đoạn thiết kế sớm. |

---

## PHẦN 4: CÁC BẪY DỄ SAI KHI THI CUỐI KỲ (EXAM TRAPS)

- **Bẫy 1: Phân biệt Cấp Bậc Phương trình Vi phân giữa Mô-đun Cơ khí và Phi Cơ khí**
  - *Sai lầm*: Đánh giá tất cả các thành phần trong `FASIM_C++` đều được mô tả bằng phương trình vi phân bậc hai (2nd ODEs).
  - *Sự thật chuẩn slide*: Slide 13.1 khẳng định rõ: Các mô-đun cơ khí (chassis, axles, drivetrain) dùng **Phương trình vi phân bậc hai (2nd ODEs)**; trong khi các thành phần phi cơ khí (hydraulics, driver, engine) dùng **Phương trình vi phân bậc nhất (1st ODEs)**.
- **Bẫy 2: So sánh Tầm quan trọng giữa Động học Treo Trước và Treo Sau đối với Sự Lật Xe**
  - *Sai lầm*: Cho rằng hệ thống treo sau quyết định khả năng chống lật tốt hơn treo trước.
  - *Sự thật chuẩn slide*: Slide Conclusions nhấn mạnh **Động học hệ thống treo cầu trước (Front wheel suspension kinematics)** có ảnh hưởng lớn hơn đáng kể (*significantly greater impact*) đến sự ổn định và lật xe so với cầu sau.
- **Bẫy 3: Giới hạn Góc Nghiêng Ngang (Roll Angle) Hợp lệ của Mô hình Mô phỏng**
  - *Sai lầm*: Cho rằng mô hình xe nguyên chiếc trong Chapter 13 được kiểm chứng hoàn toàn chính xác ở mọi góc lật xe lên tới $90^\circ$ hoặc $180^\circ$.
  - *Sự thật chuẩn slide*: Slide 13.2.2 ghi rõ mô hình **KHÔNG còn hợp lệ (*not validated*)** khi **Roll Angle $> 60^\circ$**, do mô hình lốp không tính được lực bám hợp lý và bắt đầu xuất hiện va chạm vật lý thân xe với mặt đất.
- **Bẫy 4: Nguyên nhân Bánh xe bị Nảy (Hopping) Quá mạnh trong Thử nghiệm Bờ đê Ban đầu**
  - *Sai lầm*: Giải thích hiện tượng nảy bánh xe quá mạnh là do áp suất lốp quá cao.
  - *Sự thật chuẩn slide*: Slide 13.2.2 giải thích nguyên nhân là do mô hình ban đầu **chưa định nghĩa vấu cao su chặn nén/nảy (*undefined bump stops and deflection limit*)**.
- **Bẫy 5: Số lượng Tham số Thống trị trong Mô hình Tham chiếu**
  - *Sai lầm*: Cho rằng tất cả 23 tham số xe đều cần phải tinh chỉnh thay đổi theo từng dòng xe.
  - *Sự thật chuẩn slide*: Nghiên cứu chỉ ra chỉ có **8 tham số thống trị (Dominant parameters)** cần điều chỉnh; 15 tham số còn lại có thể giữ nguyên ở giá trị trung bình mà vẫn đạt độ chính xác cao.

---

## PHẦN 5: 5 CÂU HỎI TRẮC NGHIỆM CHUẨN FE FPT (ENGLISH)

**Question 1:** In the modular mechatronic framework of `FASIM_C++`, how are mechanical modules (chassis, front axle, rear axle, drivetrain) mathematically distinguished from non-mechanical components (braking hydraulics, driver, engine)?  
A. Mechanical modules use 1st-order ODEs, while non-mechanical components use algebraic matrix equations.  
B. Mechanical modules are described by 2nd-order ODEs, whereas non-mechanical components are modeled using 1st-order ODEs.  
C. Mechanical modules are modeled with 0 DoF, while non-mechanical components have 6 DoF each.  
D. Both categories are strictly formulated using zero-order static lookup tables.

- **Correct Answer:** **B**
- **Explanation:** Slide 13.1 (p. 11) explicitly specifies that mechanical modules are described using 2nd-order differential equations, while non-mechanical components are modeled using 1st-order differential equations.

---

**Question 2:** According to Table 13.1 in Chapter 13, which combination of front and rear wheel suspensions represents "Vehicle A"?  
A. MacPherson (damper strut) front suspension and Five-link rear suspension.  
B. Four-link front suspension and Double wishbone rear suspension.  
C. MacPherson (spring strut) front suspension and Twist-beam rear suspension.  
D. Double wishbone front suspension and Rigid beam rear axle.

- **Correct Answer:** **A**
- **Explanation:** Slide 13.1 (Table 13.1, p. 23) shows that Vehicle A utilizes a MacPherson (damper strut) front suspension combined with a Five-link rear suspension.

---

**Question 3:** During the initial validation of the embankment crossing maneuver, what was identified as the main cause for the excessively strong wheel suspension hopping and deflection movements?  
A. The linear vertical stiffness of the HSRI tire model.  
B. The undefined bump stops and deflection limits of the wheel suspension.  
C. Insufficient engine torque from the 1D drivetrain module.  
D. Extremely low mass moment of inertia of the chassis.

- **Correct Answer:** **B**
- **Explanation:** Slide 13.2.2 (p. 83) states that the cause of excessive deflection and hopping movements was the lack of defined bump stops and deflection limits in the initial suspension model.

---

**Question 4:** Above what vehicle roll angle threshold is the complete vehicle simulation model NO LONGER considered validated due to tire force breakdown and chassis-ground contact?  
A. Roll angle $> 15^\circ$  
B. Roll angle $> 30^\circ$  
C. Roll angle $> 60^\circ$  
D. Roll angle $> 120^\circ$

- **Correct Answer:** **C**
- **Explanation:** Slide 13.2.2 (p. 103) & Conclusions (p. 152) specify that for roll angles larger than $60^\circ$, the model behavior cannot be seen as validated because the wheel model fails to compute useful vertical/lateral forces and chassis-ground contact occurs.

---

**Question 5:** Based on the sensitivity analysis of the parameterized mid-range vehicle model, which vehicle subsystem's kinematics exerts a significantly GREATER impact on overall rollover stability?  
A. Rear axle wheel suspension kinematics.  
B. Front wheel suspension kinematics.  
C. Braking hydraulics pressure line layout.  
D. Unclutched drivetrain gear backlash.

- **Correct Answer:** **B**
- **Explanation:** Slide Conclusions (p. 153) explicitly highlights that front wheel suspension kinematics have a significantly greater impact on vehicle stability and rollover behavior than rear axle kinematics.
