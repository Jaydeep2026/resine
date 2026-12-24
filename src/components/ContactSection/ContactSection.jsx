import LazyImage from "../LazyImage/LazyImage";
import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import { contact, careerContact } from "../../data/content";
import CareerForm from "../CareerForm/CareerForm";
import { validateContact } from "../../utils/contactValidation";
import { cleanInput } from "../../utils/validationRules";
import "./ContactSection.css";

const empty = {
  name: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
  website: "",
};

const PhoneIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="#1a1a1a"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
    <path
      d="M15 4.5a5 5 0 0 1 4.5 4.5"
      stroke="#e0001b"
    />
  </svg>
);

const MailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="#1a1a1a"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 10l9-6 9 6v10H3z" />
    <path d="M3 10l9 6 9-6" />
    <path
      d="M9 9h6M9.5 11.5h5"
      stroke="#e0001b"
    />
  </svg>
);

const PinIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="#1a1a1a"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle
      cx="12"
      cy="10"
      r="2.4"
      stroke="#e0001b"
    />
  </svg>
);

export default function ContactSection({
  variant = "contact",
}) {
  const isCareer = variant === "career";

  const sectionData = isCareer
    ? careerContact
    : contact;
 
const ref = useRef(null);
const submitting = useRef(false);

const [form, setForm] = useState(empty);
const [errors, setErrors] = useState({});
const [status, setStatus] = useState("idle");
const [inView, setInView] = useState(false);

const showPopup = (icon, title, text) => {
  return Swal.fire({
    icon,
    title,
    text,
    confirmButtonText: "OK",
    confirmButtonColor: "#e0001b",
    customClass: {
      popup: "ct__popup",
    },
  });
};

const onChange = (event) => {
  const { name, value } = event.target;

  setForm((previous) => ({
    ...previous,
    [name]: cleanInput(name, value),
  }));

  setErrors((previous) => ({ ...previous, [name]: "" }));
};

const onBlur = (event) => {
  const { name, value } = event.target;
  if (!value) return;

  const result = validateContact(form, contact.interests);

  setErrors((previous) => ({
    ...previous,
    [name]: result[name] || "",
  }));
};

const onSubmit = async (event) => {
  event.preventDefault();

  if (submitting.current) return;

  const validationErrors = validateContact(
    form,
    contact.interests
  );

  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    await showPopup(
      "warning",
      "Invalid details",
      "Please check the highlighted fields."
    );

    return;
  }

  submitting.current = true;
  setStatus("sending");

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 45000);

  try {
    const apiUrl = import.meta.env.VITE_CONTACT_API;

    if (!apiUrl) {
      throw new Error("Contact API is not configured.");
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "same-origin",
      signal: controller.signal,
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        interest: form.interest,
        message: form.message.trim(),
        website: form.website,
      }),
    });

    const result = await response.json();

    if (!response.ok || result.success !== true) {
      if (result.errors) {
        setErrors(result.errors);
      }

      throw new Error(
        result.message || "Unable to send your message."
      );
    }

    setForm(empty);
    setErrors({});
    setStatus("sent");

    await showPopup(
      "success",
      "Message sent!",
      "Thank you! We'll get back to you shortly."
    );
  } catch (error) {
    setStatus("error");

    await showPopup(
      "error",
      "Sending failed!",
      error.name === "AbortError"
        ? "The request timed out. Please check before submitting again."
        : error.message || "Something went wrong. Please try again."
    );
  } finally {
    clearTimeout(timeout);
    submitting.current = false;
    setStatus("idle");
  }
};


  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    let frameId;

    const updatePosition = () => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const progress =
        (viewportHeight / 2 -
          (rect.top + rect.height / 2)) /
        (viewportHeight / 2 + rect.height / 2);

      element.style.setProperty(
        "--py",
        Math.max(-1, Math.min(1, progress)).toFixed(3)
      );
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updatePosition);
    };

    updatePosition();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      className={`ct ${inView ? "is-in" : ""}`}
      ref={ref}
    >
      <div className="container">
        <div className="ct__head">
          <h2 className="ct__title">
              {sectionData.title}
            </h2>

            {sectionData.text && (
              <p className="ct__text">
                {sectionData.text}
              </p>
            )}
        </div>

        <div className="ct__wrap">
          <div className="ct__card">
            {isCareer ? (
              <div className="ct__career-info">
                <div className="ct__career-content">
                  {careerContact.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="ct__career-email">
                  <p className="ct__career-label">
                    {careerContact.emailLabel}
                  </p>

                  <div className="ct__row">
                    <span className="ct__icon">
                      <MailIcon />
                    </span>

                    <a href={`mailto:${careerContact.email}`}>
                      {careerContact.email}
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <ul className="ct__info">
                <li className="ct__row">
                  <span className="ct__icon">
                    <PhoneIcon />
                  </span>

                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                    {contact.phone}
                  </a>
                </li>

                <li className="ct__row">
                  <span className="ct__icon">
                    <MailIcon />
                  </span>

                  <a href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </li>

                <li className="ct__row ct__row--top">
                  <span className="ct__icon">
                    <PinIcon />
                  </span>

                  <address>
                    {contact.address.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </li>
              </ul>
            )}
            {isCareer ? (
              <CareerForm />
            ) : (
            <form
              className="ct__form"
              onSubmit={onSubmit}
              noValidate
              aria-busy={status === "sending"}
            >
              <div className="ct__field-wrap">
                <input
                  className={`ct__field ${
                    errors.name ? "is-invalid" : ""
                  }`}
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  onBlur={onBlur}
                  placeholder="Full name*"
                  aria-label="Full name"
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="name"
                  maxLength={80}
                  disabled={status === "sending"}
                  required
                />

                {errors.name && (
                  <span className="ct__error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="ct__field-wrap">
                <input
                  className={`ct__field ${
                    errors.email ? "is-invalid" : ""
                  }`}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  onBlur={onBlur}
                  placeholder="Email ID*"
                  aria-label="Email ID"
                  aria-invalid={Boolean(errors.email)}
                  autoComplete="email"
                  maxLength={254}
                  disabled={status === "sending"}
                  required
                />

                {errors.email && (
                  <span className="ct__error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="ct__field-wrap">
                <input
                  className={`ct__field ${
                    errors.phone ? "is-invalid" : ""
                  }`}
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  onBlur={onBlur}
                  placeholder="Phone number*"
                  aria-label="Phone number"
                  aria-invalid={Boolean(errors.phone)}
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={25}
                  disabled={status === "sending"}
                  required
                />

                {errors.phone && (
                  <span className="ct__error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="ct__field-wrap">
                <div className="ct__select">
                  <select
                    className={`ct__field ${
                      form.interest ? "" : "is-empty"
                    } ${errors.interest ? "is-invalid" : ""}`}
                    name="interest"
                    value={form.interest}
                    onChange={onChange}
                    aria-label="I'm interested in"
                    aria-invalid={Boolean(errors.interest)}
                    disabled={status === "sending"}
                    required
                  >
                    <option value="" disabled>
                      I’m interested in*
                    </option>

                    {contact.interests.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>

                {errors.interest && (
                  <span className="ct__error" role="alert">
                    {errors.interest}
                  </span>
                )}
              </div>

              <div className="ct__field-wrap ct__field-wrap--full">
                <textarea
                  className={`ct__field ct__area ${
                    errors.message ? "is-invalid" : ""
                  }`}
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  onBlur={onBlur}
                  placeholder="Message*"
                  aria-label="Message"
                  aria-invalid={Boolean(errors.message)}
                  maxLength={2000}
                  disabled={status === "sending"}
                  required
                />

                {errors.message && (
                  <span className="ct__error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="ct__honeypot" aria-hidden="true">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={onChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="ct__actions">
                <button
                  className="ct__btn"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" && (
                    <span
                      className="ct__spinner"
                      aria-hidden="true"
                    />
                  )}

                  {status === "sending"
                    ? "Sending..."
                    : "Send Message"}
                </button>
              </div>
            </form>
             )}
            <span className="ct__notch" />
          </div>

          <span className="ct__shape">
            <LazyImage
              loading="lazy"
              decoding="async"
              src="/images/shape/shape.png"
              alt=""
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </section>
  );
}
