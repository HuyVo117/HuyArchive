# HUY // ARCHIVE — Architecture / M1

## Quyết định nền tảng

Next.js16.4.6 App Router, React19.3.1, TypeScript5.9.3 strict, Tailwind4.3.5 qua PostCSS. Chỉ ba runtime dependency: next/react/react-dom. Không UI kit, icon library, motion library, i18n runtime hoặc CMS. `package-lock.json` khóa toàn bộ dependency tree; dùng `npm ci` để tái lập.

Các phiên bản Next/React/Tailwind được đối chiếu registry tại phiên làm việc. TypeScript5.9 dùng bản ổn định trong dải mà typescript-eslint hiện hỗ trợ; không chọn TypeScript7 chỉ vì có tag mới nhất. Lint dùng ESLint10, TypeScript recommended rules, React Hooks và plugin Next Core Web Vitals trực tiếp. Không dùng eslint-config-next vì các plugin React/import/a11y trong gói đó hiện khai báo peer range tới ESLint9. Cấu hình trực tiếp tránh peer conflict và loại hơn150 package phụ không cần cho M1. Accessibility vẫn cần browser/manual QA, không coi lint như chứng nhận WCAG.

Npm overrides ba nhánh `@typescript-eslint/typescript-estree`, `eslint`, `@eslint/config-array` lên minimatch11.0.1 để xử lý advisory GHSA-g3hv-75wg-m249 trong dev tooling. Không nâng runtime/framework bằng `audit fix --force`. Đã xác nhận lint dùng dependency tree này. Đây là exception cần xem lại khi upstream cập nhật dependency range.

## Routing / i18n

`src/app/[locale]/layout.tsx` là root layout với `html lang` đúng VI/EN. `generateStaticParams` + `dynamicParams=false` chỉ tạo hai locale. Homepage, chín section route và ba project starter ở mỗi locale được prerender thành HTML; không cần request-time dictionary service.

Route files của section là adapter nhỏ gọi factory dùng chung, không gom mọi URL vào catch-all. Các route detail có adapter và publication lookup riêng. Các alias không prefix nằm trong next.config.ts, chuyển307 về `/vi/...`; đây là alias tương thích với TASK01, canonical path vẫn locale-prefixed theo sitemap thiết kế. Không tự detect ngôn ngữ bằng IP hoặc overwrite lựa chọn người dùng.

Không root layout chung phía trên `[locale]`, để tránh đọc headers/cookie khiến tất cả route trở thành dynamic chỉ để đặt `html lang`. Next `global-not-found` được bật bằng `experimental.globalNotFound`: tính năng experimental được cô lập cho404 toàn site, cần theo dõi khi nâng Next. File404 có HTML/CSS riêng và link về cả hai locale. Local not-found xử lý nội dung bị thiếu; slug lạ không fallback sang project có thật.

LanguageSwitcher là link native tới locale tương đương. Khi click có JS, thay href bằng path hiện tại gồm query/hash; khi no-JS link server vẫn chuyển đúng route/slug (query/hash không được đảm bảo giữ trong fallback). Không cần i18n provider/context hoặc thư viện dịch. Dictionary typed dùng schema VI làm cơ sở, EN phải có đủ keys; content là server-side props, chỉ nav labels được truyền cho Header client.

## Component boundaries

- Server Components: homepage, section/detail pages, Footer, Section, CTAButton, SocialLinks, ProjectCard, Tag/MetaLabel, PortraitFrame, EmptyState và các section homepage.
- Client Components: Header (dialog native, pathname), LanguageSwitcher (pathname/query/hash), ImageBlock (Next Image và error fallback).
- Header dùng Navigation chung cho desktop/dialog/no-JS. Native modal hỗ trợ inert background; Tab/Shift+Tab wrap tường minh; Escape/Close đóng và khôi phục focus; khóa scroll chỉ lúc mở; resize về desktop đóng menu.
- Không animation reveal có thể giấu nội dung trước hydration. Chỉ có micro-interaction nhẹ, reduced-motion CSS bỏ transform/transition.

Page factory chỉ xử lý locale/content/metadata glue, không chứa nội dung cá nhân. Homepage section functions nhận locale và lấy dữ liệu dictionary/profile/projects. About và Skills dùng chung giữa trang chủ và route độc lập; Lab/Blog hiển thị EmptyState, không tạo giả bài published.

## Content contract

`types.ts` định nghĩa Localized, Project, Article, PublicationStatus, TimelineEntry. Project có owner/type/source/evidence/verifiedAt/stackScope/status và bản dịch credit riêng; không suy luận ownership từ account chứa repo. `starter` cho phép card hồ sơ ban đầu nhưng detail shell vẫn noindex và thông báo chưa phải case study đầy đủ. `draft` không resolve ra public project.

Blog/Lab dùng mảng rỗng tới khi có bài thật. Lookup chỉ trả bản ghi published và có bản dịch locale; unknown/untranslated/draft trả404. Future content có trường paragraphs/date nhưng không có Markdown renderer/MDX dependency ở M1. Thêm rich content/CMS chỉ khi scope sau yêu cầu. Timeline rỗng, không tự tạo mốc học tập hoặc việc làm.

## Theme, font và ảnh

`tokens.css` là nguồn semantic colors, font families, spacing4px và motion tokens. Tailwind `@theme inline` ánh xạ các token thành utility (`bg-archive-bg`, `text-archive-text`, `font-sans/serif/mono`...). `approved-layout.css` giữ composition00B, đổi đa số length sang rem; `globals.css` chứa component integration, focus/menu/route states và reduced-motion. Semantic classes dùng cho composition phức tạp, tránh lặp utility dài ở mọi page. Dark theme mặc định, không thêm theme switch ngoài scope.

Font WOFF2 tự host đủ Vietnamese/Latin và các subset nguồn, weights/styles khớp00B, có OFL licenses. CSS unicode-range chỉ tải subset cần dùng, font-display:swap. Không gọi Google lúc runtime hoặc build. Next Image có sizes, reserved frame, hero preload, About lazy và quality90; crop/grading dùng CSS đúng00B. Hai ảnh public được copy nguyên byte từ nguồn, không dùng imagegen derivatives. Nếu ảnh lỗi sau hydration: render alt text trên panel, caption vẫn còn; no-JS vẫn có HTML alt/caption.

## SEO / publication boundary

Metadata helper có title/description theo locale. Mặc định local noindex; không canonical hoặc OG absolute URL dựa vào domain giả. `SITE_URL` chỉ chấp nhận origin HTTP(S) không user/password/path/query/hash. Khi được cấu hình và build lại: homepage có canonical/hreflang/OG, sitemap liệt kê hai homepage. Shells vẫn noindex. Article metadata chỉ nêu những locale thật sự có nội dung; sitemap M1 chưa liệt kê article, cần mở rộng cùng nội dung M2. Robots là placeholder bảo vệ preview, không là cơ chế kiểm soát truy cập.

Không analytics, cookies theo dõi, liên hệ backend, tài khoản, GitHub live fetch, route3D hoặc production hosting configuration. M1 khởi tạo và hoàn thiện foundation theo TASK01, không thực hiện backlog M2.

## Tham chiếu kỹ thuật

- [Next App Router installation](https://nextjs.org/docs/app/getting-started/installation).
- [Next internationalization và locale root layout](https://nextjs.org/docs/app/guides/internationalization).
- [Global not-found cho dynamic root segment](https://nextjs.org/docs/app/api-reference/file-conventions/not-found).
- [Tailwind PostCSS](https://tailwindcss.com/docs/installation/using-postcss).

Các quyết định khác M0: TASK01 hiện cho phép scaffold/install; URL `/blog` thay ý tưởng `/journal`, route gaming/gallery/skills/timeline riêng; route shells được phép tồn tại nhưng noindex; không dựng phòng3D dù00B có concept panel. Giữ nguyên tài liệu thiết kế như baseline lịch sử và ghi khác biệt tại đây.

## Cập nhật Task02B

Bốn route identity dùng personal-page.tsx và server shell PersonalPages.tsx, thay các nhánh section shell M1. Content nằm identity.ts (VI/EN, skill references); profile/social vẫn ở profile.ts. Skill evidence resolve nguồn từ project records02A; timeline derive commit timestamp, không suy ra employment/release. Đã bỏ skills starter và timeline rỗng khỏi profile.ts. CopyEmailButton là client island mới, chỉ nhận email và năm nhãn UI, không serialize toàn bộ dictionary. Clipboard chỉ chạy theo thao tác người dùng; unavailable/denied có manual fallback và email luôn chọn được. Giữ focus trong trạng thái busy bằng aria-disabled và guard thao tác lặp.

Sitemap/metadata mở rộng bốn identity pages cho VI/EN khi có SITE_URL; preview không origin vẫn noindex. CSS identity scope riêng; PortraitFrame thêm prop optional chức danh song ngữ. Không dependency mới, fetch runtime, backend hoặc thay đổi Projects. Báo cáo/giới hạn tại M2_02B_REPORT.md; phần M1 ở trên là lịch sử kiến trúc, không trạng thái hiện tại.
