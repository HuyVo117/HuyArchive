# HUY // ARCHIVE — Accessibility Audit

**Thời điểm thực hiện:** 13/11/2026 (Asia/Bangkok)  
**Tiêu chuẩn đối chiếu:** WCAG 2.1 Cấp độ AA / AAA, Section 508, WAI-ARIA 1.2.  
**Phạm vi:** Kiểm tra toàn diện ngữ nghĩa HTML, cấu trúc cây Accessibility (AX Tree), độ tương phản màu sắc thực tế và khả năng phóng to văn bản 200%.

---

## 1. Phương pháp & Công cụ Kiểm thử

Bộ script kiểm tra [scripts/qa/accessibility.mjs](file:///c:/Users/OS/Documents/Codex/2026-11-13/task-00-huy-archive-ui-ux/scripts/qa/accessibility.mjs) tương tác trực tiếp với Chromium thông qua Chrome DevTools Protocol (CDP):
1. **Full Accessibility Tree (`Accessibility.getFullAXTree`):** Trích xuất toàn bộ cây trợ năng của trình duyệt để xác thực tất cả phần tử tương tác (`link`, `button`, `combobox`) đều có tên hiển thị (`accessible name`) hợp lệ, không bị bỏ trống.
2. **Native DOMSnapshot Blended Backgrounds (`DOMSnapshot.captureSnapshot`):** Đo lường màu chữ và màu nền đã được hòa trộn thực tế qua các lớp layout (kể cả opacity và nền bán trong suốt) để áp dụng công thức tính toán độ tương phản chuẩn WCAG.
3. **Text Resizing (Phóng to chữ gốc lên 200%):** Can thiệp `fontSize = '200%'` trên thẻ `<html>` tại màn hình desktop (1440px) và duyệt qua cây DOM bằng `TreeWalker` để tìm kiếm bất kỳ hiện tượng tràn dòng, tràn màn hình ngang (horizontal text overflow).

---

## 2. Kết quả Đo lường Độ tương phản (Contrast Ratio)

- **Quy mô:** Thực hiện **36 lượt quét tự động** trên 9 route (Trang chủ, Projects, 3 Case studies chi tiết, About, Skills, Timeline, Contact), 2 ngôn ngữ (VI, EN) và 2 kích thước màn hình (390px, 1440px).
- **Tổng số text nodes được kiểm tra độ tương phản:** **2,004 nodes**.
- **Tiêu chuẩn áp dụng:** Tối thiểu 4.5:1 cho văn bản thông thường và 3.0:1 cho văn bản lớn (>= 24px hoặc >= 18.66px đậm).
- **Kết quả vi phạm độ tương phản:** **0 lỗi (0 failures)**.

Bảng màu Tech-Noir của dự án (`--bg: #090a0f`, `--text: #e6e8ee`, `--muted: #8b92a5`, `--raised: #121520`, `--red: #ff3344`, `--cyan: #00e5ff`) đạt độ tương phản chuẩn mực trên nền tối, không xuất hiện hiện tượng chữ mờ khó đọc.

---

## 3. Ngữ nghĩa & Phân cấp Cấu trúc (Document Structure & Semantics)

Mỗi trang trong số 36 lần quét đều thỏa mãn 100% các điều kiện nghiêm ngặt:
- **Heading Hierarchy:** Mỗi trang chỉ có duy nhất **1 thẻ `<h1>`**. Các cấp độ heading tiếp theo (`<h2>`, `<h3>`, `<h4>`) được sắp xếp tuần tự, không nhảy cóc cấp độ (ví dụ: không có `<h4>` trực tiếp sau `<h2>`).
- **Landmark Regions:** Mỗi trang có đúng 1 thẻ `<main>`, 1 thẻ `<header>`, 1 thẻ `<footer>`.
- **Định danh (IDs):** **Không có ID trùng lặp** trên bất kỳ trang nào.
- **Thứ tự Focus bàn phím:** **Không có phần tử nào dùng `tabindex > 0`** (positive tabindex bị cấm vì làm xáo trộn thứ tự focus tự nhiên của tài liệu).
- **Hình ảnh & Văn bản thay thế:** **0 hình ảnh thiếu thuộc tính `alt`**. Mọi hình ảnh (bao gồm chân dung và ảnh fallback) đều có mô tả đầy đủ bằng cả tiếng Việt và tiếng Anh.
- **Nhãn Điều hướng:** Tất cả các thẻ `<nav>` đều có thuộc tính `aria-label` phân biệt rõ ràng (ví dụ: Primary Navigation, Dossier Subnavigation, Table of Contents).

---

## 4. Kiểm tra Phóng to Văn bản (Text Resizing 200%)

- **Thử nghiệm:** Phóng to root font chữ lên 200% trên viewport rộng 1440px trên 14 trang layout đại diện.
- **Kết quả:** **0 lỗi tràn văn bản ngoài màn hình (0 overflow)**.
- **Giải pháp kỹ thuật đạt được:**
  - Nhờ quy tắc Container Query trong [src/styles/motion.css](file:///c:/Users/OS/Documents/Codex/2026-11-13/task-00-huy-archive-ui-ux/src/styles/motion.css):
    ```css
    @media (min-width: 75rem) {
      @container (max-width: 60rem) {
        .hero, .dossier-overview, .dossier-personal, .about-grid, .lab-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    }
    ```
    Khi kích thước chữ to lên làm chiều rộng container co lại tương đối, hệ thống lưới tự động xếp dọc (single column), bảo vệ nội dung không bị cắt xén hay đè lấn.
  - Các ảnh chụp kiểm chứng được lưu tại `outputs/M2-02C-QA/home-text-200.png` và `about-text-200.png`.

---

## 5. Trải nghiệm Bàn phím & Điều hướng Hỗ trợ

1. **Skip to Content:** Có liên kết `#main-content` ẩn, hiển thị rõ ràng ngay khi nhấn phím Tab đầu tiên.
2. **Focus Rings:** Nút bấm, liên kết và thẻ card đều có focus indicator sắc nét với viền `outlineStyle: solid` và `text-underline-offset`.
3. **Quản lý Focus khi chuyển trang (App Router):** Khi người dùng chuyển trang bằng client-side navigation, `MotionScope` chủ động đưa focus lên thẻ `<h1>` với `tabindex="-1"` (có `preventScroll: true`), giúp các thiết bị trợ thính thông báo ngay tiêu đề trang mới cho người dùng.
4. **Hộp thoại Menu Di động (Mobile Dialog):** Sử dụng thẻ `<dialog>` chuẩn HTML5, tự động khóa focus bên trong khi mở, bấm `Escape` hoặc nút Đóng sẽ trả lại focus cho nút mở menu trước đó.
5. **Nút Sao chép Email:** Có vùng thông báo động `role="status"` và `aria-live="polite"`. Trong lúc sao chép, nút duy trì focus và kích hoạt `aria-busy="true"` kèm bảo vệ chống nhấn lặp nhiều lần.

---

## 6. Hỗ trợ Reduced Motion

Khi hệ điều hành kích hoạt cài đặt giảm chuyển động (`prefers-reduced-motion: reduce`):
- Toàn bộ animation dạng fade, translate hoặc stagger được hủy bỏ lập tức.
- Thuộc tính `html[data-motion="disabled"]` được áp dụng, buộc tất cả transitions và animations về `none !important`.
- Mọi nội dung, hình ảnh và chức năng tương tác vẫn hiển thị 100% đầy đủ, không gây ảnh hưởng đến khả năng tiếp cận của người dùng nhạy cảm với chuyển động.
