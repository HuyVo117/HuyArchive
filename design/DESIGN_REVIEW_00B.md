# TASK 00B — HUY // ARCHIVE — Final Visual Design Review

13/11/2026 · Milestone 0 · High-fidelity static proposal, chờ chủ sở hữu duyệt.

## Kết quả

Bốn mockup PNG dùng ảnh thật và typography đúng: Desktop Hero1440×900, Desktop Full Page1440×5511, Mobile Hero390×844, Mobile Full Page390×6650. Full page có Identity, Selected Case Files, About & Skills, AI Lab & Ghi chép, Personal, Future Room, Contact & Footer. Đây là thiết kế high-fidelity tĩnh cho review; không phải website hoặc prototype chức năng đã hoàn thiện.

Đã đọc toàn bộ tám tài liệu design/ của M0. Giữ nguyên sáu tài liệu yêu cầu và GITHUB_AUDIT.md; chỉ cập nhật REVIEW_NOTES.md và tạo tài liệu này. Những mô tả thiếu ảnh/font/full page trong bộ M0 là trạng thái lịch sử. Review này mô tả visual mới để owner duyệt trước khi điều chỉnh đặc tả triển khai.

## Cải tiến so với M0

| Trước | 00B | Mục đích |
|---|---|---|
| Slot ảnh chờ cung cấp | Portrait thật + ảnh ngoài trời thật | Danh tính đúng người, không ảnh thay thế |
| Times New Roman / Arial / Consolas | Playfair Display / Be Vietnam Pro / IBM Plex Mono | Đúng metric và dấu tiếng Việt |
| Hai frame hero | Bốn frame hero/full page, đủ bảy section | Review được toàn hành trình |
| Frame nền phẳng | Ánh đỏ nền nhẹ, lớp ảnh offset, frame corners, serial hồ sơ | Chiều sâu tiết chế, không lạm dụng HUD |
| Project mới ở đặc tả | Card chữ có summary, stack, nguồn và contribution | Bằng chứng rõ, không giả screenshot |
| Chưa có ảnh breakpoint | Render năm chiều rộng + đo layout/font/target | Bằng chứng bố cục, không đánh đồng interaction QA |

## Art direction

Kho lưu trữ được biên tập, không mô phỏng máy tính hacker. Serif lớn tạo chất điện ảnh; sans rõ cho tiếng Việt; mono chỉ dùng metadata. Điểm đỏ làm dấu kết thúc tên và tab hồ sơ. Không neon/glitch, tọa độ giả, camera status, số kinh nghiệm hay dữ liệu sinh trắc. Dùng nguyên palette #090A0C / #181A1F / #B93A41 / #EAE7E0 / #858C96.

Hero hai cột bất đối xứng trên desktop, một cột đọc trước ảnh trên mobile. Nền sáng của portrait được giữ đúng nguồn; phần xung quanh tối, có bóng và lớp ảnh offset. Không AI xóa nền để biến ảnh thành một cảnh noir khác. Full page dùng nhịp phân cách, khoảng thở và case file chữ. Sơ đồ vector ở Future Room chỉ là hình ý niệm, có nhãn “Concept / Chưa triển khai”, không giả ảnh chụp một sản phẩm3D đã xây.

## Ảnh và bảo toàn diện mạo

Nguồn Hero: `395174036_331050012843333_7920353868310581137_n.jpg`,586×879px. Nguồn About: `471062264_1229015091729083_6644761299929020466_n.jpg`,953×960px. Không ghi vào file gốc trong Pictures. Bản sao nguồn và SHA-256 có trong gói, hash gốc và bản sao giống nhau.

Đã thử built-in imagegen hai lần, yêu cầu chỉ grading nhẹ và giữ nguyên identity. Kiểm tra output thấy tái tạo chi tiết da/tóc, không đạt yêu cầu bảo toàn diện mạo. Hai output này bị loại; không dùng và không đóng gói. Bản cuối sử dụng trực tiếp ảnh gốc với filter/crop ở lớp hiển thị. Không beautification, face swap, chỉnh mắt/tóc/kính, mirror, generative upscaling hoặc background replacement. Không dùng Python chỉnh ảnh.

Grading cuối là điều chỉnh hiển thị không phá hủy: Hero `saturate(.84) brightness(.94) contrast(1.025)`; About `saturate(.86) brightness(.96) contrast(1.025)`. Chỉ giảm saturation/exposure nhẹ, không biến đổi hình học. Skin tone tự nhiên; kính, tóc và gương mặt vẫn từ nguồn gốc. Bốn crop xuất là PNG mới, không thay ảnh nguồn.

| Ảnh | Desktop | Mobile390 | Lý do |
|---|---|---|---|
| Portrait | 440×540, cover, position50% 6% | 342×300, cover, position50% 8% | Slot224px của M0 quá thấp để giữ cả tóc/cằm, nên tăng cao |
| Outdoor | 440×550,4:5, position48% 50% | 342×256.5 CSS px,4:3, position50% 32% | Giữ đầu/kính/cử chỉ tay và một phần cảnh quan; raster làm tròn cao257px |

320px: portrait280×300;768px:440×540;1024px:340×480. Scale đều, không kéo giãn. File crop ở outputs/00B-assets/. Frame portrait rộng440px không vượt bề rộng586px của ảnh nguồn, không cần tăng độ phân giải AI. PNG xuất1×; chưa có asset production2×/srcset. Owner vẫn cần duyệt crop và cảm nhận grading.

## Typography và responsive

Playfair Display500 normal/italic; Be Vietnam Pro400/500/600; IBM Plex Mono400/500. Font được tải từ Google Fonts vào tài nguyên thiết kế offline, kèm license OFL. Không cài package hoặc font hệ thống. Có file Playfair italic thật. H1:96/112 tại1440,48/58 tại390; body16/28 desktop,16/26 mobile; H2:48/60 và34/44; system label12/20. Contact là display phụ72/88 desktop và48/58 mobile.

1024px dùng H1 76/92 để giữ hai cột.768px chuyển hero một cột, H1 96/112 và ảnh440px;390 và320 dùng48/58. Đây là các lựa chọn responsive mới đề xuất duyệt, không đổi font family. Header mobile64px, desktop88px. Margin1440 là72px; mobile390 là24px;320 là20px.

| Viewport | Layout đã render | Full-page height | Overflow ngang |
|---|---|---|---|
| 320 | Một cột; hai CTA xếp dọc | 6940px | Không phát hiện |
| 390 | Một cột; CTA cùng hàng; portrait300px cao | 6650px | Không phát hiện |
| 768 | Hero một cột, ảnh440px; case reflow | 7024px | Không phát hiện |
| 1024 | Hero hai cột, ảnh340px, roles hai dòng | 5464px | Không phát hiện |
| 1440 | Hero hai cột, ảnh440px; case ba cột | 5511px | Không phát hiện |

Chiều cao theo nội dung, không cắt chữ để các breakpoint có cùng chiều dài. Ở390×844 có tên, roles, intro, CTA, social và portrait trong màn đầu; caption danh tính/Thạch Bồ tiếp tục ngay sau fold.320px hero dài hơn vì CTA hai hàng. Hero PNG là viewport crop của cùng full-page board, không phải bố cục riêng không khớp.

## Nội dung và links

Tên Võ Nhật Huy giữ dấu; Software Developer / AI Engineer là vai trò chính. Thạch Bồ chỉ nằm ở caption/About như vai trò bổ sung. Chấm đỏ sau HUY là trang trí có aria-hidden, không thay tên dữ liệu.

Copy hero rút gọn để mobile gọn hơn: “Tôi là Huy, làm việc với phần mềm và AI. Nơi lưu lại dự án, thử nghiệm và những điều tôi đang khám phá.” Đây là đề xuất biên tập cần owner duyệt so với CONTENT_MAP.md; chưa sửa bản đồ nội dung gốc.

Social đúng nguồn người dùng: GitHub `https://github.com/HuyVo117`; LinkedIn `https://www.linkedin.com/in/huy-vo-b72945326/`; Facebook `https://www.facebook.com/VoNhatHuy117`. Email `mailto:nhathuy1172005@gmail.com`. Source/QA link map đã đối chiếu các đích này; PNG không chứa hyperlink hoạt động.

Wake Up ghi repo HuyVo117, phạm vi cá nhân chờ xác nhận, không “sole creator”. AI Waste ghi đồ án nhóm/repo giabaoqh; Huy Team Leader theo README; Bảo model/dataset; Minh frontend/backend/integration; danh tính Huy cần owner xác nhận. Stack AI được ghi là stack nhóm. Merge Ball ghi cá nhân/developer theo README và quyền asset cần xác nhận. Không metric tự suy diễn. Giữ khảo sát M0, không coi00B là lần audit lại toàn bộ code/commit.

Không screenshot dự án vì chưa được cung cấp; card chữ là biến thể có chủ đích. Lab/Journal có trạng thái chưa xuất bản, không bài mẫu/ngày giả/Read more giả. Personal chỉ dùng sở thích từ brief; không game rank, artwork anime chưa có quyền hoặc timeline giả. Ảnh ngoài trời đã xuất hiện ở About; không lặp ảnh để lấp Gallery.

## Bằng chứng chất lượng và giới hạn

Render bằng Chromium1228 và Playwright/Sharp có sẵn trong bundled runtime; không chạy install. QA JSON lưu document width, phần tử tràn, font loaded, font thật từ Chrome DevTools, kích thước ảnh, target size và links. QA có ảnh của cả năm breakpoint. Đã mở trực quan các hero, overview và detail strips Projects/About; kiểm tra dấu tên, crop, thứ bậc chữ, wrap, credit. Font thật đã xác nhận cho H1, serif italic, paragraph, system label và caption, không chỉ font-family khai báo.

Text sáng trên nền chính16.037:1; muted trên raised5.130:1; CTA sáng trên đỏ4.541:1. Cặp CTA sát ngưỡng4.5: không giảm opacity hoặc phủ overlay lên nhãn. Không chữ nhỏ đỏ trên nền tối. Caption nằm ngoài ảnh hoặc trên nền tối đặc. Bỏ grain ở bản final để giữ độ rõ. Viền trang trí thấp contrast không là dấu hiệu duy nhất của control. Chi tiết bảng contrast giữ trong REVIEW_NOTES.md.

CTA/social links và hình học VI/EN/Menu được đo tối thiểu44×44px; CTA48px cao. **Kiểm tra hình học không chứng minh control hoạt động.** VI/EN và Menu là trạng thái visual, không có logic mở menu, dịch, clipboard hoặc page transition. Native anchors/source links chỉ hỗ trợ đúng đích trong board, không biến nó thành website production.

Chưa kiểm chứng hover/focus behavior, screen reader, keyboard trap, motion/reduced motion runtime, thiết bị thật, Safari/Firefox, text zoom200%/400%, performance hoặc SEO runtime. Không báo Lighthouse score. Visual EN chưa dựng; copy VI/EN vẫn trong CONTENT_MAP.md. Các kiểm tra này thuộc prototype/implementation được duyệt sau, không lấy PNG làm bằng chứng đạt.

## Cần chủ sở hữu phê duyệt

1. Bố cục editorial, chấm đỏ, nền sáng portrait trong khung noir, crop/grading hai ảnh.
2. Caption dưới fold ở mobile, hero dài hơn tại320, nhịp toàn trang nhiều khoảng thở.
3. Copy hero rút gọn, chức danh tại Thạch Bồ và các mức chữ responsive.
4. Phạm vi Wake Up, danh tính Huy ở repo nhóm, credit và quyền asset Merge Ball. Nếu muốn card ảnh, cần screenshot thật.
5. Giữ empty-state Lab/Journal hay ẩn đến khi có nội dung;3D tiếp tục concept-only, không CTA tới trang trống.

## Bàn giao và điểm dừng

ZIP mới chứa design/ (9 Markdown), mockups/ (4 frame + overview), image-crops/, QA/ và design-source/ (board offline + ảnh/font/license). Board chỉ là nguồn thiết kế để chỉnh và tái render, không framework scaffold, app routes, backend, deploy config hoặc website production. Không trộn PNG cũ vào bộ mockup mới; bộ M0 giữ nguyên.

**Dừng tại Milestone 0 để review. Không tự bắt đầu Milestone 1.**
