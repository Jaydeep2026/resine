
import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import blockedDomains from "./blockedEmailDomains.json";

const blockedNumbers = [
  "1234567890",
  "0123456789",
  "9876543210",
  "0987654321",
  "1234512345",
  "1122334455",
  "1212121212",
];

const isDisposableEmail = (email) => {
  const domain = email.split("@").pop().toLowerCase();

  return blockedDomains.some(
    (blocked) =>
      domain === blocked ||
      domain.endsWith(`.${blocked}`)
  );
};

const isFakePhone = (number) => {
  return (
    blockedNumbers.includes(number) ||
    /^(\d)\1+$/.test(number) ||
    /^(\d{2})\1+$/.test(number) ||
    /^(\d{3})\1+$/.test(number)
  );
};

export const validateContact = (form, interests) => {
  const errors = {};

  const name = form.name.trim();
  const email = form.email.trim();
  const phone = form.phone.trim();
  const message = form.message.trim();

  const namePattern =
    /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name) {
    errors.name = "Full name is required.";
  } else if (
    name.length < 2 ||
    name.length > 80 ||
    !namePattern.test(name)
  ) {
    errors.name = "Please enter a valid full name.";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (
    email.length > 254 ||
    !emailPattern.test(email)
  ) {
    errors.email = "Please enter a valid email address.";
  } else if (isDisposableEmail(email)) {
    errors.email =
      "Temporary email addresses are not allowed.";
  }

  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!/^\+?[\d\s()-]+$/.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  } else {
    const parsed = parsePhoneNumberFromString(
      phone,
      "IN"
    );

    if (
      !parsed ||
      !parsed.isValid() ||
      isFakePhone(parsed.nationalNumber)
    ) {
      errors.phone =
        "Please enter a valid phone number.";
    }
  }

  if (!interests.includes(form.interest)) {
    errors.interest = "Please select your interest.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < 10) {
    errors.message =
      "Message must contain at least 10 characters.";
  } else if (message.length > 2000) {
    errors.message =
      "Message cannot exceed 2000 characters.";
  } else if (!/\p{L}/u.test(message)) {
    errors.message =
      "Please enter a meaningful message.";
  }

  return errors;
};
