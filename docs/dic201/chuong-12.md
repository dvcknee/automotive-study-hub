# Chương 12 — Chuyển đổi Tín hiệu (ADC / DAC)

<SlideViewer url="https://docs.google.com/presentation/d/1upmPvWpHAB737ofT_PLeT4EHLPDqcYYHY7tzotvJnxY/edit?usp=drive_link" title="Slide Chương 12 — Chuyển đổi Tín hiệu (ADC / DAC)" />

## Tóm tắt cốt lõi & Gợi ý thuyết trình

**Chương 12, một chủ đề rất quan trọng trong lĩnh vực điện tử và viễn thông: CHUYỂN ĐỔI VÀ XỬ LÝ TÍN HIỆU (SIGNAL CONVERSION AND PROCESSING). Đây là nền tảng để máy tính có thể giao tiếp và xử lý các tín hiệu từ thế giới thực.**


**Nội dung chính của chương này (theo Slide 2) sẽ bao gồm 5 phần lớn:**

- **Chuyển đổi Tương tự sang Số (ADC).**
- **Các Phương pháp Chuyển đổi Tương tự sang Số.**
- **Các Phương pháp Chuyển đổi Số sang Tương tự (DAC).**
- **Xử lý Tín hiệu Số (DSP).**
- **Bộ Xử lý Tín hiệu Số (DSP - chip).**

**12.1. CHUYỂN ĐỔI TƯƠNG TỰ SANG SỐ (ANALOG-TO-DIGITAL CONVERSION)**


**1. Lấy mẫu (Sampling) và Lọc tín hiệu (Filtering) (Slide 3-5)**

- **Lấy mẫu: Là quá trình đo các giá trị rời rạc của một tín hiệu tương tự (analog) tại các khoảng thời gian đều nhau. Mỗi mẫu thể hiện biên độ (amplitude) của tín hiệu tại thời điểm đó. Số lượng mẫu càng nhiều thì biểu diễn kỹ thuật số (digital representation) càng chính xác so với tín hiệu gốc.**
- **Định lý Lấy mẫu & Aliasing: Khi chuyển tín hiệu analog sang số, chúng ta phải lấy mẫu. Tuy nhiên, nếu tần số lấy mẫu ($f\_{sample}$) quá thấp, tín hiệu số thu được sẽ bị méo dạng, sai lệch. Hiện tượng này gọi là Nhiễu chồng phổ (Aliasing).**
- **Bộ lọc thông thấp (Low-pass filters): Rất quan trọng để loại bỏ các thành phần tần số cao hơn tần số Nyquist nhằm ngăn chặn hiện tượng aliasing xảy ra.**

**2. Giữ mẫu và Lượng tử hóa (Quantization) (Slide 6-9)**

- **"Sample and hold": Kỹ thuật này giúp ổn định giá trị tín hiệu trong suốt quá trình chuyển đổi, tạo ra một dạng sóng rời rạc thể hiện giá trị gần đúng của tín hiệu gốc.**
- **ADC (Analog-to-Digital Converter): Là bước biến đổi tín hiệu điện tương tự thành dạng số, giúp máy tính có thể lưu trữ, xử lý và phân tích dữ liệu.**
- **Lượng tử hóa (Quantization): Là quá trình chuyển đổi giá trị tương tự sang mã nhị phân (binary code). Bộ ADC chuyển đổi từng giá trị lấy mẫu của tín hiệu analog sang mã nhị phân. Việc tăng số lượng bit lượng tử hóa sẽ cải thiện đáng kể độ trung thực của tín hiệu được tái tạo.**

**12.2. CÁC PHƯƠNG PHÁP CHUYỂN ĐỔI TƯƠNG TỰ SANG SỐ**


**Đây là phần chúng ta tìm hiểu về cấu trúc của các loại mạch ADC phổ biến:**


**1. FLASH (SIMULTANEOUS) ADC (Slide 11)**

- **Nguyên lý: Sử dụng $2^n - 1$ bộ so sánh tốc độ cao để so sánh đồng thời điện áp analog đầu vào ($V\_{in}$) với các mức tham chiếu cố định.**
- **Ưu điểm: Tốc độ chuyển đổi nhanh nhất (thông lượng cao).**
- **Nhược điểm: Cần số lượng lớn bộ so sánh ($2^n - 1$), dẫn đến độ phức tạp và chi phí cao khi tăng độ phân giải (n-bit).**

**2. DUAL-SLOPE ADC (Slide 12)**

- **Nguyên lý: Quá trình chuyển đổi qua hai giai đoạn chính:**
    - **Giai đoạn Tích lũy (Charge - Độ dốc Âm): Tụ điện nạp điện tuyến tính với $V\_{in}$ trong một khoảng thời gian cố định.**
    - **Giai đoạn Giải Tích lũy (Discharge - Độ dốc Dương): Tụ điện phóng điện tuyến tính về 0V với Điện áp Tham chiếu Âm ($V\_{ref}$). Bộ đếm đếm thời gian phóng điện. Số đếm cuối cùng tỉ lệ thuận với $V\_{in}$ vì thời gian phóng điện phụ thuộc vào điện áp ban đầu mà tụ đạt được.**

**3. SUCCESSIVE-APPROXIMATION ADC (SAR) (Slide 13)**

- **Nguyên tắc cơ bản: So sánh liên tiếp $V\_{in}$ với điện áp đầu ra của bộ DAC nội bộ. Mạch thử từng bit một, từ MSB (bit có trọng số cao nhất) xuống LSB (bit có trọng số thấp nhất), để xác định bit nào là '1' hay '0' trong Thanh ghi Xấp xỉ Liên tiếp (SAR).**

**4. SIGMA-DELTA ADC ($\Sigma\Delta$ ADC) (Slide 14)**

- **Nguyên lý: Sử dụng một vòng lặp hồi tiếp: tín hiệu analog đầu vào được so sánh (tổng hợp $\Sigma$) với tín hiệu hồi tiếp từ DAC; sai khác ($\Delta$) được đưa vào Bộ tích phân. Bộ lượng tử hóa 1-bit tạo ra luồng dữ liệu 1-bit. Hệ thống điều chỉnh mật độ bit '1'/'0' trong luồng dữ liệu để xấp xỉ tín hiệu đầu vào.**
- **Chuyển đổi Cuối cùng: Luồng dữ liệu 1-bit được đưa vào bộ đếm. Số lượng bit '1' đếm được trong mỗi khoảng thời gian sẽ đại diện cho biên độ tín hiệu, tạo thành chuỗi mã n-bit đầu ra.**

**5. Kiểm tra và Lỗi ADC (Slide 15-16)**

- **Kiểm tra: Người ta thường dùng một bộ DAC để kiểm tra ADC. Cấp một tín hiệu đầu vào dạng độ dốc tuyến tính (linear ramp) vào ADC. Đầu ra nhị phân được chuyển ngược lại qua DAC thành tín hiệu dạng độ dốc bậc thang (stairstep ramp) để so sánh và phát hiện lỗi.**
- **Các loại lỗi điển hình:**
    - **Lỗi Thiếu Mã (Missing Code): Đầu ra bậc thang nhảy vọt, bỏ qua một mã nhị phân hợp lệ.**
    - **Lỗi Mã Sai (Incorrect Code): Mã nhị phân đầu ra sai lệch so với giá trị analog.**
    - **Lỗi Bù (Offset Error): Toàn bộ dải chuyển đổi bị dịch chuyển, khiến ADC diễn giải $V\_{in}$ lớn hơn hoặc nhỏ hơn giá trị thực tế.**

**12.3. CÁC PHƯƠNG PHÁP CHUYỂN ĐỔI SỐ SANG TƯƠNG TỰ (DIGITAL-TO-ANALOG CONVERSION)**


**1. DAC Đầu vào Trọng số Nhị phân (Slide 17)**

- **Nguyên lý: Lượng dòng điện đi qua mỗi điện trở đầu vào phụ thuộc vào mức điện áp đầu vào (0 hoặc HIGH) và khác nhau đối với mỗi điện trở.**

**2. DAC Thang R/2R (Slide 18)**

- **Ưu điểm: Khắc phục vấn đề cần nhiều giá trị điện trở khác nhau trong DAC trọng số nhị phân, vì nó chỉ yêu cầu hai giá trị điện trở (R và 2R).**
- **Hoạt động: Bộ khuếch đại thuật toán (Op-amp) giữ cho đầu vào đảo (-) gần bằng 0 volt (nối đất ảo - virtual ground) nhờ hồi tiếp âm.**

**3. Kiểm tra và Lỗi DAC (Slide 19-20)**

- **Kiểm tra: Áp dụng một chuỗi nhị phân thẳng (từ 0 đến $2^n - 1$) cho đầu vào. Đầu ra lý tưởng là một thang bước thẳng (straight-line stairstep).**
- **Các loại lỗi điển hình:**
    - **Đầu ra không đơn điệu (Nonmonotonic output): DAC tạo ra các bước đảo ngược khi đầu vào tăng dần.**
    - **Không tuyến tính vi sai (Differential Nonlinearity): Biên độ bước nhỏ hơn mức cần thiết.**
    - **Độ lợi Thấp hoặc Cao (Low or High Gain): Tất cả các biên độ bước đều thấp hơn hoặc cao hơn mức lý tưởng.**
    - **Lỗi bù (Offset Error): Điện áp đầu ra khác 0 khi đầu vào nhị phân là 0000.**

**4. Bộ lọc tái tạo (Reconstruction Filter) (Slide 21)**

- **Bộ lọc tái tạo (còn gọi là bộ lọc hậu kỳ) được dùng để làm mịn đầu ra dạng "thang bước" của DAC, bằng cách loại bỏ các nội dung tần số cao do các chuyển tiếp nhanh này gây ra.**

**12.4 & 12.5. XỬ LÝ TÍN HIỆU SỐ (DIGITAL SIGNAL PROCESSING - DSP)**


**1. Khái niệm và Quy trình DSP (Slide 22-23)**

- **Khái niệm: DSP là quá trình chuyển đổi và xử lý tín hiệu analog dưới dạng số (digital), ví dụ: âm thanh, video, nhiệt độ.**
- **Quy trình 3 bước: Chuyển đổi A/D (ADC) → Xử lý số (dùng thuật toán để lọc, nén) → Chuyển đổi D/A (DAC, nếu cần).**
- **Mục đích và Lợi ích: Cải thiện chất lượng tín hiệu (lọc nhiễu), trích xuất thông tin (nhận dạng giọng nói), tối ưu hóa truyền dẫn và lưu trữ (nén dữ liệu).**
- **Hệ thống DSP: Là một hệ thống hoàn chỉnh có chức năng chuyển tín hiệu tương tự sang số → xử lý tín hiệu số → và xuất ra tín hiệu tương tự chất lượng cao.**

**2. DIGITAL SIGNAL PROCESSOR (DSP - Chip) (Slide 24, 26)**

- **Khái niệm: Là vi xử lý chuyên dụng được thiết kế để thực hiện các phép toán DSP rất nhanh và hiệu quả trong thời gian thực (real-time).**
- **Tối ưu hóa: Khác với CPU thông thường, DSP tối ưu cho việc xử lý luồng dữ liệu liên tục và các phép toán số học như nhân – cộng liên tục (Multiply–Accumulate - MAC).**
- **Cấu trúc cơ bản và Đặc điểm:**
    - **MAC (Multiply–Accumulate): Khối nhân–cộng, là lõi quan trọng nhất, dùng cho các phép tính như tích chập (convolution), biến đổi Fourier.**
    - **Kiến trúc Harvard (Harvard Architecture): Tách biệt Bộ nhớ Dữ liệu và Bộ nhớ Chương trình với các bus riêng biệt, cho phép truy cập dữ liệu song song.**
    - **Pipeline: Thực hiện đồng thời nhiều giai đoạn xử lý (fetch, decode, execute) để tăng tốc độ.**
    - **Tốc độ rất cao và tối ưu hóa cho thời gian thực.**

**3. Sơ đồ Hệ thống Xử lý Tín hiệu (Slide 25)**

- **Sơ đồ khối tổng quan cho thấy DSP nằm ở trung tâm hệ thống, được xem là “bộ não” điều khiển toàn bộ quá trình:**
    - **Analog Input (Tín hiệu tương tự đầu vào).**
    - **Anti-aliasing Filter (Bộ lọc chống nhiễu chồng phổ).**
    - **ADC (Chuyển analog sang digital).**
    - **DSP (Thực hiện xử lý tín hiệu số).**
    - **DAC (Chuyển digital sang analog).**
    - **Reconstruction Filter (Bộ lọc tái tạo để làm mượt tín hiệu đầu ra).**