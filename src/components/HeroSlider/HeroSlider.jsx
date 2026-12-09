import { useState, useEffect } from "react";
import Spotlight from "../Spotlight/Spotlight";
import { heroSlides } from "../../data/content";
import "./HeroSlider.css";

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, [active]);

  return (
    <section className="hero container">
      <div className="hero__card">
        <div className="hero__slides">
          {heroSlides.map((s, i) => (
            <div key={s.id} className={`hero__slide ${i === active ? "is-active" : ""}`}>
              <img className="hero__img" src={s.img} alt={s.title} />
              <div className="hero__shade" />
              <div className="hero__content">
                <h1 className="hero__title">{s.title}</h1>
                <h2 className="hero__sub">{s.sub}</h2>
                <p className="hero__text">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
        <Spotlight />
      </div>
    </section>
  );
}
