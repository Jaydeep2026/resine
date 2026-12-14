import { useEffect } from "react";

export default function useParallax(ref) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    let frame = 0;

    const update = () => {
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress =
        (viewport / 2 - (rect.top + rect.height / 2)) / (viewport / 2 + rect.height / 2);
      element.style.setProperty("--py", Math.max(-1, Math.min(1, progress)).toFixed(3));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}