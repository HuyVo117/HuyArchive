# TASK 02A — Projects & Case Studies

Ngày đối chiếu: 13/11/2026 (Asia/Bangkok). Phạm vi: Projects VI/EN và ba case study. Không khởi tạo lại app, không thêm dependency, không push/deploy hoặc chuyển Task02B.

## Preflight / Git

Đã đọc README, docs/, toàn bộ design/ và GitHub Audit M0; kiểm tra source/test M1. Workspace ban đầu chưa có `.git`, nên `git status` và `git log` trả “not a git repository”. Đã khởi tạo Git cục bộ và lưu baseline M1 tại `87f1e9a` trước khi sửa code. Đây không phải scaffold lại ứng dụng. Baseline giữ code/tài liệu/ảnh/font có sẵn, bỏ qua node_modules/.next/work/outputs theo gitignore.

Commit dùng identity kỹ thuật `Codex <codex@localhost>`, không giả danh chủ sở hữu. Commit riêng Task02A được tạo sau quality gates; SHA được ghi trong báo cáo bàn giao cuối. Không cấu hình remote. `next dev` tự sinh AGENTS.md từ framework; đã đọc hướng dẫn và docs Next trong node_modules/next/dist/docs, giữ file hướng dẫn này cùng commit thay vì sửa cấu hình framework để vô hiệu hóa nó.

## Triển khai

- Projects index VI/EN: header editorial/cinematic, featured files, cards dạng hồ sơ, hai bộ lọc kết hợp AND, đếm kết quả, reset và empty state. Không cần hover để thấy summary/credit/link. Select/links dùng bàn phím, focus rõ. Reset từ empty state đưa focus về category. No-JS hiển thị mọi card, ẩn control lọc không hoạt động và có thông báo.
- Ba case study VI/EN: overview, mục tiêu, tiếp cận, kiến trúc, implementation highlights, constraints, media, contribution/credits, các điểm cần xác nhận và danh sách nguồn ghim commit. Table of contents có anchor focus được. Không bịa câu chuyện “tôi đã học được” của chủ sở hữu; lessons cá nhân được ghi chờ xác nhận.
- ProjectCard dùng chung với homepage: thêm link case khi ready, giữ source GitHub riêng; không link lồng nhau. Nguồn dữ liệu mới cập nhật các thông tin project mà homepage tiêu thụ, không thay layout/ảnh/font hoặc module Blog/Lab/Contact.
- Index và detail vẫn SSG. Chỉ filter là Client Component; cards được render server rồi truyền ReactNode cho explorer, không đưa toàn bộ text của các case vào client module. Không thêm runtime GitHub fetch, thư viện UI, schema hoặc filter mới.
- Metadata riêng Projects/case study, không lấy portrait cá nhân làm cover sản phẩm. Khi chưa có SITE_URL vẫn noindex; khi có origin thật và build lại, sitemap có homepage/index/case published+ready. Không tự công bố hoặc thiết lập domain.

## Source audit — ba repository public, non-fork

Metadata GitHub được kiểm tra qua connector; code tải bằng API/raw công khai không token để đọc, không chạy script từ repository. Không đọc repo private hoặc công bố tài liệu nội bộ. Source trong `work/02a-research/` là scratch bị gitignore, không copy toàn bộ code upstream vào portfolio.

| Hồ sơ | Revision đã chốt | Phạm vi |
|---|---|---|
| Wake Up | `d60eee4c06776ce9d1ed5b68d895f6dd50932a0a` | `wake_up/`, Flutter/Riverpod/GoRouter/Drift, scheduler/challenge/world clock |
| AI Waste Classification | `00d95248267dec2312047f03dc9f38d460484c1e` | React/Vite JSX, FastAPI, PyTorch, SQLite, Grad-CAM và detector |
| Merge Ball Game | `2b15d264a878945d532571cc1fd279771a4c8e47` | Chỉ `merge_ball/`, Flutter/Flame/Forge2D; không gán tính năng từ thư mục Fall Game |

Mỗi record có source URLs đầy đủ trỏ tới revision này. Dữ liệu GitHub metadata cho biết cả ba repository là public và non-fork; điều đó không chứng minh tác giả duy nhất. **Xác minh ở đây là static source review, không phải chạy/kiểm thử sản phẩm gốc hoặc xác minh quyền tác giả toàn bộ.**

### Wake Up — những gì code cho thấy

- [Scheduler Android](https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/alarms/data/android_alarm_scheduler.dart) tạo AlarmSettings và gọi Alarm.set; có cancel/reschedule/permission paths.
- [NextAlarmCalculator](https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/alarms/domain/next_alarm_calculator.dart) tách one-time/repeating và tìm ngày kế tiếp; AlarmRepository dùng Drift; challenge factory/flow và ringing screen có các nhánh tương ứng.
- [Adapter iOS](https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/features/alarms/data/ios_alarm_scheduler.dart) còn TODO AlarmKit và version check chưa hoàn thiện. Không mô tả iOS đã hoạt động.
- [app.dart](https://github.com/HuyVo117/Alarm-Clock-/blob/d60eee4c06776ce9d1ed5b68d895f6dd50932a0a/wake_up/lib/app.dart) cố định locale vi dù có delegates. Manifest khai báo Dart `^3.13.5`/version `0.7.0+3`, khác phần yêu cầu SDK cũ trong README. Không lặp số test passed hoặc khẳng định báo thức luôn đáng tin cậy trên thiết bị.

### AI Waste — khác biệt README / implementation

- [main.py](https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/main.py) có API single/URL/batch, history/export/feedback, health và detection; frontend App.jsx có các lời gọi tương ứng.
- [database.py](https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/database.py) dùng sqlite3. PostgreSQL/Supabase trong Planned Stack không được đưa lên như implementation.
- Danh sách class đọc từ checkpoint; default hiện có `medical`. Không lặp mô tả cố định sáu lớp hoặc accuracy/calibration cũ của README/GUI. Không tự nhận đã tái lập model, checkpoint, dataset hoặc benchmark.
- [detector.py](https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/backend/app/detector.py) dùng SSDLite320-MobileNetV3, không suy ra YOLO từ tên repo khác. Grad-CAM có module thật với gradient/activation hooks.
- Tree public đã khảo sát không có `mobilenetv3_best.pth`; code có degraded health/503 khi model không nạp. Không bật inference demo trong portfolio.
- [README credit](https://github.com/giabaoqh/ai-waste-classification/blob/00d95248267dec2312047f03dc9f38d460484c1e/README.md): Huy—Team Leader; Bảo—AI Model & Dataset; Minh—Backend/Frontend/Integration. Giữ đúng phân công; danh tính Huy và phạm vi cụ thể còn cần owner xác nhận.

### Merge Ball — phạm vi đúng module

- [Game loop](https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game/merge_ball_game.dart) có drag/tap, spawn/drop cooldown, merge queue và reset/game-over overlay.
- [Ball](https://github.com/HuyVo117/MergeBallGame/blob/2b15d264a878945d532571cc1fd279771a4c8e47/merge_ball/lib/game/components/ball.dart) queue các cặp cùng level; processing bỏ cặp trùng/đang merging; timer vượt deadline dùng ngưỡng từ config. Điểm cao thấy trong biến highScore, chưa xác minh lưu bền; không quảng bá cloud save/leaderboard.
- Thư mục Fall Game là chương trình khác, không dùng để mở rộng tính năng case này. Không chạy APK, không đo FPS hoặc xác nhận mọi asset thuộc Huy; cá nhân/developer được ghi “theo README”.

## Data system / validation

`project-types.ts`: ID/slug/title, summary/description VI/EN, category/technologies, publication status và development status riêng, ownership/attribution/credits, links, snapshot, cover/screenshots, missingAssets, timeline, featured/order, sources và case sections.

`project-records.ts` chứa nội dung; `project-schema.ts` parse unknown, kiểm tra ở module load/build: unique ID/slug/order, enum, date/SHA, đủ VI/EN, URL HTTPS không credential, owner khớp GitHub, public-only, fork/upstream attribution, local image path/size/alt VI/EN, pinned repository sources, section/source reference hợp lệ. Ready case cần năm section có code evidence. Schema kiểm tra cấu trúc; authenticity và quyền asset vẫn cần audit người thật.

`projects.ts` chỉ trả published và sort theo displayOrder; detail lookup thêm điều kiện ready. Filter helper thuần kiểm tra category AND technology, không mutate dữ liệu. Không đưa draft, case pending hoặc slug lạ thành bài thật. Chưa có demoUrl/cover/screenshot nào vì chưa xác minh được tài sản phù hợp.

## Credit / media còn thiếu — cần chủ sở hữu quyết định

| Dự án | Credit / nội dung cần xác nhận | Media cần bổ sung |
|---|---|---|
| Wake Up | Phạm vi cá nhân, cộng tác viên, bài học thực tế; không mặc định sole creator; tình trạng iOS | Alarm list, ringing và challenge từ build thật |
| AI Waste | “Huy” là Võ Nhật Huy? Phần công việc cụ thể; giữ credit Bảo/Minh; điều kiện model/weights và lessons | Upload, kết quả Grad-CAM và history từ build thật |
| Merge Ball | Phần code tự làm, nguồn/giấy phép asset, bài học; phân biệt Fall Game | Gameplay, score overlay, game-over từ build thật |

Ảnh tìm trong tree: Wake Up/Merge Ball có launcher/web icons; AI Waste có icons và hero artwork. Không coi chúng là screenshot sản phẩm. Vì chưa có capture thật, UI dùng placeholder hồ sơ có nhãn chờ screenshot. Không dùng imagegen hoặc dựng lại UI để giả bằng chứng. Ảnh QA trong outputs là ảnh **website portfolio**, không phải ảnh các ứng dụng được giới thiệu.

## Quality gates

Kết quả cuối trước commit: **Build PASS, lint PASS (0 warnings), typecheck PASS, unit tests 15/15 PASS, browser smoke PASS** trên server build cục bộ. Evidence ở outputs/M2-02A-QA gồm log kiểm tra, JSON kết quả và32 PNG viewport/full page.

Unit tests gồm baseline M1 cùng schema, public/fork/source rules, bilingual alt, filters, ready/draft lookup, locale route và unknown slug. Browser kiểm tra25 lượt page/viewport: index VI/EN tại320/390/768/1024/1440; ba case VI/EN desktop1440/mobile390 và thêm320 cho VI. Không phát hiện tràn ngang ở bounding box hoặc text; mỗi trang một H1, không img thiếu alt (media dự án hiện là placeholder văn bản, không img giả). Filters/reset/empty, keyboard/focus, locale switch, anchor contents, no-JS, reduced motion và HTTP404 ở cả VI/EN đều pass. Không browser page error. QA cuối dùng `next start` để ảnh không chứa development overlay.

Chưa có kiểm thử Flutter/Android/iOS hoặc inference/model upstream; không có field Core Web Vitals hoặc chứng nhận accessibility toàn diện. Không test thiết bị thật/Safari/Firefox ở task này. Giới hạn đó được ghi trong UI, không lấy screenshot tĩnh làm bằng chứng interaction.

## Điểm dừng

Chỉ Task02A. Các module ngoài project system giữ nguyên; không sửa nội dung Blog/Lab/timeline hoặc triển khai phòng3D. Không thêm dependency. Không push hoặc deploy. Dừng chờ owner review credit, media và nội dung case study.
