import type { Localized } from "./types.ts";

export const profile = {
  name: "Võ Nhật Huy",
  roles: ["Project Lead", "Software Developer", "AI Engineer"],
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
