# HUY // ARCHIVE — Homepage UX

M0 · Hai viewport thiết kế: 1440×900 và 390×844. Các tọa độ là hướng dẫn bố cục ở font mặc định, không phải fixed height bắt buộc khi triển khai.

## Hero desktop 1440×900

Header x72–1368, y0–88. Logo 20px ở trái, nav bên phải, language switch cuối hàng; đường phân cách y88. Main bắt đầu y144, cột trái x72–768, cột phải x880–1320. Eyebrow “01 / HỒ SƠ CÁ NHÂN” ở y156. H1 hai dòng “VÕ NHẬT” / “HUY”, 96/112, vùng y194–418. Vai trò y452; giới thiệu tối đa ba dòng từ y504. CTA y620, h48, gap16; social text links y710. Dòng Thạch Bồ nằm trong identity caption hoặc bên dưới roles, không tranh hạng với nghề nghiệp chính.

Portrait frame x880 y160 w440 h500, ảnh chính diện; caption y692 gồm tên + “Vice President at Thạch Bồ” (theo thông tin chủ sở hữu). Vùng bên trái còn khoảng trống để serif có sức nặng; không giant text phủ ảnh. Hero kết thúc khoảng y800, section 02 xuất hiện ở y840 như lời mời cuộn, không dùng mũi tên nhấp nháy. H1 và CTA được ưu tiên trước portrait trong DOM.

## Hero mobile 390×844

Header 64px, margin24, logo thu gọn “H//ARCHIVE” 14px; VI/EN và Menu có hitbox44. Eyebrow y96. H1 y126–242, 48/58px. Roles hai dòng y264–312, giới thiệu y328–406 (3 dòng 26px). CTA y430–478: primary khoảng190px, secondary136px, gap16; ở 320px chuyển hai hàng full width. Social y502 (các link có hitbox44). Portrait x24 y566 w342 h224; đây là crop ngang cần owner duyệt; nếu mất mặt/vai dùng 4:5 và để hero dài tự nhiên. Caption y806, section sau dưới fold. Không ép mọi thông tin vào 844px bằng giảm chữ hoặc crop mặt.

Menu mở panel toàn chiều rộng dưới header, padding24, các item cao56; background không blur nặng. 200% text hoặc landscape làm hero dài hơn. H1, roles và CTA không absolute position trong bản triển khai; tọa độ chỉ dùng cho frame mockup.

## Nội dung toàn trang

| Thứ tự | Desktop | Mobile | Điều kiện / hành vi |
|---|---|---|---|
| 01 Identity | Editorial 7/5 cột, portrait riêng | Một cột, nội dung trước ảnh | CTA projects → #projects; contact → #contact |
| 02 Projects | Heading + 3 card toàn hàng; mỗi card media 5 cột, nội dung 7 cột | 3 card xếp dọc, media trên copy | Wake Up → AI Waste → Merge Ball; không slider ép vuốt |
| 03 About & Skills | Ảnh ngoài trời 4 cột, bio/skill evidence 8 cột | Bio → ảnh → skills | Stack chỉ gắn dự án nguồn; không chart skill |
| 04 AI Lab & Blog | Hai cột Lab / Journal | Xếp dọc | Có nội dung thật mới hiện card; nếu chưa có chỉ một dòng trạng thái, không fake bài |
| 05 Personal | Sở thích 5 cột, gallery 7 cột, timeline dưới | Tag wrap → ảnh/caption → timeline nếu có | Chỉ ảnh owner; không artwork anime/game chưa có quyền; timeline chưa có mốc thì bỏ |
| 06 Future room | Một panel rộng, lời giới thiệu ngắn | Panel cùng luồng | Hiện concept tĩnh; không canvas, loading hay CTA vào phòng |
| 07 Contact | Heading serif + mail lớn, social, footer | Email wrap an toàn, CTA48, social xếp hàng wrap | Email là hành động chính; không form/backend ở scope đầu |

Spacing: section 128/80; mỗi card gap48/32; giữa paragraph16; heading đến nội dung32/24. Thumbnail dự án lấy screenshot thực tế sau owner duyệt. Khi thiếu screenshot, bản xem trước hiển thị panel chữ “Chờ ảnh dự án”; bản public có thể dùng card text-only, không dựng màn hình sản phẩm giả.

## Responsive và trạng thái

≥1200 hai cột hero; 768–1199 hai cột chỉ khi H1/portrait không đụng, nếu thiếu rộng chuyển một cột. <768 một cột. Không dựa vào device detection. Ảnh có width/height hoặc aspect-ratio để tránh CLS; ưu tiên portrait hero, ảnh dưới fold lazy-load. Nếu ảnh lỗi, hiện tên/caption và nền raised, không icon ảnh hỏng. Nếu không có ảnh thật khi xuất bản: layout text-only chỉ sau duyệt thay đổi art direction.

Empty Lab: lời ngắn có nghĩa, không card click được. Case study chưa duyệt: source link vẫn hữu ích; credit chưa chắc phải hiển thị nhãn thận trọng từ content map. Không có timeline thì không tạo năm học, công ty hay mốc sự nghiệp. Không trạng thái “Open to work” khi chưa được xác nhận.

## Accessibility và tiêu chí nghiệm thu sau duyệt

Một H1; section dùng H2, card H3. DOM reading order khớp luồng mobile; không CSS order đảo nghĩa. Landmarks header/nav/main/footer, skip link, anchor scroll-margin-top = header +16px. Tất cả thao tác bàn phím dùng được, focus không mất sau transition, không hover-only content. Alt ảnh thật mô tả người và bối cảnh được xác nhận, không suy diễn vị trí; ảnh trang trí alt rỗng. Chữ liên hệ cho phép chọn/copy, aria-live chỉ cho kết quả copy. Thử 320, 390, 768, 1024, 1440 và 200% text; 400% zoom/reflow ở desktop; không clipping dấu tiếng Việt, không scroll ngang ở chiều rộng CSS 320px.

## Đặc tả chuyển sang công cụ thiết kế

Tạo frame Desktop 1440×900 và Mobile390×844 với auto-layout; styles theo DESIGN_SYSTEM.md. Tách layer bg/grid, header, hero/copy, hero/actions, hero/portrait, caption, section-preview. Frame hero desktop/mobile đã có PNG review trong gói M0; dùng font hệ thống tương đương, vùng ảnh là slot có nhãn rõ. Đây là mockup UI tĩnh có độ chi tiết cao về layout/màu, chưa là high-fidelity hoàn chỉnh do thiếu ảnh thật và font cuối. Chưa có prototype tương tác, frame menu hay mockup toàn trang; các section dưới fold được đặc tả bằng bảng trên. Bước hoàn thiện là thay ảnh thật, font đúng và kiểm tra lại VI/EN, không coi hai PNG hiện tại là ảnh website production.
