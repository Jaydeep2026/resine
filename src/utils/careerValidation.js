import {
  checkName,
  checkEmail,
  checkPhone,
  checkMessage,
  removeEmpty,
} from "./validationRules";

function checkPosition(value) {
  const position = value.trim();

  return position.length >= 2 &&
    position.length <= 100 &&
    /\p{L}/u.test(position)
    ? ""
    : "Please enter a valid position.";
}

function checkResume(file) {
  if (!file) return "Please upload your resume.";

  if (
    !file.name.toLowerCase().endsWith(".pdf") ||
    (file.type && file.type !== "application/pdf")
  ) {
    return "Only PDF resumes are allowed.";
  }

  if (file.size === 0 || file.size > 5 * 1024 * 1024) {
    return "Resume must be a PDF of maximum 5 MB.";
  }

  return "";
}

export function validateCareer(form) {
  return removeEmpty({
    name: checkName(form.name),
    email: checkEmail(form.email),
    phone: checkPhone(form.phone),
    position: checkPosition(form.position),
    message: checkMessage(form.message, false),
    resume: checkResume(form.resume),
  });
}