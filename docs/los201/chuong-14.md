# Chương 14: Yocto Project (`LOS201`)

> **Trạng thái kiểm duyệt:** `Mentor Audited` — Đã rà soát toàn bộ hệ sinh thái Yocto (`OE-Core`, `BitBake`, `Poky`, `Toaster`), mô hình xếp tầng Layers (`bblayers.conf`, `bitbake-layers`), tùy biến ảnh (`local.conf` vs Image Recipe), so sánh Standard SDK vs Extensible SDK (`eSDK`), License Audit, quy trình `devtool` (`add`/`modify`/`upgrade`), Custom Distro, và Remote Package Server với `opkg` + `bitbake package-index`.

---

## 1. Tổng quan & Mục tiêu chương (CLO Mapping)

**Yocto Project** không chỉ là một công cụ biên dịch đơn lẻ mà là một **hệ sinh thái biên dịch hoàn chỉnh (complete build ecosystem)** chuẩn công nghiệp. Chương 14 đi sâu vào kiến trúc phân tầng **Layers**, tạo **SDK/eSDK**, phát triển ứng dụng nhanh với **`devtool`**, xây dựng **Custom Distro** và cập nhật gói động qua mạng bằng **`opkg`**.

### Mục tiêu học tập (CLO Mapping)
- **CLO 1:** Nắm 4 trụ cột của Yocto (`OE-Core`, `BitBake`, `Poky`, `Toaster`) và quy trình cơ bản (`git clone`, `source oe-init-build-env`, `bitbake`, `runqemu`).
- **CLO 2:** Thiết kế & quản lý **Yocto Layers** (`bblayers.conf`, `bitbake-layers`), mô hình **Layer Stacking** và phân biệt tùy biến ảnh qua `local.conf` vs Image Recipe `.bb`.
- **CLO 3:** So sánh **Standard SDK (`populate_sdk`)** vs **Extensible SDK (`populate_sdk_ext`)**, kiểm toán giấy phép (**License Audit**) và sử dụng **`devtool`**.
- **CLO 4:** Xây dựng **Custom Distro** (`DISTRO_FEATURES`) và triển khai **Remote Package Server** (HTTP + `bitbake package-index` + `opkg`).

---

## 2. Kiến thức cốt lõi chi tiết

### 2.1. Hệ sinh thái Yocto & Kiến trúc Xếp tầng (Layer Stacking)
- **4 trụ cột:** `OE-Core` (metadata nền tảng), `BitBake` (task engine), `Poky` (reference distro), `Toaster` (web GUI).
- **Quy trình cơ bản:**
  ```bash
  git clone git://git.yoctoproject.org/poky && cd poky && git checkout dunfell
  source oe-init-build-env
  bitbake core-image-minimal
  runqemu
  ```
- **Mô hình Layer Stacking (ưu tiên từ thấp đến cao — tầng trên ghi đè tầng dưới):**
  `OE-Core (meta)` $\rightarrow$ `Yocto Metadata (meta-poky)` $\rightarrow$ `Hardware BSP (meta-raspberrypi)` $\rightarrow$ `UI Layer` $\rightarrow$ `Commercial Layer` $\rightarrow$ **`Developer-Specific Layer` (ưu tiên cao nhất)**.
- **Quản lý Layer (`conf/bblayers.conf`):**
  ```bash
  bitbake-layers add-layer ../meta-custom
  bitbake-layers show-layers
  bitbake-layers show-recipes
  ```

### 2.2. Tùy biến Ảnh Hệ thống (`local.conf` vs Image Recipe)
- **Phát triển / Thử nghiệm nhanh (`conf/local.conf`):**
  ```bitbake
  IMAGE_INSTALL:append = " nano htop"
  EXTRA_IMAGE_FEATURES += "ssh-server-openssh"
  ```
- **Môi trường Sản xuất (Production):** Bắt buộc tạo tệp **Image Recipe `.bb`** riêng (ví dụ `custom-image.bb` kế thừa `core-image-minimal.bb`) để quản lý phiên bản và tái tạo chuẩn xác.

### 2.3. Standard SDK vs Extensible SDK (`eSDK`) & License Audit

| Tiêu chí | Standard SDK (`populate_sdk`) | Extensible SDK — `eSDK` (`populate_sdk_ext`) |
| :--- | :--- | :--- |
| **Lệnh tạo** | `bitbake -c populate_sdk <image>` | `bitbake -c populate_sdk_ext <image>` |
| **Thành phần** | Cross-toolchain + `sysroot` | Cross-toolchain + `sysroot` + **`devtool` + BitBake subset** |
| **Hỗ trợ `devtool`** | **Không** | **Có** (sửa recipe, build lại gói ngoài cây Yocto) |

- **License Audit:** Mọi recipe bắt buộc khai báo `LICENSE` (`MIT`, `GPLv2`, `Apache-2.0`); Yocto tự động xuất toàn bộ hồ sơ bản quyền vào **`tmp/deploy/licenses/`**.

### 2.4. BSP Layer, `devtool`, Custom Distro & Remote Package Server (`opkg`)
- **Quy tắc BSP:** Tuyệt đối **không sửa trực tiếp** recipe trong tầng BSP upstream (như `meta-raspberrypi`); luôn tạo tầng riêng (`meta-custom`) chứa `.bb`/`.bbappend`.
- **Bộ lệnh `devtool`:**
  - `devtool add`: Tạo recipe mới từ mã nguồn sẵn có.
  - `devtool modify`: Trích xuất mã nguồn recipe hiện có ra workspace để sửa/tạo patch và build thử.
  - `devtool upgrade`: Nâng cấp recipe lên phiên bản upstream mới hơn.
- **Custom Distro:** Tạo `conf/distro/<name>.conf` trong layer riêng và tùy chỉnh `DISTRO_FEATURES` (ví dụ chuyển sang `systemd`).
- **Remote Package Server (`opkg` — cập nhật gói runtime không cần reflash):**
  ```bash
  # Trên Host:
  bitbake curl
  bitbake package-index                              # BẮT BUỘC cập nhật chỉ mục gói!
  cd tmp-glibc/deploy/ipk
  python3 -m http.server --bind <Host_IP> 80

  # Trên Target (sau khi trỏ URL Host trong /etc/opkg/opkg.conf):
  opkg update
  opkg install curl
  opkg list-upgradable && opkg upgrade
  ```

---

## 3. Từ điển thuật ngữ Anh–Việt (Glossary)

| Thuật ngữ Tiếng Anh | Dịch / Giải thích Tiếng Việt |
| :--- | :--- |
| **Poky / OE-Core** | Bản phân phối tham chiếu của Yocto / Bộ metadata cốt lõi |
| **Layer (`meta-*`) & `bblayers.conf`** | Thư mục mô-đun chứa metadata & tệp đăng ký các layer đang bật |
| **Standard SDK / eSDK** | Bộ toolchain độc lập / Bộ SDK mở rộng tích hợp sẵn `devtool` |
| **License Audit** | Tự động thu thập giấy phép mã nguồn vào `tmp/deploy/licenses/` |
| **`devtool`** | Công cụ CLI tự động tạo (`add`), sửa (`modify`) và nâng cấp (`upgrade`) recipe |
| **`opkg` & `package-index`** | Trình quản lý gói nhẹ trên Target & lệnh BitBake tạo chỉ mục gói `.ipk` |

---

## 4. Điểm hay nhầm lẫn & Bẫy thi cuối kỳ (Exam Traps)

1. **Nghĩ Yocto là một build tool đơn lẻ như `make`/`gcc`:** Yocto là một **hệ sinh thái biên dịch hoàn chỉnh** (`BitBake`, `OE-Core`, `Poky`, `Toaster`).
2. **Nhầm Standard SDK có hỗ trợ `devtool`:** Chỉ **Extensible SDK (`eSDK` — `populate_sdk_ext`)** mới có `devtool` và BitBake subset.
3. **Sửa trực tiếp recipe trong tầng BSP upstream:** Vi phạm kiến trúc Yocto — phải tạo tầng riêng dùng `.bbappend`.
4. **Quên chạy `bitbake package-index` trước khi bật HTTP Server cho `opkg`:** Target chạy `opkg update` sẽ báo lỗi thiếu file chỉ mục.
5. **Dùng `local.conf` cho bản Production:** `IMAGE_INSTALL:append` trong `local.conf` chỉ dùng cho thử nghiệm; Production phải viết **Image Recipe `.bb`**.

---

## 5. Bộ 5 câu MCQ chuẩn Final Exam `LOS201`

**Question 1:** Which statement accurately describes the Yocto Project?
A. A standalone single-binary tool replacing Make and GCC
B. A complete build ecosystem combining OpenEmbedded, BitBake, OE-Core, and Poky
C. A native compiler running directly on ARM target hardware
D. A QEMU-only CPU sandbox

> **Đáp án đúng:** **B**
> **Giải thích:** Yocto Project là một hệ sinh thái biên dịch hoàn chỉnh gồm BitBake, OE-Core, Poky và Toaster.

**Question 2:** Which CLI command registers a new layer (`../meta-custom`) into `conf/bblayers.conf`?
A. `bitbake add-layer ../meta-custom`
B. `bitbake-layers add-layer ../meta-custom`
C. `devtool add-layer ../meta-custom`
D. `opkg install ../meta-custom`

> **Đáp án đúng:** **B**
> **Giải thích:** `bitbake-layers add-layer <path>` đăng ký layer mới vào `bblayers.conf`.

**Question 3:** What is the main advantage of the **Extensible SDK (`populate_sdk_ext`)** over the **Standard SDK (`populate_sdk`)**?
A. It eliminates cross-compilers
B. It includes `devtool` and a BitBake subset so developers can modify recipes and rebuild packages outside the main Yocto tree
C. It is only used for `tmp/deploy/licenses/`
D. It removes the need for `sysroot`

> **Đáp án đúng:** **B**
> **Giải thích:** eSDK tích hợp `devtool` và một phần BitBake để chỉnh sửa recipe và rebuild trực tiếp ngoài cây Yocto.

**Question 4:** Which `devtool` command extracts the source code of an existing recipe into a local workspace for patching and testing?
A. `devtool add`
B. `devtool modify`
C. `devtool upgrade`
D. `devtool deploy-target`

> **Đáp án đúng:** **B**
> **Giải thích:** `devtool modify` giải nén mã nguồn recipe hiện có vào workspace để chỉnh sửa và tạo patch.

**Question 5:** Which BitBake command must be run on the host after building packages so a target running `opkg update` can discover them over HTTP?
A. `bitbake core-image-minimal`
B. `bitbake package-index`
C. `bitbake -c populate_sdk`
D. `bitbake-layers show-recipes`

> **Đáp án đúng:** **B**
> **Giải thích:** `bitbake package-index` tái tạo cơ sở dữ liệu chỉ mục gói cho kho `.ipk` trước khi phục vụ qua HTTP Server.
