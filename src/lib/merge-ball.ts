// Rules and numbers from merge_ball/lib/game (MergeBallGame@2b15d26). Units are metres, y points down.
export const FIELD = { width: 9, bottom: 7, deadline: -5.5, spawn: -8.5 };
export const RADII = [0.32, 0.5, 0.66, 0.8, 0.93, 1.05, 1.16, 1.27, 1.38, 1.48, 1.58];
const DENSITY = [0.8, 1, 1.3, 1.6, 2, 2.5, 3, 3.6, 4.2, 5, 6];
const DAMPING = [0.3, 0.3, 0.25, 0.2, 0.2, 0.15, 0.1, 0.1, 0.08, 0.05, 0.05];
const GRAVITY = 30, DROP_COOLDOWN = 0.6, GAME_OVER_AFTER = 2, GROW_TIME = 0.3, MAX_SPAWN_LEVEL = 5;
export const STEP = 1 / 120;

export interface Ball { level: number; x: number; y: number; vx: number; vy: number; r: number; above: number }
export interface Game { balls: Ball[]; held: number | null; next: number; aim: number; cooldown: number; score: number; over: boolean; random: () => number }

const radius = (level: number) => RADII[level - 1]!;
const randomLevel = (random: () => number) => Math.floor(random() * MAX_SPAWN_LEVEL) + 1;
const mass = (ball: Ball) => DENSITY[ball.level - 1]! * Math.PI * ball.r ** 2;
const clampX = (x: number, r: number) => Math.min(FIELD.width / 2 - r, Math.max(-FIELD.width / 2 + r, x));

export function newGame(random: () => number = Math.random): Game {
  return { balls: [], held: randomLevel(random), next: randomLevel(random), aim: 0, cooldown: 0, score: 0, over: false, random };
}

export function aim(game: Game, x: number) { game.aim = clampX(x, radius(game.held ?? 1)); }

export function drop(game: Game) {
  if (game.over || game.held === null) return;
  const r = radius(game.held);
  game.balls.push({ level: game.held, x: clampX(game.aim, r), y: FIELD.spawn, vx: 0, vy: 0, r, above: 0 });
  game.held = null;
  game.cooldown = DROP_COOLDOWN;
}

function merge(game: Game, pairs: readonly [Ball, Ball][]) {
  const used = new Set<Ball>();
  for (const [a, b] of pairs) {
    if (used.has(a) || used.has(b)) continue;
    used.add(a).add(b);
    const level = a.level + 1, x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
    game.score += level * 10;
    game.balls = game.balls.filter((ball) => ball !== a && ball !== b);
    const reach = 4 + level * 0.15;
    for (const ball of game.balls) {
      const dx = ball.x - x, dy = ball.y - y, distance = Math.hypot(dx, dy);
      if (distance >= reach || distance < 0.01) continue;
      const push = (1 - distance / reach) ** 2 * 8 * (level / 5) / mass(ball) / distance;
      ball.vx += dx * push; ball.vy += dy * push;
    }
    game.balls.push({ level, x, y, vx: 0, vy: 0, r: a.r, above: 0 });
  }
}

/** Advance by one STEP. shortcut: circles without spin, friction or bounce; use a physics engine if stacks must match Forge2D. */
export function step(game: Game) {
  if (game.over) return;
  const { balls } = game;
  const from = balls.map(({ x, y }) => ({ x, y }));
  for (const ball of balls) {
    const full = radius(ball.level);
    ball.r = Math.min(full, ball.r + full * STEP / GROW_TIME);
    const damping = 1 / (1 + STEP * DAMPING[ball.level - 1]!);
    ball.vx *= damping; ball.vy = (ball.vy + GRAVITY * STEP) * damping;
    ball.x += ball.vx * STEP; ball.y += ball.vy * STEP;
  }
  // Contacts are only recorded here; the balls change after the physics step, like the original queue.
  const pairs: [Ball, Ball][] = [];
  for (let pass = 0; pass < 8; pass++) {
    balls.forEach((a, i) => {
      for (const b of balls.slice(i + 1)) {
        const dx = b.x - a.x, dy = b.y - a.y, distance = Math.hypot(dx, dy) || 1e-6, overlap = a.r + b.r - distance;
        if (overlap <= 0) continue;
        if (pass === 0 && a.level === b.level && a.level < RADII.length) pairs.push([a, b]);
        const share = mass(b) / (mass(a) + mass(b)), nx = dx / distance * overlap, ny = dy / distance * overlap;
        a.x -= nx * share; a.y -= ny * share; b.x += nx * (1 - share); b.y += ny * (1 - share);
      }
    });
    for (const ball of balls) { ball.x = clampX(ball.x, ball.r); ball.y = Math.min(ball.y, FIELD.bottom - ball.r); }
  }
  balls.forEach((ball, i) => {
    ball.vx = (ball.x - from[i]!.x) / STEP; ball.vy = (ball.y - from[i]!.y) / STEP;
    ball.above = ball.y < FIELD.deadline ? ball.above + STEP : 0;
  });
  merge(game, pairs);
  game.over = game.balls.some((ball) => ball.above >= GAME_OVER_AFTER);
  if (game.held === null && (game.cooldown -= STEP) <= 0) { game.held = game.next; game.next = randomLevel(game.random); }
}
