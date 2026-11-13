# HUY // ARCHIVE — Review notes

## Cập nhật mới nhất — TASK 00B

**High-fidelity static design đã tạo, chờ chủ sở hữu review; vẫn ở Milestone 0.** Đối chiếu DESIGN_REVIEW_00B.md cho trạng thái hiện hành. Những mục “thiếu ảnh”, “font thay thế”, “chưa có full page” ở phần M0 bên dưới là ghi nhận lịch sử, đã được xử lý ở 00B.

- Hai ảnh người dùng cung cấp đã truy cập được. Bản cuối dùng trực tiếp bản sao byte-identical của ảnh gốc, crop và grading nhẹ ở lớp hiển thị. Không sửa file gốc. Hai thử nghiệm imagegen bị loại do thay đổi chi tiết da/tóc; không có trong bản bàn giao.
- Đúng Playfair Display500 normal/italic, Be Vietnam Pro400/500/600 và IBM Plex Mono400/500. Tài nguyên font offline có license OFL, không cài dependency/font hệ thống.
- Bốn PNG mới: Desktop Hero1440×900, Desktop Full1440×5511, Mobile Hero390×844, Mobile Full390×6650. Có đủ bảy khu vực; project card chữ có credit thật, không screenshot hoặc bài Blog/AI Lab giả.
- Kiểm tra layout tại320/390/768/1024/1440: không phát hiện tràn ngang. CTA/social và hình học VI/EN/Menu được đo ít nhất44×44px. Font thật được xác nhận bằng Chrome DevTools, không chỉ CSS khai báo. Đã rà soát trực quan hero và toàn trang, chi tiết Projects/About.
- Đã xuất crop ảnh desktop/mobile, ảnh QA của năm breakpoint, JSON link/font/layout và manifest SHA-256. ZIP mới HUY-ARCHIVE-Milestone-00B.zip chứa tài liệu, toàn bộ mockup mới và nguồn design board offline. Bộ M0 cũ giữ nguyên.
- Đây là review visual/layout, **chưa kiểm thử menu, language switch, hover/focus, motion, screen reader, thiết bị thật, text zoom200%/400%, visual EN, SEO/performance runtime**. PNG tĩnh không phải bằng chứng tương tác hoạt động.
- Cần owner duyệt crop/grading, dấu chấm đỏ trang trí sau HUY, copy hero rút gọn, cách caption nằm dưới fold ở mobile, credit dự án, chức danh Thạch Bồ và việc giữ/ẩn empty states Lab/Journal. Chưa có screenshot dự án, timeline hoặc bài viết mới.

**Không triển khai production, không push GitHub, không tự chuyển Milestone 1.**

---

## Ghi nhận lịch sử — M0 trước TASK 00B

Trạng thái: DESIGN PROPOSAL / CHỜ OWNER DUYỆT. Không có production website, không dependency install, không push/deploy.

## Kiểm tra workspace

Workspace ban đầu chỉ có outputs/ và work/; không có source project, AGENTS.md tại workspace/các ancestor đã kiểm tra hoặc ảnh cá nhân được cung cấp. Không sửa dự án hiện hữu.

## Contrast tính từ màu sRGB đặc

| Foreground | Background | Ratio | Body ≥4.5 |
|---|---|---|---|
| #EAE7E0 | #090A0C | 16.037:1 | Đạt |
| #EAE7E0 | #181A1F | 14.096:1 | Đạt |
| #858C96 | #090A0C | 5.837:1 | Đạt |
| #858C96 | #181A1F | 5.130:1 | Đạt |
| #EAE7E0 | #B93A41 | 4.541:1 | Đạt |
| #B93A41 | #090A0C | 3.531:1 | Không đạt |
| #B93A41 | #181A1F | 3.104:1 | Không đạt |

Không làm tròn ratio để quyết định pass. Red trên nền tối chỉ là accent trang trí, không chữ body; nhãn CTA sáng trên đỏ đạt. Không giảm opacity của muted text. Grain/grid không được làm thay đổi nền thực tế phía dưới chữ. Chưa có kiểm thử accessibility trên một website đã triển khai.

## Mockup và giới hạn

Hai PNG chính xác 1440×900 và 390×844, dựng bằng API vẽ sẵn có trong Windows. Đây là hai frame hero review tĩnh, màu và bố cục chi tiết; không phải prototype hoặc high-fidelity cuối. Chưa có ảnh thật, nên frame ảnh có nhãn chờ ảnh, tuyệt đối không gương mặt giả. Font render: Times New Roman / Arial / Consolas thay font đề xuất; cần thay đúng Playfair Display / Be Vietnam Pro / IBM Plex Mono và kiểm tra lại metric khi hoàn thiện. Các section dưới fold có UX spec, chưa có mockup toàn trang.

Đã mở và kiểm tra trực quan cả hai PNG: không thấy chữ/CTA tràn khung, dấu tên tiếng Việt hiển thị đầy đủ, nhãn thiếu ảnh rõ ràng. Đã kiểm tra kích thước PNG bằng header và sự hiện diện của 6 tài liệu bắt buộc. Đây không phải kiểm chứng tương tác/responsive của website.

## Thông tin cần bổ sung và duyệt

- Hai ảnh gốc, quyền sử dụng, crop chân dung mobile và caption ảnh ngoài trời.
- Xác nhận vai trò tại Thạch Bồ, copy VI/EN và cách ưu tiên tên nghề nghiệp.
- Credit Wake Up, cộng tác viên, phạm vi Huy thực hiện; Huy trong repo nhóm; quyền asset Merge Ball.
- Screenshot thật, ngày/mốc dự án; timeline và bài viết nếu muốn xuất bản.
- Duyệt thứ tự case, empty-state Lab/Journal, concept 3D và bản font/ảnh cuối.

Không tự chuyển Milestone 1. Backlog trong IMPLEMENTATION_PLAN.md chưa được thực thi.
