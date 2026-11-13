import { test } from "node:test";
import assert from "node:assert/strict";
import { canAnimate, scrollMotion, type MotionPreferences } from "../src/lib/motion.ts";
const available: MotionPreferences = { reduced: false, saveData: false, hidden: false, supported: true, mobile: false };
test("motion is optional for reduced motion, data saving, hidden tabs and missing Web Animations", () => {
  assert.equal(canAnimate(available), true);
  for (const override of [{ reduced: true }, { saveData: true }, { hidden: true }, { supported: false }]) {
    const preferences = { ...available, ...override };
    assert.equal(canAnimate(preferences), false);
    assert.equal(scrollMotion(preferences, 1), null);
  }
});
test("scroll stagger is bounded and removed on mobile, including invalid indices", () => {
  for (const index of [-1, 0, 1, 100, NaN, Infinity]) {
    const desktop = scrollMotion(available, index)!;
    assert.ok(desktop.delay >= 0 && desktop.delay <= 60);
    assert.equal(scrollMotion({ ...available, mobile: true }, index)!.delay, 0);
  }
});
