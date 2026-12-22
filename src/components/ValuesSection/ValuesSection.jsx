import LazyImage from "../LazyImage/LazyImage";

import "./ValuesSection.css";

export default function ValuesSection({ data }) {
  const { title, text, items } = data;

  return (
    <section className="vs">
      <div className="container vs__inner">
        <span
          className="vs__shape"
          aria-hidden="true"
        >
          <LazyImage
            loading="lazy"
            decoding="async"
            src="/images/shape/shape-1.png"
            alt=""
          />
        </span>

        <header
          className="vs__head"
          data-reveal="up"
        >
          <h2 className="vs__title">{title}</h2>
          <p className="vs__text">{text}</p>
        </header>

        <ul className="vs__grid">
          {items.map((item, index) => (
            <li
              className="vs__card"
              key={item.id}
              data-reveal="up"
              data-delay={(index % 3) * 0.1}
            >
              <LazyImage
                loading="lazy"
                decoding="async"
                className="vs__mol"
                src="/images/shape/shape-3.png"
                alt=""
                aria-hidden="true"
              />

              <span className="vs__icon">
                <LazyImage
                  loading="lazy"
                  decoding="async"
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                />
              </span>

              <h3 className="vs__name">
                {item.title}
              </h3>

              <p className="vs__desc">
                {item.text}
              </p>

              <span
                className="vs__notch"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
