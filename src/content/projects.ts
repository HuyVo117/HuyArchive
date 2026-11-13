import type { Project } from "./types.ts";

export const projects: readonly Project[] = [
  {
    slug: "wake-up", title: "Wake Up", subtitle: "— Alarm Clock", kind: "unconfirmed",
    owner: "HuyVo117", sourceUrl: "https://github.com/HuyVo117/Alarm-Clock-",
    evidenceUrl: "https://github.com/HuyVo117/Alarm-Clock-/blob/main/README.md",
    verifiedAt: "2026-11-13", status: "starter", stack: ["Flutter", "Dart"], stackScope: "project",
    translations: {
      vi: { category: "ỨNG DỤNG / REPO HUYVO117", summary: "Ứng dụng báo thức Flutter với lịch lặp, âm thanh tùy chỉnh và các thử thách thức dậy.", contribution: "Repository do HuyVo117 sở hữu. Phạm vi đóng góp cá nhân đang chờ xác nhận." },
      en: { category: "APP / HUYVO117 REPOSITORY", summary: "A Flutter alarm app with recurring schedules, custom audio, and wake-up challenges.", contribution: "Repository owned by HuyVo117. Individual contribution scope is pending confirmation." },
    },
  },
  {
    slug: "ai-waste-classification", title: "AI Waste Classification", kind: "team", owner: "giabaoqh",
    sourceUrl: "https://github.com/giabaoqh/ai-waste-classification",
    evidenceUrl: "https://github.com/giabaoqh/ai-waste-classification/blob/main/README.md",
    verifiedAt: "2026-11-13", status: "starter", stack: ["React / Vite", "FastAPI", "PyTorch"], stackScope: "team",
    translations: {
      vi: { category: "ĐỒ ÁN NHÓM / REPO GIABAOQH", summary: "Nhận diện rác qua hình ảnh và gợi ý xử lý, tái chế.", contribution: "Huy — Team Leader: điều phối, review PR, quản lý tích hợp — theo README.", credits: ["Bảo — AI Model & Dataset.", "Minh — Backend, Frontend & Integration."], caveat: "Danh tính “Huy” cần chủ sở hữu xác nhận." },
      en: { category: "TEAM CAPSTONE / GIABAOQH REPOSITORY", summary: "A team capstone project for image-based waste recognition and recycling guidance.", contribution: "Huy — Team Leader: coordination, PR review, and integration management — per README.", credits: ["Bảo — AI Model & Dataset.", "Minh — Backend, Frontend & Integration."], caveat: "The owner still needs to confirm that “Huy” refers to Võ Nhật Huy." },
    },
  },
  {
    slug: "merge-ball-game", title: "Merge Ball Game", kind: "personal", owner: "HuyVo117",
    sourceUrl: "https://github.com/HuyVo117/MergeBallGame",
    evidenceUrl: "https://github.com/HuyVo117/MergeBallGame/blob/main/README.md",
    verifiedAt: "2026-11-13", status: "starter", stack: ["Flutter", "Flame", "Forge2D"], stackScope: "project",
    translations: {
      vi: { category: "GAME / CÁ NHÂN — THEO README", summary: "Game giải đố vật lý kiểu Suika: thả và hợp nhất các quả bóng cùng loại.", contribution: "Phát triển — HuyVo117, theo credit README. Quyền sử dụng asset cần xác nhận." },
      en: { category: "GAME / PERSONAL — PER README", summary: "A Suika-style physics puzzle game about dropping and merging matching balls.", contribution: "Development — HuyVo117, per the README credit. Asset rights still need confirmation." },
    },
  },
];

export function getVisibleProjects() {
  return projects.filter((project) => project.status !== "draft");
}

export function getProject(slug: string) {
  return getVisibleProjects().find((project) => project.slug === slug);
}
