<template>
  <form class="feedback-form" @submit.prevent="$emit('next')" novalidate>
    <div class="feedback-form__grid">
      <div class="feedback-form__group feedback-form__group--full">
        <label class="feedback-form__label" for="fullName">ФИО</label>
        <input
          id="fullName"
          class="feedback-form__input"
          type="text"
          autocomplete="name"
          placeholder="Иванов Иван Иванович"
          :value="fullName"
          @input="$emit('input-full-name', $event.target.value)"
        />
        <p v-if="errors.fullName" class="feedback-form__error">{{ errors.fullName }}</p>
      </div>

      <div class="feedback-form__group">
        <label class="feedback-form__label" for="email">Email</label>
        <input
          id="email"
          class="feedback-form__input"
          type="email"
          autocomplete="email"
          placeholder="example@domain.com"
          :value="email"
          @input="$emit('input-email', $event.target.value)"
        />
        <p v-if="errors.email" class="feedback-form__error">{{ errors.email }}</p>
      </div>

      <div class="feedback-form__group">
        <label class="feedback-form__label" for="phone">Телефон</label>
        <input
          id="phone"
          class="feedback-form__input"
          type="tel"
          autocomplete="tel"
          inputmode="tel"
          :maxlength="PHONE_MAX_LENGTH"
          placeholder="+7 (900) 123 45 67"
          :value="phone"
          @focus="handlePhoneFocus"
          @input="handlePhoneInput"
        />
        <p v-if="errors.phone" class="feedback-form__error">{{ errors.phone }}</p>
      </div>

      <div class="feedback-form__group feedback-form__group--full">
        <label class="feedback-form__label" for="testType">Выберите тест</label>
        <select
          id="testType"
          class="feedback-form__select"
          :value="testType"
          @change="$emit('input-test-type', $event.target.value)"
        >
          <option value="" disabled>Выберите вариант</option>
          <option v-for="option in testOptions" :key="option" :value="option">{{ option }}</option>
        </select>
        <p v-if="errors.testType" class="feedback-form__error">{{ errors.testType }}</p>
      </div>
    </div>

    <div class="feedback-form__actions">
      <button type="button" class="btn btn--outline" @click="$emit('cancel')">Отменить</button>
      <button type="submit" class="btn btn--primary">Далее</button>
    </div>
  </form>
</template>

<script setup>
import { formatPhoneInput } from '../utils/phoneMask';

const props = defineProps({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  testType: {
    type: String,
    required: true,
  },
  testOptions: {
    type: Array,
    required: true,
  },
  errors: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits([
  'input-full-name',
  'input-email',
  'input-phone',
  'input-test-type',
  'next',
  'cancel',
]);

const PHONE_MAX_LENGTH = 18;

function handlePhoneFocus() {
  if (!props.phone) {
    emit('input-phone', '+7');
  }
}

function handlePhoneInput(event) {
  emit('input-phone', formatPhoneInput(event.target.value));
}
</script>
