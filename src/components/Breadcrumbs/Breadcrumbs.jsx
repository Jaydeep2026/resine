import { Fragment } from "react";
import { Link } from "react-router-dom";
import "./Breadcrumbs.css";

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav className="bc" aria-label="Breadcrumb" data-reveal="fade">
      <Link to="/">Home</Link>
      {items.map((item) => (
        <Fragment key={item.label}>
          <i className="bc__dot" aria-hidden="true" />
          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}