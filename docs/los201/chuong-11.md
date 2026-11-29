# Chương 11: BusyBox & Runit (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ triết lý Multicall Binary (`argv[0]`), quy trình biên dịch chéo (`ARCH`, `CROSS_COMPILE`, `CONFIG_PREFIX`), Static vs Dynamic Build, `BusyBox init` (`/etc/inittab`, `/etc/init.d/rcS`), và hệ thống giám sát dịch vụ `runit` (`runsvdir`, `runsv`, `svlogd`, `sv`).

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

**BusyBox** được mệnh danh là *"Con dao Thụy Sĩ của Embedded Linux"* (*The Swiss Army Knife of Embedded Linux*). Chương 11 trình bày triết lý thiết kế **Multicall Binary**, quy trình biên dịch chéo và cài đặt vào RootFS, cơ chế khởi động tối giản **`BusyBox init`** (PID 1), và hệ thống giám sát dịch vụ siêu nhẹ **`runit`**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Hiểu khái niệm **Multicall Binary** của BusyBox và so sánh với bộ công cụ **GNU Coreutils**.
- **CLO 2:** Làm chủ quy trình biên dịch chéo (`make menuconfig` $\rightarrow$ `make ARCH=... CROSS_COMPILE=...` $\rightarrow$ `make CONFIG_PREFIX=... install`) và phân biệt **Static Build** vs **Dynamic Build**.
- **CLO 3:** Phân tích cơ chế **BusyBox `init`** (PID 1), cú pháp `/etc/inittab` (`<id>:<runlevels>:<action>:<process>`) và kịch bản khởi tạo `/etc/init.d/rcS`.
- **CLO 4:** Nắm vững kiến trúc **`runit`** (`runsvdir`, `runsv`, `./run` foreground, `svlogd`, quản lý phụ thuộc thủ công, điều khiển qua `sv`).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Triết lý Multicall Binary & So sánh với GNU Coreutils
- **Multicall Binary:** Gom hơn **300+ tiện ích UNIX** (`ls`, `cp`, `sh`, `mount`, `grep`, `ifconfig`...) vào duy nhất một tệp nhị phân `/bin/busybox` (`~1 MB`).
- Các lệnh thực thi thực chất là **symbolic links** trỏ tới `/bin/busybox`. Khi gọi `/bin/ls`, BusyBox đọc tên lệnh trong **`argv[0]`** để chạy đúng applet tương ứng $\rightarrow$ giảm trùng lặp mã, tiết kiệm Flash và tối ưu chia sẻ trang RAM.

| Tiêu chí | BusyBox | GNU Coreutils + Tools |
| :--- | :--- | :--- |
| **Dung lượng** | `~1 MB` (1 tệp binary duy nhất) | Hàng trăm MB (nhiều binary riêng lẻ) |
| **Phụ thuộc thư viện** | Tối thiểu (hỗ trợ Static Build) | Nhiều thư viện dùng chung (`.so`) |
| **Môi trường phù hợp** | Hệ thống nhúng (Embedded Linux) | Desktop / Server |

### 2.2. Biên dịch chéo & Cài đặt BusyBox
- **Static Build (`CONFIG_STATIC=y`):** Đóng gói sẵn `glibc`/`musl` vào binary, không cần file `.so` trong `/lib` (lý tưởng cho `initramfs` tối giản).
- **Dynamic Build:** Phụ thuộc thư viện `.so` trong `/lib`; tệp binary nhỏ hơn nhưng yêu cầu đầy đủ runtime libs.
```bash
# 1. Cấu hình chọn applets & static/dynamic
make menuconfig

# 2. Biên dịch chéo (ví dụ ARM 32-bit armhf / ARM64 / RISC-V)
make ARCH=arm   CROSS_COMPILE=arm-linux-gnueabihf- -j$(nproc)
make ARCH=arm64 CROSS_COMPILE=aarch64-linux-gnu-   -j$(nproc)

# 3. Cài đặt vào RootFS mục tiêu (BẮT BUỘC dùng CONFIG_PREFIX!)
make CONFIG_PREFIX=/path/to/rootfs install
```

### 2.3. BusyBox `init` (`/etc/inittab` & `/etc/init.d/rcS`)
- **Cú pháp `/etc/inittab`:** `<id>:<runlevels>:<action>:<process>` *(trường `runlevels` bị BusyBox bỏ qua, giữ để tương thích SysV)*.
  ```text
  ::sysinit:/etc/init.d/rcS
  ::askfirst:/bin/sh
  ::respawn:/sbin/getty -L ttyS0 115200 vt100
  ::ctrlaltdel:/sbin/reboot
  ```
- **Kịch bản `/etc/init.d/rcS`:** Mount các Pseudo FS bắt buộc từ giai đoạn boot sớm:
  ```sh
  #!/bin/sh
  mount -t proc none /proc
  mount -t sysfs none /sys
  mount -t devtmpfs devtmpfs /dev
  mount -t tmpfs tmpfs /tmp
  exec /bin/sh
  ```

### 2.4. Hệ thống Giám sát Dịch vụ `runit`
- **`runsvdir` (Service Manager):** Liên tục quét thư mục dịch vụ (`/etc/service` hoặc `/etc/sv`) và sinh/hủy các tiến trình **`runsv`** tương ứng.
- **`runsv` (Service Supervisor):** Giám sát trực tiếp tiến trình `./run` của từng dịch vụ và **tự động khởi động lại (Auto-restart)** nếu tiến trình bị crash.
- **Yêu cầu sống còn của `./run`:** Dịch vụ **BẮT BUỘC chạy ở chế độ Foreground** bằng `exec` (ví dụ `exec /usr/sbin/sshd -D`). Nếu tự fork chạy background daemon, `runsv` tưởng tiến trình đã chết và liên tục restart (gây fork loop).
- **Quản lý phụ thuộc & Ghi log (`svlogd`):**
  - `runit` **không có đồ thị phụ thuộc tự động** $\rightarrow$ phải viết kiểm tra thủ công trong script bằng `sv check` / `sv start`.
  - `log/run` chạy `exec svlogd -tt /var/log/<svc>` hỗ trợ **tự động xoay vòng log (log rotation)** tránh tràn Flash.
- **Điều khiển dịch vụ bằng lệnh `sv`** (gửi ký tự điều khiển qua FIFO `supervise/control`: `u`=up, `d`=down, `t`=SIGTERM):
  ```bash
  sv up      /etc/sv/sshd
  sv down    /etc/sv/sshd
  sv status  /etc/sv/sshd
  sv restart /etc/sv/sshd
  ```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Multicall Binary** | Một tệp thực thi duy nhất thay đổi hành vi theo tên lệnh gọi qua `argv[0]` |
| **Applet** | Tiện ích nhỏ gọn tích hợp bên trong tệp nhị phân BusyBox |
| **`CONFIG_PREFIX`** | Biến Makefile chỉ định thư mục RootFS đích khi chạy `make install` |
| **`/etc/inittab`** | Tệp cấu hình hành vi khởi động cho tiến trình BusyBox `init` (PID 1) |
| **`/etc/init.d/rcS`** | Kịch bản shell chạy trong pha `sysinit` để mount `/proc`, `/sys`, `/dev`, `/tmp` |
| **`runsvdir` / `runsv`** | Tiến trình quét thư mục dịch vụ / Tiến trình trực tiếp giám sát và auto-restart dịch vụ |
| **`svlogd`** | Daemon ghi nhật ký độc lập cho `runit` có tự động xoay vòng file log |
| **`sv`** | Công cụ dòng lệnh điều khiển dịch vụ `runit` qua ống FIFO `supervise/control` |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm `make install` tạo hàng trăm file binary độc lập:** Thực tế chỉ có 1 file `/bin/busybox`, còn lại là **symlinks** trỏ về `/bin/busybox`.
2. **Quên `CONFIG_PREFIX` khi cài BusyBox:** Chạy `make install` trần sẽ ghi đè lệnh hệ thống của chính máy Host PC.
3. **Nghĩ `runit` có đồ thị phụ thuộc tự động như `systemd`:** `runit` không có built-in dependency resolution; phải tự kiểm tra bằng `sv check` / `sv start`.
4. **Chạy dịch vụ dạng background daemon trong `./run` của `runit`:** Bắt buộc dùng chế độ **Foreground** với `exec` (như `sshd -D`), nếu không `runsv` sẽ kích hoạt lại liên tục.
5. **Nhầm vai trò `runsvdir` và `runsv`:** `runsvdir` quét thư mục và gọi `runsv`; `runsv` mới là tiến trình trực tiếp theo dõi PID và restart dịch vụ khi crash.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** How does the BusyBox single binary determine which specific applet to execute when invoked by a user or script?
A. It reads `$BUSYBOX_APPLET`
B. It inspects the first command-line argument (`argv[0]`) passed via symbolic links
C. It parses `/etc/inittab` on every execution
D. It queries the kernel system call table directly

> **Đáp án đúng:** **B**
> **Giải thích:** Theo cơ chế Multicall Binary, `/bin/busybox` kiểm tra tên lệnh được gọi qua `argv[0]` để thực thi đúng applet tương ứng.

**Question 2:** Which Makefile parameter directs `make install` to install BusyBox into the target rootfs instead of the host system?
A. `DESTDIR=/path/to/rootfs`
B. `CONFIG_PREFIX=/path/to/rootfs`
C. `TARGET_DIR=/path/to/rootfs`
D. `INSTALL_ROOT=/path/to/rootfs`

> **Đáp án đúng:** **B**
> **Giải thích:** BusyBox sử dụng biến `CONFIG_PREFIX` để chỉ định thư mục RootFS đích.

**Question 3:** In a BusyBox `init` setup, which script is typically invoked by the `sysinit` action in `/etc/inittab` to mount `/proc`, `/sys`, and `/dev`?
A. `/etc/rc.local`
B. `/etc/init.d/rcS`
C. `/sbin/init`
D. `/etc/service/run`

> **Đáp án đúng:** **B**
> **Giải thích:** Dòng `::sysinit:/etc/init.d/rcS` chạy kịch bản `/etc/init.d/rcS` để mount các hệ thống tập tin ảo từ giai đoạn boot sớm.

**Question 4:** What is a critical requirement for the `./run` script of a service supervised by `runsv` in `runit`?
A. The service must fork into a background daemon
B. The service must stay in the foreground using `exec`
C. The script must invoke `svlogd` at the end
D. The service must declare systemd unit dependencies

> **Đáp án đúng:** **B**
> **Giải thích:** Tiến trình phải chạy ở chế độ Foreground (`exec`), nếu tự fork ra background thì `runsv` sẽ tưởng dịch vụ đã dừng và restart liên tục.

**Question 5:** Which commands check the status of and stop a service named `sshd` managed by `runit`?
A. `systemctl status sshd` and `systemctl stop sshd`
B. `sv status /etc/sv/sshd` and `sv down /etc/sv/sshd`
C. `service sshd status` and `service sshd stop`
D. `runsvdir status /etc/sv/sshd` and `runsvdir stop /etc/sv/sshd`

> **Đáp án đúng:** **B**
> **Giải thích:** Công cụ `sv` điều khiển dịch vụ `runit` qua các lệnh `sv status`, `sv up`, `sv down`, `sv restart`.
