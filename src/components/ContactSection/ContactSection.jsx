import { useEffect, useRef, useState } from "react";
import { contact } from "../../data/content";
import "./ContactSection.css";

const empty = { name: "", email: "", phone: "", interest: "", message: "" };

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1a1a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
    <path d="M15 4.5a5 5 0 0 1 4.5 4.5" stroke="#e0001b" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1a1a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 10l9-6 9 6v10H3z" />
    <path d="M3 10l9 6 9-6" />
    <path d="M9 9h6M9.5 11.5h5" stroke="#e0001b" />
  </svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1a1a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.4" stroke="#e0001b" />
  </svg>
);

export default function ContactSection() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // TODO: apni API yahan lagao
      // await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      await new Promise((r) => setTimeout(r, 900)); // demo delay
      setForm(empty);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  /* screen me aane par reveal */
  useEffect(() => {
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  /* scroll par shape ke liye --py */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2);
      el.style.setProperty("--py", Math.max(-1, Math.min(1, p)).toFixed(3));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={`ct ${inView ? "is-in" : ""}`} ref={ref}>
      <div className="container">
        <div className="ct__head">
          <h2 className="ct__title">{contact.title}</h2>
          <p className="ct__text">{contact.text}</p>
        </div>

        {/* wrap: card + shape ek saath (shape card ke kone se anchored) */}
        <div className="ct__wrap">
          <div className="ct__card">
            {/* left: contact info */}
            <ul className="ct__info">
              <li className="ct__row">
                <span className="ct__icon"><PhoneIcon /></span>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              </li>
              <li className="ct__row">
                <span className="ct__icon"><MailIcon /></span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li className="ct__row ct__row--top">
                <span className="ct__icon"><PinIcon /></span>
                <address>
                  {contact.address.map((l) => <span key={l}>{l}</span>)}
                </address>
              </li>
            </ul>

            {/* right: form */}
            <form className="ct__form" onSubmit={onSubmit}>
              <input className="ct__field" name="name" value={form.name} onChange={onChange} placeholder="Full name*" aria-label="Full name" required />
              <input className="ct__field" type="email" name="email" value={form.email} onChange={onChange} placeholder="Email ID*" aria-label="Email ID" required />
              <input className="ct__field" type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="Phone number*" aria-label="Phone number" pattern="[0-9+\-\s]{7,15}" required />

              <div className="ct__select">
                <select className={`ct__field ${form.interest ? "" : "is-empty"}`} name="interest" value={form.interest} onChange={onChange} aria-label="I'm interested in" required>
                  <option value="" disabled>I’m interested in*</option>
                  {contact.interests.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
              </div>

              <textarea className="ct__field ct__area" name="message" value={form.message} onChange={onChange} placeholder="Message*" aria-label="Message" required />

              <div className="ct__actions">
                <button className="ct__btn" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
                {status === "sent" && <p className="ct__msg ct__msg--ok" role="status">Thank you! We’ll get back to you shortly.</p>}
                {status === "error" && <p className="ct__msg ct__msg--err" role="alert">Something went wrong. Please try again.</p>}
              </div>
            </form>

            <span className="ct__notch" />
          </div>

          <span className="ct__shape">
            <img src="/images/shape/shape.png" alt="" aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
