import { isIndianState } from './indianStates.js';

// Client-side rules for the partner registration form. The API repeats these in
// apps/api/src/routes/partners.js — if you change a rule here, change it there.

// Verhoeff checksum tables (used by the last digit of every Aadhaar number).
const VERHOEFF_D = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
];

const VERHOEFF_P = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
];

const isVerhoeffValid = (digits) => {
  let c = 0;
  const reversed = String(digits).split('').reverse();
  for (let i = 0; i < reversed.length; i += 1) {
    const digit = Number(reversed[i]);
    if (Number.isNaN(digit)) return false;
    c = VERHOEFF_D[c][VERHOEFF_P[i % 8][digit]];
  }
  return c === 0;
};

const digitsOnly = (value) => String(value || '').replace(/\D/g, '');

// Strips +91 / 0091 / leading 0 so every format ends up as 10 digits.
export const normalisePhone = (value) => {
  let digits = digitsOnly(value);
  if (digits.startsWith('0091')) digits = digits.slice(4);
  else if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
};

// Each validator returns an error message, or '' when the value is fine.
export const validators = {
  fullName: (value) => {
    const v = String(value || '').trim();
    if (!v) return 'Full name is required.';
    if (v.length < 3) return 'Please enter your full name (at least 3 characters).';
    if (v.length > 80) return 'Name is too long (max 80 characters).';
    if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(v))
      return 'Use letters only — no digits or special characters.';
    if (!/\s/.test(v)) return 'Please enter both first and last name.';
    return '';
  },
  phone: (value) => {
    const v = String(value || '').trim();
    if (!v) return 'Phone number is required.';
    const digits = normalisePhone(v);
    if (digits.length !== 10) return 'Enter a 10-digit Indian mobile number.';
    if (!/^[6-9]/.test(digits)) return 'Indian mobile numbers start with 6, 7, 8, or 9.';
    return '';
  },
  email: (value) => {
    const v = String(value || '').trim();
    if (!v) return 'Email address is required.';
    if (v.length > 254) return 'Email address is too long.';
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v)) return 'Enter a valid email address.';
    return '';
  },
  address1: (value) => {
    const v = String(value || '').trim();
    if (!v) return 'Address is required.';
    if (v.length < 6) return 'Enter your full street address (at least 6 characters).';
    if (v.length > 160) return 'Address is too long (max 160 characters).';
    return '';
  },
  city: (value) => {
    const v = String(value || '').trim();
    if (!v) return 'City is required.';
    if (v.length < 2) return 'Enter a valid city name.';
    if (v.length > 60) return 'City name is too long (max 60 characters).';
    if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(v)) return 'Use letters only — no digits.';
    return '';
  },
  state: (value) => {
    const v = String(value || '').trim();
    if (!v) return 'State is required.';
    if (!isIndianState(v)) return 'Pick a state or union territory from the list.';
    return '';
  },
  pin: (value) => {
    const v = String(value || '').trim();
    const digits = digitsOnly(v);
    if (!digits) return 'PIN code is required.';
    if (digits.length !== 6) return 'Indian PIN codes are exactly 6 digits.';
    if (/^0/.test(digits)) return 'PIN codes never begin with 0.';
    return '';
  },
  upiId: (value) => {
    const v = String(value || '').trim();
    if (!v) return 'UPI ID is required.';
    if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{1,255}@[a-zA-Z]{2,64}$/.test(v))
      return 'Enter a valid UPI ID — e.g. "yourname@okhdfcbank".';
    return '';
  },
  bankAccount: (value) => {
    const v = String(value || '').trim();
    if (!v) return 'Bank account number is required.';
    if (!/^\d+$/.test(v)) return 'Account number must contain digits only.';
    if (v.length < 9 || v.length > 18) return 'Account numbers are 9 to 18 digits long.';
    return '';
  },
  ifsc: (value) => {
    const v = String(value || '').trim().toUpperCase();
    if (!v) return 'IFSC code is required.';
    if (v.length !== 11) return 'An IFSC code is exactly 11 characters.';
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(v))
      return 'Invalid IFSC — format is 4 letters, a zero, then 6 characters (e.g. HDFC0001234).';
    return '';
  },
  aadhaar: (value) => {
    const v = String(value || '').trim();
    const digits = digitsOnly(v);
    if (!digits) return 'Aadhaar number is required.';
    if (digits.length !== 12) return 'Aadhaar numbers are exactly 12 digits.';
    if (/^[01]/.test(digits)) return 'Aadhaar numbers never begin with 0 or 1.';
    if (/^(\d)\1{11}$/.test(digits)) return 'Please enter your actual Aadhaar number.';
    if (!isVerhoeffValid(digits))
      return 'This Aadhaar number failed its checksum — please re-check it.';
    return '';
  },
  agreed: (value) =>
    value ? '' : 'You must read and accept the Partner Agreement to continue.'
};

const FIELD_ORDER = [
  'fullName',
  'phone',
  'email',
  'address1',
  'city',
  'state',
  'pin',
  'upiId',
  'bankAccount',
  'ifsc',
  'aadhaar'
];

export const validatePartnerForm = (form) => {
  const errors = {};
  for (const name of FIELD_ORDER) {
    const message = validators[name](form[name]);
    if (message) errors[name] = message;
  }
  const agreedError = validators.agreed(form.agreed);
  if (agreedError) errors.agreed = agreedError;

  const firstInvalid = [...FIELD_ORDER, 'agreed'].find((name) => errors[name]) || null;
  return { errors, firstInvalid, isValid: Object.keys(errors).length === 0 };
};
