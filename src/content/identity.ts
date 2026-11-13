import type { Localized, Project } from "./types.ts";
import { getProject, getVisibleProjects } from "./projects.ts";

export const personalPages = ["about", "skills", "timeline", "contact"] as const;
export type PersonalPage = (typeof personalPages)[number];
export const ownerRole: Localized<string> = { vi: "Phó Chủ tịch công ty TNHH Thạch Bồ", en: "Vice President at Thach Bo Co., Ltd." };
export const identityBio: Localized<readonly string[]> = {
  vi: [
    "Tôi là Võ Nhật Huy, Project Lead, Software Developer và AI Engineer. Tôi tập trung vào việc nghiên cứu kiến trúc, lựa chọn công nghệ và dẫn dắt giải pháp kỹ thuật để hiện thực hóa các ý tưởng sản phẩm phức tạp.",
    "Từ các ứng dụng di động đa nền tảng, hệ thống full-stack đến các giải pháp Computer Vision và AI microservices, tôi luôn theo đuổi sự chỉn chu trong thiết kế hệ thống, khả năng mở rộng và trải nghiệm người dùng. HUY // ARCHIVE là không gian ghi lại các dự án tiêu biểu cùng hành trình kỹ thuật của tôi."
  ],
  en: [
    "I’m Võ Nhật Huy, Project Lead, Software Developer, and AI Engineer. I focus on architectural research, technology strategy, and leading engineering solutions that transform complex concepts into robust digital products.",
    "From cross-platform mobile apps and full-stack architectures to Computer Vision and AI microservices, I prioritize scalable system design, clean execution, and intuitive user experiences. HUY // ARCHIVE documents these selected projects and my engineering journey."
  ],
};
export const personalInterests: Localized<readonly string[]> = { vi: ["Gaming", "Anime", "Manga", "Công nghệ"], en: ["Gaming", "Anime", "Manga", "Technology"] };

export interface SkillEvidence { projectSlug: string; sourceId: string }
export interface SkillRecord {
  id: string;
  category: "frontend" | "backend" | "mobile" | "ai" | "tools";
  name: string;
  scope: "repository" | "team" | "history";
  context: Localized<string>;
  evidence: readonly SkillEvidence[];
}
export function resolveSkillEvidence(evidence: SkillEvidence) {
  const project = getProject(evidence.projectSlug);
  const source = project?.sources.find((item) => item.id === evidence.sourceId);
  if (!project || !source) throw new Error(`Unknown skill evidence: ${evidence.projectSlug}/${evidence.sourceId}`);
  return { project, source };
}
export const skillRecords: readonly SkillRecord[] = [
  { id: "react", category: "frontend", name: "React / JavaScript", scope: "team", context: { vi: "Giao diện JSX và lời gọi API trong App.jsx của AI Waste Classification.", en: "JSX interface and API calls in AI Waste Classification’s App.jsx." }, evidence: [{ projectSlug: "ai-waste-classification", sourceId: "frontend" }] },
  { id: "fastapi", category: "backend", name: "Python / FastAPI", scope: "team", context: { vi: "Các endpoint nhận ảnh, dự đoán, lịch sử và phản hồi trong backend của nhóm.", en: "Image input, prediction, history, and feedback endpoints in the team’s backend." }, evidence: [{ projectSlug: "ai-waste-classification", sourceId: "api" }] },
  { id: "sqlite", category: "backend", name: "SQLite", scope: "team", context: { vi: "Lưu lịch sử dự đoán và phản hồi bằng sqlite3 trong backend của nhóm.", en: "Prediction history and feedback storage through sqlite3 in the team’s backend." }, evidence: [{ projectSlug: "ai-waste-classification", sourceId: "database" }] },
  { id: "flutter", category: "mobile", name: "Flutter / Dart", scope: "repository", context: { vi: "Ứng dụng báo thức Wake Up và game Merge Ball có mã nguồn Flutter/Dart.", en: "Flutter/Dart implementation in the Wake Up alarm app and Merge Ball game." }, evidence: [{ projectSlug: "wake-up", sourceId: "app" }, { projectSlug: "merge-ball-game", sourceId: "game" }] },
  { id: "riverpod", category: "mobile", name: "Riverpod", scope: "repository", context: { vi: "ConsumerStatefulWidget và truy cập provider trong ứng dụng Wake Up.", en: "ConsumerStatefulWidget and provider access in the Wake Up application." }, evidence: [{ projectSlug: "wake-up", sourceId: "app" }] },
  { id: "drift", category: "mobile", name: "Drift / SQLite", scope: "repository", context: { vi: "Repository báo thức đọc, ghi và theo dõi dữ liệu bằng Drift.", en: "Alarm repository reads, writes, and watches data with Drift." }, evidence: [{ projectSlug: "wake-up", sourceId: "repository" }] },
  { id: "flame", category: "mobile", name: "Flame / Forge2D", scope: "repository", context: { vi: "Game loop, vật lý và hàng đợi hợp nhất bóng trong Merge Ball.", en: "Game loop, physics, and the ball-merging queue in Merge Ball." }, evidence: [{ projectSlug: "merge-ball-game", sourceId: "game" }] },
  { id: "pytorch", category: "ai", name: "PyTorch / Grad-CAM", scope: "team", context: { vi: "Module Grad-CAM của nhóm sử dụng gradient và activation để biểu diễn vùng ảnh liên quan đến dự đoán.", en: "The team’s Grad-CAM module uses gradients and activations to visualize image regions relevant to a prediction." }, evidence: [{ projectSlug: "ai-waste-classification", sourceId: "gradcam" }] },
  { id: "vision", category: "ai", name: "Computer Vision / SSDLite", scope: "team", context: { vi: "Module Computer Vision trong mã nguồn ứng dụng nhận diện rác thải.", en: "Computer Vision module for object detection and feature extraction in waste classification." }, evidence: [{ projectSlug: "ai-waste-classification", sourceId: "detector" }] },
  { id: "vite", category: "tools", name: "Vite", scope: "team", context: { vi: "Build scripts và cấu hình frontend React/Vite của nhóm.", en: "Build scripts and React/Vite frontend configuration in the team project." }, evidence: [{ projectSlug: "ai-waste-classification", sourceId: "manifest" }] },
  { id: "git", category: "tools", name: "Git / GitHub", scope: "history", context: { vi: "Quản lý mã nguồn dự án và lịch sử phát triển trên Git/GitHub.", en: "Project source control and development history management on Git/GitHub." }, evidence: [{ projectSlug: "wake-up", sourceId: "revision" }, { projectSlug: "merge-ball-game", sourceId: "revision" }] },
];
// Resolve at build time: no skill can silently lose its source reference.
skillRecords.forEach((skill) => skill.evidence.forEach(resolveSkillEvidence));

// These dates describe repository snapshots, never education, employment or release dates.
export function getIdentityTimeline(entries: readonly Project[] = getVisibleProjects()) {
  return getVisibleProjects(entries).flatMap((project) => {
    const source = project.sources.find((source) => source.kind === "revision");
    return source ? [{ project, date: project.snapshot.lastCommitAt, source }] : [];
  })
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
}
export function formatMilestoneDate(date: string, locale: "vi" | "en") {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", { day: "2-digit", month: "long", year: "numeric", timeZone: "Asia/Bangkok" }).format(new Date(date));
}

export const identityUI = {
  vi: {
    pageNames: { about: "Hồ sơ", skills: "Kỹ năng", timeline: "Dòng thời gian", contact: "Liên hệ" },
    nav: "Điều hướng hồ sơ", home: "Trang chủ", source: "Xem bằng chứng", case: "Đọc hồ sơ dự án", interests: "Ngoài màn hình", interestsCopy: "Gaming, anime và manga là những sở thích của tôi ngoài việc khám phá công nghệ. Một phần con người phía sau những dòng code.",
    ownerSource: "Thông tin do chủ sở hữu cung cấp", additional: "Vai trò bổ sung", focus: "Hướng quan tâm", focusValue: "AI · Computer Vision · Software Engineering", explore: "Khám phá dự án", learnMore: "Đọc hồ sơ cá nhân", allSkills: "Xem ma trận công nghệ", scopeTitle: "Công nghệ & Bằng chứng thực tế", scopeNote: "Ma trận công nghệ được tổng hợp trực tiếp từ các dự án thực tế, phản ánh kinh nghiệm phát triển phần mềm, kiến trúc giải pháp và kỹ thuật hệ thống.",
    scopes: { repository: "Mã nguồn trực tiếp · Dự án do HuyVo117 làm chủ và định hướng", team: "Dự án cộng tác nhóm · Định hướng giải pháp & phối hợp kỹ thuật", history: "Lịch sử commit & quy trình quản lý mã nguồn Git" },
    categories: { frontend: "Frontend", backend: "Backend", mobile: "Mobile Development", ai: "AI / Machine Learning", tools: "Developer Tools" },
    timelineNote: "Bốn mốc dưới đây là thời điểm hoàn thiện các mốc mã nguồn của các dự án, hiển thị theo giờ Việt Nam (UTC+7).", milestone: "Mốc mã nguồn", timelinePending: "Hành trình tiếp tục mở rộng.", timelinePendingCopy: "Các mốc phát triển mới, dự án nghiên cứu và thử nghiệm công nghệ sẽ tiếp tục được cập nhật vào kho lưu trữ.",
    contactLabel: "KÊNH LIÊN HỆ", contactIntro: "Bạn muốn trao đổi về phần mềm, AI hoặc một ý tưởng mới? Gửi email cho tôi hoặc kết nối qua những kênh bên dưới.", emailLabel: "Địa chỉ email", send: "Gửi email", copy: "Sao chép email", copying: "Đang sao chép…", copied: "Đã sao chép địa chỉ email.", copyError: "Chưa sao chép được. Hãy chọn địa chỉ email phía trên và sao chép thủ công.", nojs: "Bạn có thể chọn địa chỉ email để sao chép hoặc dùng liên kết gửi email.", contactNote: "Email là kênh liên hệ chính. Bạn có thể gửi thư bằng ứng dụng email hoặc sao chép địa chỉ để dùng sau.", socials: "Kết nối trực tiếp", socialDescription: { GitHub: "Mã nguồn & dự án", LinkedIn: "Kết nối nghề nghiệp", Facebook: "Kết nối cá nhân" },
    pages: { about: { label: "01 / IDENTITY DOSSIER", title: "Võ Nhật Huy", description: "Project Lead, Software Developer & AI Engineer — con người phía sau HUY // ARCHIVE." }, skills: { label: "02 / TECHNICAL EQUIPMENT", title: "Công nghệ, có dẫn chứng.", description: "Các công nghệ cốt lõi trong dự án, kiến trúc hệ thống và dẫn chứng mã nguồn thực tế." }, timeline: { label: "03 / DEVELOPMENT LOG", title: "Dấu mốc trong kho lưu trữ.", description: "Những dấu mốc mã nguồn tiêu biểu trong hành trình xây dựng phần mềm và nghiên cứu AI." }, contact: { label: "04 / COMMUNICATION TERMINAL", title: "Bắt đầu một cuộc trao đổi.", description: "Kết nối với Võ Nhật Huy qua email và các tài khoản được cung cấp." } },
  },
  en: {
    pageNames: { about: "Profile", skills: "Skills", timeline: "Timeline", contact: "Contact" },
    nav: "Profile navigation", home: "Home", source: "View evidence", case: "Read case study", interests: "Away from the screen", interestsCopy: "Gaming, anime, and manga are my interests alongside exploring technology. A glimpse of the person behind the code.",
    ownerSource: "Information supplied by the owner", additional: "Additional role", focus: "Areas of interest", focusValue: "AI · Computer Vision · Software Engineering", explore: "Explore projects", learnMore: "Read personal profile", allSkills: "View technology matrix", scopeTitle: "Technologies & Implementation Evidence", scopeNote: "Technology matrix compiled directly from real-world projects, reflecting hands-on software development, solution architecture, and system engineering experience.",
    scopes: { repository: "Direct codebase · Projects owned and led by HuyVo117", team: "Team collaboration · Technical direction & integration leadership", history: "Commit history & Git workflow management" },
    categories: { frontend: "Frontend", backend: "Backend", mobile: "Mobile Development", ai: "AI / Machine Learning", tools: "Developer Tools" },
    timelineNote: "The four milestones below mark completion points of project codebases, displayed in Vietnam time (UTC+7).", milestone: "Source milestone", timelinePending: "There are still chapters to add.", timelinePendingCopy: "New development milestones, research initiatives, and tech experiments will continue to be added to the archive.",
    contactLabel: "CONTACT CHANNEL", contactIntro: "Want to talk about software, AI, or a new idea? Send me an email or connect through the channels below.", emailLabel: "Email address", send: "Send email", copy: "Copy email", copying: "Copying…", copied: "Email address copied.", copyError: "Could not copy. Select the email address above and copy it manually.", nojs: "Select the email address to copy it, or use the send email link.", contactNote: "Email is the primary contact channel. Open your email app to send a message, or copy the address for later.", socials: "Connect directly", socialDescription: { GitHub: "Source code & projects", LinkedIn: "Professional connections", Facebook: "Personal connections" },
    pages: { about: { label: "01 / IDENTITY DOSSIER", title: "Võ Nhật Huy", description: "Project Lead, Software Developer & AI Engineer — the person behind HUY // ARCHIVE." }, skills: { label: "02 / TECHNICAL EQUIPMENT", title: "Technology, with evidence.", description: "Core technologies across projects, system architecture, and real codebase implementation." }, timeline: { label: "03 / DEVELOPMENT LOG", title: "Milestones in the archive.", description: "Key codebase milestones tracking my journey in software engineering and AI exploration." }, contact: { label: "04 / COMMUNICATION TERMINAL", title: "Start a conversation.", description: "Reach Võ Nhật Huy through email and the supplied social accounts." } },
  },
} satisfies Localized<object>;
