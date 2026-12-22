
import "./LeaderQuote.css";

export default function LeaderQuote({ data }) {
  const { text, name, role, image } = data;

  return (
    <section className="lq">
      <div className="container">
        <div className="lq__inner">
          <figure
            className="lq__photo"
            data-reveal="left"
          >
            <img
              loading="lazy"
              decoding="async"
              src={image}
              alt={name}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            <span
              className="lq__notch"
              aria-hidden="true"
            />
          </figure>

          <div
            className="lq__quote"
            data-reveal="right"
            data-delay="0.1"
          >
            <svg
              className="lq__mark"
              viewBox="0 0 94 60"
              aria-hidden="true"
            >
              <path d="M0 0h40v28c0 14-8 25-22 32l-5-9c7-4 11-9 11-15H0z" />
              <path d="M54 0h40v28c0 14-8 25-22 32l-5-9c7-4 11-9 11-15H54z" />
            </svg>

            <div className="lq__body">
              <blockquote className="lq__text">
                {text}
              </blockquote>

              <p className="lq__name">{name}</p>

              <p className="lq__role">{role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
