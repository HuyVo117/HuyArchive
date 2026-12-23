# HUY // ARCHIVE — HƯỚNG DẪN TRIỂN KHAI GITHUB PAGES & CUSTOM DOMAIN

Tài liệu hướng dẫn chi tiết dành cho chủ sở hữu dự án (**Võ Nhật Huy** / `HuyVo117`) để kích hoạt triển khai tự động lên GitHub Pages với tên miền tùy chỉnh `congtytnhhthachbo.site`.

> [!WARNING]
> Phương án này không còn dùng. Web đang chạy trên homeserver; xem mục Deploy trong `README.md`. Đổi DNS theo mục 2 sẽ ngắt web đang chạy.

---

## 1. Tổng quan Kiến trúc Triển khai

- **Nền tảng:** GitHub Pages qua **GitHub Actions** (chế độ tĩnh hoàn toàn).
- **Custom Domain:** `congtytnhhthachbo.site` (Apex domain) và `www.congtytnhhthachbo.site` (Subdomain CNAME).
- **Static Export Engine:** Next.js 16 (`output: "export"`, `trailingSlash: true`).
- **SEO & Canonical Origin:** `https://congtytnhhthachbo.site`.
- **Security & Enforce HTTPS:** Tự động kích hoạt qua Let's Encrypt được GitHub Pages quản lý.

---

## 2. Cấu hình DNS trên Nhà cung cấp Tên miền

Đăng nhập vào trang quản trị DNS của nhà cung cấp tên miền sở hữu `congtytnhhthachbo.site` (ví dụ: Cloudflare, Namecheap, GoDaddy, Pavietnam, Matbao...) và cấu hình các bản ghi sau:

### 2.1. Apex Domain (`congtytnhhthachbo.site` hoặc `@`)
Tạo **4 bản ghi A** trỏ về địa chỉ IP chính thức của GitHub Pages:

| Loại | Tên / Host | Giá trị / IP | TTL |
| :--- | :--- | :--- | :--- |
| **A** | `@` (hoặc để trống) | `185.199.108.153` | Tự động / 3600 |
| **A** | `@` (hoặc để trống) | `185.199.109.153` | Tự động / 3600 |
| **A** | `@` (hoặc để trống) | `185.199.110.153` | Tự động / 3600 |
| **A** | `@` (hoặc để trống) | `185.199.111.153` | Tự động / 3600 |

*(Tùy chọn) 4 bản ghi AAAA cho kết nối IPv6:*

| Loại | Tên / Host | Giá trị / IPv6 | TTL |
| :--- | :--- | :--- | :--- |
| **AAAA** | `@` | `2606:50c0:8000::153` | Tự động / 3600 |
| **AAAA** | `@` | `2606:50c0:8001::153` | Tự động / 3600 |
| **AAAA** | `@` | `2606:50c0:8002::153` | Tự động / 3600 |
| **AAAA** | `@` | `2606:50c0:8003::153` | Tự động / 3600 |

### 2.2. Subdomain WWW (`www.congtytnhhthachbo.site`)
Tạo **1 bản ghi CNAME** để chuyển hướng người dùng gõ `www`:

| Loại | Tên / Host | Giá trị / Target | TTL |
| :--- | :--- | :--- | :--- |
| **CNAME** | `www` | `HuyVo117.github.io.` | Tự động / 3600 |

> [!IMPORTANT]
> Nếu bạn dùng Cloudflare, hãy đặt chế độ bản ghi là **DNS Only** (đám mây màu xám) trong lần đầu thiết lập để GitHub Pages xác thực domain và phát hành chứng chỉ Let's Encrypt thành công.

---

## 3. Cấu hình trên GitHub Repository

Trong repository `HuyVo117/HuyArchive`:

1. Truy cập **Settings** của repository trên GitHub.
2. Tại thanh điều hướng bên trái, chọn **Pages**.
3. **Build and deployment**:
   - Tại mục **Source**, chọn: **GitHub Actions**.
4. **Custom domain**:
   - Nhập: `congtytnhhthachbo.site`.
   - Nhấn **Save**. GitHub sẽ kiểm tra bản ghi DNS và tạo file CNAME nếu chưa có (file `public/CNAME` đã được cấu hình sẵn trong repository).
5. **Enforce HTTPS**:
   - Sau khi DNS lan truyền (thường từ 5 đến 30 phút), GitHub sẽ hoàn tất việc cấp phát TLS certificate qua Let's Encrypt.
   - Tích chọn ô **Enforce HTTPS**.

---

## 4. Quy trình CI/CD Tự động (`.github/workflows/deploy.yml`)

Workflow hiện **chỉ chạy thủ công** (khối `push` trong `deploy.yml` đang được chú thích) qua tab **Actions** -> **Deploy HUY // ARCHIVE to GitHub Pages** -> **Run workflow**.

Quy trình bao gồm 3 Jobs nghiêm ngặt:
1. **Job `quality` (Quality Gate):**
   - Checkout code trên môi trường Ubuntu.
   - Cài đặt Node.js 22.
   - Chạy `npm run lint` (ESLint 0 errors, 0 warnings).
   - Chạy `npm run typecheck` (TypeScript strict mode 0 errors).
   - Chạy `npm run test` (toàn bộ 24/24 unit tests về identity, routes, language parity, content records).
2. **Job `build` (Static Export & Verification):**
   - Đặt biến môi trường `SITE_URL=https://congtytnhhthachbo.site`.
   - Chạy `npm run build` để xuất toàn bộ trang tĩnh vào thư mục `out/`.
   - Kiểm tra tính hợp lệ của artifacts: sự tồn tại của `out/`, `index.html`, `404.html`, `.nojekyll`, và nội dung file `CNAME`.
   - Đóng gói và upload artifact Pages.
3. **Job `deploy` (GitHub Pages Deployment):**
   - Xác thực quyền qua OIDC (`id-token: write`).
   - Triển khai artifact lên hạ tầng GitHub Pages chính thức.

### Lỗi "account is locked due to a billing issue"

Lần chạy #2 dừng sau 3 giây với thông báo: `The job was not started because your account is locked due to a billing issue.` Đây là khóa ở cấp tài khoản GitHub, không phải lỗi mã nguồn; chạy lại sẽ vẫn hỏng cho tới khi mở khóa:

1. Mở **Settings** của tài khoản (không phải của repository) -> **Billing and licensing**, cập nhật phương thức thanh toán hoặc trả khoản còn nợ.
2. Nếu không có khoản nợ nào mà vẫn bị khóa, gửi yêu cầu tại https://support.github.com.
3. Khi đã mở khóa, chạy lại workflow.

---

## 5. Danh mục Kiểm tra Sau khi Triển khai (Post-Deployment Checklist)

Sau khi GitHub Actions báo thành công (tick xanh):

1. **Kiểm tra phân giải DNS:**
   ```bash
   nslookup congtytnhhthachbo.site
   ```
   Kết quả trả về phải chứa các địa chỉ IP `185.199.108.153`...
2. **Kiểm tra SSL / HTTPS:**
   Truy cập `https://congtytnhhthachbo.site` trên trình duyệt: biểu tượng ổ khóa an toàn phải hiển thị, chứng chỉ hợp lệ.
3. **Kiểm tra Chuyển hướng Gốc (Root Redirect):**
   - Truy cập `https://congtytnhhthachbo.site/` -> Tự động chuyển hướng đến `https://congtytnhhthachbo.site/vi/`.
4. **Kiểm tra Ngôn ngữ & Đổi Ngôn ngữ:**
   - Click nút chuyển đổi `English` -> Chuyển sang `/en/` mượt mà, lưu trạng thái `NEXT_LOCALE`.
5. **Kiểm tra Deep Links (Không bị 404 khi F5):**
   - Truy cập thẳng các link:
     - `https://congtytnhhthachbo.site/vi/projects/wake-up/`
     - `https://congtytnhhthachbo.site/vi/projects/ai-waste-classification/`
     - `https://congtytnhhthachbo.site/vi/projects/merge-ball-game/`
     - `https://congtytnhhthachbo.site/vi/projects/gugugaga/`
     - `https://congtytnhhthachbo.site/vi/about/`
     - `https://congtytnhhthachbo.site/vi/skills/`
     - `https://congtytnhhthachbo.site/vi/timeline/`
     - `https://congtytnhhthachbo.site/vi/contact/`
   - Nhấn phím `F5` hoặc tải lại trang: trang tải ngay lập tức nhờ `trailingSlash: true` tạo sẵn `index.html` cho từng thư mục.
6. **Kiểm tra Trang 404 Tùy chỉnh:**
   - Truy cập `https://congtytnhhthachbo.site/vi/duong-dan-khong-ton-tai/` -> Hiển thị trang 404 Cyberpunk Noir với nút quay lại trang chủ.
7. **Kiểm tra SEO Metadata & Sitemap:**
   - Xem nguồn trang (`View Source`):
     - `<link rel="canonical" href="https://congtytnhhthachbo.site/vi/...">`
     - `<meta property="og:url" content="https://congtytnhhthachbo.site/vi/...">`
   - Truy cập `https://congtytnhhthachbo.site/sitemap.xml` và `https://congtytnhhthachbo.site/robots.txt`:
     - Chứa đầy đủ các URL với prefix `https://congtytnhhthachbo.site`.
     - `robots.txt` chứa `Allow: /` và `Sitemap: https://congtytnhhthachbo.site/sitemap.xml`.

---

## 6. Hướng dẫn Đổi Domain trong Tương lai

Nếu trong tương lai bạn muốn chuyển sang tên miền cá nhân khác (ví dụ: `nhat-huy.dev`, `huyvo.me`):

1. **Cập nhật file `public/CNAME`:**
   Thay đổi dòng duy nhất trong file thành domain mới:
   ```
   tenmienmoi.com
   ```
2. **Cập nhật cấu hình trong `.github/workflows/deploy.yml`:**
   Sửa biến môi trường tại Job `build`:
   ```yaml
   env:
     SITE_URL: https://tenmienmoi.com
   ```
3. **Cập nhật DNS tại nhà cung cấp tên miền mới** theo bảng ở Mục 2.
4. **Cập nhật cài đặt GitHub Pages** trong repo Settings -> Pages -> Custom domain: `tenmienmoi.com`.
5. **Commit và Push:** Workflow sẽ tự động build lại toàn bộ sitemap, canonical URLs, meta tags và deploy lên domain mới.
