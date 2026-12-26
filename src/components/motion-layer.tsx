"use client";

import { useEffect } from "react";

export default function MotionLayer() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveal = document.querySelectorAll<HTMLElement>(".reveal");
    if (!reduce.matches) root.classList.add("motion-ready");
    let observer: IntersectionObserver | undefined;
    if (reduce.matches || !("IntersectionObserver" in window)) {
      reveal.forEach(node => node.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
      reveal.forEach(node => observer?.observe(node));
    }
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", max > 0 ? `${(window.scrollY / max) * 100}%` : "0%");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { observer?.disconnect(); root.classList.remove("motion-ready"); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const nodes = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const cleanups = Array.from(nodes, node => {
      const move = (event: PointerEvent) => {
        const r = node.getBoundingClientRect();
        node.style.setProperty("--mx", `${(event.clientX - r.left - r.width / 2) * 0.12}px`);
        node.style.setProperty("--my", `${(event.clientY - r.top - r.height / 2) * 0.12}px`);
      };
      const reset = () => { node.style.setProperty("--mx", "0px"); node.style.setProperty("--my", "0px"); };
      node.addEventListener("pointermove", move);
      node.addEventListener("pointerleave", reset);
      return () => { node.removeEventListener("pointermove", move); node.removeEventListener("pointerleave", reset); };
    });
    return () => cleanups.forEach(clean => clean());
  }, []);
  return null;
}
