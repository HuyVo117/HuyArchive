# HUY // ARCHIVE — Design System v0.1

Milestone 0 · 13/11/2026 · Đề xuất để chủ sở hữu duyệt. Không phải bản triển khai.

## Ý tưởng và nguyên tắc

Một kho lưu trữ cá nhân được biên tập như hồ sơ kỹ thuật: chân dung thật là điểm neo cảm xúc, tên lớn tạo cá tính, dự án cung cấp bằng chứng. Tech-Noir thể hiện qua khoảng tối, serif điện ảnh, nhịp lưới và dấu đỏ; không qua màn hình giả lập hacking.

[Website tham khảo](https://killianherzer.com/) có narrative điều tra, hồ sơ và trải nghiệm 3D. Chỉ kế thừa tinh thần kể chuyện. HUY dùng bố cục editorial hai cột, ảnh thẳng không nghiêng, danh sách case file có credit rõ ràng; không dùng nhãn camera, tọa độ, số liệu sinh trắc, màn hình boot, dây nối evidence board hay bố cục của nguồn. Khảo sát nội dung HTML, chưa kiểm chứng toàn bộ chuyển động thực tế của website tham khảo.

## Màu và ngữ nghĩa

| Token | Giá trị | Sử dụng |
|---|---|---|
| bg/base | #090A0C | Nền chính |
| bg/raised | #181A1F | Card, menu, panel |
| brand/red | #B93A41 | Dấu hồ sơ, nền CTA, nét nhấn |
| text/primary | #EAE7E0 | Nội dung, heading |
| text/muted | #858C96 | Metadata và mô tả phụ |
| border/subtle | #30343B | Chia vùng trang trí, không làm viền control duy nhất |
| focus/ring | #EAE7E0 | Focus 2px, offset 4px |

Không đặt chữ nhỏ màu brand/red trên nền tối. Chữ CTA dùng text/primary trên brand/red. Link nội dung dùng text/primary + underline; không chỉ phân biệt bằng màu. Mọi trạng thái lỗi kèm chữ và icon, không chỉ đổi đỏ. Bảng contrast được tính trong REVIEW_NOTES.md; tiêu chí chữ thường ≥4.5:1, chữ lớn ≥3:1 theo [WCAG](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Viền trang trí có thể thấp hơn; control dùng viền muted hoặc nền/nhãn đủ rõ.

## Typography

| Vai trò | Font / weight | Desktop size/line-height | Mobile |
|---|---|---|---|
| Hero H1 | Playfair Display 500 | 96/112px; tối đa 104/120 ở màn lớn | 48/58px |
| Section H2 | Playfair Display 500 | 48/60px | 34/44px |
| Card H3 | Be Vietnam Pro 600 | 26/36px | 24/34px |
| Role | Be Vietnam Pro 500 | 20/32px | 16/26px |
| Body | Be Vietnam Pro 400 | 16/28px | 16/26px |
| UI | Be Vietnam Pro 500 | 14/22px | 14/22px |
| System label | IBM Plex Mono 400/500 | 12/20px | 12/20px |

Fallback serif: Times New Roman, serif; sans: Arial, sans-serif; mono: Consolas, monospace. Font đề xuất: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display), [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro), IBM Plex Mono. Sau duyệt, lấy đúng license và subset Latin + Vietnamese để self-host WOFF2, font-display: swap; không cài font vào máy trong M0. Kiểm tra chuỗi “VÕ NHẬT HUY — Thạch Bồ — Ứng dụng báo thức” ở mọi weight. Mockup hiện dùng font hệ thống tương đương, chưa nghiệm thu metric font cuối.

Tên giữ nguyên dấu, không tăng tracking trên chữ tiếng Việt lớn; label uppercase tracking 0.06em. Paragraph tối đa 60–68 ký tự/dòng. Không dùng chữ mono dài cho mô tả. H1 được ngắt “VÕ NHẬT” / “HUY”; không tách từng chữ để screen reader đọc rời rạc.

## Lưới và khoảng cách

Base 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Desktop container tối đa 1296px, margin 72px tại 1440, 12 cột, gutter 24px, mỗi cột 86px. Mobile 390: margin 24px, content 342px, 4 cột, gutter 16px. Từ 320px margin 20px; không có scroll ngang. Tablet 768–1199: margin 32px, 8 cột, gutter 24px. Section gap 128 desktop, 80 mobile; padding panel 32/24. Border 1px; corner radius 2px control, 4px media, không pill hàng loạt. Control cao tối thiểu 48px, touch target ít nhất 44×44px.

## Components và trạng thái

| Component | Cấu tạo | Hành vi / states |
|---|---|---|
| Header | H//ARCHIVE, Dự án, Hồ sơ, Liên hệ, VI/EN | Current item underline + aria-current; focus rõ; mobile có Menu |
| Language switch | Hai link VI / EN, tên ngôn ngữ đầy đủ cho assistive tech | Đổi route cùng nội dung; giữ slug/anchor tương ứng; không tự đoán locale từ IP |
| Primary CTA | Nền đỏ, chữ sáng, arrow 16px, padding 16×24 | Hover underline nhãn; focus ring; active translateY(1px); chỉ dùng link khi có đích |
| Secondary CTA | Viền muted, chữ sáng, nền trong | Hover bg/raised, focus ring; cao bằng primary |
| Case card | Số thứ tự, loại dự án, title, summary, role, stack, link | Tất cả thông tin hiện sẵn; hover không mở khóa nội dung; một link title chính; source là link riêng, không lồng link |
| Skill evidence | Tên công nghệ + dự án nguồn | Không phần trăm, sao hoặc level “expert” chưa xác nhận |
| Journal item | Tiêu đề thật, loại bài, ngày xuất bản thật | Không card giả; không có bài thì dùng empty-state theo content map |
| Gallery | Ảnh đã duyệt + caption | Không auto carousel; nếu lightbox: dialog có close, Escape, focus trap/restore |
| Future room | Số mục + mô tả concept | Chữ “Ý tưởng tương lai”, không nút Enter giả, không disabled CTA gây nhầm |
| Email | Địa chỉ hiển thị, mailto, nút Sao chép | Copy chỉ khi bấm; success aria-live polite, lỗi cho phép chọn thủ công |

Focus không bị header che; skip link hiện khi focus. Card press không gây đổi layout. External link có ký hiệu ↗ và tên đích; mặc định mở cùng tab. Nếu mở tab mới phải báo trước trong accessible name. Không cursor tùy biến.

## Hình ảnh và lớp trang trí

Ảnh chân dung chính diện đặt trong frame 440×500 desktop, 342×224 mobile (crop được duyệt riêng); không phủ chữ lên mặt. Giữ bản gốc, không AI retouch, không thay khuôn mặt, không mirror, không chỉnh hình thể. Có thể chỉnh exposure nhẹ hoặc grayscale sau khi chủ sở hữu duyệt; bản mặc định giữ màu thật. Caption “Identity record / Võ Nhật Huy”. Ảnh ngoài trời dùng About, 4:5 desktop và 4:3 mobile; Gallery chỉ tái sử dụng nếu hợp lý, không tạo ảnh mới giả.

Grid tĩnh 1px ở opacity 4–6%, chỉ nằm nền hero; grain tĩnh opacity ≤2%, không nằm trên chữ/ảnh mặt và có thể bỏ hoàn toàn. Tối đa một dấu đỏ mỗi nhóm nội dung. HUD chỉ có số mục và label mang nghĩa thật; “classified” là ngôn ngữ mỹ thuật, không khẳng định bảo mật thực tế.
