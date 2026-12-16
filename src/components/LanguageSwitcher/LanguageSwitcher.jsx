import { useState, useRef, useEffect } from "react";
import "./LanguageSwitcher.css";

const F = {
  ar: <><rect width="24" height="16" fill="#0a6b3c" /><rect x="6" y="5" width="12" height="1.6" fill="#fff" /><rect x="6" y="10" width="12" height="1.2" fill="#fff" /></>,
  en: <><rect width="24" height="16" fill="#1f3a93" /><path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="3" /><path d="M0 0l24 16M24 0L0 16" stroke="#d6213a" strokeWidth="1.1" /><path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="5" /><path d="M12 0v16M0 8h24" stroke="#d6213a" strokeWidth="3" /></>,
  fr: <><rect width="8" height="16" fill="#1f46a8" /><rect x="8" width="8" height="16" fill="#fff" /><rect x="16" width="8" height="16" fill="#e1262d" /></>,
  de: <><rect width="24" height="5.4" fill="#111" /><rect y="5.3" width="24" height="5.4" fill="#dd1d1d" /><rect y="10.6" width="24" height="5.4" fill="#ffce00" /></>,
  ru: <><rect width="24" height="5.4" fill="#fff" /><rect y="5.3" width="24" height="5.4" fill="#1c4fb5" /><rect y="10.6" width="24" height="5.4" fill="#e1262d" /></>,
  si: <><rect width="24" height="16" fill="#f4b400" /><rect x="2" y="2" width="3.5" height="12" fill="#00734a" /><rect x="5.5" y="2" width="3.5" height="12" fill="#f26b21" /><rect x="9" y="2" width="13" height="12" fill="#8d1538" /><circle cx="15.5" cy="8" r="2.4" fill="#f4b400" /></>,
  es: <><rect width="24" height="16" fill="#c8102e" /><rect y="4" width="24" height="8" fill="#ffc400" /></>,
};
export const Flag = ({ code, className = "" }) => (
  <svg className={`ls__flag ${className}`} viewBox="0 0 24 16" width="20" height="14" aria-hidden>{F[code]}</svg>
);

const LANGS = [
  { code: "ar", label: "Arabic" }, { code: "en", label: "English" }, { code: "fr", label: "French" },
  { code: "de", label: "German" }, { code: "ru", label: "Russian" }, { code: "si", label: "Sinhala" }, { code: "es", label: "Spanish" },
];

/* ---- Google Translate (free) ---- */
const COOKIE = "googtrans";

/* cookie se current language padho: googtrans=/en/fr -> "fr" */
const readLang = () => {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[a-z-]+\/([a-z-]+)/i);
  return m ? m[1] : "en";
};

/* language badlo: cookie set karo, phir page reload (Google cookie se translate karta hai) */
const applyLang = (code) => {
  const host = location.hostname;
  const kill = "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  document.cookie = COOKIE + kill;
  document.cookie = COOKIE + kill + "; domain=" + host;
  document.cookie = COOKIE + kill + "; domain=." + host;
  if (code !== "en") {
    document.cookie = `${COOKIE}=/en/${code}; path=/`;
    if (host.includes(".")) document.cookie = `${COOKIE}=/en/${code}; path=/; domain=.${host}`;
  }
  location.reload();
};

/* Google ki script sirf tab load hoti hai jab English se alag language chuni ho */
const loadTranslate = () => {
  if (document.getElementById("gt-script")) return;
  window.googleTranslateElementInit = () => {
    new window.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
  };
  const script = document.createElement("script");
  script.id = "gt-script";
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
};

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [lang] = useState(readLang);
  const ref = useRef();

  useEffect(() => {
    if (lang !== "en") loadTranslate();
  }, [lang]);

  useEffect(() => {
    const off = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, []);

  const pick = (code) => {
    setOpen(false);
    if (code !== lang) applyLang(code);
  };

  return (
    <div className="ls" ref={ref}>
      {/* Google Translate yahin apna hidden widget lagata hai */}
      <div id="google_translate_element" className="ls__gt" />
      <button className="ls__btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        <Flag code={lang} /> <span>{lang.toUpperCase()}</span>
        <svg className={`ls__chev ${open ? "is-open" : ""}`} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <ul className={`ls__menu ${open ? "is-open" : ""}`}>
        {LANGS.map((l, i) => (
          <li key={l.code} style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}>
            <button className={l.code === lang ? "is-active" : ""} onClick={() => pick(l.code)}>
              <Flag code={l.code} /> {l.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}