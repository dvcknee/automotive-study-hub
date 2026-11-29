# Chương 19: Linux and Real-Time Systems (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát phân loại Hard/Soft/Firm Real-Time, Real-Time vs Fast System, CFS (`vruntime`, Red-Black Tree $O(\log n)$) vs `SCHED_FIFO`/`SCHED_RR` (`chrt`), công thức 4 thành phần Kernel Latency, 4 mô hình Preemption, kiến trúc `PREEMPT_RT` (Preemptible Spinlocks $\rightarrow$ Mutexes + Threaded IRQs), `Ftrace` (`/sys/kernel/debug/tracing`) và `cyclictest`.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 19 khép lại môn `LOS201` với chủ đề **Linux thời gian thực (Real-Time Linux)**: tính khả dự (**Determinism**), phân tích độ trễ Kernel, các chính sách lập lịch RT, bản vá **`PREEMPT_RT`** và công cụ đo kiểm độ trễ thực tế (**`Ftrace`**, **`cyclictest`**).

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân biệt **Real-Time System** (Timing Guarantee / Determinism) vs **Fast System** (Speed / Throughput) và 3 loại **Hard / Soft / Firm Real-Time**.
- **CLO 2:** So sánh **CFS (`SCHED_OTHER`)** (`vruntime`, Red-Black Tree $O(\log n)$) với **`SCHED_FIFO`** / **`SCHED_RR`** (`chrt`, `nice`, `sched_setscheduler()`).
- **CLO 3:** Phân tích 4 thành phần **Kernel Latency** và 4 mô hình **Kernel Preemption** (`NONE`, `VOLUNTARY`, `PREEMPT`, `PREEMPT_RT`).
- **CLO 4:** Hiểu 2 chuyển đổi cốt lõi của **`PREEMPT_RT`**: Spinlocks $\rightarrow$ Preemptible Mutexes (Priority Inheritance) và **Threaded IRQs**.
- **CLO 5:** Vận hành **`Ftrace`** (`/sys/kernel/debug/tracing`) và **`cyclictest`** (`rt-tests`).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Real-Time vs Fast System & Phân loại Hard / Soft / Firm
- **Real-Time System:** Đúng cả về logic lẫn **thời điểm hoàn thành (Deadline / Determinism)**; **Fast System** chỉ tối ưu tốc độ trung bình/lưu lượng.
- **Hard Real-Time:** Trễ 1 deadline duy nhất $\rightarrow$ thảm họa (Airbag, ABS, điều khiển tên lửa).
- **Soft Real-Time:** Trễ deadline làm giảm chất lượng nhưng không hỏng hệ thống (video streaming, game).
- **Firm Real-Time:** Kết quả trễ deadline trở nên vô giá trị nhưng hệ thống vẫn tiếp tục vận hành (GPS định vị).

### 2.2. Linux Schedulers (`SCHED_OTHER` vs `SCHED_FIFO` vs `SCHED_RR`)

| Chính sách | Phân loại | Cơ chế & Độ phức tạp | Time Slicing |
| :--- | :--- | :--- | :--- |
| **`SCHED_OTHER`** | Normal | **CFS**: chọn tiến trình có `vruntime` nhỏ nhất trong **Red-Black Tree** — **$O(\log n)$** | Có (`nice -n`) |
| **`SCHED_FIFO`** | Real-Time | Chạy liên tục tới khi nhường, bị block I/O hoặc bị RT ưu tiên cao hơn chiếm quyền | **Không** |
| **`SCHED_RR`** | Real-Time | Giống FIFO nhưng xoay vòng bằng lát cắt thời gian giữa các task cùng ưu tiên | **Có** |

```bash
chrt -f -p 80 1234    # Chuyển PID 1234 sang SCHED_FIFO priority 80
chrt -r -p 50 1234    # Chuyển PID 1234 sang SCHED_RR priority 50
nice -n -10 ./myapp   # Tăng ưu tiên cho tác vụ CFS
```

### 2.3. Kernel Latency, Preemption Models & Bản vá `PREEMPT_RT`
$$\text{Kernel Latency} = \text{Interrupt Latency} + \text{Handler Duration} + \text{Scheduler Latency} + \text{Scheduler Duration}$$

- **4 Mô hình Preemption:** `CONFIG_PREEMPT_NONE` (Server — throughput tối đa) $\rightarrow$ `CONFIG_PREEMPT_VOLUNTARY` (Desktop) $\rightarrow$ `CONFIG_PREEMPT` (Embedded low-latency) $\rightarrow$ **`CONFIG_PREEMPT_RT`** (Hard Real-Time).
- **2 Thay đổi kiến trúc cốt lõi của `PREEMPT_RT`:**
  1. **Preemptible Spinlocks $\rightarrow$ Mutexes:** Chuyển spinlock truyền thống thành mutex có thể bị chiếm quyền kèm **Priority Inheritance** chống Priority Inversion.
  2. **Threaded IRQs:** Chuyển trình xử lý ngắt phần cứng thành các luồng nhân (kernel threads) có độ ưu tiên lập lịch được.

### 2.4. Công cụ Theo vết `Ftrace` & Đo độ trễ `cyclictest`
```bash
# Ftrace qua debugfs (/sys/kernel/debug/tracing):
echo function > /sys/kernel/debug/tracing/current_tracer
echo 1        > /sys/kernel/debug/tracing/tracing_on
cat /sys/kernel/debug/tracing/trace

# Đo wakeup latency bằng cyclictest (bộ rt-tests):
cyclictest -p 80 -t1 -n -i 1000
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Hard / Soft / Firm Real-Time** | Phân loại hệ thống thời gian thực theo mức độ hậu quả khi trễ deadline |
| **CFS & `vruntime`** | Bộ lập lịch công bằng dùng thời gian chạy ảo trên cây Red-Black ($O(\log n)$) |
| **Kernel Latency** | Tổng trễ từ khi có ngắt phần cứng đến lúc task RT thực thi trên CPU |
| **`PREEMPT_RT`** | Bản vá biến spinlock thành preemptible mutex và chuyển IRQ thành thread |
| **Threaded IRQ** | Chuyển trình xử lý ngắt phần cứng thành kernel thread lập lịch được |
| **`Ftrace` & `cyclictest`** | Bộ theo vết nội nhân (`/sys/kernel/debug/tracing`) & công cụ đo wakeup latency |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Đồng nhất "Real-Time" với "Fast":** Hệ thống cực nhanh nhưng thỉnh thoảng giật/trễ deadline vẫn **không phải** Real-Time.
2. **Nhầm `SCHED_FIFO` có time slicing:** Chỉ **`SCHED_RR`** dùng time slice; `SCHED_FIFO` chạy liên tục không chia lát cắt thời gian.
3. **Nhầm độ phức tạp chọn task của CFS là $O(1)$ hoặc $O(n)$:** CFS dùng **Red-Black Tree** theo `vruntime` $\implies$ **$O(\log n)$**.
4. **Nhầm đường dẫn debugfs của `Ftrace`:** Đường dẫn chuẩn là **`/sys/kernel/debug/tracing/`** (không phải `/proc/sys/...`).

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** What is the primary distinction between a Real-Time System and a Fast System?
A. Real-Time prioritizes average throughput, Fast prioritizes deadlines
B. Real-Time guarantees meeting strict timing deadlines (determinism), whereas Fast focuses on execution speed
C. Real-Time uses `SCHED_OTHER`, Fast uses `PREEMPT_RT`
D. Real-Time eliminates hardware interrupts

> **Đáp án đúng:** **B**
> **Giải thích:** Real-Time cam kết đáp ứng Deadline có tính khả dự, còn Fast System tối ưu tốc độ trung bình.

**Question 2:** Which data structure and metric does the Linux CFS scheduler use to select the next process?
A. Static priority array with $O(1)$ lookup
B. Red-Black Tree sorted by `vruntime` with $O(\log n)$ selection time
C. FIFO linked list with $O(n)$ lookup
D. Hash table with $O(1)$ lookup

> **Đáp án đúng:** **B**
> **Giải thích:** CFS dùng Red-Black Tree sắp xếp theo `vruntime`, chọn tiến trình có `vruntime` nhỏ nhất trong $O(\log n)$.

**Question 3:** How does `PREEMPT_RT` modify traditional kernel spinlocks to minimize scheduling latency?
A. Disables all spinlocks permanently
B. Converts spinlocks into preemptible mutexes with priority inheritance
C. Moves spinlocks to user space
D. Replaces spinlocks with non-preemptible ISRs

> **Đáp án đúng:** **B**
> **Giải thích:** `PREEMPT_RT` biến spinlock thành preemptible mutex có Priority Inheritance và biến IRQ thành Threaded IRQs.

**Question 4:** Which real-time policy runs tasks strictly by priority **without** time slicing among equal-priority tasks?
A. `SCHED_OTHER`
B. `SCHED_FIFO`
C. `SCHED_RR`
D. `SCHED_BATCH`

> **Đáp án đúng:** **B**
> **Giải thích:** `SCHED_FIFO` không chia time slice; task chạy liên tục cho đến khi tự nhường, bị block hoặc bị preempt.

**Question 5:** Which tool from `rt-tests` is the industry standard for measuring real-time wakeup latency in Linux?
A. `strace`
B. `perf`
C. `cyclictest`
D. `gdbserver`

> **Đáp án đúng:** **C**
> **Giải thích:** `cyclictest` đo chính xác độ trễ đánh thức (wakeup latency) và độ trễ lập lịch của nhân `PREEMPT_RT`.
