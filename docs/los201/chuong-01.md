# Chương 1: Introduction to Embedded Linux (LOS201)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM:** `Embedded_Linux_Chapter1.pptx` (*Embedded Linux Primer, 2nd Ed.*)

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 1 giải thích lý do **Embedded Linux** thống trị mảng hệ thống nhúng (~50% kỹ sư nhúng lựa chọn), làm rõ triết lý Mã nguồn mở (**Free vs. Freedom**, giấy phép **GPL** & tính chất *Viral License*), **chi phí ẩn** khi phát triển Linux, và các tiêu chuẩn công nghiệp (**LSB, Linux Foundation, CGL, SAF**).

---

## 2. Kiến thức cốt lõi chi tiết

### 1.1 Khái niệm & Đặc điểm của Embedded Linux
- **Định nghĩa:** Hệ điều hành Linux được tùy biến triển khai cho hệ thống nhúng có nhiệm vụ xác định (*specific tasks*) và **giới hạn tài nguyên (*Resource-constrained*)** về CPU, RAM/Flash và năng lượng.
- **Ví dụ thực tế:** Smartphone, Smart TV, Router, hệ thống điện tử ô tô (*Automotive IVI/ADAS*), Kiosk, robot công nghiệp/y tế.

### 1.2 Lý do chọn Linux & Tính khả mở (Scalability)
- Hỗ trợ đa kiến trúc phần cứng (`ARM, x86, MIPS, PowerPC`), stack mạng/giao thức phong phú, **không tốn phí bản quyền trên từng thiết bị (*No Royalty Cost*)**, cộng đồng & nhà cung cấp mạnh.
- **Scalability (Tính khả mở):** Cùng 1 hệ điều hành chạy linh hoạt từ thiết bị nhỏ (IoT/cảm biến) $\rightarrow$ thiết bị vừa (Router/Smart TV) $\rightarrow$ hệ thống lớn (Server/Viễn thông).

### 1.3 Xu hướng & Thị phần
- Khoảng **$\sim 50\%$ kỹ sư nhúng** chọn Linux trong thiết kế; thị phần OS truyền thống giảm dần.
- Mobile Linux $\rightarrow$ **Android** chiếm $\sim 70\%$ thị phần (2024) so với iOS ($\sim 29\%$); các dự án cũ như Moblin, MeeGo đã dừng phát triển.

### 1.4 Open Source, Giấy phép GPL & Chi phí ẩn (Hidden Costs)
- **Free vs. Freedom:** *"Free"* trong Open Source nghĩa là **Tự do (Freedom)** nghiên cứu, sửa đổi và phân phối mã nguồn — **KHÔNG đồng nghĩa với miễn phí tiền bạc**.
- **GPL (v2/v3) & Viral License (Copyleft):** Mọi bản chỉnh sửa dựa trên mã nguồn GPL khi phân phối ra công chúng **bắt buộc phải giữ nguyên mã nguồn mở**.
- **Hidden Costs:** *"Linux is free to download, not free to develop"* — vẫn tốn chi phí phát triển & tích hợp, thiết lập Toolchain, bảo trì và hỗ trợ kỹ thuật dài hạn.

### 1.5 Tiêu chuẩn Công nghiệp & Tổ chức quản trị
- **LSB (*Linux Standard Base*):** Chuẩn hóa cấu trúc thư viện, hệ thống tập tin và câu lệnh đảm bảo tương thích đa bản phân phối (*cross-distribution compatibility*).
- **Linux Foundation:** Tổ chức phi lợi nhuận tài trợ phát triển Linux Kernel và hệ sinh thái.
- **CGL (*Carrier-Grade Linux*):** Chuẩn Linux viễn thông yêu cầu **High Availability**, bảo mật và chịu lỗi (*fault tolerance*) — triển khai như một **nền tảng tùy biến sâu (*heavily customized platform*)**, dịch chuyển chi phí từ bản quyền sang kỹ thuật & bảo trì.
- **SAF (*Service Availability Forum*):** Định nghĩa giao diện chuẩn **RAS** (*Reliability, Availability, Serviceability*).

```bash
# Kiểm tra phiên bản Kernel & kiến trúc CPU
uname -a
# Kiểm tra thông tin bản phân phối theo chuẩn LSB
cat /etc/os-release
ls -l /usr/bin /lib /etc
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Embedded Linux** | Linux nhúng | Linux tùy biến cho hệ thống nhúng chuyên dụng, giới hạn tài nguyên. |
| **Scalability** | Tính khả mở | Một OS chạy linh hoạt từ cảm biến nhỏ đến máy chủ lớn. |
| **Royalty Cost** | Phí bản quyền/thiết bị | Phí trả cho hãng OS trên từng đơn vị sản phẩm bán ra (Linux = 0). |
| **GPL / Viral License** | Giấy phép GPL / Lây nhiễm | Buộc mã nguồn chỉnh sửa từ GPL khi phân phối lại phải mở mã nguồn. |
| **Hidden Costs** | Chi phí ẩn | Chi phí phát triển, tích hợp, toolchain, bảo trì và hỗ trợ. |
| **LSB** | Chuẩn cơ sở Linux | Chuẩn hóa thư viện, cấu trúc file và lệnh để tương thích các distro. |
| **Carrier-Grade Linux (CGL)** | Linux cấp viễn thông | Nền tảng tùy biến sâu cho hệ viễn thông đòi hỏi High Availability. |
| **SAF / RAS** | Diễn đàn sẵn sàng dịch vụ | Chuẩn hóa Reliability, Availability, Serviceability cho viễn thông. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **"Free to Download" ≠ "Free to Develop":** Linux có **No Royalty Cost** nhưng vẫn tốn **Hidden Costs** (tích hợp, toolchain, bảo trì).
2. **Viral License của GPL:** Không được lấy code GPL sửa lại rồi phân phối dưới dạng mã đóng thương mại — bắt buộc mở mã nguồn sửa đổi.
3. **Carrier-Grade Linux (CGL):** Không dùng nguyên bản (*as-is*) mà phải **tùy biến sâu (*heavily customized*)**, chuyển chi phí từ bản quyền sang kỹ thuật.
4. **Scalability:** Bao trùm cả **3 phân khúc** (Nhỏ / Vừa / Lớn), không chỉ là thu nhỏ cho IoT.
5. **Open Source = Freedom:** Nhấn mạnh quyền tự do truy cập/sửa đổi mã nguồn, không cấm kinh doanh dịch vụ.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam LOS201

**Question 1:** What is considered a primary financial advantage of using Linux in embedded systems compared to proprietary operating systems?  
- A. Zero maintenance costs | B. No software royalty costs per device | C. Free hardware toolchains | D. Exemption from engineering expenses  
> **Đáp án:** **B** — Linux không tốn phí bản quyền (*royalty cost*) trên từng thiết bị xuất xưởng.

**Question 2:** Which condition is strictly enforced by the "viral" nature of the General Public License (GPL)?  
- A. Pay royalty to Linux Foundation | B. Modifications must stay closed | C. Any redistributed modifications of the code must remain open source | D. Runs only on CGL  
> **Đáp án:** **C** — Mọi bản sửa đổi phân phối lại từ mã GPL bắt buộc phải tiếp tục mở mã nguồn.

**Question 3:** According to industry statistics presented in Chapter 1, approximately what percentage of embedded system engineers utilize Linux in their design projects?  
- A. ~25% | B. ~50% | C. ~75% | D. ~90%  
> **Đáp án:** **B** — Khoảng $\sim 50\%$ kỹ sư nhúng lựa chọn Linux.

**Question 4:** What is the primary role of the Linux Standard Base (LSB) in the embedded ecosystem?  
- A. Regulate IoT hardware | B. Ensure cross-distribution compatibility by defining libraries, file system layout, and commands | C. Mandate Android | D. Eliminate CGL costs  
> **Đáp án:** **B** — LSB chuẩn hóa thư viện, bố cục filesystem và lệnh giữa các bản phân phối.

**Question 5:** How is Carrier-Grade Linux (CGL) typically applied in telecom and networking infrastructure?  
- A. Deployed as-is from desktop distros | B. Eliminates maintenance costs | C. Used as a heavily customized platform, shifting costs to engineering and long-term maintenance | D. Prohibits clustering  
> **Đáp án:** **C** — CGL là nền tảng tùy biến sâu, chuyển chi phí sang kỹ thuật và bảo trì dài hạn.
