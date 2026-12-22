import LazyImage from "../LazyImage/LazyImage";
import { useState } from "react";
import CarouselControls from "../CarouselControls/CarouselControls";
import useSwipe from "../../hooks/useSwipe";
import useVisibleCount from "../../hooks/useVisibleCount";
import "./CertifiedSection.css";

const COUNTS = { desktop: 3, tablet: 3, mobile: 1 };

export default function CertifiedSection({ data }) {
  const { title, text, wreath, items } = data;
  const visible = useVisibleCount(COUNTS);
  const [index, setIndex] = useState(0);

  const max = Math.max(0, items.length - visible);
  const current = Math.min(index, max);
  const go = (step) => setIndex(Math.min(max, Math.max(0, current + step)));
  const swipe = useSwipe(go);

  return (
    <section className="cex">
      <div className="container">
        <header className="cex__head" data-reveal="up">
          <h2 className="cex__title">{title}</h2>
          <p className="cex__text">{text}</p>
        </header>

        <div
          className="cex__viewport"
          style={{ "--i": current, "--n": visible }}
          data-reveal="up"
          data-delay="0.1"
          {...swipe}
        >
          <ul className="cex__track">
            {items.map((item) => (
              <li className="cex__item" key={item.id}>
                <div className="cex__badge">
                  <LazyImage loading="lazy" decoding="async" className="cex__wreath" src={wreath} alt="" aria-hidden="true" />
                  <h3 className="cex__name">{item.title}</h3>
                </div>
                <p className="cex__desc">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {max > 0 && (
          <div className="cex__controls">
            <CarouselControls
              onPrev={() => go(-1)}
              onNext={() => go(1)}
              canPrev={current > 0}
              canNext={current < max}
            >
              {current + 1}/{max + 1}
            </CarouselControls>
          </div>
        )}
      </div>

      {/* neeche right ka molecule shape */}
      <span className="cex__shape" aria-hidden="true">
        <LazyImage loading="lazy" decoding="async" src="/images/shape/shape.png" alt="" />
      </span>
    </section>
  );
}