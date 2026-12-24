import { useId, useRef, useState } from "react";
import Swal from "sweetalert2";
import { careerContact } from "../../data/content";
import { validateCareer } from "../../utils/careerValidation";
import { cleanInput } from "../../utils/validationRules";
import "./CareerForm.css";

const empty = {
  name: "",
  email: "",
  phone: "",
  position: "",
  message: "",
  resume: null,
  website: "",
};

const fields = [
  {
    name: "name",
    type: "text",
    placeholder: "Full name*",
    autoComplete: "name",
    maxLength: 80,
  },
  {
    name: "email",
    type: "email",
    placeholder: "Email ID*",
    autoComplete: "email",
    maxLength: 254,
  },
  {
    name: "phone",
    type: "tel",
    placeholder: "Phone number*",
    autoComplete: "tel",
    maxLength: 25,
  },
  {
    name: "position",
    type: "text",
    placeholder: "Position*",
    autoComplete: "off",
    maxLength: 100,
  },
];

function UploadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 16V3" />
      <path d="m7 8 5-5 5 5" />
      <path d="M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5" />
    </svg>
  );
}

export default function CareerForm() {
  const id = useId();
  const fileRef = useRef(null);
  const submitting = useRef(false);

  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const sending = status === "sending";

  const showPopup = (icon, title, text) =>
    Swal.fire({
      icon,
      title,
      text,
      confirmButtonText: "OK",
      confirmButtonColor: "#e0001b",
      customClass: {
        popup: "ct__popup",
      },
    });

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

  const result = validateCareer(form);

  setErrors((previous) => ({
    ...previous,
    [name]: result[name] || "",
  }));
};

  const onFileChange = (event) => {
    const file = event.target.files?.[0] ?? null;

    setForm((previous) => ({
      ...previous,
      resume: file,
    }));

    setErrors((previous) => ({
      ...previous,
      resume: "",
    }));
  };

  const removeResume = () => {
    if (fileRef.current) {
      fileRef.current.value = "";
    }

    setForm((previous) => ({
      ...previous,
      resume: null,
    }));

    setErrors((previous) => ({
      ...previous,
      resume: "",
    }));
  };

 const onSubmit = async (event) => {
  event.preventDefault();

  if (submitting.current) return;

  const validationErrors = validateCareer(form);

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
  }, 90000);

  try {
    const apiUrl = import.meta.env.VITE_CAREER_API;

    if (!apiUrl) {
      throw new Error("Career API is not configured.");
    }

    const formData = new FormData();

    formData.append("name", form.name.trim());
    formData.append("email", form.email.trim());
    formData.append("phone", form.phone.trim());
    formData.append("position", form.position.trim());
    formData.append("message", form.message.trim());
    formData.append("resume", form.resume);
    formData.append("website", form.website);

    const response = await fetch(apiUrl, {
      method: "POST",
      credentials: "same-origin",
      signal: controller.signal,
      body: formData,
    });

    const result = await response.json().catch(() => null);

    if (!response.ok || result?.success !== true) {
      if (result?.errors) {
        setErrors(result.errors);
      }

      throw new Error(
        result?.message ||
          "Unable to submit your application."
      );
    }

    setForm(empty);
    setErrors({});

    if (fileRef.current) {
      fileRef.current.value = "";
    }

    await showPopup(
      "success",
      "Application submitted!",
      result.acknowledgementSent
        ? "Thank you for your interest in RPL. A confirmation email has been sent to your email address."
        : "Your application has been submitted successfully. We could not send the confirmation email, but our team has received your application."
    );
  } catch (error) {
    await showPopup(
      "error",
      "Submission failed!",
      error.name === "AbortError"
        ? "The request timed out. Your application may have been received. Please check before submitting again."
        : error.message ||
            "Something went wrong. Please try again."
    );
  } finally {
    clearTimeout(timeout);
    submitting.current = false;
    setStatus("idle");
  }
};

  return (
    <form
      className="ct__form cf__form"
      onSubmit={onSubmit}
      encType="multipart/form-data"
      noValidate
      aria-busy={sending}
    >
      {fields.map((field) => (
        <div
          className="ct__field-wrap"
          key={field.name}
        >
          <input
            {...field}
            className={`ct__field ${
              errors[field.name] ? "is-invalid" : ""
            }`}
            value={form[field.name]}
            onChange={onChange}
            onBlur={onBlur}
            aria-label={field.placeholder}
            aria-invalid={Boolean(errors[field.name])}
            aria-describedby={
              errors[field.name]
                ? `${id}-${field.name}-error`
                : undefined
            }
            disabled={sending}
            required
          />

          {errors[field.name] && (
            <span
              className="ct__error"
              id={`${id}-${field.name}-error`}
              role="alert"
            >
              {errors[field.name]}
            </span>
          )}
        </div>
      ))}
        <div className="ct__field-wrap ct__field-wrap--full">
        <textarea
            className={`ct__field ct__area ${
            errors.message ? "is-invalid" : ""
            }`}
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={onChange}
            onBlur={onBlur}
            maxLength={2000}
            aria-label="Message"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
            errors.message
                ? `${id}-message-error`
                : undefined
            }
            disabled={sending}
        />

        {errors.message && (
            <span
            className="ct__error"
            id={`${id}-message-error`}
            role="alert"
            >
            {errors.message}
            </span>
        )}
        </div>
      <div className="ct__field-wrap ct__field-wrap--full">
        <div
          className={`cf__upload ${
            errors.resume ? "is-invalid" : ""
          } ${sending ? "is-disabled" : ""}`}
        >
          <input
            ref={fileRef}
            id={`${id}-resume`}
            className="cf__file"
            type="file"
            name="resume"
            accept=".pdf,application/pdf"
            onChange={onFileChange}
            aria-label="Upload resume"
            aria-invalid={Boolean(errors.resume)}
            aria-describedby={`${id}-resume-help${
              errors.resume ? ` ${id}-resume-error` : ""
            }`}
            disabled={sending}
            required
          />

          <label
            className="cf__upload-label"
            htmlFor={`${id}-resume`}
          >
            <span className="cf__upload-icon">
              <UploadIcon />
            </span>

            <span className="cf__upload-content">
              <span className="cf__upload-title">
                {form.resume
                  ? form.resume.name
                  : "Upload Resume*"}
              </span>

              <span
                className="cf__upload-text"
                id={`${id}-resume-help`}
              >
                {form.resume
                  ? `${(
                      form.resume.size /
                      (1024 * 1024)
                    ).toFixed(2)} MB`
                  : "PDF format, maximum 5 MB"}
              </span>
            </span>
          </label>

          {form.resume && (
            <button
              className="cf__remove"
              type="button"
              onClick={removeResume}
              aria-label="Remove resume"
              disabled={sending}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </div>

        {errors.resume && (
          <span
            className="ct__error"
            id={`${id}-resume-error`}
            role="alert"
          >
            {errors.resume}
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
          disabled={sending}
        >
          {sending && (
            <span
              className="ct__spinner"
              aria-hidden="true"
            />
          )}

          {sending
            ? "Submitting..."
            : careerContact.button}
        </button>
      </div>
    </form>
  );
}