# Chương 6: User Space Initialization (LOS201)

> **Trạng thái:** Đã kiểm định bởi Mentor (Mentor Audited — `9.5 / 10`)  
> **Nguồn NotebookLM:** `Embedded_Linux_Chapter6.pptx`

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 6 giải mã giai đoạn khởi tạo **User Space**: cấu trúc **Root File System (Rootfs)**, phân tầng 3 lớp **FHS + OverlayFS (`SquashFS` + `JFFS2/UBIFS` + `tmpfs`)**, so sánh **`systemd` vs. BusyBox init / OpenRC / runit / s6**, phân biệt **`initrd` vs. `initramfs`**, **`pivot_root` vs. `switch_root`**, đóng gói `initramfs.cpio.gz` và đặc thù **System Shutdown** trong hệ nhúng.

---

## 2. Kiến thức cốt lõi chi tiết

### 6.1–6.2 Rootfs & Kiến trúc phân tầng 3 lớp FHS / OverlayFS

| Lớp lưu trữ | Filesystem | Thư mục điển hình | Tính chất & Mục đích |
| :--- | :--- | :--- | :--- |
| **Lower (RO)** | **SquashFS** | `/bin, /sbin, /lib, /usr` | Bất biến (*Immutable*) — bảo vệ firmware khỏi xóa nhầm/malware & mất điện đột ngột |
| **Upper (RW)** | **JFFS2 / UBIFS** | `/etc, /var/lib` | Lưu bền vững cấu hình (IP, mật khẩu, Wi-Fi) qua OverlayFS |
| **Volatile** | **tmpfs** | `/run, /tmp` | Lưu trên RAM, xóa sạch khi reboot $\rightarrow$ giảm số lần ghi, bảo vệ tuổi thọ Flash |

### 6.3 Tiến trình `init` (PID 1): `systemd` vs. Alt-Init
- **`systemd`:** Thay SysV init, dùng **targets** thay runlevels, khởi động dịch vụ song song (*parallel*), quản lý phụ thuộc & logging tốt — nhưng **tốn RAM (*larger memory footprint*) và phức tạp**.
- **Alt-Init cho hệ nhúng nhỏ:** **BusyBox init**, **OpenRC**, **runit**, **s6**.

### 6.4–6.6 Early Userspace: `initrd` vs. `initramfs` & `pivot_root` vs. `switch_root`

| Tiêu chí | `initrd` (Truyền thống) | `initramfs` (Hiện đại) |
| :--- | :--- | :--- |
| **Định dạng** | Ảnh thiết bị khối nén (**`ext2`** trên `/dev/ram0`) | Kho lưu trữ **`cpio`** (nén `gzip/xz`) giải nén thẳng vào `tmpfs` |
| **File khởi chạy** | **`/linuxrc`** | **`/init`** |
| **Lệnh chuyển Root** | **`pivot_root`** *(vẫn giữ root cũ trong RAM tại `/oldroot`)* | **`switch_root`** *(**xóa sạch** root tạm, giải phóng toàn bộ RAM)* |

- **Built-in vs. External `initramfs`:**
  - *Built-in (`CONFIG_INITRAMFS_SOURCE`):* Nhúng trong Kernel (1 file duy nhất), nhưng **phải biên dịch lại cả Kernel** mỗi khi sửa initramfs.
  - *External (`initramfs.cpio.gz`):* U-Boot nạp riêng cùng Kernel & DTB — linh hoạt và phổ biến nhất.

```bash
# Đóng gói External initramfs chuẩn cpio (newc)
find . | cpio -H newc -o | gzip > initramfs.cpio.gz

# Script /init tối giản trong initramfs
#!/bin/sh
mount -t proc proc /proc
mount -t sysfs sysfs /sys
mount -t devtmpfs devtmpfs /dev
exec switch_root /mnt/rootfs /sbin/init
```

### 6.7 System Shutdown trong Embedded Linux
Khác PC tắt tuần tự (*graceful shutdown*), thiết bị nhúng thường xuyên bị **mất điện đột ngột** hoặc **Watchdog reset** $\rightarrow$ lý do cốt lõi phải dùng lớp chỉ đọc **SquashFS** trong OverlayFS.

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Tiếng Việt | Giải thích kỹ thuật ngắn gọn |
| :--- | :--- | :--- |
| **Rootfs** | Hệ thống tập tin gốc | Mount tại `/`, chứa binary, thư viện và cấu hình bắt buộc. |
| **SquashFS / OverlayFS** | FS nén chỉ đọc / Hợp nhất lớp | Kết hợp lớp RO bất biến với lớp RW cấu hình thành 1 cây thư mục. |
| **`tmpfs`** | FS tạm trên RAM | Dữ liệu mất khi reboot, giảm mài mòn Flash. |
| **`initrd` / `/linuxrc`** | Đĩa RAM khởi tạo | Ảnh thiết bị khối `ext2` chạy `/linuxrc` và `pivot_root`. |
| **`initramfs` / `/init`** | FS RAM khởi tạo | Lưu trữ `cpio.gz` giải nén vào RAM, chạy `/init` và `switch_root`. |
| **`switch_root`** | Chuyển gốc & xóa RAM tạm | Xóa sạch initramfs khỏi RAM và chuyển sang Rootfs thật. |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **`initrd` vs. `initramfs`:** `initrd` = block device **`ext2`** (`/linuxrc`); `initramfs` = **`cpio`** archive (`/init`).
2. **`pivot_root` vs. `switch_root`:** Chỉ **`switch_root`** xóa sạch bộ nhớ RAM của initramfs; `pivot_root` vẫn giữ root cũ tại `/oldroot`.
3. **Nhược điểm của `systemd` trên thiết bị nhúng nhỏ:** Chiếm RAM lớn (*larger memory footprint*) và phức tạp $\rightarrow$ ưu tiên **BusyBox init**.
4. **Built-in vs. External `initramfs`:** Chỉ **Built-in (`CONFIG_INITRAMFS_SOURCE`)** mới buộc biên dịch lại cả Kernel khi sửa initramfs.
5. **Tắt nguồn thiết bị nhúng:** Không giả định *graceful shutdown* — phải chống hỏng FS khi mất điện đột ngột bằng **SquashFS**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam LOS201

**Question 1:** What archive format is utilized by `initramfs` to store the temporary early userspace filesystem unpacked into RAM?  
- A. ISO-9660 | B. `ext2` block device image | C. `cpio` archive (compressed with `gzip` or `xz`) | D. SquashFS  
> **Đáp án:** **C** — `initramfs` dùng kho lưu trữ `cpio` nén `gzip/xz`.

**Question 2:** Which command is executed at the end of `/init` in `initramfs` to erase the temporary RAM filesystem and switch to the real rootfs?  
- A. `pivot_root` | B. `switch_root` | C. `chroot` | D. `modprobe`  
> **Đáp án:** **B** — `switch_root` xóa sạch initramfs khỏi RAM và chuyển sang `/sbin/init` của Rootfs thật.

**Question 3:** In an embedded Linux OverlayFS architecture, which directories belong to the Lower (Read-Only) SquashFS layer?  
- A. `/run, /tmp` | B. `/etc, /var/lib` | C. `/bin, /sbin, /lib, /usr` | D. `/mnt, /media`  
> **Đáp án:** **C** — `/bin, /sbin, /lib, /usr` nằm ở lớp RO SquashFS bảo vệ firmware.

**Question 4:** What is a major disadvantage of deploying `systemd` in resource-constrained embedded Linux systems?  
- A. No parallel startup | B. Larger memory footprint and higher complexity | C. No service supervision | D. Requires `ext2`  
> **Đáp án:** **B** — `systemd` tốn nhiều RAM và phức tạp hơn BusyBox init.

**Question 5:** What is the primary trade-off of Built-in `initramfs` (`CONFIG_INITRAMFS_SOURCE`) compared to External `initramfs`?  
- A. Needs two separate files | B. Rebuilding the entire kernel binary is required whenever `initramfs` contents change | C. Cannot run `/init` | D. Forces `pivot_root`  
> **Đáp án:** **B** — Mỗi lần sửa Built-in initramfs đều phải biên dịch lại toàn bộ Kernel.
