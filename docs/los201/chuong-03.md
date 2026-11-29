# Chương 3: Processor Basics (LOS201)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM:** `Embedded_Linux_Chapter3.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 3 trang bị kiến thức nền tảng phần cứng cho **Embedded Linux**: phân biệt **Standalone Processor vs. SoC**, so sánh 5 kiến trúc vi xử lý (`ARM, x86, MIPS, PowerPC, RISC-V`), phân tích 3 dòng **ARM Cortex (`A / R / M`)**, nhận diện nền tảng SBC/SoC phổ biến và 5 tiêu chí công nghiệp khi chọn vi xử lý cho dự án Linux.

---

## 2. Kiến thức cốt lõi chi tiết

### 3.1–3.2 Standalone Processor vs. System on Chip (SoC)
- **Standalone Processor:** Chỉ chứa nhân CPU (VD: CPU Intel/PowerPC truyền thống), bắt buộc gắn ngoài RAM controller, GPU, I/O $\rightarrow$ linh hoạt nhưng **tốn điện và chiếm diện tích bo mạch**.
- **System on Chip (SoC):** Tích hợp **CPU core + RAM controller + I/O interfaces + GPU** lên **một chip duy nhất** $\rightarrow$ tiết kiệm điện, nhỏ gọn, thống trị hệ thống nhúng hiện đại.

### 3.3–3.4 So sánh các Kiến trúc Vi xử lý & Dòng ARM Cortex

| Kiến trúc | Đặc tính cốt lõi | Ứng dụng điển hình |
| :--- | :--- | :--- |
| **ARM (32/64-bit)** | Tiết kiệm điện, hiệu suất năng lượng cao | Smartphone, IoT, Embedded Linux phổ thông |
| **RISC-V** | Tập lệnh **mã nguồn mở (Open-source ISA)**, tăng trưởng mạnh | Thiết bị nhúng thế hệ mới |
| **x86** | Hiệu năng rất cao, tiêu thụ điện lớn | PC, Server, máy tính công nghiệp cao cấp |
| **MIPS** | Thiết kế đơn giản, chi phí thấp | **Thiết bị mạng (Routers, Modems)** |
| **PowerPC** | Độ tin cậy cao, thời gian thực tốt | **Công nghiệp & Điện tử ô tô (Automotive)** |

- **3 dòng ARM Cortex:**
  - **Cortex-A (Application):** Hiệu năng cao nhất $\rightarrow$ tối ưu cho **Rich OS (Linux, Android)**.
  - **Cortex-R (Real-time):** Phản hồi siêu nhanh $\rightarrow$ **Hard Real-Time** (ABS, Airbag, ổ cứng, robot).
  - **Cortex-M (Microcontroller):** Nhỏ nhất, tiết kiệm điện nhất $\rightarrow$ vi điều khiển (Bare-metal/RTOS nhẹ).

### 3.5–3.6 Nền tảng Phần cứng & 5 Tiêu chí chọn Vi xử lý
- **Nền tảng tiêu biểu:** *Raspberry Pi 4/5*, *NVIDIA Jetson Nano/Orin* (AI/CV), *STM32MP1/MP2*, *NXP i.MX8* (Automotive/Industrial), *Rockchip RK3588*.
- **5 tiêu chí chiến lược khi chọn chip cho Embedded Linux:** (1) **Mainline Linux Kernel Support**, (2) **BSP/SDK Availability**, (3) **Toolchain Maturity** (*độ chín muồi của toolchain*), (4) **Community & Ecosystem**, (5) **Longevity** (cam kết cung ứng 10–15 năm cho sản phẩm công nghiệp/ô tô).

```bash
lscpu                # Xem kiến trúc (aarch64/armv7l/x86_64), số nhân, model CPU
cat /proc/cpuinfo    # Thông tin chi tiết từ Kernel cho từng nhân
uname -m             # Tên kiến trúc máy ngắn gọn
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Standalone Processor** | Vi xử lý độc lập | Chỉ chứa nhân CPU, cần gắn ngoài RAM controller và ngoại vi. |
| **SoC** | Hệ thống trên chip | Tích hợp CPU, RAM controller, I/O và GPU trên 1 vi mạch. |
| **Cortex-A / R / M** | 3 dòng nhân ARM | A: Linux/OS lớn; R: Hard Real-time; M: Vi điều khiển tiết kiệm điện. |
| **RISC-V** | Kiến trúc tập lệnh mở | Open-source ISA không mất phí bản quyền kiến trúc. |
| **SBC** | Máy tính đơn bo | Bo mạch tích hợp đủ CPU, RAM, I/O (VD: Raspberry Pi). |
| **BSP** | Gói hỗ trợ bo mạch | *Board Support Package* — tập driver & mã khởi tạo riêng cho bo mạch. |
| **Longevity** | Vòng đời cung ứng | Cam kết sản xuất lâu dài (10–15 năm) cho linh kiện công nghiệp. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Chạy Linux trên ARM Cortex:** Chỉ **Cortex-A** được tối ưu cho Embedded Linux/Android (không phải Cortex-M hay Cortex-R).
2. **Chọn chip cho Linux chỉ nhìn xung nhịp/giá:** Sai — **Kernel Support, BSP/SDK, Toolchain Maturity và Longevity** mới quyết định dự án thành công hay thất bại.
3. **MIPS vs. PowerPC:** **MIPS** phổ biến ở **Router/mạng**; **PowerPC** nổi tiếng ở **công nghiệp & ô tô**.
4. **ARM vs. RISC-V:** Chỉ **RISC-V** là kiến trúc tập lệnh mã nguồn mở; **ARM** là kiến trúc thương mại cấp phép.
5. **Standalone vs. SoC:** SoC tiêu thụ điện thấp và nhỏ gọn hơn vì đã tích hợp RAM controller/I/O/GPU trên chip.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam LOS201

**Question 1:** Which ARM Cortex profile is specifically optimized for running rich operating systems such as Embedded Linux?  
- A. Cortex-M | B. Cortex-R | C. Cortex-A | D. Cortex-FX  
> **Đáp án:** **C** — Cortex-A tối ưu cho các hệ điều hành đầy đủ như Linux và Android.

**Question 2:** What is a key structural distinction between a Standalone Processor and a System on Chip (SoC)?  
- A. Standalone uses less power  
- B. SoCs integrate the CPU core, memory controller, I/O interfaces, and GPU on a single chip  
- C. Standalone needs no external components  
- D. SoCs are only for desktop servers  
> **Đáp án:** **B** — SoC tích hợp CPU, RAM controller, I/O và GPU trên cùng 1 chip.

**Question 3:** Which processor architecture is most widely recognized for its application in networking devices such as home routers due to its simple and low-cost design?  
- A. x86 | B. MIPS | C. PowerPC | D. ARM Cortex-R  
> **Đáp án:** **B** — MIPS được dùng rộng rãi trong router nhờ thiết kế đơn giản, chi phí thấp.

**Question 4:** In industrial and automotive applications requiring high reliability and good real-time performance, which traditional processor architecture has been heavily utilized?  
- A. x86_64 | B. RISC-V | C. PowerPC | D. ARM Cortex-M  
> **Đáp án:** **C** — PowerPC nổi tiếng về độ tin cậy cao và thời gian thực trong công nghiệp & ô tô.

**Question 5:** When evaluating an embedded processor for a commercial Linux product, which factor guarantees the long-term supply of the chip from the semiconductor manufacturer?  
- A. BSP Availability | B. Toolchain Maturity | C. Community Ecosystem | D. Longevity  
> **Đáp án:** **D** — *Longevity* đảm bảo vòng đời cung ứng chip lâu dài (10–15 năm).
