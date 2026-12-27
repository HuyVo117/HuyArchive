# Kế hoạch phát triển tiếp theo

Cập nhật: 23/12/2026. Thứ tự ưu tiên: đưa site lên mạng, làm dày bằng chứng dự án, rồi mới thêm nội dung và tính năng.

## Task 04: Hoàn thiện trước khi ra mắt (đã làm trên nhánh `task-04`)

- [x] Sitemap khớp canonical, `npm run start` chạy được với bản tĩnh, script kiểm thử chuyển động khớp URL mới.
- [x] Sửa phần "Problem & Product Vision" tiếng Anh của Wake Up bị chép trùng chương kế tiếp; thêm test chặn lỗi này.
- [x] Ảnh chụp thật cho AI Waste Classification và GuGuGaGa Admin, chạy từ commit đã ghim.
- [x] Ảnh chia sẻ 1200×630 cho mạng xã hội; dữ liệu có cấu trúc `Person` trên trang chủ.
- [x] Nút "Dự án kế tiếp" cuối mỗi case study; lưới dự án không còn ô trống; số thứ tự mục Liên hệ.

## Task 05: Deploy lên homeserver (chờ owner)

- [ ] Làm rõ bản `52a669e` đang chạy: commit này không có trên GitHub, cần đối chiếu để không mất nội dung.
- [ ] Chạy `scripts/deploy-homeserver.sh`, đọc phần so sánh rồi xác nhận.
- [ ] Sửa `www`: đang trỏ `huyvo117.github.io`, cần chuyển sang Cloudflare Tunnel.
- [ ] Gửi sitemap trong Google Search Console.

Hoàn thành khi web chạy bản mới, mọi URL trong sitemap đều trả 200 và `/downloads/` vẫn mở được.

## Task 06: Bằng chứng dự án

- [ ] Wake Up: 3 đến 4 ảnh (danh sách báo thức, màn hình đang reo, một thử thách). Cần owner chụp.
- [ ] Merge Ball Game: ảnh gameplay và game over từ app thật. Tạm dùng ảnh bản chơi thử trên web. Cần owner chụp.
- [x] Waste AI Đà Nẵng (trước là AI Waste Classification): ảnh kết quả nhận diện, điện thoại và bản đồ, lấy từ báo cáo đồ án.
- [ ] GuGuGaGa: ảnh app khách hàng và shipper. Cần owner chụp.
- [x] Đối chiếu nội dung bốn dự án với mã nguồn đã ghim; bỏ câu không chứng minh được, sửa chỗ sai (GuGuGaGa dùng Firestore, không dùng Prisma hay FCM).

## Task 07: Nội dung cá nhân

- [ ] Mốc học tập và công việc cho Timeline. Cần owner cung cấp ngày.
- [ ] CV tiếng Việt và tiếng Anh dạng PDF, nút tải ở trang Hồ sơ. Cần owner cung cấp file.
- [x] Khung bài viết: tiêu đề mục, đoạn mã, nguồn tham chiếu; bài đã xuất bản tự hiện ở trang chủ, trang Ghi chép và sitemap.
- [x] Hai bài viết đầu đã xuất bản trên nhánh `task-04`. Muốn ẩn bài nào thì đổi `status` thành `draft`.

## Task 08: Vận hành

- [x] Workflow `ci.yml` chạy lint, typecheck, test và build trên mỗi pull request. Chỉ chạy được sau khi mở khóa thanh toán GitHub.
- [ ] Quyết định bỏ hay giữ workflow GitHub Pages.
- [x] Bản chơi thử Merge Ball trong bài `blog/merge-queue`: viết lại bằng TypeScript, luật lấy từ mã gốc, vật lý đơn giản hóa và có ghi rõ trên trang.
- [ ] Thay bằng bản build Flutter web của ứng dụng gốc, nếu build chạy mượt.

Không đưa vào kế hoạch: CMS, đăng nhập, database, form gửi liên hệ. Site tĩnh chưa cần chúng, và mỗi thứ đều thêm chi phí bảo trì.
