# Chương 12: Real-Time Operating System (`RTOS`) & Task Scheduling (`EBS311`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ kiến trúc 4 khối RTOS Kernel, so sánh Super-Loop vs RTOS, 5 sơ đồ quản lý Heap (`heap_1`–`heap_5`), vòng đời 4 trạng thái Task (`READY`, `RUNNING`, `BLOCKED`, `SUSPENDED`), 3 thuật toán lập lịch FreeRTOS (`Round-Robin`, `Preemptive`, `Cooperative`), Priority Inversion & Priority Inheritance, và mã nguồn FreeRTOS trên S32K144.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 12 cung cấp nền tảng cốt lõi về **Hệ điều hành thời gian thực (RTOS)**, cơ chế đa nhiệm (**Multitasking**) trên vi điều khiển đơn lõi, các thuật toán lập lịch (**Task Scheduling**), đồng bộ hóa giữa các tác vụ (**Queue**, **Semaphore**, **Mutex**) và lập trình **FreeRTOS** trên NXP S32K144.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Hiểu mục tiêu cốt lõi của RTOS là **tính xác định về thời gian (deterministic behavior)** và so sánh mô hình **Super-Loop (Bare-metal)** vs **RTOS-Based**.
- **CLO 2:** Phân tích 4 khối kiến trúc RTOS Kernel và 5 cơ chế quản lý bộ nhớ động (`heap_1` đến `heap_5`) trong FreeRTOS.
- **CLO 3:** Nắm vững vòng đời 4 trạng thái Task (`READY`, `RUNNING`, `BLOCKED`, `SUSPENDED`), cấu trúc **TCB**, và cơ chế **Context Switching**.
- **CLO 4:** Phân biệt 3 thuật toán lập lịch (**Round-Robin**, **Preemptive**, **Cooperative**), xử lý **Priority Inversion** bằng **Priority Inheritance (Mutex)**, và sử dụng các API cơ bản của FreeRTOS (`xTaskCreate`, `vTaskStartScheduler`, `vTaskDelay`, `taskYIELD`).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Tổng quan RTOS & So sánh Super-Loop vs RTOS
- **Mục tiêu cốt lõi:** RTOS **không** nhằm làm CPU chạy "nhanh hơn", mà bảo đảm **tính xác định về thời gian (deterministic behavior)** — mọi tác vụ quan trọng luôn hoàn thành đúng hạn định (**deadline**).

| Tiêu chí | Super-Loop (Bare-metal `while(1)`) | Hệ thống RTOS (FreeRTOS) |
| :--- | :--- | :--- |
| **Cấu trúc** | Một vòng lặp `while(1)` tuần tự + ISR | Nhiều **Task** chạy độc lập, có Stack & TCB riêng |
| **Tính định thời** | Khó dự đoán, dễ trễ deadline khi tác vụ dài | **Deterministic**, đáp ứng trong giới hạn thời gian |
| **Khả năng mở rộng** | Khó mở rộng khi thêm nhiều tính năng | Dễ thêm/bớt Task theo module |
| **Hiệu suất CPU** | Lãng phí CPU trong vòng lặp delay chặn | Tự chuyển CPU sang Task khác khi Task đang `BLOCKED` |
| **Ứng dụng** | Điều khiển đơn giản, chớp tắt LED | ECU Ô tô (Airbag, ABS, AEB), IoT, Robot |

### 2.2. Kiến trúc 4 khối RTOS Kernel & 5 Sơ đồ Heap trong FreeRTOS
1. **Kernel:** Quản lý Task, lập lịch, ngắt, thời gian và tài nguyên.
2. **Tasks / Threads:** Các đơn vị thực thi độc lập có **Stack**, **Program Counter (PC)** và **TCB (Task Control Block)** riêng.
3. **Inter-Task Communication & Synchronization:** `Queue`, `Binary/Counting Semaphore`, `Mutex` (có Priority Inheritance), `Event Groups`, `Stream/Message Buffers`.
4. **Memory & Timer Management:** Quản lý Heap, `SysTick`, Software Timers, Tickless Idle.

- **5 sơ đồ quản lý Heap (`heap_1`..`heap_5`) trong FreeRTOS:**
  - `heap_1`: Chỉ cấp phát, **không giải phóng** (`free`) — đơn giản, an toàn cho hệ thống tạo Task cố định lúc khởi động.
  - `heap_2`: Cho phép giải phóng nhưng **không gộp** các khối trống liền kề (dễ phân mảnh).
  - `heap_3`: Bọc lại `malloc()`/`free()` chuẩn C (kèm bảo vệ thread-safe).
  - `heap_4`: **Tự động gộp (coalesce)** các khối trống liền kề để **chống phân mảnh bộ nhớ** (phổ biến nhất).
  - `heap_5`: Mở rộng của `heap_4`, cho phép trải Heap trên **nhiều vùng RAM không liên tục**.

- **So sánh nhanh:** **FreeRTOS** (giấy phép **MIT** miễn phí, RAM footprint nhỏ `~2–10 KB`, cộng đồng rất mạnh) vs **ThreadX / Azure RTOS** (`~5–20 KB`) và **µC/OS-III** (`~6–24 KB`, thương mại).

### 2.3. Vòng đời 4 trạng thái Task & Context Switching
```text
           Scheduler Selects
START ─► [ READY ] ──────────────► [ RUNNING ]
            ▲   │                      │
  Event /   │   │  vTaskDelay() /      │
  Delay OK  │   └─ Wait Resource ──┐   │
            │                      ▼   ▼
            └───────────────── [ BLOCKED ]
                                   │ vTaskSuspend()
                                   ▼
                              [ SUSPENDED ] ──► vTaskResume() -> READY
```
- **Context Switching:** Khi chuyển Task, Scheduler lưu toàn bộ thanh ghi CPU của Task cũ vào Stack riêng, cập nhật **TCB**, khôi phục thanh ghi từ Stack của Task mới và nạp PC mới.

### 2.4. Ba Thuật toán Lập lịch FreeRTOS & Priority Inversion

| Đặc tính | Round-Robin | Preemptive | Cooperative |
| :--- | :--- | :--- | :--- |
| **Cơ chế phân phối** | Chia đều **Time Slice** (qua `SysTick`) cho các Task **cùng ưu tiên** | Task ưu tiên **cao hơn** chiếm quyền CPU ngay lập tức | Task tự nguyện nhường CPU (`configUSE_PREEMPTION = 0`, `taskYIELD()`) |
| **Phản ứng tác vụ khẩn** | Trung bình | **Tức thì (Immediate)** | Bị trễ (Delayed) |
| **Khả năng Real-Time** | Hạn chế | **Xuất sắc** (Chuẩn Automotive) | Kém |

- **Priority Inversion (Đảo ngược độ ưu tiên):** `Task Low` đang giữ Mutex $\rightarrow$ `Task High` cần Mutex nên bị `BLOCKED` $\rightarrow$ `Task Medium` chiếm quyền CPU của `Task Low` $\rightarrow$ `Task High` bị trì hoãn gián tiếp bởi `Task Medium`.
- **Priority Inheritance (Kế thừa độ ưu tiên — tích hợp sẵn trong Mutex):** FreeRTOS tạm thời nâng độ ưu tiên của `Task Low` lên bằng `Task High` để `Task Medium` không thể chiếm quyền; khi `Task Low` trả Mutex, ưu tiên lập tức trở về mức cũ.

### 2.5. Ví dụ FreeRTOS đa nhiệm trên S32K144
```c
#include "FreeRTOS.h"
#include "task.h"
#include "S32K144.h"

static void Task1_LED(void *pvParameters) {
    (void)pvParameters;
    for (;;) {
        PTD->PTOR = (1U << 0);            /* Toggle BLUE LED (PTD0) */
        vTaskDelay(pdMS_TO_TICKS(1000));  /* BLOCKED 1000 ms */
    }
}

static void Task2_Sensor(void *pvParameters) {
    (void)pvParameters;
    for (;;) {
        /* Đọc ADC & kiểm tra ngưỡng an toàn */
        vTaskDelay(pdMS_TO_TICKS(100));   /* BLOCKED 100 ms */
    }
}

int main(void) {
    BOARD_InitBootPins();
    BOARD_InitBootClocks();

    xTaskCreate(Task1_LED,    "LED_Task",    configMINIMAL_STACK_SIZE + 64, NULL, 1, NULL);
    xTaskCreate(Task2_Sensor, "Sensor_Task", configMINIMAL_STACK_SIZE + 64, NULL, 3, NULL);

    vTaskStartScheduler();
    for (;;) { __asm("NOP"); } /* Chỉ chạy tới đây nếu thiếu Heap RAM */
}
```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Deterministic Behavior** | Tính xác định về thời gian — bảo đảm tác vụ luôn hoàn thành đúng deadline |
| **TCB (Task Control Block)** | Cấu trúc dữ liệu Kernel lưu trạng thái, độ ưu tiên và con trỏ Stack của mỗi Task |
| **Context Switching** | Quá trình lưu ngữ cảnh thanh ghi của Task cũ và nạp ngữ cảnh Task mới |
| **Time Slice (Quantum)** | Lát cắt thời gian chia đều cho các Task cùng ưu tiên trong Round-Robin |
| **Preemptive Scheduling** | Lập lịch tranh chiếm — Task ưu tiên cao ngắt ngay Task ưu tiên thấp |
| **Cooperative Scheduling** | Lập lịch hợp tác — Task tự nhường CPU bằng `taskYIELD()` hoặc `vTaskDelay()` |
| **Priority Inversion** | Hiện tượng Task ưu tiên cao bị chặn gián tiếp bởi Task ưu tiên trung bình |
| **Priority Inheritance** | Cơ chế Mutex tạm nâng ưu tiên Task giữ khóa lên bằng Task cao đang chờ |
| **`heap_4`** | Sơ đồ quản lý Heap FreeRTOS tự gộp khối trống liền kề chống phân mảnh |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Ngộ nhận mục tiêu của RTOS là "chạy nhanh hơn Bare-metal":** RTOS có thêm chi phí Context Switching; giá trị cốt lõi của RTOS là **tính xác định (determinism)** và quản lý đa nhiệm sạch sẽ.
2. **Nhầm quy ước độ ưu tiên giữa FreeRTOS và ARM NVIC:**
   - Trong **ARM NVIC:** Số **nhỏ hơn** = ưu tiên **cao hơn** (`0` cao nhất).
   - Trong **FreeRTOS Task:** Số **lớn hơn** = ưu tiên **cao hơn** (Priority `3` chiếm quyền Priority `1`).
3. **Dùng Binary Semaphore thay Mutex để bảo vệ tài nguyên chung:** Binary Semaphore **không** có Priority Inheritance, nên không ngăn được Priority Inversion — bắt buộc dùng **Mutex** cho mutual exclusion.
4. **Nhầm trạng thái `BLOCKED` với `SUSPENDED`:** Task `BLOCKED` tự quay lại `READY` khi hết `vTaskDelay()` hoặc nhận được Event/Queue; Task `SUSPENDED` đứng yên vô thời hạn cho tới khi có lệnh gọi `vTaskResume()`.
5. **Dùng vòng lặp `for` bận thay cho `vTaskDelay()` trong Task:** Delay bận giữ Task ở trạng thái `RUNNING` và làm chết đói (starvation) các Task ưu tiên thấp hơn; phải dùng `vTaskDelay(pdMS_TO_TICKS(ms))` để đưa Task sang `BLOCKED`.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `EBS311`

**Question 1:** What is the primary design goal of a Real-Time Operating System (RTOS) in automotive embedded systems?
A. To maximize raw CPU clock frequency above hardware limits
B. To guarantee deterministic timing behavior so critical tasks meet their deadlines predictably
C. To replace all hardware interrupts with software polling loops
D. To eliminate the need for SRAM stack memory

> **Đáp án đúng:** **B**
> **Giải thích:** Mục tiêu cốt lõi của RTOS là tính xác định về thời gian (deterministic behavior), bảo đảm các tác vụ thời gian thực luôn hoàn thành đúng deadline.

**Question 2:** When a currently executing FreeRTOS task calls `vTaskDelay(pdMS_TO_TICKS(100))`, which task state transition occurs immediately?
A. `READY` $\rightarrow$ `SUSPENDED`
B. `RUNNING` $\rightarrow$ `BLOCKED`
C. `BLOCKED` $\rightarrow$ `READY`
D. `RUNNING` $\rightarrow$ `SUSPENDED`

> **Đáp án đúng:** **B**
> **Giải thích:** Gọi `vTaskDelay()` chuyển Task đang chạy (`RUNNING`) sang trạng thái chờ (`BLOCKED`) để Scheduler nhường CPU cho Task khác; khi hết 100 ms nó sẽ tự chuyển về `READY`.

**Question 3:** Which FreeRTOS heap management scheme automatically coalesces (merges) adjacent free memory blocks to minimize heap fragmentation?
A. `heap_1`
B. `heap_2`
C. `heap_3`
D. `heap_4`

> **Đáp án đúng:** **D**
> **Giải thích:** `heap_4` kết hợp các khối bộ nhớ trống liền kề để chống phân mảnh bộ nhớ; trong khi `heap_1` không hỗ trợ `free()` và `heap_2` không gộp khối trống.

**Question 4:** How does a FreeRTOS Mutex prevent unbounded **Priority Inversion** when a high-priority task blocks waiting for a resource held by a low-priority task?
A. By deleting the medium-priority task permanently
B. By using Priority Inheritance to temporarily elevate the low-priority task's priority to match the waiting high-priority task
C. By switching the entire kernel to Cooperative Scheduling (`configUSE_PREEMPTION = 0`)
D. By disabling the SysTick timer interrupt

> **Đáp án đúng:** **B**
> **Giải thích:** Cơ chế Priority Inheritance trong Mutex tạm nâng độ ưu tiên của Task Low lên bằng Task High để Task Medium không thể chiếm quyền, giúp giải phóng Mutex nhanh nhất.

**Question 5:** Which FreeRTOS scheduling mode requires tasks to voluntarily yield the CPU by calling `taskYIELD()` or a blocking API, and is enabled by setting `configUSE_PREEMPTION = 0`?
A. Preemptive Scheduling
B. Round-Robin Scheduling
C. Cooperative Scheduling
D. Earliest Deadline First (EDF)

> **Đáp án đúng:** **C**
> **Giải thích:** Khi `configUSE_PREEMPTION = 0`, FreeRTOS chạy chế độ Cooperative Scheduling — các Task tự nguyện nhường CPU qua `taskYIELD()` hoặc các hàm blocking như `vTaskDelay()`.
