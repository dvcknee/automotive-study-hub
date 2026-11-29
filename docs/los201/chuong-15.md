# Chương 15: Processes and Threads (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát mô hình Process vs Thread, `fork()`/`exec()` & Copy-on-Write, vòng đời tiến trình, tạo Daemon (`setsid()`), các cơ chế IPC (Pipe — đã chuẩn hóa `fd[0]`, Shared Memory, Sockets, Message Queues), POSIX Threads (`pthreads`, Mutex, Condition Variables), ZeroMQ REQ/REP và lập lịch thời gian thực `SCHED_FIFO` vs `SCHED_RR`.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 15 trình bày hai đơn vị thực thi nền tảng của Linux là **Tiến trình (Process)** và **Luồng (Thread)**, cùng toàn bộ cơ chế giao tiếp liên tiến trình (**IPC**), đồng bộ hóa đa luồng (**pthreads**), truyền thông điệp **ZeroMQ**, và lập lịch thời gian thực của Linux Kernel.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Phân biệt **Process** vs **Thread**, nắm quy trình `fork()`/`exec()`, vòng đời tiến trình và tạo **Daemon** (`setsid()`).
- **CLO 2:** So sánh và áp dụng các phương thức **IPC** (Pipes, Shared Memory, Sockets, Message Queues, Signals, Semaphores).
- **CLO 3:** Lập trình đa luồng **POSIX Threads (`pthreads`)** với **Mutex** và **Condition Variables** chống Data Race / Deadlock.
- **CLO 4:** Triển khai **ZeroMQ (REQ/REP)** và phân tích chính sách lập lịch thời gian thực **`SCHED_FIFO`** vs **`SCHED_RR`**.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Process vs Thread, `fork()`/`exec()` & Daemon

| Tiêu chí | Process (Tiến trình) | Thread (Luồng) |
| :--- | :--- | :--- |
| **Không gian bộ nhớ** | Cô lập riêng biệt (**Isolated sandboxes**) | **Chia sẻ chung** bộ nhớ & file descriptors của tiến trình cha |
| **Giao tiếp** | Phải dùng **IPC** | Truy cập trực tiếp biến toàn cục/heap (cần đồng bộ hóa) |
| **Độ an toàn** | Cao (1 process crash không ảnh hưởng process khác) | Rủi ro hỏng bộ nhớ nếu thiếu Mutex |
| **API tạo mới** | `fork()`, `exec()` | `pthread_create()`, `pthread_join()` |

- **`fork()`:** Tạo tiến trình con bằng kỹ thuật **Copy-on-Write (CoW)**; trả về **`0`** cho tiến trình con và trả về **PID của con** cho tiến trình cha. **`exec()`** thay thế ảnh bộ nhớ hiện tại bằng chương trình mới.
- **Process Lifecycle:** `Created` $\rightarrow$ `Ready` $\rightleftarrows$ `Running` $\rightarrow$ `Waiting (Blocked)` $\rightarrow$ `Terminated`.
- **Tạo Daemon chuẩn (chạy ngầm, không có controlling terminal):**
  ```c
  if (fork() > 0) exit(0); /* Tiến trình cha thoát */
  setsid();                /* Tạo session mới tách khỏi terminal */
  while (1) { sleep(10); }
  ```

### 2.2. Inter-Process Communication (IPC) & POSIX Threads (`pthreads`)
- **Pipes:** Truyền dữ liệu **1 chiều** giữa các tiến trình có quan hệ cha–con (`fd[0]` = đọc, `fd[1]` = ghi):
  ```c
  int fd[2];
  pipe(fd);
  if (fork() == 0) {
      close(fd[0]);
      write(fd[1], "Hello from child", 17);
  } else {
      char buffer[32];
      close(fd[1]);
      read(fd[0], buffer, sizeof(buffer));
  }
  ```
- **Shared Memory:** Nhanh nhất (ánh xạ chung vùng RAM vật lý, bắt buộc kèm cơ chế đồng bộ). **Sockets:** Linh hoạt nội bộ hoặc qua mạng. **Message Queues:** Có cấu trúc đệm và độ ưu tiên.
- **Đồng bộ hóa `pthreads`:**
  - **Mutex (`pthread_mutex_t`):** Khóa miền găng (`pthread_mutex_lock` / `pthread_mutex_unlock`) chống Race Condition.
  - **Condition Variable (`pthread_cond_t`):** Tạm dừng luồng chờ sự kiện (`pthread_cond_wait`) và đánh thức (`pthread_cond_signal`), luôn kết hợp cùng Mutex.

### 2.3. ZeroMQ (REQ/REP) & Chính sách Lập lịch Thời gian thực
- **ZeroMQ:** Thư viện truyền thông điệp bất đồng bộ hiệu năng cao **không cần broker trung gian** (hỗ trợ `inproc`, `ipc`, `tcp`, multicast).
  - Mô hình **`ZMQ_REQ` / `ZMQ_REP`** áp đặt trình tự nghiêm ngặt (**strict pattern**): **`send` $\rightarrow$ `recv` $\rightarrow$ `send` $\rightarrow$ `recv`**.
- **Linux Kernel Scheduler:**
  - **`SCHED_OTHER`:** Phân chia thời gian mặc định (Time-sharing).
  - **`SCHED_FIFO`:** Thời gian thực — chạy liên tục đến khi tự nhường, bị block I/O, hoặc bị tiến trình ưu tiên cao hơn chiếm quyền (**không có time slice**).
  - **`SCHED_RR`:** Thời gian thực — giống FIFO nhưng có **time slice** xoay vòng giữa các tiến trình cùng độ ưu tiên.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Copy-on-Write (CoW)** | Chỉ sao chép trang bộ nhớ khi tiến trình thực sự ghi vào trang đó |
| **Daemon & `setsid()`** | Tiến trình chạy ngầm không có terminal điều khiển / Lệnh tạo session mới |
| **IPC** | Cơ chế giao tiếp giữa các tiến trình có bộ nhớ cô lập (Pipe, SHM, Socket, MQ) |
| **Mutex / Condition Variable** | Khóa tương hỗ bảo vệ miền găng / Biến điều kiện chờ sự kiện |
| **ZeroMQ (`REQ/REP`)** | Thư viện messaging không broker với quy tắc tuần tự `send -> recv` |
| **`SCHED_FIFO` / `SCHED_RR`** | Lập lịch thời gian thực không time slice / có time slice xoay vòng |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm không gian bộ nhớ giữa Process và Thread:** Process chạy cô lập; Thread chia sẻ chung không gian địa chỉ và file descriptors.
2. **Nhầm giá trị trả về của `fork()`:** Trả về **`0`** cho tiến trình con và **PID của con** cho tiến trình cha.
3. **Quên gọi `setsid()` khi tạo Daemon:** Chỉ gọi `fork()` + `exit(0)` chưa tách được tiến trình khỏi controlling terminal.
4. **Gọi `zmq_send()` hai lần liên tiếp trên `ZMQ_REQ`:** Vi phạm strict pattern `send -> recv -> send -> recv` của mô hình REQ/REP.
5. **Nhầm `SCHED_FIFO` có chia time slice:** Chỉ **`SCHED_RR`** dùng time slice để xoay vòng tiến trình cùng ưu tiên; `SCHED_FIFO` chạy đến khi nhường/chặn/bị preempt.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** What value does `fork()` return to the newly created child process upon success?
A. Parent PID
B. `0`
C. `-1`
D. Child PID

> **Đáp án đúng:** **B**
> **Giải thích:** `fork()` trả về `0` trong tiến trình con và trả về PID của tiến trình con trong tiến trình cha.

**Question 2:** Which characteristic distinguishes POSIX Threads (`pthreads`) from Linux Processes?
A. Threads run in completely isolated memory sandboxes
B. Threads share the same address space and file descriptors of their parent process
C. Processes share global variables automatically without IPC
D. Threads cannot use shared memory

> **Đáp án đúng:** **B**
> **Giải thích:** Các thread trong cùng một tiến trình chia sẻ chung không gian bộ nhớ và file descriptors.

**Question 3:** In `pthreads`, which synchronization primitive must be locked before entering a critical section to prevent data races?
A. `pipe`
B. `pthread_mutex_t`
C. `zmq_socket`
D. `setsid()`

> **Đáp án đúng:** **B**
> **Giải thích:** `pthread_mutex_t` cung cấp khóa loại trừ tương hỗ để bảo vệ miền găng.

**Question 4:** What sequence of calls is strictly enforced on a ZeroMQ `ZMQ_REQ` client socket?
A. `send -> send -> recv -> recv`
B. `send -> recv -> send -> recv`
C. `recv -> recv -> send -> send`
D. `bind -> listen -> accept -> close`

> **Đáp án đúng:** **B**
> **Giải thích:** Mô hình REQ/REP bắt buộc luân phiên nghiêm ngặt `send -> recv -> send -> recv`.

**Question 5:** How does `SCHED_FIFO` behave when multiple tasks have the same real-time priority?
A. Rotates tasks using equal time slices
B. A task runs continuously until it yields, blocks, or is preempted by a higher-priority task
C. Lowers task priority after 10 ms
D. Shares CPU equally with `SCHED_OTHER`

> **Đáp án đúng:** **B**
> **Giải thích:** `SCHED_FIFO` không dùng time slice; tiến trình chạy liên tục cho đến khi tự nhường, bị chặn hoặc bị chiếm quyền bởi mức ưu tiên cao hơn.
