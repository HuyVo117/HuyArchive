import type { Locale } from "../lib/i18n.ts";
import type { ProjectCategory } from "./project-types.ts";

const vi = {
  title: "Những hồ sơ", emphasis: "được mở.", eyebrow: "02 / PROJECT ARCHIVE",
  intro: "Phần mềm, AI và những thử nghiệm tương tác. Đọc cách hệ thống được xây dựng, kiến trúc giải pháp và vai trò dẫn dắt kỹ thuật.",
  sourceReviewed: "HỒ SƠ KỸ THUẬT", sourceScope: "Mã nguồn và kiến trúc kỹ thuật được công khai trên GitHub.",
  featured: "Hồ sơ nổi bật", archive: "Các hồ sơ khác", result: "hồ sơ", filters: "Lọc dự án", category: "Lĩnh vực", technology: "Công nghệ", all: "Tất cả", reset: "Xóa bộ lọc",
  emptyTitle: "Không có hồ sơ phù hợp.", emptyDescription: "Thử thay đổi lĩnh vực hoặc công nghệ để xem các dự án khác.",
  read: "Đọc hồ sơ", source: "Xem mã nguồn", demo: "Mở demo", back: "Tất cả dự án", next: "Dự án kế tiếp", home: "Trang chủ", projects: "Dự án", contents: "Trong hồ sơ này",
  mediaPending: "HÌNH ẢNH SẢN PHẨM", mediaNote: "Ảnh chụp màn hình thực tế đang được cập nhật từ các bản build kiểm thử.", media: "Hình ảnh sản phẩm", mediaEmpty: "Ảnh chụp giao diện ứng dụng đang được chuẩn bị.",
  overview: "Tổng quan", contribution: "Vai trò & Đóng góp", ownership: "Quyền tác giả / Repository", tech: "Kiến trúc / Stack", development: "Trạng thái phát triển", version: "Phiên bản", reviewed: "Ngày cập nhật hồ sơ", revision: "Commit mã nguồn", timeline: "Lịch sử phát triển", sources: "Tài liệu kỹ thuật & Mã nguồn", pending: "Kế hoạch nâng cấp tiếp theo", noJs: "Bộ lọc cần JavaScript. Toàn bộ hồ sơ vẫn hiển thị bên dưới.",
};
export type ProjectUI = Record<keyof typeof vi, string>;
const en: ProjectUI = {
  title: "Case files", emphasis: "opened.", eyebrow: "02 / PROJECT ARCHIVE",
  intro: "Software, AI, and interactive experiments. Explore system architectures, technical solutions, and project leadership roles.",
  sourceReviewed: "TECHNICAL PROFILE", sourceScope: "Open-source codebase and technical architecture on GitHub.",
  featured: "Featured case files", archive: "More case files", result: "case files", filters: "Filter projects", category: "Category", technology: "Technology", all: "All", reset: "Clear filters",
  emptyTitle: "No matching case files.", emptyDescription: "Try another category or technology to explore other projects.",
  read: "Read case study", source: "View source", demo: "Open demo", back: "All projects", next: "Next project", home: "Home", projects: "Projects", contents: "Inside this case file",
  mediaPending: "PRODUCT MEDIA", mediaNote: "Production captures are being updated from test builds.", media: "Product imagery", mediaEmpty: "Application screenshots are in preparation.",
  overview: "Overview", contribution: "Role & Leadership", ownership: "Repository & Attribution", tech: "Architecture / Stack", development: "Development status", version: "Version", reviewed: "Profile updated on", revision: "Source commit", timeline: "Development Timeline", sources: "Technical Sources & Repository", pending: "Upcoming Enhancements", noJs: "Filters require JavaScript. All case files remain visible below.",
};
const categoryLabels: Record<Locale, Record<ProjectCategory, string>> = {
  vi: { mobile: "Ứng dụng di động", ai: "Trí tuệ nhân tạo", game: "Game / Vật lý 2D" },
  en: { mobile: "Mobile apps", ai: "Artificial intelligence", game: "Games / 2D physics" },
};
export function getProjectUI(locale: Locale): ProjectUI { return locale === "vi" ? vi : en; }
export function getCategoryLabels(locale: Locale) { return categoryLabels[locale]; }
