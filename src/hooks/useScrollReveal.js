import { useEffect } from "react";

/* [data-reveal] wale elements screen me aate hi animate hote hain */
export default function useScrollReveal(dep) {
  useEffect(() => {
    const els = [...document.querySelectorAll("[data-reveal]")];

    // group: andar ke children ek ke baad ek (stagger)
    document.querySelectorAll("[data-reveal-group]").forEach((g) => {
      const step = parseFloat(g.dataset.revealGroup) || 0.1;
      [...g.querySelectorAll(":scope > [data-reveal]")].forEach((c, i) =>
        c.style.setProperty("--rd", `${i * step}s`)
      );
    });
    // single delay: data-delay="0.2"
    els.forEach((el) => {
      if (el.dataset.delay) el.style.setProperty("--rd", `${el.dataset.delay}s`);
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-revealed");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}