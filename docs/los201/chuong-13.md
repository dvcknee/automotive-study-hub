# Chương 13: Open Source Build Systems (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ lý do dùng Build System, so sánh `Scratchbox (QEMU)` vs `Buildroot` vs `OpenEmbedded/Yocto`, quy trình `make menuconfig` của Buildroot, kiến trúc `BitBake + Metadata`, cấu trúc Recipe (`.bb`), phân biệt `Tasks` (`do_fetch`/`do_compile`/`do_install` với `${D}${bindir}`) vs `Classes`, và lệnh khởi tạo `source oe-init-build-env`.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

Chương 13 giải quyết bài toán tự động hóa xây dựng hệ thống Embedded Linux hoàn chỉnh (Toolchain, Kernel, RootFS, Bootloader/DTB, Bootable Image) thông qua các hệ thống biên dịch mã nguồn mở chuẩn công nghiệp: **Buildroot** và **OpenEmbedded / Yocto Project**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Giải thích nhược điểm của biên dịch thủ công và vai trò tự động quản lý phụ thuộc (**Automated Dependency Management**) của Build System.
- **CLO 2:** So sánh 3 hệ thống: **Scratchbox (Legacy/QEMU)**, **Buildroot (Makefile-based)** và **OpenEmbedded / Yocto (BitBake + Metadata)**.
- **CLO 3:** Làm chủ quy trình Buildroot (`make <board>_defconfig` $\rightarrow$ `make menuconfig` $\rightarrow$ `make`).
- **CLO 4:** Hiểu kiến trúc **BitBake Recipe (`.bb`)**, phân biệt **Tasks** vs **Classes**, cấu trúc thư mục làm việc (`WORKDIR`, `S`, `B`, `D`, `recipe-sysroot`) và quy trình `source oe-init-build-env` $\rightarrow$ `bitbake core-image-minimal`.

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Vai trò Build System & So sánh 3 Hệ thống Biên dịch
```text
[ Source Packages ] ─► [ Build System (Buildroot / Yocto) ] ─► [ Toolchain, Kernel, RootFS, DTB ] ─► [ Bootable Image ]
```

| Tiêu chí | Scratchbox | Buildroot | OpenEmbedded / Yocto |
| :--- | :--- | :--- | :--- |
| **Trạng thái / Độ phức tạp** | **Legacy** (lỗi thời) | **Simple** (đơn giản) | **Complex** (phức tạp) |
| **Tốc độ thiết lập** | Chậm (QEMU sandbox) | **Fast setup** | Cần đường cong học tập cao |
| **Khả năng tùy biến** | Limited scalability & flexibility | Limited control | **Full control / Highly flexible** |
| **Cơ chế lõi** | QEMU CPU Emulation | **Makefile** (`make menuconfig`) | **BitBake Engine + Metadata** |

### 2.2. Buildroot (Makefile-Based)
```bash
tar -xjvf buildroot-202x.xx.tar.bz2 && cd buildroot-202x.xx
make raspberrypi4_64_defconfig
make menuconfig
make -j$(nproc)
```
Buildroot tự động tải mã nguồn các gói, giải quyết phụ thuộc, biên dịch Toolchain/Kernel/RootFS và tạo tệp ảnh khởi động cho SD/eMMC/Flash.

### 2.3. OpenEmbedded / Yocto Project (`BitBake + Metadata`)
- **Triết lý cốt lõi:** Tách biệt hoàn toàn giữa **CÁI GÌ cần build (Metadata: `.bb` recipes, `.conf`, `.bbclass`)** và **CÁCH THỨC build (BitBake task execution engine)**.
- **BitBake Recipe mẫu (`hello_1.0.bb`):**
  ```bitbake
  DESCRIPTION = "Hello world application"
  LICENSE = "MIT"
  SRC_URI = "file://hello.c"
  S = "${WORKDIR}"

  do_compile() {
      ${CC} hello.c -o hello
  }

  do_install() {
      install -d ${D}${bindir}
      install -m 0755 hello ${D}${bindir}
  }
  ```
- **Tasks vs Classes:**
  - **Tasks:** Các bước thực thi tuần tự trong quá trình build (`do_fetch`, `do_unpack`, `do_patch`, `do_configure`, `do_compile`, `do_install`).
  - **Classes (`.bbclass`):** Logic biên dịch dùng chung có thể tái sử dụng giữa nhiều recipe (`autotools`, `cmake`).
- **Thư mục làm việc BitBake (`TMPDIR/work/...`):** `WORKDIR`, `S` (source), `B` (build), `D` (staging/destination install directory), `recipe-sysroot` (headers/libs của Target).
- **Quy trình biên dịch Yocto cơ bản:**
  ```bash
  git clone git://git.yoctoproject.org/poky && cd poky
  source oe-init-build-env
  echo 'MACHINE = "qemuarm"' >> conf/local.conf
  bitbake core-image-minimal
  ```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Buildroot** | Hệ thống biên dịch dựa trên Makefile (`make menuconfig`), đơn giản và nhanh |
| **OpenEmbedded / Yocto** | Khung biên dịch công nghiệp tách biệt BitBake Engine và Metadata |
| **BitBake** | Bộ máy thực thi tác vụ đọc Metadata để tải, biên dịch và đóng gói |
| **Recipe (`.bb`)** | Tệp siêu dữ liệu mô tả cách build một gói phần mềm riêng lẻ |
| **Task / Class (`.bbclass`)** | Bước thực thi (`do_compile`, `do_install`) / Khung logic tái sử dụng (`cmake`, `autotools`) |
| **Scratchbox** | Môi trường giả lập QEMU cũ (legacy), kém mở rộng và linh hoạt |
| **`oe-init-build-env`** | Kịch bản khởi tạo biến môi trường và thư mục `build/` cho Yocto |
| **`recipe-sysroot`** | Thư mục chứa headers và thư viện của Target phục vụ biên dịch chéo |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nhầm độ linh hoạt giữa Buildroot và Yocto:** Buildroot thiết lập nhanh nhưng ít quyền kiểm soát tùy biến (**Limited control**); Yocto phức tạp hơn nhưng cho **Full control**.
2. **Nhầm vai trò `Tasks` và `Classes`:** **Tasks** định nghĩa *điều gì xảy ra* (`do_fetch`, `do_compile`, `do_install`); **Classes** định nghĩa *logic dùng chung* (`autotools`, `cmake`).
3. **Quên tiền tố `${D}` trong `do_install()`:** Phải cài vào `${D}${bindir}` (thư mục staging tạm), không cài thẳng vào `${bindir}`.
4. **Lý do Scratchbox bị thay thế:** Không phải vì thiếu QEMU, mà vì **limited scalability** và **limited flexibility**.
5. **Quên `source oe-init-build-env`:** Chạy `bitbake` trực tiếp trước khi `source oe-init-build-env` sẽ báo lỗi không tìm thấy lệnh/môi trường.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** What is the core architectural principle of the OpenEmbedded / Yocto Project build framework?
A. Combining the build engine and board configs into one Makefile
B. Separating what to build (metadata) from how to build (BitBake engine)
C. Executing all compilation inside QEMU CPU emulation
D. Using `make menuconfig` as the main execution engine

> **Đáp án đúng:** **B**
> **Giải thích:** OpenEmbedded tách biệt tuyệt đối giữa Metadata (recipes/configs/classes) và bộ máy thực thi BitBake.

**Question 2:** Which open-source build system uses a Makefile-based approach with `make menuconfig`, providing fast setup but limited control for complex distributions?
A. OpenEmbedded
B. Scratchbox
C. Buildroot
D. Yocto Project

> **Đáp án đúng:** **C**
> **Giải thích:** Buildroot dựa trên Makefile + `make menuconfig`, tối ưu thiết lập nhanh cho hệ thống nhúng gọn nhẹ.

**Question 3:** Inside a BitBake recipe (`.bb`), which task compiles the source code into target binaries using `${CC}`?
A. `do_fetch()`
B. `do_install()`
C. `do_compile()`
D. `do_configure()`

> **Đáp án đúng:** **C**
> **Giải thích:** `do_compile()` thực thi lệnh gọi trình biên dịch chéo `${CC}` để biên dịch mã nguồn.

**Question 4:** Why was the legacy Scratchbox environment largely replaced by Buildroot and Yocto?
A. It could not generate Linux kernel images
B. It lacked x86 host support
C. It suffered from limited scalability and flexibility
D. It required BitBake recipes for all packages

> **Đáp án đúng:** **C**
> **Giải thích:** Scratchbox có khả năng mở rộng (scalability) và tùy biến (flexibility) hạn chế so với Buildroot/Yocto.

**Question 5:** Which command initializes the Yocto Project build environment and creates the `build/` directory?
A. `make menuconfig`
B. `source oe-init-build-env`
C. `bitbake core-image-minimal`
D. `crosstool-ng build`

> **Đáp án đúng:** **B**
> **Giải thích:** `source oe-init-build-env` thiết lập biến môi trường và khởi tạo cấu trúc `build/conf/`.
