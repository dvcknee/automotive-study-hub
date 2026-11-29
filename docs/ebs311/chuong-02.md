# Chương 2: ARM Cortex-M CPU for Embedded Systems (EBS311)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.4 / 10`)  
> **Nguồn NotebookLM:** `1_EBS311_C2_ARM Cortex-M CPU for Embedded Systems.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 2 đi sâu vào phân họ kiến trúc **ARMv7 (Cortex-A / R / M)**, cấu trúc phần cứng lõi **Cortex-M4** (Harvard, 3-stage pipeline, AMBA-3 AHB-Lite, SCS `0xE000E000`), mô hình lập trình viên (**Thread/Handler Mode**, **Full Descending Stack MSP/PSP**, `xPSR`), kiến trúc **Load/Store**, **Thumb-2** (+26% code density), **Barrel Shifter** và 5 nhóm lệnh cốt lõi.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1 Phân loại ARMv7 Profiles & Dòng Cortex-M
- **Cortex-A (Application):** Có **MMU**, cache lớn, chạy Linux/Android (Smartphone, Raspberry Pi).
- **Cortex-R (Real-time):** Có **TCM + ECC**, độ trễ xác định cho hệ thống an toàn ô tô/công nghiệp.
- **Cortex-M (Microcontroller):** Có **MPU + NVIC**, tiết kiệm điện, giá rẻ — **Cortex-M4 (`ARMv7E-M`)** trên S32K144 bổ sung **DSP + FPU** và tương thích ngược (*Upward compatible*) từ M0/M0+.

### 2.2 Kiến trúc Phần cứng, Vector Table & System Control Space (SCS)
- **Kiến trúc Harvard:** Bus mã lệnh (Code) và bus dữ liệu (Data) độc lập; bus ma trận **AMBA-3 AHB-Lite 32-bit**; không dùng bộ nhớ ảo (*No Virtual Memory*).
- **Vector Table (`0x0000.0000`):** `0x0000` (Initial SP), `0x0004` (Reset), `0x0008` (NMI, IRQ -14), `0x000C` (HardFault, -13), `0x0010` (MemManage, -12), `0x0014` (BusFault, -11), `0x0018` (UsageFault, -10), `0x002C` (SVCall, -5), `0x0038` (PendSV, -2), `0x003C` (SysTick, -1), `0x0040+` (IRQ0+ ngoại vi).
- **System Control Space (SCS — `0xE000E000 – 0xE000EDF0`):** Chứa `SysTick (0xE000E010)`, `NVIC (0xE000E100)`, `System Control & ID (0xE000ED00)`, `Debug Control (0xE000EDF0)`.

### 2.3 Programmer's Model & Full Descending Stack
- **States:** *Thumb State* (bình thường, bit `EPSR.T = 1` luôn bật) & *Debug State* (khi halt).
- **Modes:** *Thread Mode* (Privileged/Unprivileged) & *Handler Mode* (luôn Privileged, dùng MSP).
- **Full Descending Stack:** Con trỏ **SP giảm địa chỉ** khi thực hiện `PUSH` dữ liệu vào Stack. Trong RTOS: Kernel/ISR dùng **MSP**, mỗi User Task dùng **PSP** độc lập (chọn qua thanh ghi `CONTROL`).
- **Thanh ghi trạng thái & mặt nạ ngắt:** `xPSR` (`APSR` gồm `N, Z, C, V, Q`; `IPSR`; `EPSR`), `PRIMASK` (chặn mọi ngắt trừ NMI/HardFault), `FAULTMASK`, `BASEPRI` (chặn ngắt theo ngưỡng ưu tiên).

### 2.4 Instruction Set Architecture (Load/Store, Thumb-2 & Barrel Shifter)
- **Load/Store Architecture:** CPU **không tính toán trực tiếp trên RAM** — phải `LDR` vào thanh ghi $\rightarrow$ ALU xử lý $\rightarrow$ `STR` về RAM.
- **Thumb-2:** Pha trộn 16-bit & 32-bit $\rightarrow$ **tăng 26% mật độ mã nguồn** so với ARM 32-bit và **tăng 25% hiệu năng** so với Thumb 16-bit thuần.
- **Barrel Shifter:** Dịch/xoay bit trực tiếp cho `Operand2` trong cùng chu kỳ ALU — VD: `ADD R0, R1, R2, LSL #2` tính $R0 = R1 + (R2 \times 4)$ chỉ trong 1 lệnh!
- **5 nhóm lệnh chính:**
  1. **Branch:** `B` ($\pm 16\text{ MB}$), `Bcond` ($\pm 1\text{ MB}$ ngoài IT), `BL` (lưu địa chỉ về vào `LR`), `BX LR` (thoát hàm).
  2. **Data Processing:** `ADD/SUB/ADC/SBC`, `AND/ORR/EOR/BIC`, `CMP/TST` (chỉ cập nhật cờ APSR), `MOV/MVN`; hậu tố `{S}` cập nhật cờ APSR.
  3. **Load/Store:** `LDR/STR` (32-bit Word), `LDRH/STRH` (16-bit), `LDRB/STRB` (8-bit), `LDRSB/LDRSH` (mở rộng dấu *sign-extend*).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Harvard Architecture** | Kiến trúc Harvard | Tách riêng bus lệnh và bus dữ liệu tăng thông lượng. |
| **System Control Space (SCS)** | Không gian điều khiển hệ thống | Vùng nhớ `0xE000E000+` chứa thanh ghi SysTick, NVIC, SCB. |
| **Full Descending Stack** | Ngăn xếp giảm dần | SP giảm địa chỉ bộ nhớ mỗi khi `PUSH` dữ liệu. |
| **Load/Store Architecture** | Kiến trúc Nạp/Lưu | Mọi phép toán ALU chỉ thực hiện trên thanh ghi CPU, không trên RAM. |
| **Barrel Shifter** | Bộ dịch bit phần cứng | Dịch/xoay `Operand2` trong cùng chu kỳ lệnh ALU. |
| **PRIMASK / BASEPRI** | Thanh ghi mặt nạ ngắt | Chặn toàn bộ ngắt (trừ NMI/HardFault) hoặc chặn theo mức ưu tiên. |
| **SVCall / PendSV / SysTick** | Ngoại lệ lõi cho RTOS | 3 ngoại lệ chuẩn dùng cho lời gọi hệ thống, chuyển ngữ cảnh và tick RTOS. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **MMU vs. MPU:** Chỉ **Cortex-A** có MMU (bộ nhớ ảo cho Linux); **Cortex-M4** chỉ có **MPU** (bảo vệ vùng nhớ vật lý, *No Virtual Memory*).
2. **Hướng phát triển của Stack trên Cortex-M4:** Là **Full Descending Stack** — `PUSH` làm **GIẢM** địa chỉ SP, `POP` làm **TĂNG** địa chỉ SP.
3. **Ngoại lệ không bị `PRIMASK` chặn:** Đặt `PRIMASK = 1` chặn mọi ngắt thường nhưng **KHÔNG chặn được NMI và HardFault**.
4. **Lệnh `CMP` vs. `SUB`:** `CMP` chỉ cập nhật cờ trạng thái **APSR** mà **không làm thay đổi thanh ghi đích**.
5. **Địa chỉ SysTick & NVIC trong SCS:** Nằm cố định ở vùng **`0xE000E000+`** (chuẩn chung của mọi chip Cortex-M bất kể NXP hay ST).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam EBS311 (*[Mentor biên soạn từ nguồn Ch.2]*)

**Question 1:** Which ARMv7 profile is specifically designed for low-power microcontrollers featuring an MPU and NVIC without an MMU?  
- A. Cortex-A | B. Cortex-R | C. Cortex-M | D. ARM7TDMI  
> **Đáp án:** **C** — Cortex-M hướng tới vi điều khiển nhúng với MPU và NVIC.

**Question 2:** In the ARM Cortex-M4 Full Descending Stack model, how does the Stack Pointer (SP) address change when a `PUSH` instruction is executed?  
- A. Increases by 4 bytes | B. Decreases (moves toward lower memory addresses) | C. Remains unchanged | D. Resets to `0x0000.0000`  
> **Đáp án:** **B** — Full Descending Stack làm SP giảm dần địa chỉ khi `PUSH`.

**Question 3:** What operation is performed in a single cycle by the instruction `ADD R0, R1, R2, LSL #2` using the ARM Barrel Shifter?  
- A. `R0 = R1 + R2 + 2` | B. `R0 = R1 + (R2 * 4)` | C. `R0 = (R1 + R2) / 4` | D. `R0 = R1 - (R2 * 2)`  
> **Đáp án:** **B** — `LSL #2` dịch trái 2 bit tương đương nhân 4 trước khi cộng vào `R1`.

**Question 4:** Which fixed memory address range in Cortex-M4 contains the System Control Space (SCS) housing SysTick and NVIC registers?  
- A. `0x00000000 – 0x00000FFF` | B. `0x20000000 – 0x2000FFFF` | C. `0x40000000 – 0x4000FFFF` | D. `0xE000E000 – 0xE000EDF0`  
> **Đáp án:** **D** — Vùng SCS cố định tại `0xE000E000 – 0xE000EDF0`.

**Question 5:** Which exceptions remain active and CANNOT be disabled when software sets the `PRIMASK` register to `1`?  
- A. SysTick and PendSV | B. NMI and HardFault | C. All external IRQs | D. SVCall and UsageFault  
> **Đáp án:** **B** — `PRIMASK` không thể chặn NMI và HardFault.
