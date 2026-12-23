import type { Locale } from "../lib/i18n.ts";

const vi = {
  nav: { projects: "Dự án", about: "Hồ sơ", lab: "AI Lab", personal: "Cá nhân", contact: "Liên hệ", label: "Điều hướng chính", open: "Mở menu", close: "Đóng menu", menu: "Menu", language: "Ngôn ngữ", home: "Trang chủ" },
  skip: "Đến nội dung chính",
  hero: { label: "01 / HỒ SƠ CÁ NHÂN", intro: "Tôi là Võ Nhật Huy — Project Lead, Software Developer & AI Engineer. Nơi lưu trữ kiến trúc kỹ thuật, dự án chọn lọc và những giải pháp công nghệ tôi đã dẫn dắt.", explore: "Khám phá dự án", contact: "Liên hệ", scroll: "CUỘN ĐỂ KHÁM PHÁ", fields: "PROJECT LEAD · SOFTWARE · AI" },
  images: { portrait: "Ảnh chân dung chính diện Võ Nhật Huy, đeo kính và mặc áo sơ mi trắng.", outdoor: "Võ Nhật Huy đeo kính, mặc áo khoác đen, đứng ngoài trời trước cảnh biển và đồi núi.", caption: "Võ Nhật Huy — ảnh ngoài trời" },
  projects: { label: "02 / SELECTED CASE FILES", title: "Hồ sơ dự án", emphasis: "chọn lọc.", intro: "Phần mềm, hệ sinh thái full-stack và giải pháp AI. Khám phá kiến trúc hệ thống, vai trò dẫn dắt kỹ thuật và mã nguồn chi tiết của từng dự án.", source: "Xem mã nguồn", evidence: "KIẾN TRÚC & ĐÓNG GÓP", credit: "VAI TRÒ & CREDITS", teamStack: "Kiến trúc hệ thống của dự án.", detailsPending: "Hồ sơ kỹ thuật chi tiết đang được cập nhật thêm các phân hệ mới." },
  about: { label: "03 / BEHIND THE ARCHIVE", title: "Con người", emphasis: "phía sau hồ sơ.", lead: "Tôi là Võ Nhật Huy.", bio: "Tôi tập trung vào vai trò Project Lead, định hướng giải pháp kỹ thuật và kiến trúc hệ thống trong Software Engineering và Computer Vision; ngoài công việc là gaming, anime, manga và công nghệ.", additional: "VAI TRÒ BỔ SUNG", skills: "CÔNG NGHỆ QUA DỰ ÁN", skillsNote: "Công nghệ được tổng hợp trực tiếp từ mã nguồn và kiến trúc của các dự án đã triển khai." },
  notes: { label: "04 / NOTES & EXPERIMENTS", title: "AI Lab", emphasis: "& Ghi chép.", labTitle: "Không gian thử nghiệm.", labEmpty: "Chưa có thử nghiệm riêng được xuất bản tại đây. Các dự án AI hiện có nằm trong mục Dự án.", blogTitle: "Những điều được ghi lại.", blogEmpty: "Chưa có bài viết được xuất bản.", explore: "Khám phá dự án AI" },
  personal: { label: "05 / PERSONAL FREQUENCIES", title: "Ngoài", emphasis: "công việc.", intro: "Những mối quan tâm thuộc về con người phía sau màn hình.", frequencies: ["KHÁM PHÁ", "TRẢI NGHIỆM", "SỞ THÍCH"] },
  contact: { label: "06 / CONTACT", title: "Cùng tạo", emphasis: "điều tiếp theo.", intro: "Bạn muốn trao đổi về phần mềm, AI hoặc một ý tưởng mới? Hãy gửi email cho tôi.", send: "Gửi email" },
  common: { socials: "Mạng xã hội", back: "Về trang chủ", profile: "Hồ sơ cá nhân", starter: "NỘI DUNG KHỞI ĐẦU", emptyTitle: "Chưa có nội dung được xuất bản.", emptyBody: "Nội dung sẽ được bổ sung khi có dữ liệu thật được duyệt.", notFound: "Không tìm thấy hồ sơ.", notFoundBody: "Đường dẫn này không tồn tại hoặc nội dung chưa được xuất bản.", sourceEvidence: "Nguồn README", articleSources: "Mã nguồn tham chiếu" },
};

type DictionaryShape<T> = { [K in keyof T]: T[K] extends string ? string : T[K] extends readonly string[] ? readonly string[] : DictionaryShape<T[K]> };
export type Dictionary = DictionaryShape<typeof vi>;

const en: Dictionary = {
  nav: { projects: "Projects", about: "Profile", lab: "AI Lab", personal: "Personal", contact: "Contact", label: "Main navigation", open: "Open menu", close: "Close menu", menu: "Menu", language: "Language", home: "Home" },
  skip: "Skip to main content",
  hero: { label: "01 / IDENTITY RECORD", intro: "I’m Võ Nhật Huy — Project Lead, Software Developer & AI Engineer. Archiving technical architectures, selected projects, and engineering solutions I have led.", explore: "Explore projects", contact: "Contact", scroll: "SCROLL TO EXPLORE", fields: "PROJECT LEAD · SOFTWARE · AI" },
  images: { portrait: "Front-facing portrait of Võ Nhật Huy wearing glasses and a white shirt.", outdoor: "Võ Nhật Huy wearing glasses and a black jacket outdoors, with a coastal mountain landscape behind him.", caption: "Võ Nhật Huy — outdoors" },
  projects: { label: "02 / SELECTED CASE FILES", title: "Selected", emphasis: "case files.", intro: "Software platforms, full-stack ecosystems, and AI solutions. Explore system architectures, technical leadership, and source implementations.", source: "View source", evidence: "ARCHITECTURE & CONTRIBUTION", credit: "ROLE & CREDITS", teamStack: "The project's system architecture.", detailsPending: "Detailed technical documentation is being updated with new subsystem releases." },
  about: { label: "03 / BEHIND THE ARCHIVE", title: "Behind", emphasis: "the archive.", lead: "I’m Võ Nhật Huy.", bio: "I focus on project leadership, technical direction, and system architecture in Software Engineering and Computer Vision, alongside gaming, anime, manga, and technology.", additional: "ADDITIONAL ROLE", skills: "TECHNOLOGIES IN CONTEXT", skillsNote: "Technologies documented directly from the codebase and architecture of implemented projects." },
  notes: { label: "04 / NOTES & EXPERIMENTS", title: "AI Lab", emphasis: "& Journal.", labTitle: "A space to experiment.", labEmpty: "No standalone experiments have been published here yet. Current AI work is listed under Projects.", blogTitle: "Things worth recording.", blogEmpty: "No articles published yet.", explore: "Explore AI projects" },
  personal: { label: "05 / PERSONAL FREQUENCIES", title: "Beyond", emphasis: "the work.", intro: "The interests of the person behind the screen.", frequencies: ["EXPLORATION", "EXPERIENCE", "INTERESTS"] },
  contact: { label: "06 / CONTACT", title: "Let’s build", emphasis: "what’s next.", intro: "Want to talk about software, AI, or a new idea? Send me an email.", send: "Send email" },
  common: { socials: "Social links", back: "Back to home", profile: "Personal profile", starter: "STARTER CONTENT", emptyTitle: "No published content yet.", emptyBody: "Content will be added when real, reviewed material is available.", notFound: "Case file not found.", notFoundBody: "This URL does not exist or the content has not been published.", sourceEvidence: "README source", articleSources: "Referenced source" },
};

export function getDictionary(locale: Locale) {
  return locale === "en" ? en : vi;
}
