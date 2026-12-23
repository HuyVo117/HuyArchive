# HUY // ARCHIVE

Portfolio Võ Nhật Huy, song ngữ VI/EN. Next.js 16 App Router (static export), TypeScript, Tailwind CSS. Thiết kế tham chiếu bản 00B trong `design/`.

**Trạng thái:** Task 04 đã xong phần mã nguồn. Site xuất ra file tĩnh trong `out/`. Web `https://congtytnhhthachbo.site` chạy trên homeserver (Caddy sau Cloudflare Tunnel), **không** chạy trên GitHub Pages; xem mục [Deploy](#deploy).

**Còn chờ owner:** ảnh chụp màn hình Wake Up và Merge Ball Game, mốc học tập/công việc cho Timeline, xác nhận credit. Kế hoạch tiếp theo: `docs/ROADMAP.md`. Báo cáo từng giai đoạn nằm trong `docs/`.

## Chạy cục bộ

Yêu cầu Node.js từ 22.18 đến dưới 25 (đã kiểm tra trên 22.24.0), npm10+. Tại thư mục dự án:

```sh
npm ci
npm run dev
```

Mở [bản VI](http://localhost:3000/vi) hoặc [bản EN](http://localhost:3000/en). `/` chuyển tới `/vi`. Không cần API key, database hoặc tài khoản dịch vụ. Font và ảnh được self-host, build không cần gọi Google Fonts/GitHub.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

`npm test` dùng Node test runner + type stripping, không thêm thư viện test. `npm run start` cần build trước; lệnh này phục vụ thư mục `out/` bằng `npx serve@14` (lần đầu cần mạng để tải), vì `next start` không chạy với static export. Có thể tắt telemetry cục bộ bằng biến `NEXT_TELEMETRY_DISABLED=1`.

## Cấu trúc

```text
src/
  app/[locale]/         Root layout theo ngôn ngữ, homepage, các route
  app/robots.ts         Chặn indexing khi chưa đặt SITE_URL
  app/sitemap.ts        Không tự tạo domain hoặc liệt kê draft
  components/           Header, Navigation, LanguageSwitcher, Footer,
                        Section, CTAButton, ProjectCard, Tag, MetaLabel,
                        PortraitFrame/ImageBlock, EmptyState
  components/home/      Các section homepage, dùng lại ở route độc lập
  content/              Dictionary VI/EN, profile, projects, sections,
                        blog/lab và timeline data
  lib/                  Locale helpers, metadata, page factories
  styles/               Tokens, self-hosted fonts, approved layout, Tailwind
public/images/          Hai ảnh nguồn thật, không chỉnh ảnh gốc
public/fonts/           WOFF2 + OFL licenses
tests/                  Unit tests cho routing/content/SEO invariants
design/                 Tài liệu M0/00B giữ nguyên
docs/                   Architecture và ghi chú M1
```

## Routes

Tất cả route chính có prefix `/vi` hoặc `/en`:

| Route tương đối | Trạng thái hiện tại |
|---|---|
| `/` | Homepage starter đầy đủ layout song ngữ |
| `/about` | Identity Dossier, bio và hai ảnh thật |
| `/projects` | Archive với featured cards, bộ lọc category/technology và empty state |
| `/projects/[slug]` | Case study VI/EN cho `wake-up`, `ai-waste-classification`, `merge-ball-game`, `gugugaga`; hai dự án web đã có ảnh chụp từ mã nguồn ghim |
| `/skills` | 5 nhóm, 11 mục công nghệ có nguồn; tách stack nhóm khỏi năng lực cá nhân |
| `/timeline` | 4 mốc commit có nguồn; chưa suy ra lịch sử học tập/công việc |
| `/lab`, `/blog` | Empty states; không bài/demo giả |
| `/lab/[slug]`, `/blog/[slug]` | Code scaffold sẵn; slug không được xuất bản trả404 |
| `/gaming` | Sở thích có thật; chưa có chi tiết gaming |
| `/gallery` | Ảnh ngoài trời do chủ sở hữu cung cấp |
| `/contact` | Email/mailto/copy có fallback và 3 social links thật |

Trên bản tĩnh, `/` chuyển tới `/vi/` bằng `public/index.html`. Static export không áp dụng `redirects`, nên trên homeserver Caddy lo việc chuyển đường dẫn không prefix như `/about` sang bản VI. Locale lạ, route lạ và slug không có dữ liệu trả404. Điều hướng header trên homepage đi tới anchor; trên các trang riêng đi tới section route. Language switch giữ pathname/slug/query/hash khi JavaScript hoạt động; link HTML vẫn dẫn tới route tương ứng khi tắt JS.

## Thêm nội dung

- Profile/social ở `src/content/profile.ts`; bio/UI VI/EN và skill evidence ở `src/content/identity.ts`. Timeline lấy timestamp và revision từ project records, không dùng ngày release tự suy diễn. Chỉ thêm mốc học tập/công việc khi owner cung cấp dữ liệu thật.
- Project records/credit ở `src/content/project-records.ts`; kiểu ở `project-types.ts`, runtime validation ở `project-schema.ts`, lookup/sort ở `projects.ts`. Validation chạy khi import/build. `status: draft` không resolve; case study `pending` không có detail route. Mỗi case ready cần năm section song ngữ, nguồn code ghim commit và các tham chiếu hợp lệ.
- Dictionary homepage dùng cùng schema trong `src/content/dictionaries.ts`.
- Blog/Lab ở `src/content/articles.ts`, mỗi bài một file trong `src/content/articles/`, kiểu `Article` trong `types.ts`. Chỉ `published` và có bản dịch locale mới resolve thành trang. Không thêm record mẫu vào production data.
- Khi có origin thật, sitemap liệt kê homepage, bốn trang identity, Projects index, các case ready đã published và các bài đã published. Bản nháp và trang chưa có bài không được liệt kê. Preview local tiếp tục noindex.

## SEO / môi trường

Khi build không có `SITE_URL`: tất cả metadata `noindex`, robots `Disallow: /`, sitemap rỗng. Bản deploy phải build với `SITE_URL=https://congtytnhhthachbo.site`; script deploy từ chối bản thiếu biến này. Đây là biến build-time: thay đổi cần build lại. Sitemap gồm 20 URL cố định (10 trang × 2 ngôn ngữ) cộng trang Ghi chép và từng bài đã xuất bản, đều có dấu `/` ở cuối để khớp canonical. Gaming và Gallery vẫn `noindex` kể cả khi đặt origin; Lab và Blog cũng vậy cho tới khi có bài published.

Ảnh cá nhân có quyền riêng tư: chỉ deploy khi owner đồng ý. Grading/crop nằm trong CSS theo00B; source byte-identical được giữ trong `public/images/`. Không có WebGL, CMS, analytics, backend form hoặc GitHub live sync.

## Deploy

Trên máy có alias SSH `homeserver`:

```sh
SITE_URL=https://congtytnhhthachbo.site npm run build
v=$(git rev-parse --short HEAD)
tar -czf "huyarchive-$v.tar.gz" -C out .
scripts/deploy-homeserver.sh "huyarchive-$v.tar.gz"
```

Script chép bản mới vào `/opt/huyarchive/releases/<commit>`, cho xem phần chữ sẽ mất so với bản đang chạy, hỏi xác nhận, rồi mới chuyển. Kiểm tra sau khi chuyển mà lỗi thì tự quay lại bản cũ.

Không đổi DNS của tên miền gốc sang GitHub Pages: việc đó sẽ ngắt web trên homeserver. Workflow `deploy.yml` và `docs/DEPLOYMENT_GUIDE.md` thuộc phương án GitHub Pages cũ.

Quyết định kỹ thuật và phạm vi kiểm thử: `docs/ARCHITECTURE.md`, `docs/M1_NOTES.md`, `docs/TASK_03_REPORT.md`. Kiểm thử trên trình duyệt: `scripts/qa/README.md`.
