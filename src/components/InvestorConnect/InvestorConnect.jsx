import { FaRegBuilding } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
import "./InvestorConnect.css";

const ICONS = {
  building: FaRegBuilding,
  phone: FiPhoneCall,
  pin: FiMapPin,
  mail: FiMail,
};

export default function InvestorConnect({ data }) {
  const { title, text, rta, actions } = data;

  return (
    <section className="icn">
      <div className="container">
        <header className="icn__head" data-reveal="up">
          <h2 className="icn__title">{title}</h2>
          <p className="icn__text">{text}</p>
        </header>

        <div className="icn__panel" data-reveal="up" data-delay="0.1">
          <div className="icn__rta">
            <h3 className="icn__h3">{rta.title}</h3>
            <ul className="icn__rows">
              {rta.rows.map((row) => {
                const Icon = ICONS[row.icon];
                return (
                  <li key={row.text} className="icn__row">
                    <span className="icn__icon"><Icon aria-hidden="true" /></span>
                    <span className="icn__val">{row.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="icn__actions">
            {actions.map((a) => (
              <div key={a.title} className="icn__action">
                <h3 className="icn__h3">{a.title}</h3>
                <p className="icn__p">{a.text}</p>
                <a className="icn__btn" href={a.href} target="_blank" rel="noreferrer">{a.label}</a>
              </div>
            ))}
          </div>

          <span className="icn__notch" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}