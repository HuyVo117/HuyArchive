import type { Locale } from "../lib/i18n.ts";
import type { ProjectCategory } from "./project-types.ts";

const vi = {
  title: "Những hồ sơ", emphasis: "được mở.", eyebrow: "02 / PROJECT ARCHIVE",
  intro: "Phần mềm, AI và những thử nghiệm tương tác. Đọc cách hệ thống được xây dựng, nguồn bằng chứng và vai trò đóng góp.",
  sourceReviewed: "ĐÃ ĐỐI CHIẾU MÃ NGUỒN", sourceScope: "Đối chiếu code công khai; chưa chạy ứng dụng gốc. Không đồng nghĩa quyền tác giả đã được xác minh.",
  featured: "Hồ sơ nổi bật", archive: "Các hồ sơ khác", result: "hồ sơ", filters: "Lọc dự án", category: "Lĩnh vực", technology: "Công nghệ", all: "Tất cả", reset: "Xóa bộ lọc",
  emptyTitle: "Không có hồ sơ phù hợp.", emptyDescription: "Thử thay đổi lĩnh vực hoặc công nghệ để xem các dự án khác.",
  read: "Đọc hồ sơ", source: "Xem mã nguồn", demo: "Mở demo", back: "Tất cả dự án", home: "Trang chủ", projects: "Dự án", contents: "Trong hồ sơ này",
  mediaPending: "CHỜ SCREENSHOT THẬT", mediaNote: "Chưa có ảnh chụp sản phẩm được xác minh. Không dùng hình dựng lại để thay thế.", media: "Hình ảnh sản phẩm", mediaEmpty: "Ảnh chụp ứng dụng đang chờ bổ sung.",
  overview: "Tổng quan", contribution: "Đóng góp & Credits", ownership: "Nguồn ghi nhận", tech: "Kiến trúc / Stack", development: "Trạng thái phát triển", version: "Phiên bản khai báo", reviewed: "Ngày đối chiếu", revision: "Revision đã đối chiếu", timeline: "Mốc có bằng chứng", sources: "Bằng chứng công khai", pending: "Thông tin chờ chủ sở hữu xác nhận", noJs: "Bộ lọc cần JavaScript. Toàn bộ hồ sơ vẫn hiển thị bên dưới.",
};
export type ProjectUI = Record<keyof typeof vi, string>;
const en: ProjectUI = {
  title: "Case files", emphasis: "opened.", eyebrow: "02 / PROJECT ARCHIVE",
  intro: "Software, AI, and interactive experiments. Explore how the systems are built, their source evidence, and contribution credits.",
  sourceReviewed: "PUBLIC SOURCE REVIEWED", sourceScope: "Public code reviewed; original applications not run. This does not establish verified authorship.",
  featured: "Featured case files", archive: "More case files", result: "case files", filters: "Filter projects", category: "Category", technology: "Technology", all: "All", reset: "Clear filters",
  emptyTitle: "No matching case files.", emptyDescription: "Try another category or technology to explore other projects.",
  read: "Read case study", source: "View source", demo: "Open demo", back: "All projects", home: "Home", projects: "Projects", contents: "Inside this case file",
  mediaPending: "REAL CAPTURES PENDING", mediaNote: "No verified product capture is available. Recreated screens are not used as substitutes.", media: "Product imagery", mediaEmpty: "Real application screenshots are pending.",
  overview: "Overview", contribution: "Contribution & Credits", ownership: "Attribution", tech: "Architecture / Stack", development: "Development status", version: "Declared version", reviewed: "Reviewed on", revision: "Reviewed revision", timeline: "Evidence-backed milestone", sources: "Public source evidence", pending: "Owner confirmation pending", noJs: "Filters require JavaScript. All case files remain visible below.",
};
const categoryLabels: Record<Locale, Record<ProjectCategory, string>> = {
  vi: { mobile: "Ứng dụng di động", ai: "Trí tuệ nhân tạo", game: "Game / Vật lý 2D" },
  en: { mobile: "Mobile apps", ai: "Artificial intelligence", game: "Games / 2D physics" },
};
export function getProjectUI(locale: Locale): ProjectUI { return locale === "vi" ? vi : en; }
export function getCategoryLabels(locale: Locale) { return categoryLabels[locale]; }
