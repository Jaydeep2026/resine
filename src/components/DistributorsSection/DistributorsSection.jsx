
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import {
  PhoneIcon,
  MailIcon,
  UserIcon,
} from "../Icons/Icons";
import "./DistributorsSection.css";

function Row({ icon, children }) {
  return (
    <li className="dsn__row">
      <span className="dsn__icon">{icon}</span>
      <span className="dsn__val">{children}</span>
    </li>
  );
}

export default function DistributorsSection({ data }) {
  const { title, text, network, info, sales } = data;

  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const shown = sales.items.filter(
    (item) =>
      !q ||
      [item.city, item.name, item.email].some((v) =>
        v.toLowerCase().includes(q)
      )
  );

  return (
    <section className="dsn">
      <div className="container">
        <header
          className="dsn__head"
          data-reveal="up"
        >
          <h2 className="dsn__title">{title}</h2>
          <p className="dsn__text">{text}</p>
        </header>

        <div
          className="dsn__panel"
          data-reveal="up"
          data-delay="0.1"
        >
          <div className="dsn__top">
            <div className="dsn__intro">
              <h3 className="dsn__h3">
                {network.title}
              </h3>

              <p className="dsn__p">
                {network.text}
              </p>
            </div>

            <div className="dsn__info">
              <h4 className="dsn__info-title">
                {info.title}
              </h4>

              <ul className="dsn__info-list">
                <Row icon={<PhoneIcon />}>
                  <a
                    href={`tel:${info.phone.replace(/\s/g, "")}`}
                  >
                    {info.phone}
                  </a>
                </Row>

                <Row icon={<MailIcon />}>
                  <a href={`mailto:${info.email}`}>
                    {info.email}
                  </a>
                </Row>
              </ul>
            </div>
          </div>

          <div className="dsn__bottom">
            <div className="dsn__bar">
              <h3 className="dsn__h3">
                {sales.title}
              </h3>

              <label className="dsn__search">
                <input
                  type="search"
                  value={query}
                  onChange={(e) =>
                    setQuery(e.target.value)
                  }
                  placeholder={sales.placeholder}
                  aria-label={sales.placeholder}
                />

                <FaSearch />
              </label>
            </div>

            {shown.length ? (
              <ul className="dsn__grid">
                {shown.map((item) => (
                  <li
                    key={item.id}
                    className="dsn__card"
                  >
                    <h4 className="dsn__city">
                      {item.city}
                    </h4>

                    <ul className="dsn__rows">
                      <Row icon={<UserIcon />}>
                        {item.name}
                      </Row>

                      <Row icon={<PhoneIcon />}>
                        <a
                          href={`tel:${item.phone.replace(/\s/g, "")}`}
                        >
                          {item.phone}
                        </a>
                      </Row>

                      <Row icon={<MailIcon />}>
                        <a
                          href={`mailto:${item.email}`}
                        >
                          {item.email}
                        </a>
                      </Row>
                    </ul>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="dsn__empty">
                No locations found for “{query}”.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
