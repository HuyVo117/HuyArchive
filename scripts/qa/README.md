# Local browser QA

Các script dùng Playwright/Chromium có sẵn bên ngoài app; không tự install hoặc download browser. Runtime website vẫn chỉ next/react/react-dom. Chạy trên `npm run build` + `npm run start`, tránh chạy browser suites đồng thời với performance measurements.

Nếu Playwright chưa có trong module resolution, đặt `QA_PLAYWRIGHT_PATH` tới file `index.mjs` của package hiện có và `QA_CHROMIUM_PATH` tới Chromium executable. Có thể đặt `QA_ORIGIN` (mặc định http://localhost:3000), `QA_OUTPUT` (mặc định outputs/M2-02C-QA). Không dùng origin production để chạy test clipboard/fault injection.

```sh
node scripts/qa/regression.mjs
node scripts/qa/motion.mjs
node scripts/qa/accessibility.mjs
node scripts/qa/performance.mjs final
```

Regression:90 layouts tại5 chiều rộng, screenshots viewport/full cho7 loại trang VI/EN, routing/404/aliases, clipboard thật và fault injection, keyboard/menu, no-JS và filters02A. `ONLY_ACTIONS=1` bỏ vòng layout để debug tương tác; không dùng làm bằng chứng layout cuối.

Motion:14 scenario chính và2 scenario touch/ảnh lỗi; instrument Web Animations để kiểm tra timing/once/reduced motion, listeners cleanup, back/forward và các API fallback. Không thay đổi code website để tạo trạng thái giả.

Accessibility:36 scan bằng Chromium AX tree và DOMSnapshot native, contrast trên background đã blend cho text đo được;14 layout với root font200% tại1440. Không phải axe/Lighthouse, screen reader hoặc chứng nhận WCAG đầy đủ; phóng root font không tương đương chứng nhận browser zoom200%/400%.

Performance:24 lượt đo (4 route VI × desktop/mobile ×3). Cold browser HTTP cache, warm server image transform cache; mobile CPU4×, latency150ms/down200000B/s; DPR1. Chỉ số long-task blocking quan sát không phải Lighthouse TBT/INP. Không tạo score tổng hợp. Đo baseline trên commit84e171d trước khi sửa app; không ghi đè baseline bằng code mới. Baseline/final JSON cùng phương pháp, ghi rõ browser/OS/CPU và độ biến thiên.
