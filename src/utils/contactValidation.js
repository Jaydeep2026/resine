import {
  checkName,
  checkEmail,
  checkPhone,
  checkMessage,
  removeEmpty,
} from "./validationRules";

export function validateContact(form, interests) {
  return removeEmpty({
    name: checkName(form.name),
    email: checkEmail(form.email),
    phone: checkPhone(form.phone),
    interest: interests.includes(form.interest)
      ? ""
      : "Please select a valid interest.",
    message: checkMessage(form.message, true),
  });
}