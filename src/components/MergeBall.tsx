"use client";

import { useEffect, useRef, useState } from "react";
import type { DemoLabels } from "@/content/types";
import { aim, drop, FIELD, newGame, RADII, step, STEP } from "@/lib/merge-ball";

const SCALE = 60, WIDTH = 10, TOP = -10, HEIGHT = 17.3, IDLE_MS = 5000;
const COLORS = ["#ff6b6b", "#ff8fab", "#c084fc", "#fbbf24", "#fb923c", "#ef4444", "#a3e635", "#fda4af", "#facc15", "#4ade80", "#22c55e"];

function paint(ctx: CanvasRenderingContext2D, game: ReturnType<typeof newGame>) {
  const half = FIELD.width / 2;
  ctx.setTransform(SCALE, 0, 0, SCALE, WIDTH / 2 * SCALE, -TOP * SCALE);
  ctx.clearRect(-WIDTH / 2, TOP, WIDTH, HEIGHT);
  ctx.lineWidth = .06;
  ctx.strokeStyle = "#858c96";
  ctx.beginPath(); ctx.moveTo(-half, -FIELD.bottom); ctx.lineTo(-half, FIELD.bottom); ctx.lineTo(half, FIELD.bottom); ctx.lineTo(half, -FIELD.bottom); ctx.stroke();
  ctx.strokeStyle = "#b93a41"; ctx.setLineDash([.3, .2]);
  ctx.beginPath(); ctx.moveTo(-half, FIELD.deadline); ctx.lineTo(half, FIELD.deadline); ctx.stroke();
  const held = game.held === null ? [] : [{ level: game.held, x: game.aim, y: FIELD.spawn, r: RADII[game.held - 1]! }];
  if (held.length) { ctx.strokeStyle = "#30343b"; ctx.beginPath(); ctx.moveTo(game.aim, FIELD.spawn); ctx.lineTo(game.aim, FIELD.bottom); ctx.stroke(); }
  ctx.setLineDash([]); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (const ball of [...game.balls, ...held]) {
    ctx.fillStyle = COLORS[ball.level - 1]!;
    ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#090a0c"; ctx.font = `600 ${ball.r}px sans-serif`;
    ctx.fillText(String(ball.level), ball.x, ball.y);
  }
}

export function MergeBall({ labels }: { labels: DemoLabels }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const restart = useRef(() => {});
  const [view, setView] = useState({ score: 0, next: 0, over: false });
  useEffect(() => {
    const element = canvas.current, ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    let game = newGame(), frame = 0, last = 0, lag = 0, lastInput = 0;
    const show = () => {
      paint(ctx, game);
      const { score, next, over } = game;
      setView((old) => old.score === score && old.next === next && old.over === over ? old : { score, next, over });
    };
    const loop = (now: number) => {
      lag += Math.min(.1, (now - last) / 1000); last = now;
      for (; lag >= STEP; lag -= STEP) step(game);
      show();
      // Sleeps once nobody plays; the next input wakes it up.
      frame = game.over || now - lastInput > IDLE_MS ? 0 : requestAnimationFrame(loop);
    };
    const wake = () => { lastInput = performance.now(); if (!frame) { last = lastInput; frame = requestAnimationFrame(loop); } };
    const point = (event: PointerEvent) => { const box = element.getBoundingClientRect(); aim(game, ((event.clientX - box.left) / box.width - .5) * WIDTH); wake(); };
    const release = (event: PointerEvent) => { point(event); drop(game); };
    const key = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") aim(game, game.aim - .3);
      else if (event.key === "ArrowRight") aim(game, game.aim + .3);
      else if ((event.key === " " || event.key === "Enter") && !event.repeat) drop(game);
      else if (event.key !== " ") return;
      event.preventDefault(); wake();
    };
    restart.current = () => { game = newGame(); lag = 0; show(); };
    element.addEventListener("pointermove", point);
    element.addEventListener("pointerup", release);
    element.addEventListener("keydown", key);
    show();
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", point);
      element.removeEventListener("pointerup", release);
      element.removeEventListener("keydown", key);
    };
  }, []);
  return <section id="demo" className="merge-ball" aria-labelledby="demo-title" tabIndex={-1}><h2 id="demo-title">{labels.title}</h2><p id="demo-help">{labels.help}</p>
    <noscript><style>{".merge-ball-play{display:none!important}"}</style><p>{labels.nojs}</p></noscript>
    <div className="merge-ball-play"><p className="merge-ball-score sys"><span>{labels.score}: {view.score}</span><span>{labels.next}: {view.next || "–"}</span></p>
      <canvas ref={canvas} width={WIDTH * SCALE} height={HEIGHT * SCALE} tabIndex={0} role="application" aria-label={labels.title} aria-describedby="demo-help" />
      <p role="status">{view.over ? `${labels.over} ${labels.score}: ${view.score}` : ""}</p>
      <button type="button" className="button secondary" onClick={() => restart.current()}>{labels.restart}<span aria-hidden="true">↺</span></button></div>
    <p className="merge-ball-note">{labels.note}</p></section>;
}
