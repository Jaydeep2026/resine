import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getLenis } from "../../lib/lenis";
import "./ScrollTopButton.css";

export default function ScrollTopButton() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0); // 0 -> 1 (scroll ke hisaab se liquid bharta hai)

  useEffect(() => {
    let raf;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      setShow(window.scrollY > 200);
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    window.addEventListener("load", on);

    /* page ki height badalne par (images load, Load more, dropdown khulna, naya page) dobara naapo */
    const ro = new ResizeObserver(on);
    ro.observe(document.body);

    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.removeEventListener("load", on);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  /* Lenis ke saath native smooth scroll takrata hai, isliye Lenis se hi upar le jao */
  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      className={`stb ${show ? "is-show" : ""}`}
      style={{ "--p": progress }}
      aria-label="Scroll to top"
      onClick={toTop}
    >
      <span className="stb__wave stb__wave--1" />
      <svg className="stb__icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V5M6 11l6-6 6 6" /></svg>
    </button>
  );
}