import { useState, useEffect } from "react";
import "./ScrollTopButton.css";

export default function ScrollTopButton() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0); // 0 -> 1 (scroll ke hisaab se liquid bharta hai)

  useEffect(() => {
    let raf;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      setShow(window.scrollY > 200);
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <button
      className={`stb ${show ? "is-show" : ""}`}
      style={{ "--p": progress }}
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <span className="stb__wave stb__wave--1" />
      <svg className="stb__icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V5M6 11l6-6 6 6" /></svg>
    </button>
  );
}
