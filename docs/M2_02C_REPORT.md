# Task 02C — Cinematic Motion & Quality

Ngày thực hiện: 13/11/2026.  
Baseline: `84e171d feat(identity): complete bilingual About Skills Timeline and Contact`.  
Phạm vi: Hệ thống chuyển động Cinematic Motion, tối ưu trải nghiệm tương tác, kiểm thử chuyên sâu accessibility, performance và regression toàn diện cho HUY // ARCHIVE.

---

## 1. Mục tiêu & Nguyên tắc Motion

Theo đặc tả tại [design/MOTION_SPEC.md](file:///c:/Users/OS/Documents/Codex/2026-11-13/task-00-huy-archive-ui-ux/design/MOTION_SPEC.md):
- **Phục vụ phân cấp thị giác và phản hồi tương tác:** Không lạm dụng hiệu ứng trang trí làm cản trở việc đọc thông tin, không dùng thư viện animation cồng kềnh (không thêm runtime dependency nào như Framer Motion, GSAP hay Lenis).
- **Progressive Enhancement:** Nội dung HTML được server render (SSG) luôn luôn đọc được ngay từ đầu, không đặt `opacity: 0` cố định trong CSS để chờ JS.
- **Tôn trọng người dùng:** Tự động tắt hoặc rút gọn hiệu ứng khi bật `prefers-reduced-motion: reduce`, chế độ tiết kiệm dữ liệu `Save-Data`, khi tab ở chế độ ẩn (`document.hidden`), hoặc trên thiết bị di động.

---

## 2. Triển khai Kỹ thuật

### 2.1. Motion Engine & Phối cảnh Hero (`src/lib/motion.ts`)
- Khai báo giao diện `MotionPreferences` và hàm kiểm tra an toàn `canAnimate()` dựa trên 5 điều kiện: hỗ trợ Web Animations API, không bật reduced motion, không bật Save-Data, tab đang active và môi trường trình duyệt hợp lệ.
- Trình tự Hero Sequence (`heroSequence`):
  - Eyebrow: fade-in 180ms.
  - H1 Name: fade-in + dịch chuyển `translateY(12px -> 0)` trong 500ms (mobile: 6px trong 320ms).
  - Vai trò (roles): xuất hiện sau 80ms, duration 320ms.
  - Giới thiệu (intro): xuất hiện sau 100ms, duration 320ms.
  - Nút hành động (actions / CTA): delay 120ms, duration 240ms.
  - Social icons: delay 120ms, duration 240ms.
  - Khung chân dung (portrait shell): fade-in 500ms song song.
  - Tổng thời gian hoàn tất: <= 650ms, đảm bảo người dùng có thể click CTA tức thì.

### 2.2. Trình điều khiển phạm vi (`src/components/MotionScope.tsx`)
- Bọc toàn bộ nội dung `<main>` trong layout gốc song ngữ [src/app/[locale]/layout.tsx](file:///c:/Users/OS/Documents/Codex/2026-11-13/task-00-huy-archive-ui-ux/src/app/[locale]/layout.tsx).
- **Scroll Reveal một lần:** Sử dụng `IntersectionObserver` với ngưỡng 15% (`threshold: 0.15`). Khi phần tử có `data-reveal` cuộn vào tầm nhìn, kích hoạt animation một lần duy nhất qua Web Animations API, sau đó hủy theo dõi (`unobserve`) và lưu vào `WeakSet` để tránh giật lag khi cuộn ngược. Bounded stagger trên desktop tối đa 60ms; loại bỏ hoàn toàn stagger trên mobile.
- **Hỗ trợ điều hướng App Router:** Khi đổi trang, tự động dịch chuyển focus nhẹ vào thẻ `<h1>` với `tabindex="-1"` (có `preventScroll: true`), giúp trình đọc màn hình và người dùng bàn phím nhận diện ngữ cảnh trang mới.
- **Dọn dẹp tài nguyên (Garbage Collection & Cleanup):** Tự động cancel mọi animation đang chạy và tháo gỡ toàn bộ event listeners khi component unmount hoặc khi trạng thái hệ thống thay đổi (đổi tab, đổi media query).

### 2.3. Tối ưu CSS & Khả năng co giãn (`src/styles/motion.css`)
- Thiết lập CSS Container Queries (`@container (max-width: 60rem)`) để tự động chuyển bố cục 2 cột sang 1 cột khi người dùng phóng to kích thước chữ lên 200%, ngăn chặn hoàn toàn hiện tượng tràn khung ngang.
- Hiệu ứng tương tác bàn phím và chuột: Focus ring rõ ràng (`outlineStyle: solid`), gạch chân có khoảng cách (`text-underline-offset: .25em`), mũi tên card dịch chuyển nhẹ `translateX(0.25rem)` khi hover hoặc `:focus-within`.
- Quy tắc ghi đè khi tắt motion:
  - Khi `html[data-motion="disabled"]`: đặt `animation: none !important; transition: none !important;` trên toàn bộ cây DOM.

### 2.4. Tối ưu phân phối ảnh (`next.config.ts`)
- Bổ sung cấu hình `imageSizes: [32, 48, 64, 96, 128, 256, 340, 384, 440]` để Next.js sinh các biến thể ảnh responsive sát với khung hiển thị mobile và avatar, giảm dung lượng truyền tải mạng.

---

## 3. Bộ công cụ Kiểm thử & Quality Gates

Đã thiết lập bộ script QA tự động hóa chạy trên Chromium thực tế tại thư mục `scripts/qa/`:

1. **Unit Tests (`npm run test`):**
   - 24/24 tests PASS, bao gồm kiểm tra logic `canAnimate()` với 4 trường hợp fallback và giới hạn stagger của `scrollMotion()`.
2. **Linter & Typecheck:**
   - `npm run lint`: PASS (0 errors, 0 warnings).
   - `npm run typecheck`: PASS (0 errors).
3. **Build:**
   - `npm run build`: PASS (Next.js 16.4.6 Turbopack, 30 static pages SSG).
4. **Motion Verification (`scripts/qa/motion.mjs`):**
   - 16/16 scenarios PASS: Hero timings, Scroll stagger, Focus-within, Route change cleanup, Reduced Motion toggle, Save-Data fallback, Fallback khi thiếu Web Animations API hoặc IntersectionObserver.
5. **Accessibility Suite (`scripts/qa/accessibility.mjs`):**
   - 36 scans ngữ nghĩa/AX/contrast: 2,004 nodes kiểm tra độ tương phản thực tế -> **0 lỗi contrast**.
   - 14 layouts phóng to chữ root font 200% -> **0 tràn ngang (horizontal overflow)**.
6. **Regression Suite (`scripts/qa/regression.mjs`):**
   - 90 responsive layout checks tại 5 breakpoints (320px, 390px, 768px, 1024px, 1440px) cho toàn bộ các trang VI và EN.
   - Kiểm tra clipboard thật (ghi/đọc, live feedback 3s, xử lý bị từ chối quyền, nút bấm có guard chống spam click).
   - Kiểm tra no-JS, phím bấm, menu dialog trap và restore focus.
7. **Performance Benchmarks (`scripts/qa/performance.mjs`):**
   - 24 lượt đo đạc CDP Performance window (Desktop unthrottled & Mobile 4x CPU throttle + network throttling).
   - Chi tiết đối chiếu lưu tại [docs/PERFORMANCE_AUDIT.md](file:///c:/Users/OS/Documents/Codex/2026-11-13/task-00-huy-archive-ui-ux/docs/PERFORMANCE_AUDIT.md).

---

## 4. Bằng chứng kiểm thử & Dữ liệu đầu ra

Toàn bộ dữ liệu kiểm nghiệm được ghi lại tại `outputs/M2-02C-QA/`:
- `motion-results.json`: Kết quả 16 kịch bản motion tự động.
- `accessibility-results.json`: Kết quả kiểm tra AX tree và độ tương phản của 36 trang/khung hình.
- `performance-baseline.json` & `performance-final.json`: Báo cáo đo đạc hiệu năng trước và sau khi bổ sung motion.
- `smoke-results.json`: Trạng thái phản hồi HTTP của toàn bộ route.
- 32 ảnh chụp màn hình độ phân giải cao cho desktop (1440px) và mobile (390px), ảnh kiểm tra clipboard và ảnh zoom 200%.

---

## 5. Giới hạn & Điểm lưu ý cho Chủ sở hữu

- Hiệu ứng motion được thiết kế theo phong cách tinh tế, có kiểm soát, thời gian chuyển động ngắn (120ms - 500ms), không có âm thanh tự phát, không rung lắc (glitch), không giật cuộn (scroll-jacking).
- Báo cáo này hoàn tất phạm vi Milestone 2 Task 02C. Giữ nguyên toàn bộ mã nguồn Projects/Identity đã hoàn thành từ các task 02A và 02B.
