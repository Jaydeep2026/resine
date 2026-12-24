const BLOCKED_NUMBERS = [
  "1234567890", "0123456789", "9876543210", "0987654321",
  "1234512345", "1122334455", "1212121212",
];

const EMAIL_TYPOS = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gamil.com": "gmail.com",
  "yahooo.com": "yahoo.com",
  "hotmial.com": "hotmail.com",
  "outlok.com": "outlook.com",
};

const LINK = /(https?:\/\/|www\.|<a\s|\[url)/i;

export function checkName(value) {
  const name = value.trim();

  if (!name) return "Please enter your full name.";

  if (
    name.length < 2 ||
    name.length > 80 ||
    !/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(name) ||
    /(.)\1{3,}/u.test(name)
  ) {
    return "Please enter a valid full name.";
  }

  return "";
}

export function checkEmail(value) {
  const email = value.trim().toLowerCase();

  if (!email) return "Please enter your email address.";

  const valid =
    email.length <= 254 &&
    /^[a-z0-9._%+-]+@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(email) &&
    !email.includes("..") &&
    !email.startsWith(".") &&
    !email.includes(".@");

  if (!valid) return "Please enter a valid email address.";

  const suggestion = EMAIL_TYPOS[email.split("@")[1]];

  return suggestion ? `Did you mean @${suggestion}?` : "";
}

export function checkPhone(value) {
  const phone = value.trim();
  const error = "Please enter a valid phone number.";

  if (!phone) return "Please enter your phone number.";

  if (phone.length > 25 || !/^\+?[0-9\s().-]+$/.test(phone)) return error;

  let digits = phone.replace(/\D/g, "");

  // Bahar ke country code wale numbers
  if (phone.startsWith("+") && !digits.startsWith("91")) {
    return digits.length >= 8 && digits.length <= 15 ? "" : error;
  }

  // Indian number: +91 ya 0 hatao
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  const fake =
    BLOCKED_NUMBERS.includes(digits) ||
    /^(\d{1,3})\1+$/.test(digits) ||
    /(\d)\1{7,}/.test(digits);

  return /^[2-9]\d{9}$/.test(digits) && !fake ? "" : error;
}

export function checkMessage(value, required) {
  const message = value.trim();

  if (!message) return required ? "Please enter your message." : "";

  if (message.length < 10 || message.length > 2000) {
    return "Message must contain 10 to 2000 characters.";
  }

  if (LINK.test(message)) return "Links are not allowed in the message.";

  if (!/\p{L}/u.test(message) || /(.)\1{9,}/u.test(message)) {
    return "Please enter a meaningful message.";
  }

  return "";
}

export function removeEmpty(errors) {
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => message)
  );
}
export function cleanInput(name, value) {
  if (name === "name") {
    return value
      .replace(/’/g, "'")
      .replace(/[^\p{L}\p{M} .'-]/gu, "")
      .replace(/^\s+/, "")
      .replace(/\s{2,}/g, " ");
  }

  if (name === "phone") {
    return value
      .replace(/[^0-9+\s().-]/g, "")
      .replace(/(?!^)\+/g, "");
  }

  if (name === "email") {
    return value.replace(/\s/g, "");
  }

  return value;
}