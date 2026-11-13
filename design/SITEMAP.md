# HUY // ARCHIVE — Sitemap

M0 · Proposed · Chỉ tạo route sau duyệt và khi có nội dung thật.

## Cấu trúc mở rộng

```text
/ → /vi/ (locale mặc định đề xuất; cần duyệt)
/{vi|en}/
  #identity                  Identity / Hero
  #projects                  Selected Case Files
  #about                     About & Skills
  #lab                       AI Lab & Blog
  #personal                  Gaming / Gallery / Timeline
  #future-room               Future 3D Investigation Room
  #contact                   Contact & Footer
/{vi|en}/projects/            Index dự án đã xác nhận
/{vi|en}/projects/wake-up/    Case study khi credit/nội dung được duyệt
/{vi|en}/projects/ai-waste-classification/
/{vi|en}/projects/merge-ball-game/
/{vi|en}/about/               Tiểu sử, kỹ năng có dẫn chứng
/{vi|en}/lab/                 Chỉ xuất bản khi có experiment thật
/{vi|en}/lab/{slug}/          Ghi rõ thử nghiệm, hạn chế và nguồn
/{vi|en}/journal/             Chỉ xuất bản khi có bài thật
/{vi|en}/journal/{slug}/
/{vi|en}/personal/            Gallery/timeline được duyệt
/{vi|en}/contact/             Email và social, không cần form ở bản đầu
/{vi|en}/room/                Dự trữ tương lai, chưa tạo/index/link CTA
404                          Trang lỗi hữu ích, có đường về và email
```

## Điều hướng theo giai đoạn

Homepage ban đầu dùng header logo → #identity; Dự án → #projects; Hồ sơ → #about; Liên hệ → #contact. Footer có các anchor đang tồn tại và social thật. Không nav tới index trống. Khi case study sẵn sàng, title card dẫn route riêng; trước đó chỉ có “Xem mã nguồn” dẫn GitHub. Không nút “Xem chi tiết” tới placeholder.

Desktop header cao 88px, sticky nhưng không auto-hide. Mobile header 64px: logo bên trái, VI/EN và Menu bên phải. Menu dialog liệt kê Dự án, Hồ sơ, AI Lab, Cá nhân, Liên hệ; chỉ có mục có section hiện hữu. Escape/Close đóng, click mục đóng rồi tới anchor; keyboard focus chuyển tới heading đích. Background inert khi mở, scroll lock, trả focus về Menu khi đóng bằng Escape. Khi JS lỗi: nav dạng danh sách mở sẵn, không khóa người dùng.

Trang độc lập có breadcrumb “Trang chủ / Dự án / Wake Up”; logo về locale hiện tại. Nút Back giữ scroll trình duyệt. Language switch đổi locale tương đương; nếu chưa có bản dịch thì giữ trang và báo “Bản dịch chưa sẵn sàng / Translation not available”, không đưa về trang khác bất ngờ. Khi không có EN thật không xuất bản route EN hoặc hreflang sai.

## Luồng ưu tiên

1. Nhà tuyển dụng: tên + vai trò → 3 dự án → đóng góp → mã nguồn → email. Mục tiêu định tính: xác định vai trò và tìm dự án trong một lượt nhìn, không qua intro chặn.
2. Cộng tác viên: dự án AI nhóm → credit → nguồn → liên hệ.
3. Người quan tâm cá nhân: About → sở thích → ảnh thật; 3D là tùy chọn tương lai, không chặn lối đọc thông tin.

## SEO và tính nhất quán

Slug ổn định ASCII, locale prefix nhất quán, mỗi nội dung một canonical, hreflang vi/en/x-default chỉ khi có trang tương ứng. Title mỗi route có tên Huy; description riêng. Person/CreativeWork chỉ chứa thông tin xác minh; không fake rating, award, employer history. Open Graph dùng ảnh được đồng ý và alt có nghĩa. Bài chưa xuất bản không xuất hiện sitemap.xml; noindex bản preview. Search nội bộ chưa cần với 3 case; không dựng search giả. Domain production, analytics và chính sách privacy để quyết định sau.
