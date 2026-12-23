# Kế hoạch phát triển tiếp theo

Cập nhật: 23/12/2026. Thứ tự ưu tiên: đưa site lên mạng, làm dày bằng chứng dự án, rồi mới thêm nội dung và tính năng.

## Task 04: Hoàn thiện trước khi ra mắt (đã làm trên nhánh `task-04`)

- [x] Sitemap khớp canonical, `npm run start` chạy được với bản tĩnh, script kiểm thử chuyển động khớp URL mới.
- [x] Sửa phần "Problem & Product Vision" tiếng Anh của Wake Up bị chép trùng chương kế tiếp; thêm test chặn lỗi này.
- [x] Ảnh chụp thật cho AI Waste Classification và GuGuGaGa Admin, chạy từ commit đã ghim.
- [x] Ảnh chia sẻ 1200×630 cho mạng xã hội; dữ liệu có cấu trúc `Person` trên trang chủ.
- [x] Nút "Dự án kế tiếp" cuối mỗi case study; lưới dự án không còn ô trống; số thứ tự mục Liên hệ.

## Task 05: Deploy lần đầu (chờ owner)

- [ ] Mở khóa thanh toán của tài khoản GitHub.
- [ ] Settings > Pages: Source là GitHub Actions, custom domain `congtytnhhthachbo.site`.
- [ ] Cloudflare: tên miền gốc trỏ về 4 IP của GitHub Pages, để DNS only.
- [ ] Chạy workflow, kiểm tra theo mục 5 của `DEPLOYMENT_GUIDE.md`, bật Enforce HTTPS.
- [ ] Gửi sitemap trong Google Search Console.

Hoàn thành khi `https://congtytnhhthachbo.site/vi/` mở được bằng HTTPS và 20 URL trong sitemap đều trả 200.

## Task 06: Bằng chứng dự án

- [ ] Wake Up: 3 đến 4 ảnh (danh sách báo thức, màn hình đang reo, một thử thách). Cần owner chụp.
- [ ] Merge Ball Game: ảnh gameplay và game over. Cần owner chụp.
- [ ] AI Waste Classification: ảnh kết quả nhận diện và Grad-CAM. Cần checkpoint mô hình hoặc owner chụp.
- [ ] GuGuGaGa: ảnh app khách hàng và shipper. Cần owner chụp.
- [ ] Rà lại các câu khẳng định tuyệt đối ("độ tin cậy tuyệt đối", "giải quyết triệt để") thành mô tả kiểm chứng được. Cần owner duyệt.

## Task 07: Nội dung cá nhân

- [ ] Mốc học tập và công việc cho Timeline. Cần owner cung cấp ngày.
- [ ] CV tiếng Việt và tiếng Anh dạng PDF, nút tải ở trang Hồ sơ. Cần owner cung cấp file.
- [ ] Hai bài viết đầu cho Ghi chép, dựa trên mã nguồn có thật. Đề xuất: cách `NextAlarmCalculator` tính lần chuông kế tiếp; hàng đợi hợp nhất bóng trong Merge Ball. Owner duyệt trước khi xuất bản.
- [ ] Cho đến khi có bài: cân nhắc ẩn mục "AI Lab & Ghi chép" đang trống trên trang chủ.

## Task 08: Vận hành

- [ ] Bật tự động deploy khi push lên `master`, sau khi lần deploy đầu ổn định.
- [ ] Chạy kiểm tra chất lượng trên mỗi pull request.
- [ ] Bản chơi thử Merge Ball trên web, nếu bản build Flutter web chạy mượt.

Không đưa vào kế hoạch: CMS, đăng nhập, database, form gửi liên hệ. Site tĩnh chưa cần chúng, và mỗi thứ đều thêm chi phí bảo trì.
