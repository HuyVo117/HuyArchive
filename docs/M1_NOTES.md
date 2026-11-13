# M1 — Foundation Build Notes

## Phạm vi hoàn thành

M0/00B được người dùng duyệt trong TASK01. Đã đọc toàn bộ design/ và xây code mới tại workspace root; không sửa/ghi đè một codebase có sẵn (trước M1 chưa có package.json/source app). Design và outputs M0 được giữ nguyên.

- Next App Router + TypeScript strict + Tailwind/PostCSS; scripts dev/build/start/lint/typecheck/test và lockfile.
- Dark tokens, spacing, container, font WOFF2 self-host đúng ba family, hai ảnh thật + CSS crop/grading theo00B.
- Locale VI/EN, root layout đặt html lang, dictionary/content schema tách UI, alias route không prefix chuyển về VI.
- Header, Navigation, LanguageSwitcher, Footer, Section, CTAButton, SocialLinks, ProjectCard, Tag, MetaLabel, PortraitFrame/ImageBlock, EmptyState.
- Homepage VI/EN: Hero, ba Selected Projects, About/Skills, Lab/Blog empty states, Personal World, Contact. Giữ hierarchy, typography, credit và crop của bản duyệt. Không 3D hoặc animation phức tạp.
- Route shells cho about/projects/projects detail/skills/timeline/lab/lab detail/blog/blog detail/gaming/gallery/contact. Unknown/draft/untranslated content trả404.
- Semantic landmarks, một H1/page, skip link, focus ring, mobile dialog keyboard/scroll lock, no-JS nav, reduced motion và ảnh lỗi có fallback.
- Metadata title/description, robots/sitemap preview-safe, favicon riêng theo brand. Không domain giả hoặc tracking.

## Dependencies

Runtime: Next16.4.6, React19.3.1, React DOM19.3.1. Dev: TypeScript5.9.3, Tailwind4.3.5, @tailwindcss/postcss4.3.5, PostCSS8.5.32, ESLint10.14.0, @eslint/js10.0.1, typescript-eslint8.72.2, @next/eslint-plugin-next16.4.6, eslint-plugin-react-hooks7.1.1 và @types/node/react/react-dom. Không UI kit/motion/i18n/test framework mới. Browser QA dùng Playwright/Chromium sẵn trong môi trường, không thêm vào runtime dependency.

Xem ARCHITECTURE.md cho overrides minimatch và lý do dùng các lint plugin trực tiếp. `npm audit` trên cây dependency cuối hiện không báo vulnerabilities; đây là snapshot tại thời điểm làm M1, không cam kết cho tương lai.

## Route behavior

Hai homepage,18 section pages và6 project starter pages =26 trang có nội dung khởi đầu. Article route files có sẵn nhưng chưa tạo URL bài cụ thể vì blog/lab chưa có published record.13 short-path aliases (root,9 section paths,3 detail patterns) chuyển307 về VI. Chưa có CMS hoặc fetch GitHub runtime.

Header homepage đi anchor theo thiết kế; header trên trang riêng đi index route. Case card title chưa link tới detail shell vì chưa có case study hoàn chỉnh; source repo là hành động rõ ràng. Các detail shell có thể truy cập bằng URL, hiển thị credit và thông báo starter, không đóng vai bài hoàn chỉnh. Tiếp tục ghi thận trọng về phạm vi Wake Up, “Huy” trong repo nhóm và quyền asset Merge Ball; duyệt visual không được xem là bằng chứng code contribution mới.

## Validation

Lint, TypeScript và7 unit tests đã pass. Next build cuối đã pass và tạo30 static entries (26 trang nội dung, global404, robots, sitemap cùng internal output). Browser smoke test cuối đã pass:

- 26 trang starter trả200;5 URL locale/route/slug không tồn tại trả404 thực sự;13 alias trả307 đúng đích VI.
- 10 lượt layout: VI/EN tại320/390/768/1024/1440, không phát hiện tràn ngang ở element/text; mỗi homepage một H1, font đã load và ảnh decode thành công.
- Skip link chuyển focus tới main; menu mở/đóng, Tab/Shift+Tab giữ focus, Escape trả focus về trigger, link anchor đóng menu và mở khóa scroll.
- VI→EN trên project detail giữ slug/query/hash và đổi html lang; reduced motion bỏ transition; tắt JS vẫn có nội dung và nav fallback, không nút menu chết.
- Local noindex, robots disallow và sitemap không liệt kê draft; không page error trong browser.

Trong QA, ảnh lazy dưới fold được yêu cầu tải trước khi chụp full page; hành vi app mặc định vẫn lazy-load About. Phát hiện ban đầu: native dialog cho phép Shift+Tab rời vùng DOM; đã bổ sung vòng focus tường minh và kiểm tra lại thành công. Khác biệt visual được sửa khi review: Projects/About ngắt heading hai dòng như00B, tránh dồn thành một hàng.

Unit tests bảo vệ locale/path, giữ slug/query/hash khi đổi ngôn ngữ, loại draft/untranslated/unknown article, lookup project, dictionary parity và noindex/canonical policy. Không snapshot test chỉ phản chiếu markup.

Ảnh và JSON kiểm tra cục bộ nằm outputs/M1-QA/. Browser screenshot không phải chứng nhận accessibility đầy đủ hoặc metric performance field. Không test bằng thiết bị thật, Safari/Firefox hoặc screen reader; chưa đo Core Web Vitals thực tế, chưa cam kết budget JS/font. Text zoom200% và reflow400% chưa được chứng nhận. 320px là kiểm tra layout hẹp, không thay thế toàn bộ thao tác zoom thực tế.

## Những gì còn cho M2

1. Viết case studies thật, bổ sung screenshot được duyệt và xác nhận credit/phạm vi/asset rights.
2. Bổ sung Lab/Blog/timeline/gaming/gallery khi có dữ liệu thật; mở rộng sitemap/publication policy cùng nội dung.
3. Hoàn thiện motion theo spec sau khi UX cơ bản được review, thêm kiểm thử accessibility/thiết bị/browser và tối ưu performance có đo lường.
4. Review sâu copy EN và UI trang độc lập, trạng thái lỗi/interaction; nâng global-not-found khi Next có API ổn định tương đương.
5. Domain, publish policy và deploy chỉ thực hiện khi có yêu cầu riêng.

**M1 dừng ở foundation. Không triển khai production, không push GitHub, không tự chuyển M2.**
