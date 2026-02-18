const COUNTRY_CODE = '+7';

export function formatPhoneInput(value) {
  const digitsOnly = String(value || '').replace(/\D/g, '');

  let localDigits = digitsOnly;
  if (localDigits.startsWith('7') || localDigits.startsWith('8')) {
    localDigits = localDigits.slice(1);
  }

  localDigits = localDigits.slice(0, 10);

  let formatted = COUNTRY_CODE;

  if (localDigits.length > 0) {
    formatted += ` (${localDigits.slice(0, 3)}`;
  }

  if (localDigits.length >= 3) {
    formatted += ')';
  }

  if (localDigits.length > 3) {
    formatted += ` ${localDigits.slice(3, 6)}`;
  }

  if (localDigits.length > 6) {
    formatted += ` ${localDigits.slice(6, 8)}`;
  }

  if (localDigits.length > 8) {
    formatted += ` ${localDigits.slice(8, 10)}`;
  }

  return formatted;
}

export function isPhoneComplete(value) {
  const digitsOnly = String(value || '').replace(/\D/g, '');
  return digitsOnly.length === 11 && digitsOnly.startsWith('7');
}
