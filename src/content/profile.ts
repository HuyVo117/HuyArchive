import type { Localized, TimelineEntry } from "./types.ts";

export const profile = {
  name: "Võ Nhật Huy",
  roles: ["Software Developer", "AI Engineer"],
  additionalRole: "Vice President at Thạch Bồ",
  email: "nhathuy1172005@gmail.com",
  portrait: "/images/portrait-original.jpg",
  outdoor: "/images/outdoor-original.jpg",
} as const;

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/HuyVo117" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/huy-vo-b72945326/" },
  { label: "Facebook", href: "https://www.facebook.com/VoNhatHuy117" },
] as const;

export const interests: Localized<readonly string[]> = {
  vi: ["AI & Lập trình", "Gaming & Công nghệ", "Anime & Manga"],
  en: ["AI & Programming", "Gaming & Technology", "Anime & Manga"],
};

export const skills: Localized<readonly { name: string; evidence: string }[]> = {
  vi: [
    { name: "Flutter / Dart", evidence: "Wake Up · Merge Ball Game" },
    { name: "Flame / Forge2D", evidence: "Merge Ball Game" },
    { name: "Điều phối & tích hợp", evidence: "AI Waste Classification — theo README" },
  ],
  en: [
    { name: "Flutter / Dart", evidence: "Wake Up · Merge Ball Game" },
    { name: "Flame / Forge2D", evidence: "Merge Ball Game" },
    { name: "Coordination & integration", evidence: "AI Waste Classification — per README" },
  ],
};

// Empty until the owner supplies dated milestones. No inferred employment history.
export const timeline: readonly TimelineEntry[] = [];
