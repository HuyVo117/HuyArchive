# HUY // ARCHIVE — Implementation Plan (sau duyệt)

M0 kết thúc ở thiết kế và tài liệu. Các task dưới đây là backlog, chưa được thực thi, không tự chuyển sang Milestone 1.

## Cổng duyệt Milestone 0

Chủ sở hữu duyệt: (1) bố cục editorial và serif, (2) copy VI/EN cùng chức danh, (3) thứ tự 3 case và credit, (4) portrait/crop cùng quyền ảnh, (5) ẩn hay hiện empty-state Lab/Journal, (6) 3D chỉ là concept, (7) phạm vi kỹ thuật bước sau. Thiếu ảnh thật và credit là blocker để chốt high-fidelity cuối; không cần bịa tài sản để vượt cổng duyệt.

## Backlog có phụ thuộc và tiêu chí hoàn thành

| Task | Phụ thuộc | Công việc Codex sau duyệt | Tiêu chí hoàn thành |
|---|---|---|---|
| M1-01 Content lock | Owner duyệt M0 | Chốt nguồn, vai trò, 2 locale, ảnh gốc, credits, permissions | Mỗi claim có nguồn/owner; không bài giả hoặc quyền tác giả mơ hồ |
| M1-02 Final visual review | 01 | Thay ảnh thật/font chuẩn trong 2 frame; thêm menu, project card và contact state | Owner duyệt crop, dấu VI, hierarchy, contrast; không gọi placeholder là final |
| M1-03 Architecture decision | 01 + scope kỹ thuật duyệt | Kiểm tra repo đích và AGENTS, đề xuất static-first, locale routes và content schema | ADR nêu stack/version/dependencies và lý do; chỉ cài gói sau khi được phép |
| M1-04 Foundation | 02–03 | Tokens, layout primitives, self-host font có license, semantic header/footer, locale routing | Desktop/mobile/reflow đúng, skip link/focus keyboard dùng được |
| M1-05 Homepage | 04 + content thật | Xây 7 vùng có điều kiện; CTA/anchor/source links thật; crop responsive | Không dead link; no-JS đọc được; no overflow; credit luôn hiện |
| M1-06 Case study routes | Nội dung case đã duyệt | Index và detail pages, breadcrumb, related files | Mỗi route có nội dung đủ; draft không được index; case chưa sẵn thì source-only |
| M1-07 Motion | 05 và usability cơ bản đạt | Thêm các hiệu ứng theo MOTION_SPEC.md, progressive enhancement | Reduced motion, touch, keyboard và JS failure vẫn đầy đủ nội dung |
| M1-08 QA | 05–07 | Kiểm tra accessibility, performance, SEO, visual VI/EN | Báo cáo phát hiện và sửa; không dùng Lighthouse score giả |
| M1-09 Review package | 08 | Preview cục bộ hoặc môi trường được owner cho phép, ảnh chụp, changelog, vấn đề còn lại | Owner review kết quả cụ thể trước publish; không tự deploy/push |
| Future-3D | Milestone riêng | Concept khác biệt, input keyboard/touch, fallback HTML, explicit opt-in load | Không là phụ thuộc để đọc portfolio; ngân sách và scope duyệt riêng |

## Kiến trúc đề xuất, chưa quyết định dependency

Ưu tiên prerender/static HTML cho portfolio ít nội dung thay đổi. Chọn framework theo repo đích và nhu cầu xuất bản sau khi khảo sát phiên bản hiện hành; không scaffold dự án tại M0. Tách UI tokens, layout, content và motion. Nội dung typed với fields: slug, locale, title, summary, projectType, ownership, contribution, collaborators, sourceUrl, evidence, verifiedAt, publishStatus, media. Có rule “draft không sinh route/index”; thiếu ảnh vẫn có biến thể card text-only.

VI/EN dùng mapping cùng content ID, không dịch tự động lúc runtime. 3D tách route/bundle và chỉ tải sau lựa chọn rõ ràng; homepage không preload WebGL, không cần tài khoản. Bản đầu email + social đủ dùng; form, CMS, analytics, tracking, database và auth chỉ thêm khi có yêu cầu thật.

## Ngân sách và kiểm chứng

Mục tiêu thiết kế: initial route compressed JS ≤120KB, CSS ≤40KB, font ban đầu ≤180KB, portrait mobile ≤160KB/desktop ≤250KB; tổng transfer đầu ≤700KB (không gồm cache). Đây là budget cần đo sau triển khai, không phải thành tích. AVIF/WebP có fallback, responsive srcset, reserved dimensions; preload chỉ tài sản LCP thực tế; không lazy-load hero LCP. Giới hạn font weights và không import library motion lớn chỉ cho fade.

Mục tiêu field ở p75: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 theo [Web Vitals](https://web.dev/articles/vitals). Lab tests chỉ là proxy trước khi có field data, không hứa đạt score khi chưa đo.

QA cần keyboard/screen reader, target44px, focus visibility, contrast, reduced motion, no-JS, broken image/clipboard, VI diacritics, EN wrapping, 320/390/768/1024/1440, text200% và zoom400%, browser hiện hành theo scope duyệt. Kiểm tra title/description/canonical/hreflang/OG/sitemap và status404, không index preview. Test tự động tập trung routing locale, draft exclusion, menu focus, source credits và contact actions; không tạo snapshot test chỉ để mirror markup. M0 chỉ kiểm tra tài liệu, kích thước mockup và contrast, chưa chạy test website.

## Ngoài phạm vi hiện tại

Không production code, dependency install, Git push, deploy, form backend, CMS, auth, analytics, 3D engine, bài viết giả, timeline tự suy diễn hoặc avatar/ảnh AI thay ảnh thật. Chỉ bắt đầu M1 khi có phê duyệt rõ ràng từ chủ sở hữu.
