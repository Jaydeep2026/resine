import { Link } from "react-router-dom";
import "./Placeholder.css";

export default function Placeholder({ title = "Coming soon" }) {
  return (
    <section className="pl">
      <div className="container pl__inner">
        <h1 className="pl__title">{title}</h1>
        <p className="pl__text">This page is under construction. Please check back soon.</p>
        <Link to="/" className="pl__btn">Back to home</Link>
      </div>
    </section>
  );
}
