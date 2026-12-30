"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function animateCount(el: HTMLElement) {
  if (el.dataset.counted === "true") return;
  el.dataset.counted = "true";

  const target = Number.parseInt(el.dataset.target || el.textContent || "", 10);
  const suffix = el.dataset.suffix || "";
  if (Number.isNaN(target)) return;

  if (prefersReducedMotion()) {
    el.textContent = `${target}${suffix}`;
    return;
  }

  let start: number | null = null;
  const duration = 1400;

  const step = (timestamp: number) => {
    if (start === null) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

export default function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
    (window as unknown as { __websetuEffects?: boolean }).__websetuEffects = true;

    const revealItems = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    const counters = Array.from(
      document.querySelectorAll<HTMLElement>(".count-up"),
    );

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      counters.forEach(animateCount);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealItems.forEach((el) => revealObserver.observe(el));

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target as HTMLElement);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );

    counters.forEach((el) => countObserver.observe(el));

    const spotlightCards = Array.from(
      document.querySelectorAll<HTMLElement>(".spotlight-card"),
    );

    const handleMove = (event: Event) => {
      const card = event.currentTarget as HTMLElement;
      const mouseEvent = event as MouseEvent;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${mouseEvent.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${mouseEvent.clientY - rect.top}px`);
    };

    spotlightCards.forEach((card) =>
      card.addEventListener("mousemove", handleMove),
    );

    return () => {
      revealObserver.disconnect();
      countObserver.disconnect();
      spotlightCards.forEach((card) =>
        card.removeEventListener("mousemove", handleMove),
      );
    };
  }, [pathname]);

  useEffect(() => {
    const progress = document.getElementById("scroll-progress");

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const percent = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      if (progress) progress.style.width = `${percent}%`;
      document.body.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
