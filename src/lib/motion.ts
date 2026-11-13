export interface MotionPreferences { reduced: boolean; saveData: boolean; supported: boolean; hidden: boolean; mobile: boolean }
export function canAnimate(p: MotionPreferences) { return p.supported && !p.reduced && !p.saveData && !p.hidden; }
export function scrollMotion(p: MotionPreferences, index = 0) {
  if (!canAnimate(p)) return null;
  return { duration: p.mobile ? 240 : 400, distance: p.mobile ? 6 : 12, delay: p.mobile ? 0 : Math.min(1, Math.max(0, Number.isFinite(index) ? index : 0)) * 60 };
}
export const heroSequence = [
  { selector: ".hero-copy>.eyebrow", duration: 180, mobileDuration: 180, delay: 0, move: false },
  { selector: ".hero h1", duration: 500, mobileDuration: 320, delay: 0, move: true },
  { selector: ".hero .roles", duration: 320, mobileDuration: 240, delay: 80, move: false },
  { selector: ".hero .intro", duration: 320, mobileDuration: 240, delay: 100, move: false },
  { selector: ".hero .actions", duration: 240, mobileDuration: 240, delay: 120, move: true },
  { selector: ".hero .socials", duration: 240, mobileDuration: 240, delay: 120, move: false },
  { selector: ".hero .identity .portrait-shell", duration: 500, mobileDuration: 240, delay: 0, move: false },
] as const;
