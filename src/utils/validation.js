import { isPhoneComplete } from './phoneMask.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeText(value) {
  return String(value || '').trim();
}

export function validateStepOne(form) {
  const errors = {
    fullName: '',
    email: '',
    phone: '',
    testType: '',
  };

  if (!normalizeText(form.fullName)) {
    errors.fullName = 'Введите ФИО.';
  }

  if (!normalizeText(form.email)) {
    errors.email = 'Введите email.';
  } else if (!EMAIL_REGEX.test(normalizeText(form.email))) {
    errors.email = 'Укажите корректный email, например example@domain.com.';
  }

  if (!normalizeText(form.phone)) {
    errors.phone = 'Введите номер телефона.';
  } else if (!isPhoneComplete(form.phone)) {
    errors.phone = 'Телефон должен быть в формате +7 (900) 123 45 67.';
  }

  if (!normalizeText(form.testType)) {
    errors.testType = 'Выберите тест.';
  }

  const messages = Object.values(errors).filter(Boolean);

  return {
    isValid: messages.length === 0,
    errors,
    messages,
  };
}

export function validateStepTwo(form) {
  const errors = {
    level: '',
    rating: '',
  };

  if (!normalizeText(form.level)) {
    errors.level = 'Выберите уровень.';
  }

  if (!Number.isInteger(form.rating) || form.rating < 1 || form.rating > 5) {
    errors.rating = 'Поставьте оценку от 1 до 5 звезд.';
  }

  const messages = Object.values(errors).filter(Boolean);

  return {
    isValid: messages.length === 0,
    errors,
    messages,
  };
}
