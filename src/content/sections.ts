import type { Localized } from "./types.ts";

export const sectionKeys = ["about", "projects", "skills", "timeline", "lab", "blog", "gaming", "gallery", "contact"] as const;
export type SectionKey = (typeof sectionKeys)[number];
export const sectionContent: Record<SectionKey, Localized<{ title: string; description: string }>> = {
  about: { vi: { title: "Hồ sơ cá nhân", description: "Con người phía sau HUY // ARCHIVE." }, en: { title: "Personal profile", description: "The person behind HUY // ARCHIVE." } },
  projects: { vi: { title: "Hồ sơ dự án", description: "Dự án chọn lọc, nguồn repository và đóng góp được ghi rõ." }, en: { title: "Case files", description: "Selected projects with repository sources and contribution credits." } },
  skills: { vi: { title: "Công nghệ qua dự án", description: "Kỹ năng gắn với nguồn tham chiếu, không tự chấm điểm." }, en: { title: "Technologies in context", description: "Skills linked to project evidence, without self-assigned ratings." } },
  timeline: { vi: { title: "Dòng thời gian", description: "Chưa có các mốc thời gian được xác nhận để xuất bản." }, en: { title: "Timeline", description: "No verified milestones are available to publish yet." } },
  lab: { vi: { title: "AI Lab", description: "Không gian dành cho những thử nghiệm AI được ghi lại." }, en: { title: "AI Lab", description: "A space for documented AI experiments." } },
  blog: { vi: { title: "Ghi chép", description: "Những điều được ghi lại trong quá trình khám phá công nghệ." }, en: { title: "Journal", description: "Notes from exploring technology." } },
  gaming: { vi: { title: "Gaming & Cá nhân", description: "Những sở thích ngoài công việc; chưa có nội dung gaming chi tiết." }, en: { title: "Gaming & Personal", description: "Interests beyond the work; detailed gaming content is not available yet." } },
  gallery: { vi: { title: "Kho ảnh cá nhân", description: "Ảnh cá nhân do chủ sở hữu cung cấp." }, en: { title: "Personal gallery", description: "Personal photography supplied by the owner." } },
  contact: { vi: { title: "Liên hệ", description: "Trao đổi về phần mềm, AI hoặc một ý tưởng mới." }, en: { title: "Contact", description: "Let’s talk about software, AI, or a new idea." } },
};
