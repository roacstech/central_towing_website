export const CONTACT_SERVICE_OPTIONS = [
  "Light-Duty Towing",
  "Medium-Duty Towing",
  "Accident Recovery & Winch-Outs",
  "Jump-Starts & Tire Changes",
  "Lockouts & Fuel Delivery",
  "Motorcycle Towing",
  "General Enquiry",
] as const;

export type ContactServiceOption = (typeof CONTACT_SERVICE_OPTIONS)[number];

export interface ContactFormInput {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  vehicleType?: string;
  pickupLocation: string;
  additionalMessage?: string;
  /** Honeypot trap field — expected to stay empty for genuine human submissions */
  website?: string;
  /** Client render timestamp in epoch ms used purely to deter instant scripted spam */
  formStartedAt?: number;
}

export interface SanitizedContactEnquiry {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: ContactServiceOption;
  vehicleType: string;
  pickupLocation: string;
  additionalMessage: string;
}

export type ContactFieldName = keyof SanitizedContactEnquiry;

export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

const EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

const PHONE_CHAR_PATTERN = /^[+()\d\s.-]+$/;

export function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmailAddress(email: string): boolean {
  if (!email || email.length < 5 || email.length > 160) return false;
  if (/[\s\r\n<>]/.test(email)) return false;
  return EMAIL_PATTERN.test(email);
}

export function isValidPhoneNumber(phone: string): boolean {
  if (!phone || phone.length > 30 || !PHONE_CHAR_PATTERN.test(phone)) {
    return false;
  }
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function validateContactInput(raw: unknown):
  | {
      valid: true;
      data: SanitizedContactEnquiry;
    }
  | {
      valid: false;
      message: string;
      fieldErrors: ContactFieldErrors;
    } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      valid: false,
      message: "Invalid enquiry payload.",
      fieldErrors: {},
    };
  }

  const input = raw as Record<string, unknown>;
  const fieldErrors: ContactFieldErrors = {};

  const fullName = sanitizeSingleLine(input.fullName, 100);
  const phone = sanitizeSingleLine(input.phone, 30);
  const email = sanitizeSingleLine(input.email, 160).toLowerCase();
  const serviceRequired = sanitizeSingleLine(input.serviceRequired, 80);
  const vehicleType = sanitizeSingleLine(input.vehicleType, 120);
  const pickupLocation = sanitizeSingleLine(input.pickupLocation, 220);
  const additionalMessage = sanitizeMultiline(input.additionalMessage, 2000);

  if (!fullName || fullName.length < 2) {
    fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!phone) {
    fieldErrors.phone = "Please enter a valid phone number.";
  } else if (!isValidPhoneNumber(phone)) {
    fieldErrors.phone =
      "Please enter a valid 10-digit phone number (e.g., (320) 555-0199).";
  }

  if (!email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (!isValidEmailAddress(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const matchedService = CONTACT_SERVICE_OPTIONS.find(
    (option) => option === serviceRequired
  );
  if (!matchedService) {
    fieldErrors.serviceRequired = "Please select a service from the list.";
  }

  if (!pickupLocation || pickupLocation.length < 3) {
    fieldErrors.pickupLocation =
      "Please provide your pickup street, highway, or city.";
  }

  if (Object.keys(fieldErrors).length > 0 || !matchedService) {
    return {
      valid: false,
      message: "Please review and complete all required fields.",
      fieldErrors,
    };
  }

  return {
    valid: true,
    data: {
      fullName,
      phone,
      email,
      serviceRequired: matchedService,
      vehicleType,
      pickupLocation,
      additionalMessage,
    },
  };
}
