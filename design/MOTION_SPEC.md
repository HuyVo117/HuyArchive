# HUY // ARCHIVE — Motion Specification

M0 · Motion phục vụ phân cấp và phản hồi; không biểu diễn giả hoạt động hệ thống. Mặc định nội dung luôn đọc được trước và khi JavaScript thất bại.

## Tokens

ease-out: cubic-bezier(.22,1,.36,1); feedback: cubic-bezier(.2,0,0,1). Fast120ms, standard180–240ms, reveal400–600ms. Chỉ animate opacity/transform; không animate height của nội dung dài, filter blur hoặc layout. Không autoplay sound, loop grain, neon pulse, glitch, typewriter hay scroll-jacking. Không custom smooth-scroll library ở bản đầu.

| Hiệu ứng | Mục đích / trigger | Desktop | Mobile | Reduced motion / fallback |
|---|---|---|---|---|
| Cinematic hero reveal | Dẫn mắt tên → vai trò → CTA; một lần mỗi lượt vào đầu trang | Eyebrow opacity180ms; H1 opacity + y12→0 trong500ms; roles sau80ms/320ms; CTA sau120ms/240ms; portrait opacity500ms song song; tổng ≤650ms | H1 y6→0/320ms; roles và CTA cùng lúc, không stagger; ảnh fade240ms | Tất cả hiện ngay, transform none; ảnh không chờ font hoặc decode mới hiện copy; JS lỗi vẫn visible |
| Scroll reveal | Đánh dấu nhóm mới khi ~15% section vào viewport | Heading và card group y12→0/400ms, stagger tối đa60ms, một lần | y6→0/240ms, không stagger | Hiện ngay; không reveal lại khi cuộn ngược; IntersectionObserver thiếu thì bỏ hiệu ứng |
| Project hover/focus | Xác nhận card có link | Media scale1→1.015/220ms trong crop; arrow x0→4/160ms; title underline | Không hover; pressed nền raised/100ms, không scale | Underline + focus ring tức thời; essential role/credit luôn có sẵn; pointer coarse bỏ hover |
| Page transition | Giữ tính liên tục giữa các route có nội dung thật | Nội dung mới opacity0→1/180ms; không chặn điều hướng và không fade-out chờ | Fade120ms, không di chuyển toàn màn hình | Native navigation tức thời; API không hỗ trợ dùng navigation bình thường; sau route đổi title, focus H1, Back giữ scroll |
| Mobile menu | Cho thấy cấu trúc điều hướng | Nếu desktop dùng nav thường, không animation | Open opacity + y-8→0/200ms; close140ms; dialog panel; không stagger item | Mở/đóng ngay; focus vào Close khi mở; Escape/close restore focus; không JS thì nav danh sách hiện sẵn |
| CTA/link | Phản hồi hover/press, keyboard | Underline160ms; press y1/80ms, release120ms | Press nền đổi/100ms, không magnetic | Thay đổi state tức thời; focus ring không animate; native link dùng được khi JS lỗi |
| Language switch | Giữ nhận biết ngôn ngữ | Active underline120ms sau đổi route | Như desktop | Đổi ngay, không flash toàn trang; không có bản dịch thì báo bằng chữ, không chuyển sai đích |
| Copy email | Xác nhận thao tác chủ động | Icon check fade120ms + “Đã sao chép” trong3s | Như desktop | Message tức thời aria-live polite; clipboard bị từ chối → “Hãy chọn và sao chép địa chỉ email” và text còn hiển thị |
| Gallery dialog (nếu được duyệt) | Mở ảnh để xem rõ | Fade backdrop160ms, ảnh opacity180ms, không zoom từ card | Fade120ms; ảnh fit viewport, swipe không phải cách duy nhất để đóng | Mở tức thời; Escape/Close, focus trap/restore; JS lỗi link mở ảnh gốc |
| Anchor scroll | Định hướng giữa các section | CSS scroll-behavior:smooth, native duration do browser quyết định, không hứa duration cố định | Native auto để tránh quãng cuộn dài | auto; focus heading đích khi phù hợp; header không che target |

## Reduced motion và tải yếu

`prefers-reduced-motion: reduce`: bỏ transform, stagger, smooth scroll và route animation; content visible opacity1. Không dùng duration cực nhỏ như giải pháp duy nhất vì code có thể chờ animationend. Lắng nghe thay đổi preference khi app đang mở. Khi Save-Data hoặc thiết bị yếu: bản nền tĩnh, không grain; không tải script motion/3D chỉ để trang trí. Không ẩn content bằng CSS mặc định để chờ hydration.

Khi tab ẩn dừng các công việc animation không cần thiết. Không chạy observer/mousemove mỗi frame trên toàn trang. Menu thao tác đảo chiều nhanh phải kết thúc đúng trạng thái, không duplicate dialog/focus lock. Giới hạn reveal tối đa một vùng lớn và một micro-interaction cùng lúc; không áp animation lên từng chữ tiếng Việt.

## Kiểm thử khi triển khai được duyệt

Kiểm tra bàn phím trong lúc menu đang chuyển trạng thái, nhấn liên tục, đổi route trước khi animation kết thúc, reduced motion trước/sau load, no-JS, ảnh chậm, font lỗi, touch không hover và Back navigation. Đo long tasks/layout shift trên mobile thật; thời lượng chỉ là spec, chưa phải kết quả đo. Không effect nào là điều kiện để đọc project, email hay credit.
