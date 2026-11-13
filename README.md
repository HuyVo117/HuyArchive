# HUY // ARCHIVE

Portfolio Võ Nhật Huy — **Milestone 1 / Foundation Build**. Next.js App Router, TypeScript, Tailwind CSS. Thiết kế tham chiếu bản 00B trong `design/`; không triển khai production hoặc push GitHub trong milestone này.

**Cập nhật Task 02A:** Projects VI/EN có bộ lọc và ba case study dựa trên code công khai, nguồn được ghim theo commit; xem `docs/M2_02A_REPORT.md` cho giới hạn xác minh, credit và screenshot còn thiếu. Không deploy hoặc push.

## Chạy cục bộ

Yêu cầu Node.js22.18+ (đã kiểm tra trên22.23.2), npm10+. Tại thư mục dự án:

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

`npm test` dùng Node test runner + type stripping, không thêm thư viện test. `npm run start` cần build trước. Có thể tắt telemetry cục bộ bằng biến `NEXT_TELEMETRY_DISABLED=1`.

## Cấu trúc

```text
src/
  app/[locale]/         Root layout theo ngôn ngữ, homepage, các route
  app/robots.ts         Local preview chặn indexing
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

| Route tương đối | Trạng thái M1 |
|---|---|
| `/` | Homepage starter đầy đủ layout song ngữ |
| `/about` | Bio/ảnh ngoài trời và skill evidence |
| `/projects` | Archive với featured cards, bộ lọc category/technology và empty state |
| `/projects/[slug]` | Case study VI/EN cho `wake-up`, `ai-waste-classification`, `merge-ball-game`; dựa trên code, có mục chờ xác nhận |
| `/skills` | Skill evidence starter |
| `/timeline` | Empty state, chưa có mốc thật |
| `/lab`, `/blog` | Empty states; không bài/demo giả |
| `/lab/[slug]`, `/blog/[slug]` | Code scaffold sẵn; slug không được xuất bản trả404 |
| `/gaming` | Sở thích có thật; chưa có chi tiết gaming |
| `/gallery` | Ảnh ngoài trời do chủ sở hữu cung cấp |
| `/contact` | Email thật và social links |

Đường dẫn không prefix như `/about`, `/projects/wake-up` chuyển307 tới bản VI. Locale lạ, route lạ và slug không có dữ liệu trả404. Điều hướng header trên homepage đi tới anchor; trên các trang riêng đi tới section route. Language switch giữ pathname/slug/query/hash khi JavaScript hoạt động; link HTML vẫn dẫn tới route tương ứng khi tắt JS.

## Thêm nội dung

- Sửa profile/social/skills/timeline ở `src/content/profile.ts`.
- Project records/credit ở `src/content/project-records.ts`; kiểu ở `project-types.ts`, runtime validation ở `project-schema.ts`, lookup/sort ở `projects.ts`. Validation chạy khi import/build. `status: draft` không resolve; case study `pending` không có detail route. Mỗi case ready cần năm section song ngữ, nguồn code ghim commit và các tham chiếu hợp lệ.
- Dictionary homepage dùng cùng schema trong `src/content/dictionaries.ts`.
- Blog/Lab ở `src/content/articles.ts`, kiểu `Article` trong `types.ts`. Chỉ `published` và có bản dịch locale mới resolve thành trang. Không thêm record mẫu vào production data.
- Khi có origin thật, sitemap liệt kê homepage, Projects index và các case ready đã published. Article/draft/shell khác vẫn không được liệt kê. Preview local tiếp tục noindex.

## SEO / môi trường

Mặc định chưa có `SITE_URL`: tất cả metadata `noindex`, robots disallow`/`, sitemap rỗng. Không tự đặt domain giả. `.env.example` mô tả origin; chỉ cấu hình `SITE_URL` khi đã có domain được duyệt. Đây là biến build-time với các trang SSG: thay đổi cần build lại. Các route shell vẫn `noindex` kể cả khi đặt origin.

Ảnh cá nhân có quyền riêng tư: không tự upload/deploy. Grading/crop nằm trong CSS theo00B; source byte-identical được giữ trong `public/images/`. Không có WebGL, CMS, analytics, backend form hoặc GitHub live sync.

Xem `docs/ARCHITECTURE.md` và `docs/M1_NOTES.md` cho quyết định kỹ thuật, phạm vi kiểm thử và phần việc M2. **Dừng sau M1; chưa có phê duyệt triển khai hoặc M2.**
