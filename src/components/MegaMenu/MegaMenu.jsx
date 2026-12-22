import LazyImage from "../LazyImage/LazyImage";
import { Link } from "react-router-dom";
import "./MegaMenu.css";

export default function MegaMenu({ open, data }) {
  return (
    <div className={`mm ${open ? "is-open" : ""}`}>
      <div className="mm__left">
        <h3 className="mm__title">{data.title}</h3>
        <p className="mm__text">{data.text}</p>
        <LazyImage loading="lazy" decoding="async" className="mm__img" src={data.image} alt="" />
      </div>
      <ul className="mm__links">
        {data.links.map((link, index) => (
          <li key={link.to} style={{ transitionDelay: open ? `${index * 45 + 80}ms` : "0ms" }}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}