# Task 02B — Personal Identity

Ngày thực hiện: 13/11/2026. Baseline: `ba2c33ad4b91d7640c45ec86ad88f5eaffa7233d`. Working tree sạch trước khi làm; đọc README, toàn bộ design/, docs/, audit và báo cáo 02A. Giữ Next App Router, Tailwind, VI/EN, font self-host và ảnh gốc. Không khởi tạo lại dự án, cài dependency, push hoặc deploy. Commit Task02B được tạo sau quality gates; SHA trong bàn giao và outputs/M2-02B-QA/local-commit.txt.

## Đã triển khai

- `/vi/about`, `/en/about`: Identity Dossier, tên/vai trò chính, bio biên tập từ brief, hướng quan tâm AI/Computer Vision/Software Engineering; chức danh bổ sung tại Thạch Bồ; hai ảnh thật, sở thích và links đến Projects/Skills/Timeline.
- `/vi/skills`, `/en/skills`: Technical Equipment gồm 5 nhóm và 11 mục công nghệ. Mỗi mục có bối cảnh, phạm vi bằng chứng và link tới code/revision ghim commit. Không phần trăm, cấp expert, số năm, chứng chỉ hoặc kỹ năng suy từ tên repository.
- `/vi/timeline`, `/en/timeline`: ba mốc snapshot code, thứ tự thời gian; ngày từ commit timestamp, hiển thị UTC+7. Mô tả rõ không phải ngày bắt đầu hoặc phát hành. Thiếu mốc học tập/công việc thì hiện yêu cầu bổ sung, không lấp bằng dữ liệu giả.
- `/vi/contact`, `/en/contact`: Communication Terminal, địa chỉ email chọn được, mailto, nút sao chép có live feedback, fallback khi clipboard không có/bị chặn, ba social URLs chính xác. Không Instagram, form, backend hoặc tuyên bố mã hóa/bảo mật thực tế từ concept visual.
- Subnavigation nối bốn trang, breadcrumb, current state, keyboard focus, native anchors, reduced motion và no-JS fallback. Homepage About/Skills dùng nội dung mới và links tới trang đầy đủ; layout/font/ảnh theo thiết kế giữ nguyên. Không sửa code/data/styles Projects.

## Nguồn nội dung và giới hạn

Tên Võ Nhật Huy, Software Developer / AI Engineer, chức danh Thạch Bồ, sở thích, hướng quan tâm, email/social và hai ảnh do chủ sở hữu cung cấp trực tiếp trong các task. Không thu thập dữ liệu từ tài khoản cùng tên. Chức danh **Phó Chủ tịch công ty Thạch Bồ** dùng theo Task02B, thay hướng dẫn lịch sử M0 giữ tiếng Anh đến khi owner xác nhận. EN giữ “Vice President at Thạch Bồ”; không suy ra tư cách pháp lý, thời gian làm việc hoặc lịch sử công ty. Bio VI/EN là biên tập từ brief, cần owner review giọng điệu, không thêm học vấn/kinh nghiệm/giải thưởng.

Ảnh public/images/portrait-original.jpg và outdoor-original.jpg được tái sử dụng, không ghi vào file gốc hoặc tạo ảnh AI. Crop/grading là CSS đã có ở00B; caption/alt mô tả người và cảnh quan, không suy diễn địa điểm/ngày chụp. Frame có reserved dimensions, Next Image responsive và fallback ảnh lỗi có tên. Hai nguồn phải giữ hash như baseline.

### Công nghệ đã thấy trong repository

Khảo sát lại các file public được ghim ở02A, không chạy code upstream, không mở rộng audit sang repo private hoặc repo khác chỉ dựa tên. Các URL public của manifest/API được kiểm tra trực tuyến; nội dung implementation đối chiếu bản snapshot code trong work/02a-research và các nguồn của project records. Dữ liệu nguồn scratch không đưa vào commit.

| Nhóm | Công nghệ / bằng chứng | Giới hạn nhận định |
|---|---|---|
| Frontend | React/JavaScript: AI Waste App.jsx | Stack nhóm, chưa xác nhận phần Huy tự làm |
| Backend | Python/FastAPI: main.py; SQLite: database.py | Stack nhóm; không nhận Planned Stack PostgreSQL là implementation |
| Mobile | Flutter/Dart, Riverpod: Wake Up app.dart; Drift/SQLite: alarm_repository.dart; Flame/Forge2D: Merge Ball game loop | Code trong repo HuyVo117; non-fork không chứng minh tác giả duy nhất hoặc độ thành thạo |
| AI / ML | PyTorch/Grad-CAM: gradcam.py; Computer Vision/SSDLite: detector.py | Stack nhóm; không gán phần model của Bảo cho Huy; chưa chạy model hoặc đánh giá chuyên sâu |
| Developer Tools | Vite: frontend/package.json; Git/GitHub: public commit history | Manifest/lịch sử repo, chưa đánh giá workflow cá nhân |

Nguồn revision:

- Wake Up: [d60eee4 — pubspec](https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/pubspec.yaml), [app.dart](https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/app.dart).
- AI Waste: [00d9524 — API](https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/main.py), [Grad-CAM](https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/gradcam.py).
- Merge Ball: [2b15d26 — manifest](https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/pubspec.yaml), [game loop](https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game/merge_ball_game.dart).

11 mục là công nghệ/bối cảnh có bằng chứng, **không phải 11 kỹ năng cá nhân đã được đánh giá chuyên sâu**. UI phân biệt rõ repo HuyVo117, stack nhóm và lịch sử repository. Chưa có đủ bằng chứng để gán cấp độ chuyên sâu cho bất kỳ mục nào.

### Timeline không suy diễn ngày

| Repository snapshot | Timestamp nguyên gốc | Ngày hiển thị UTC+7 |
|---|---|---|
| Merge Ball | 2026-05-06T17:06:21Z | 07/05/2026 |
| Wake Up | 2026-10-22T02:44:58Z | 22/10/2026 |
| AI Waste | 2026-10-30T18:59:25Z | 31/10/2026 |

Nguồn là revision đã dẫn trong project data và audit02A, không phải ngày sửa README, ngày audit hoặc ngày giả định hoàn thành dự án. Ngày học tập, công việc, tham gia Thạch Bồ, bắt đầu/phát hành dự án vẫn chờ cung cấp.

## Kiến trúc / phạm vi tích hợp

`src/content/identity.ts` chứa bio, chức danh song ngữ, sở thích, UI copy, skill records và timeline resolver. Profile/social URLs tiếp tục ở profile.ts; loại bỏ mảng skill starter và timeline rỗng không còn được dùng. Source refs tái sử dụng project records02A qua resolver kiểm tra tồn tại ngay khi import/build. Timeline tự lấy commit timestamp từ records, không tạo ngày trùng lặp.

`PersonalPages.tsx` là server components và shell chung; `personal-page.tsx` là adapter locale/metadata. Chỉ CopyEmailButton là client mới; clipboard helper thuần để kiểm tra success/missing/denied. Không fetch GitHub hoặc dictionary API lúc runtime, không thêm UI/i18n/test dependency. Chỉ copy khi người dùng bấm; success tồn tại3 giây, aria-live polite; khi lỗi email vẫn hiển thị để chọn/copy thủ công. Tắt JS thì ẩn nút không hoạt động, mailto/social/nav/nội dung vẫn dùng được.

CSS mới scope `.personal-*` và classes identity; giữ tokens, font và motion fallback chung. PortraitFrame chỉ thêm prop chức danh optional để VI/EN dùng đúng copy. SectionPage loại bỏ nhánh shell của bốn trang đã thay bằng adapter riêng; Blog/Lab/Gallery/Gaming và Projects không đổi hành vi.

Sitemap thêm bốn trang hoàn chỉnh cho hai locale khi SITE_URL hợp lệ; metadata có canonical/hreflang theo helper hiện có. Local preview vẫn noindex, robots disallow và sitemap rỗng khi chưa có origin. Không đặt domain hoặc tự xuất bản.

## Quality gates

Kết quả cuối trên build cục bộ: **Build PASS, lint PASS (0 warnings), typecheck PASS, 22/22 unit tests PASS, browser smoke PASS**. Không cài hoặc thay đổi dependency/lockfile. Next build prerender30 static entries như cấu trúc hiện có.

- Unit: baseline M1/02A giữ nguyên; bổ sung exact owner/social data, VI/EN parity, skill references và team scope, timeline timestamp/thứ tự/UTC+7 (bao gồm đổi ngày), loại draft/record thiếu revision, locale paths và clipboard success/denied/missing API.
- Browser Chromium có sẵn trong môi trường, dùng `next start` cục bộ:66 page/viewport checks =40 identity (8 routes tại320/390/768/1024/1440),10 homepage,16 Projects/case studies. Không phát hiện tràn ngang ở phần tử/text; một H1/trang, html lang đúng, ảnh decode thành công và alt không rỗng, font load và preview noindex.
- 26 route nội dung M1/02A/02B trả200;6 URL locale/route/project/article/lab không tồn tại trả404;4 short aliases identity chuyển307 đúng bảnVI. Kiểm tra profile nav/category anchors bằng bàn phím, language switch, skip link, menu trap/Escape/restore focus, filterAND/empty/reset Projects ởVI/EN.
- Clipboard thật được ghi/đọc bằng API trình duyệt và kích hoạt qua Enter, có aria-live, giữ focus, reset3 giây và dùng lại; mô phỏng denied/missing API cho cả hai ngôn ngữ. Thử clipboard chờ lâu và nhấn liên tiếp: chỉ một write, focus giữ trên nút. Trong QA đã phát hiện và sửa mất focus do native disabled ở trạng thái busy; dùng aria-disabled với guard thao tác lặp.
- Exact email/mailto/social URLs đúng brief, Instagram không xuất hiện. No-JS vẫn đọc About, dùng mailto/social/nav và ẩn nút copy; reduced motion bỏ transition. Không browser page error. Hai ảnh khớp SHA-256 với nguồn owner và blob baseline; không thay ảnh gốc.

Bằng chứng tại outputs/M2-02B-QA:36 PNG (32 viewport/full page của bốn trang × hai locale × desktop1440/mobile390;4 ảnh clipboard success/fallback), smoke-results.json, image-integrity.json, source-evidence.json và logs build/lint/typecheck/unit/browser. Đã xem trực quan About desktop/mobile, Skills desktop/mobile, Contact desktop/mobile và Timeline desktop; giữ dấu tiếng Việt, crop và nhịp editorial. Screenshot là hình portfolio, không phải screenshot ứng dụng upstream, và không thay thế test tương tác.

Giới hạn: chưa chạy ứng dụng Flutter hoặc model AI upstream, chưa xác minh độc lập học vấn/kinh nghiệm/chức danh hoặc năng lực cá nhân. Chưa test thiết bị thật, Safari/Firefox, screen reader, zoom200%/400% hoặc field Core Web Vitals. Đây là smoke/accessibility cơ bản, không chứng nhận WCAG toàn diện hoặc kết quả performance thực địa.

## Chủ sở hữu cần review / bổ sung

1. Bio và cách dịch chức danh EN, crop hai ảnh và giọng điệu cá nhân. Chức danh đã được owner xác nhận trong Task02B; chưa kiểm chứng qua tổ chức độc lập, không thêm nhiệm kỳ/ngày vào timeline.
2. Học vấn và các mốc phát triển thật: tên mốc, ngày/tháng/năm có độ chính xác phù hợp, mô tả và nguồn hoặc xác nhận owner. Không yêu cầu cung cấp thông tin riêng tư để lấp chỗ trống.
3. Phạm vi công việc trực tiếp trong Wake Up/Merge Ball; “Huy” trong AI Waste có phải Võ Nhật Huy, phần đóng góp cụ thể và mức độ sử dụng từng công nghệ. Giữ nguyên credit Bảo/Minh từ02A; không biến stack nhóm thành năng lực cá nhân.
4. Chưa có dữ liệu để công bố kỹ năng chuyên sâu, chứng chỉ, số năm hoặc availability. Chỉ thêm khi có thông tin xác nhận; không cần thêm số liệu để trang có thể sử dụng.

Các mục screenshot sản phẩm/asset rights còn chờ từ02A không được tự giải quyết bằng ảnh giả trong02B. Chỉ dùng screenshot QA của website portfolio cho bàn giao này.

**Điểm dừng: Task02B. Không push, không deploy production, không chuyển02C.**
