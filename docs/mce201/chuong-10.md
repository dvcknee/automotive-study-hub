# **Chapter 10: System Response — Đáp ứng của hệ thống**

## **Standard Inputs (Các đầu vào chuẩn)**


Ví dụ: đóng công tắc cấp 2 V là bậc ; điện áp tăng 3 V/s là dốc .

## **Determining Outputs (Tìm đầu ra)**

Bước 1: . Bước 2: tìm hàm thời gian bằng biến đổi Laplace ngược, dùng bảng và tách phân thức. Nhân với hằng số thì hàm thời gian nhân với hằng số đó; tổng các số hạng thì hàm thời gian là tổng các hàm tương ứng.

**Partial fractions (phân thức đơn giản):** áp dụng khi bậc tử nhỏ hơn bậc mẫu. Nghiệm đơn: ; nghiệm bội: ; thừa số bậc hai không phân tích được: . Tìm hệ số bằng thế giá trị  thích hợp hoặc đồng nhất hệ số. Ví dụ: .

**Ví dụ:** động cơ  kéo tải , đầu vào bậc đơn vị:


Kiểm tra:  và . (Slide ghi các hệ số , không thỏa ; các em tính lại theo cách thế , ,  sẽ được như trên.)

## **First-Order Systems (Hệ bậc một)**


Với xung, đầu ra cực đại tại  rồi giảm còn 37%, 14%, 5% sau , , . Với bậc, đầu ra đạt 63%, 86%, 95% sau , , , coi như xác lập sau khoảng .

**Thông số:** time constant  (đạt 63%); delay time  (đạt 50%); rise time 10%–90%: , , nên


(Slide ghi nhầm ; kết quả cuối  vẫn đúng.)

**Ví dụ:** cặp nhiệt  V/°C nhúng đột ngột vào nước 100 °C: , nên  V, tức tiến đến 3 mV với hằng số thời gian 10 s. (Slide ghi tử số ; đúng là .)

## **Second-Order Systems (Hệ bậc hai)**


**Over-damped ():** hai nghiệm thực phân biệt, không dao động.

**Critically damped ():** nghiệm kép , . Ví dụ  có nghiệm kép , nên tới hạn.

**Under-damped ():** nghiệm phức , dao động tắt dần:


 là **damped natural frequency**.

## **Second-Order Performance Measures (Các chỉ tiêu của hệ bậc hai dưới tới hạn)**


Overshoot chỉ phụ thuộc , không phụ thuộc . Decay ratio (subsidence ratio) là tỉ số biên độ vọt lố thứ hai trên thứ nhất. Với tới hạn,  vì không có vọt lố.

**Ví dụ:**  rad/s,  rad/s. (a) , . (b)  s. (c) . (d)  s. (e) số dao động .

## **Stability (Tính ổn định)**

*A system is stable if, when subjected to an input, its transients die away with time and it reaches a steady state; it is unstable if the transients grow with time.*

Ví dụ: , cực , ; bậc đơn vị cho , các số hạng mũ tắt dần, xác lập ở 0,5: **ổn định**. , cực , ; , các số hạng mũ tăng mãi: **không ổn định**. (Biểu thức  trên slide thiếu các hệ số và hằng số xác lập; giá trị xác lập 0,5 thì slide nêu đúng.)

**Quy tắc cực (poles):** hệ ổn định khi **mọi cực có phần thực âm**, tức nằm ở nửa trái mặt phẳng ; chỉ cần một cực ở nửa phải là không ổn định. Phần ảo của cực gây dao động; phần thực càng âm thì quá độ tắt càng nhanh; phần ảo càng lớn thì tần số dao động càng cao. Cực thực âm kép (ví dụ ) là tới hạn.

**Kiểm tra các ví dụ trên slide:**  cho : ổn định.  cho , : không ổn định.  cho : **ổn định**.  cho : **ổn định**.  cho  và : hai cực thực âm, ổn định và quá tắt. (Slide tính sai nghiệm ở các trường hợp , ,  và , dẫn đến kết luận sai “unstable” cho hai trường hợp; các em tự giải lại bằng công thức nghiệm phương trình bậc hai. Quy tắc nhanh cho mẫu bậc hai : ổn định khi và chỉ khi  và .)

## **Steady-State Error (Sai lệch xác lập)**

*The steady-state error is the difference between the input and the output of a control system after the transients have died away.*

Với hệ phản hồi đơn vị và bộ điều khiển :


Đầu vào: bậc  (vị trí không đổi), dốc  (vận tốc không đổi), parabol  (gia tốc không đổi).

**Proportional controller:** bậc độ lớn 2, , : . Bộ điều khiển tỉ lệ luôn để lại sai lệch.

**Integral controller :** với bậc,  nên  (khi ); với dốc, sai lệch không triệt tiêu.

**System type:** số khâu tích phân () ở đường thuận. Type 0: sai lệch hữu hạn với bậc, vô hạn với dốc và parabol. Type 1: bằng 0 với bậc, hữu hạn với dốc, vô hạn với parabol. Type 2: bằng 0 với bậc và dốc, hữu hạn với parabol. Ví dụ:  là type 0;  là type 1;  là type 2.

## **Key Distinctions (Điểm dễ nhầm)**

 **và :**  là tần số khi không có giảm chấn;  là tần số dao động thực tế, luôn nhỏ hơn.

**Rise time của hệ bậc một và bậc hai:** bậc một thường tính 10–90% (); bậc hai dưới tới hạn thường tính 0–100% ().

**Ổn định và dao động:** cực phức có phần thực âm vẫn ổn định (dao động tắt dần); không ổn định là do phần thực dương.



