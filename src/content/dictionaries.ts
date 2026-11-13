import type { Locale } from "../lib/i18n.ts";

const vi = {
  nav: { projects: "Dự án", about: "Hồ sơ", lab: "AI Lab", personal: "Cá nhân", contact: "Liên hệ", label: "Điều hướng chính", open: "Mở menu", close: "Đóng menu", menu: "Menu", language: "Ngôn ngữ", home: "Trang chủ" },
  skip: "Đến nội dung chính",
  hero: { label: "01 / HỒ SƠ CÁ NHÂN", intro: "Tôi là Huy, làm việc với phần mềm và AI. Nơi lưu lại dự án, thử nghiệm và những điều tôi đang khám phá.", explore: "Khám phá dự án", contact: "Liên hệ", scroll: "CUỘN ĐỂ KHÁM PHÁ", fields: "PHẦN MỀM · AI · KHÁM PHÁ" },
  images: { portrait: "Ảnh chân dung chính diện Võ Nhật Huy, đeo kính và mặc áo sơ mi trắng.", outdoor: "Võ Nhật Huy đeo kính, mặc áo khoác đen, đứng ngoài trời trước cảnh biển và đồi núi.", caption: "Võ Nhật Huy — ảnh ngoài trời" },
  projects: { label: "02 / SELECTED CASE FILES", title: "Hồ sơ dự án", emphasis: "chọn lọc.", intro: "Phần mềm, AI và những thử nghiệm tương tác. Mỗi hồ sơ ghi rõ nguồn và vai trò đóng góp.", source: "Xem mã nguồn", evidence: "NGUỒN & ĐÓNG GÓP", credit: "CREDIT THEO README", teamStack: "Stack hệ thống của nhóm.", detailsPending: "Hồ sơ chi tiết đang được biên tập. Thông tin dưới đây được dẫn theo nguồn repository, không phải case study hoàn chỉnh." },
  about: { label: "03 / BEHIND THE ARCHIVE", title: "Con người", emphasis: "phía sau hồ sơ.", lead: "Tôi là Võ Nhật Huy.", bio: "Tôi quan tâm đến AI, Computer Vision và Software Engineering; ngoài công việc là gaming, anime, manga và công nghệ.", additional: "VAI TRÒ BỔ SUNG", skills: "CÔNG NGHỆ QUA DỰ ÁN", skillsNote: "Công nghệ được dẫn theo dự án; không quy đổi thành cấp độ kỹ năng hay thành tích cá nhân." },
  notes: { label: "04 / NOTES & EXPERIMENTS", title: "AI Lab", emphasis: "& Ghi chép.", labTitle: "Không gian thử nghiệm.", labEmpty: "Chưa có thử nghiệm riêng được xuất bản tại đây. Các dự án AI hiện có nằm trong mục Dự án.", blogTitle: "Những điều được ghi lại.", blogEmpty: "Chưa có bài viết được xuất bản.", explore: "Khám phá dự án AI" },
  personal: { label: "05 / PERSONAL FREQUENCIES", title: "Ngoài", emphasis: "công việc.", intro: "Những mối quan tâm thuộc về con người phía sau màn hình.", frequencies: ["KHÁM PHÁ", "TRẢI NGHIỆM", "SỞ THÍCH"] },
  contact: { label: "07 / CONTACT", title: "Cùng tạo", emphasis: "điều tiếp theo.", intro: "Bạn muốn trao đổi về phần mềm, AI hoặc một ý tưởng mới? Hãy gửi email cho tôi.", send: "Gửi email" },
  common: { socials: "Mạng xã hội", back: "Về trang chủ", profile: "Hồ sơ cá nhân", starter: "NỘI DUNG KHỞI ĐẦU", emptyTitle: "Chưa có nội dung được xuất bản.", emptyBody: "Nội dung sẽ được bổ sung khi có dữ liệu thật được duyệt.", notFound: "Không tìm thấy hồ sơ.", notFoundBody: "Đường dẫn này không tồn tại hoặc nội dung chưa được xuất bản.", sourceEvidence: "Nguồn README" },
};

type DictionaryShape<T> = { [K in keyof T]: T[K] extends string ? string : T[K] extends readonly string[] ? readonly string[] : DictionaryShape<T[K]> };
export type Dictionary = DictionaryShape<typeof vi>;

const en: Dictionary = {
  nav: { projects: "Projects", about: "Profile", lab: "AI Lab", personal: "Personal", contact: "Contact", label: "Main navigation", open: "Open menu", close: "Close menu", menu: "Menu", language: "Language", home: "Home" },
  skip: "Skip to main content",
  hero: { label: "01 / IDENTITY RECORD", intro: "I’m Huy. I work with software and AI. This archive brings together my projects, experiments, and the things I’m exploring.", explore: "Explore projects", contact: "Contact", scroll: "SCROLL TO EXPLORE", fields: "SOFTWARE · AI · EXPLORATION" },
  images: { portrait: "Front-facing portrait of Võ Nhật Huy wearing glasses and a white shirt.", outdoor: "Võ Nhật Huy wearing glasses and a black jacket outdoors, with a coastal mountain landscape behind him.", caption: "Võ Nhật Huy — outdoors" },
  projects: { label: "02 / SELECTED CASE FILES", title: "Selected", emphasis: "case files.", intro: "Software, AI, and interactive experiments. Each file identifies its source and contribution credits.", source: "View source", evidence: "SOURCE & CONTRIBUTION", credit: "CREDIT PER README", teamStack: "The team’s system stack.", detailsPending: "The detailed case study is being edited. The information below is attributed to the repository and is not a completed case study." },
  about: { label: "03 / BEHIND THE ARCHIVE", title: "Behind", emphasis: "the archive.", lead: "I’m Võ Nhật Huy.", bio: "My interests include AI, Computer Vision, and Software Engineering, alongside gaming, anime, manga, and technology.", additional: "ADDITIONAL ROLE", skills: "TECHNOLOGIES IN CONTEXT", skillsNote: "Technologies are linked to project evidence, without claiming a skill level or personal achievement." },
  notes: { label: "04 / NOTES & EXPERIMENTS", title: "AI Lab", emphasis: "& Journal.", labTitle: "A space to experiment.", labEmpty: "No standalone experiments have been published here yet. Current AI work is listed under Projects.", blogTitle: "Things worth recording.", blogEmpty: "No articles published yet.", explore: "Explore AI projects" },
  personal: { label: "05 / PERSONAL FREQUENCIES", title: "Beyond", emphasis: "the work.", intro: "The interests of the person behind the screen.", frequencies: ["EXPLORATION", "EXPERIENCE", "INTERESTS"] },
  contact: { label: "07 / CONTACT", title: "Let’s build", emphasis: "what’s next.", intro: "Want to talk about software, AI, or a new idea? Send me an email.", send: "Send email" },
  common: { socials: "Social links", back: "Back to home", profile: "Personal profile", starter: "STARTER CONTENT", emptyTitle: "No published content yet.", emptyBody: "Content will be added when real, reviewed material is available.", notFound: "Case file not found.", notFoundBody: "This URL does not exist or the content has not been published.", sourceEvidence: "README source" },
};

export function getDictionary(locale: Locale) {
  return locale === "en" ? en : vi;
}
