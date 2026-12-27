import { test } from "node:test";
import assert from "node:assert/strict";
import { aim, drop, FIELD, newGame, step, STEP, type Ball } from "../src/lib/merge-ball.ts";

const ball = (level: number, x: number, y: number, r: number): Ball => ({ level, x, y, vx: 0, vy: 0, r, above: 0 });
const run = (game: ReturnType<typeof newGame>, seconds: number) => { for (let i = 0; i < seconds / STEP; i++) step(game); };

test("three touching balls of one level merge once, not twice", () => {
  const game = newGame(() => 0);
  game.balls = [ball(1, -.6, 0, .32), ball(1, 0, 0, .32), ball(1, .6, 0, .32)];
  step(game);
  assert.deepEqual(game.balls.map((b) => b.level).sort(), [1, 2]);
  assert.equal(game.score, 20);
});
test("two dropped balls fall, merge and rest inside the box", () => {
  const game = newGame(() => 0);
  aim(game, 99); drop(game); drop(game);
  assert.equal(game.balls.length, 1);
  run(game, 2); drop(game); run(game, 3);
  assert.deepEqual(game.balls.map((b) => b.level), [2]);
  assert.ok(Math.abs(game.balls[0]!.x) <= FIELD.width / 2 - .5 + 1e-9);
  assert.ok(Math.abs(game.balls[0]!.y - (FIELD.bottom - .5)) < .01);
});
test("a ball held above the deadline for 2 seconds ends the game", () => {
  const game = newGame(() => 0);
  const pin = () => { game.balls = [Object.assign(game.balls[0] ?? ball(3, 0, 0, .66), { y: -6, vy: 0 })]; step(game); };
  for (let t = 0; t < 1.9; t += STEP) pin();
  assert.equal(game.over, false);
  for (let t = 0; t < .2; t += STEP) pin();
  assert.equal(game.over, true);
});
test("a long random game stays finite, inside the walls, and can be lost", () => {
  let seed = 7;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const game = newGame(random);
  for (let i = 0; i < 120 * 600 && !game.over; i++) {
    if (game.held !== null) { aim(game, (random() - .5) * 9); drop(game); }
    step(game);
    for (const b of game.balls) assert.ok(Number.isFinite(b.y) && Math.abs(b.x) <= FIELD.width / 2 && b.y <= FIELD.bottom);
  }
  assert.ok(game.over);
  assert.ok(game.score > 0);
});
