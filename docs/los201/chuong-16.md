# Chương 16: Managing Memory (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát kiến trúc Bộ nhớ ảo (MMU, trang 4 KiB), Demand Paging (User Space) vs Non-demand Paged (Kernel Space), `/proc/<PID>/maps` và `mmap()` (đã chuẩn hóa `data[0]`), `zram` thay thế Swap trên Flash, các chỉ số `VSS`/`RSS`/`USS`/`PSS` (`smem`), `Valgrind` vs `AddressSanitizer (-fsanitize=address)`, và `OOM Killer` (`/proc/<PID>/oom_score_adj`).

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 16 đi sâu vào quản lý bộ nhớ trong Embedded Linux: cách MMU ánh xạ bộ nhớ ảo, sự khác biệt giữa User Space và Kernel Space, kỹ thuật `mmap()`, nén RAM bằng **`zram`**, đo dung lượng RAM chính xác bằng **`PSS`/`smem`**, phát hiện rò rỉ bộ nhớ và bảo vệ tiến trình khỏi **OOM Killer**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Hiểu **Virtual Memory**, **MMU (4 KiB pages)**, **Demand Paging** (User Space) vs **Non-demand Paged** (Kernel Space — Slab/`kmalloc`).
- **CLO 2:** Phân tích `/proc/<PID>/maps` và sử dụng **`mmap()`** (`MAP_ANONYMOUS`, `MAP_SHARED`, ánh xạ phần cứng `/dev/fb0`).
- **CLO 3:** Hiểu tác hại của Swap truyền thống lên Flash, ứng dụng **`zram`** và phân biệt **`VSS`, `RSS`, `USS`, `PSS`** qua **`smem`**.
- **CLO 4:** Sử dụng **`Valgrind`** và **`AddressSanitizer (ASan)`**, hiểu **Over-commit** và điều chỉnh **OOM Killer** qua `oom_score_adj`.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Virtual Memory: User Space vs Kernel Space
- **MMU** dịch địa chỉ ảo sang địa chỉ vật lý theo từng trang **`4 KiB`**.

| Tiêu chí | User Space Memory | Kernel Space Memory |
| :--- | :--- | :--- |
| **Cơ chế cấp phát** | **Demand Paging** (cấp phát lười qua **Page Fault**) | **Non-demand Paged** (cấp RAM vật lý ngay lập tức) |
| **Trình cấp phát** | `malloc()`, `mmap()` | `kmalloc()` (**Slab Allocator**), `vmalloc()` |
| **Khả năng bị Paged out** | Có thể bị đẩy ra swap/`zram` | **Không bao giờ** bị dời ra bộ nhớ ngoài |

- **Minor Page Fault** (trang đã có trong RAM, chỉ cần ánh xạ vào bảng trang) vs **Major Page Fault** (phải đọc từ đĩa vào RAM — chậm hơn nhiều).
- Kiểm tra bộ nhớ Kernel: `cat /proc/meminfo | grep -E "Slab|KernelStack|PageTables"`.

### 2.2. `/proc/<PID>/maps`, `mmap()` & `zram`
- `cat /proc/<PID>/maps`: Xem toàn bộ vùng địa chỉ ảo (`[heap]`, `[stack]`, thư viện chia sẻ, quyền `rwxp/s`).
- **`mmap()`:** Ánh xạ tệp, bộ nhớ ẩn danh (`MAP_ANONYMOUS`), bộ nhớ chia sẻ (`MAP_SHARED`), hoặc thiết bị phần cứng (`/dev/fb0`):
  ```c
  int fd = open("data.txt", O_RDONLY);
  char *data = mmap(NULL, 4096, PROT_READ, MAP_PRIVATE, fd, 0);
  if (data != MAP_FAILED) {
      printf("First char: %c\n", data[0]);
      munmap(data, 4096);
  }
  close(fd);
  ```
- **Swapping vs `zram`:** Tránh hoàn toàn Swap trên Flash/SD vì ghi liên tục làm **hao mòn và hỏng Flash**. Giải pháp chuẩn nhúng là **`zram`** — tạo block device nén trực tiếp trên RAM (tỷ lệ nén `~2x`, đánh đổi một ít CPU).

### 2.3. Đo lường RAM (`VSS`, `RSS`, `USS`, `PSS`) & Công cụ Phát hiện Leak
- **Lệnh `free`:** `Available ≈ Free + Buffers + Cache`. Xóa cache thủ công: `sync; echo 3 > /proc/sys/vm/drop_caches`.

| Chỉ số | Tên đầy đủ | Bản chất & Độ chính xác |
| :--- | :--- | :--- |
| **`VSS`** | Virtual Set Size | Tổng bộ nhớ ảo đăng ký — không phản ánh RAM vật lý |
| **`RSS`** | Resident Set Size | Tổng RAM vật lý gồm cả thư viện chia sẻ — **đánh giá quá mức (overestimates)** |
| **`USS`** | Unique Set Size | RAM vật lý riêng tư tuyệt đối của tiến trình |
| **`PSS`** | Proportional Set Size | RAM riêng + `(Shared RAM / số tiến trình)` — **chính xác nhất** (xem bằng `smem -k -t`) |

- **Phát hiện rò rỉ bộ nhớ:**
  - **`mtrace`:** Của `glibc`, phải sửa mã nguồn C.
  - **`Valgrind (memcheck)`:** Không cần biên dịch lại, chạy trong sandbox nhưng **rất chậm**.
  - **`AddressSanitizer (ASan)`:** Tích hợp GCC/Clang qua cờ **`-fsanitize=address -g`**, dùng shadow memory, **rất nhanh**, báo chính xác file/dòng lỗi (heap/stack overflow, use-after-free, double free, leak).
- **Over-commit & OOM Killer:** Cấu hình qua `/proc/sys/vm/overcommit_memory`. Khi cạn RAM vật lý, **OOM Killer** tiêu diệt tiến trình theo *badness score*; bảo vệ daemon quan trọng bằng cách chỉnh **`/proc/<PID>/oom_score_adj`** (giá trị âm đến `-1000`).

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Demand Paging** | Cấp phát lười ở User Space — chỉ cấp RAM vật lý khi xảy ra Page Fault |
| **Slab Allocator (`kmalloc`)** | Trình cấp phát bộ nhớ vật lý ngay lập tức của Linux Kernel |
| **`zram`** | Thiết bị khối nén ngay trong RAM thay thế Swap trên Flash nhúng |
| **`PSS` & `smem`** | Chỉ số bộ nhớ theo tỷ lệ chính xác nhất & công cụ đo `USS`/`PSS` |
| **AddressSanitizer (ASan)** | Công cụ phát hiện lỗi bộ nhớ tốc độ cao dùng cờ `-fsanitize=address` |
| **OOM Killer & `oom_score_adj`** | Cơ chế tiêu diệt tiến trình khi cạn RAM & tệp điều chỉnh độ ưu tiên bảo vệ |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Dùng `RSS` tính ngân sách RAM thực:** `RSS` đếm lặp thư viện dùng chung; phải dùng **`PSS`** qua `smem`.
2. **Nghĩ Kernel Space cũng dùng Demand Paging:** Bộ nhớ Kernel được cấp phát vật lý **ngay lập tức** và **không bao giờ bị paged out**.
3. **Bật Swap trên SD card / eMMC:** Làm mòn Flash cực nhanh; thiết bị nhúng dùng **`zram`**.
4. **Nghĩ ASan không cần biên dịch lại như Valgrind:** ASan **bắt buộc** biên dịch lại với `-fsanitize=address`.
5. **Tưởng `malloc(100 MB)` lập tức trừ 100 MB RAM vật lý:** Do Demand Paging, `malloc()` chỉ cấp địa chỉ ảo; RAM vật lý chỉ cấp khi tiến trình truy xuất vào các trang đó.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** How does kernel-space memory allocation differ from user-space memory allocation in Linux?
A. Kernel memory uses demand paging via page faults
B. Kernel memory is not demand-paged; it allocates physical RAM immediately and is never paged out
C. Kernel memory is stored inside `/proc/<PID>/maps`
D. Kernel memory uses `zram` by default for `kmalloc`

> **Đáp án đúng:** **B**
> **Giải thích:** Bộ nhớ Kernel không dùng Demand Paging, cấp RAM vật lý trực tiếp và không bao giờ bị đẩy ra đĩa.

**Question 2:** Which metric provides the most accurate estimation of an application's actual RAM footprint when multiple processes share libraries?
A. `VSS`
B. `RSS`
C. `PSS` (Proportional Set Size)
D. Total Heap Size

> **Đáp án đúng:** **C**
> **Giải thích:** `PSS` cộng RAM riêng (`USS`) với phần RAM thư viện dùng chung được chia đều theo số tiến trình.

**Question 3:** Why is traditional swapping to Flash avoided in embedded Linux, and what is used instead?
A. Causes kernel panic; `mtrace` is used
B. Rapidly wears out Flash due to constant writes; `zram` compressed RAM is used instead
C. Disables MMU; `mmap` is used
D. Triggers OOM killer immediately; `valgrind` is used

> **Đáp án đúng:** **B**
> **Giải thích:** Ghi swap liên tục làm hỏng Flash; `zram` nén trang ngay trong RAM giúp tăng dung lượng hiệu dụng mà không ghi Flash.

**Question 4:** Which GCC flag enables **AddressSanitizer (ASan)**?
A. `-fsanitize=valgrind`
B. `-fsanitize=address`
C. `-fmemcheck=enable`
D. `-fomit-frame-pointer`

> **Đáp án đúng:** **B**
> **Giải thích:** Biên dịch với `gcc -fsanitize=address -g` kích hoạt ASan phát hiện nhanh overflow, use-after-free và memory leak.

**Question 5:** How can an engineer protect a critical daemon from being terminated by the Linux OOM Killer?
A. Run `echo 3 > /proc/sys/vm/drop_caches`
B. Enable `MAP_ANONYMOUS` in `mmap()`
C. Adjust its badness score via `/proc/<PID>/oom_score_adj`
D. Compile with `-fsanitize=address`

> **Đáp án đúng:** **C**
> **Giải thích:** Điều chỉnh `/proc/<PID>/oom_score_adj` giúp giảm điểm badness để bảo vệ tiến trình quan trọng khỏi OOM Killer.
