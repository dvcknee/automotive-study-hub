# **Chapter 12: Nyquist Diagrams — Giản đồ Nyquist**

## **Open-Loop Transfer Function (Hàm truyền vòng hở)**

Hệ vòng kín có hàm truyền . Tích  là **open-loop transfer function**, thu được khi tưởng tượng cắt vòng phản hồi; nó quyết định tính ổn định của hệ kín. Mẫu số  là phương trình đặc trưng, nên điểm  là điểm then chốt.

## **Polar Plot and Nyquist Diagram (Đồ thị cực và giản đồ Nyquist)**

*A Nyquist diagram is the polar plot of the open-loop frequency response*  *as*  *varies from*  *to* *.*

Mỗi tần số cho một điểm trong mặt phẳng phức: khoảng cách đến gốc là , góc là pha ; khi  tăng, đầu mút vector  vẽ nên một đường cong. Trục ngang là phần thực (pha ), trục đứng là phần ảo (pha ). Để vẽ, tính độ lớn và pha (hoặc phần thực và phần ảo) tại nhiều tần số.

**Ví dụ bậc một** : tại , , ; tại , , ; khi , , . Đồ thị là nửa đường tròn ở góc phần tư thứ tư, đi từ điểm  về gốc.

## **Nyquist Stability Criterion (Tiêu chuẩn ổn định Nyquist)**

Điều kiện biên ổn định là pha vòng hở  và độ lớn bằng 1, tức : điểm . Với hệ mà hàm truyền vòng hở ổn định (trường hợp xét trong môn học), hệ kín:

- **ổn định** nếu đồ thị Nyquist không bao điểm  (đi qua bên phải điểm );
- **biên ổn định** nếu đồ thị đi qua đúng điểm ;
- **không ổn định** nếu đồ thị bao điểm  (đi qua bên trái điểm ).

Nói cách khác, hệ ổn định khi không có phasor nào có độ lớn lớn hơn 1 tại pha .

**Ví dụ:** . Tăng  làm đồ thị phình to theo tỉ lệ mà giữ nguyên hình dạng, nên khi  đủ lớn điểm cắt trục thực âm vượt qua . Slide minh họa  ổn định,  biên ổn định,  không ổn định. Các em lưu ý: khai triển mẫu số được ; pha bằng  khi phần ảo bằng 0, tức , lúc đó phần thực bằng . Vậy độ lợi tới hạn tính được là , không phải 137; kết luận định tính (K nhỏ ổn định, K lớn không ổn định) vẫn đúng.

## **Relative Stability (Độ ổn định tương đối)**

**Gain margin:** tại phase crossover frequency (pha ), đồ thị cắt trục thực âm tại . Phải nhân độ lợi với  để đồ thị đi qua :


Đồ thị qua :  dB, biên ổn định. Cắt bên phải  (): , ổn định. Cắt bên trái  (): , không ổn định. Không bao giờ cắt trục thực âm (như hệ bậc một, bậc hai): .

**Phase margin:** vẽ đường tròn đơn vị tâm gốc; giao điểm với đồ thị Nyquist là gain crossover (). PM là góc cần quay (quanh gốc) để điểm đó tới :


## **Key Distinctions (Điểm dễ nhầm)**

**Nyquist và Bode:** cùng thông tin đáp ứng tần số vòng hở; Bode vẽ biên độ dB và pha riêng theo , Nyquist vẽ chung trên một mặt phẳng phức với  là tham số. GM, PM đọc được trên cả hai.

**Điểm :** ứng với 0 dB và  trên Bode.

**GM trên Nyquist:** đọc từ điểm cắt trục thực âm; PM đọc từ giao điểm với đường tròn đơn vị.



