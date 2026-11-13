"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { canAnimate, heroSequence, scrollMotion, type MotionPreferences } from "@/lib/motion";

// Progressive enhancement: SSR children stay visible, and navigation is never intercepted.
export function MotionScope({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const changedRoute = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (changedRoute && !window.location.hash) {
      const heading = root.querySelector<HTMLElement>("h1");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const active = new Map<Animation, Element>();
    const seen = new WeakSet<Element>();
    let observer: IntersectionObserver | undefined;
    let focusFrame: number | undefined;
    const preferences = (): MotionPreferences => ({ reduced: reduced.matches, mobile: mobile.matches, saveData: Boolean(connection?.saveData), hidden: document.hidden, supported: typeof Element.prototype.animate === "function" });
    function cancelAll() { active.forEach((_, animation) => animation.cancel()); active.clear(); }
    function animate(element: Element, duration: number, delay = 0, distance = 0, opacity = .94, allowFocus = false) {
      if (!canAnimate(preferences()) || (!allowFocus && element.matches(":focus-within"))) return;
      // Never fade to zero: text and LCP remain readable even on slow hydration.
      const animation = element.animate([{ opacity, transform: `translateY(${distance}px)` }, { opacity: 1, transform: "translateY(0)" }], { duration, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "none" });
      active.set(animation, element);
      animation.onfinish = animation.oncancel = () => { active.delete(animation); };
    }
    function observe() {
      observer?.disconnect();
      if (!canAnimate(preferences()) || typeof IntersectionObserver !== "function") return;
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < .15 || seen.has(entry.target)) continue;
          seen.add(entry.target); observer?.unobserve(entry.target);
          const plan = scrollMotion(preferences(), Number((entry.target as HTMLElement).dataset.revealIndex ?? 0));
          if (plan) animate(entry.target, plan.duration, plan.delay, plan.distance);
        }
      }, { threshold: .15 });
      root!.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        if (seen.has(element)) return;
        const box = element.getBoundingClientRect();
        // Entry content already has its own reveal; avoid animating it twice.
        if (box.top < window.innerHeight && box.bottom > 0) { seen.add(element); return; }
        observer!.observe(element);
      });
    }
    function preferenceChanged() { document.documentElement.dataset.motion = canAnimate(preferences()) ? "enabled" : "disabled"; cancelAll(); observe(); }
    function onFocus(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      active.forEach((element, animation) => { if (element.contains(event.target as Node)) animation.cancel(); });
    }
    function onAnchor(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const destination = new URL(link.href, window.location.href);
      if (!destination.hash || destination.origin !== window.location.origin || destination.pathname !== window.location.pathname) return;
      // App Router hash links scroll without consistently focusing the anchor.
      // Focus after its normal navigation; never intercept or delay the click.
      cancelAnimationFrame(focusFrame ?? 0);
      focusFrame = requestAnimationFrame(() => {
        try { document.getElementById(decodeURIComponent(destination.hash.slice(1)))?.focus({ preventScroll: true }); } catch { /* Malformed hash keeps native behavior. */ }
      });
    }
    document.documentElement.dataset.motion = canAnimate(preferences()) ? "enabled" : "disabled";
    if (canAnimate(preferences())) {
      if (root.querySelector(".hero")) heroSequence.forEach((step) => {
        const element = root.querySelector(step.selector);
        if (element) animate(element, mobile.matches ? step.mobileDuration : step.duration, mobile.matches ? 0 : step.delay, step.move ? mobile.matches ? 6 : 12 : 0, step.selector.includes("actions") ? 1 : step.selector.includes("portrait-shell") || step.selector.endsWith("h1") ? .65 : .94);
      });
      else {
        const entry = root.querySelector(".personal-intro, .archive-hero, .page-intro, h1");
        if (entry) animate(entry, mobile.matches ? 120 : 180, 0, 0, .94, true);
      }
      observe();
    }
    reduced.addEventListener("change", preferenceChanged);
    mobile.addEventListener("change", preferenceChanged);
    connection?.addEventListener("change", preferenceChanged);
    document.addEventListener("visibilitychange", preferenceChanged);
    root.addEventListener("focusin", onFocus);
    root.addEventListener("click", onAnchor);
    return () => {
      observer?.disconnect(); cancelAll();
      cancelAnimationFrame(focusFrame ?? 0);
      delete document.documentElement.dataset.motion;
      reduced.removeEventListener("change", preferenceChanged);
      mobile.removeEventListener("change", preferenceChanged);
      connection?.removeEventListener("change", preferenceChanged);
      document.removeEventListener("visibilitychange", preferenceChanged);
      root.removeEventListener("focusin", onFocus);
      root.removeEventListener("click", onAnchor);
    };
  }, [pathname]);
  return <div ref={scope} className="experience-scope">{children}</div>;
}
