<template>
  <section class="feedback">
    <header class="feedback__top">
      <button type="button" class="feedback__close" aria-label="Закрыть форму" @click="handleCancel">×</button>
      <h1 class="feedback__title">Форма обратной связи</h1>
      <p class="feedback__subtitle">Пожалуйста, оцените свой опыт прохождения тестового</p>
      <p v-if="screen === 'form'" class="feedback__step">Шаг {{ currentStep }} из 2</p>
    </header>

    <div class="feedback__body">
      <Transition name="feedback-state" mode="out-in">
        <FeedbackStepOne
          v-if="screen === 'form' && currentStep === 1"
          key="step-1"
          :full-name="form.fullName"
          :email="form.email"
          :phone="form.phone"
          :test-type="form.testType"
          :test-options="testOptions"
          :errors="stepOneErrors"
          @input-full-name="updateStepOneField('fullName', $event)"
          @input-email="updateStepOneField('email', $event)"
          @input-phone="updateStepOneField('phone', $event)"
          @input-test-type="updateStepOneField('testType', $event)"
          @next="handleStepOneNext"
          @cancel="handleCancel"
        />

        <FeedbackStepTwo
          v-else-if="screen === 'form' && currentStep === 2"
          key="step-2"
          :comment="form.comment"
          :level="form.level"
          :rating="form.rating"
          :quick-replies="form.quickReplies"
          :quick-reply-options="quickReplyOptions"
          :level-options="levelOptions"
          :errors="stepTwoErrors"
          @input-comment="updateStepTwoField('comment', $event)"
          @input-level="updateStepTwoField('level', $event)"
          @input-rating="updateRating"
          @toggle-quick-reply="toggleQuickReply"
          @back="handleStepTwoBack"
          @submit="handleSubmit"
        />

        <SuccessScreen
          v-else-if="screen === 'success'"
          key="success"
          @home="handleHome"
        />

        <ErrorScreen
          v-else
          key="error"
          :errors="validationErrors"
          @back="handleErrorBack"
        />
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import FeedbackStepOne from './FeedbackStepOne.vue';
import FeedbackStepTwo from './FeedbackStepTwo.vue';
import SuccessScreen from './SuccessScreen.vue';
import ErrorScreen from './ErrorScreen.vue';
import { levelOptions, quickRepliesByRating, testOptions } from '../constants/feedbackData';
import { validateStepOne, validateStepTwo } from '../utils/validation';

function createInitialForm() {
  return {
    fullName: '',
    email: '',
    phone: '',
    testType: '',
    comment: '',
    level: '',
    rating: 0,
    quickReplies: [],
  };
}

function createStepOneErrors() {
  return {
    fullName: '',
    email: '',
    phone: '',
    testType: '',
  };
}

function createStepTwoErrors() {
  return {
    level: '',
    rating: '',
  };
}

const screen = ref('form');
const currentStep = ref(1);
const validationErrors = ref([]);
const stepOneErrors = ref(createStepOneErrors());
const stepTwoErrors = ref(createStepTwoErrors());

const form = reactive(createInitialForm());

const quickReplyOptions = computed(() => quickRepliesByRating[form.rating] ?? []);

function updateStepOneField(field, value) {
  form[field] = value;

  if (Object.prototype.hasOwnProperty.call(stepOneErrors.value, field)) {
    stepOneErrors.value[field] = '';
  }
}

function updateStepTwoField(field, value) {
  form[field] = value;

  if (Object.prototype.hasOwnProperty.call(stepTwoErrors.value, field)) {
    stepTwoErrors.value[field] = '';
  }
}

function handleStepOneNext() {
  const validation = validateStepOne(form);
  stepOneErrors.value = validation.errors;

  if (!validation.isValid) {
    showError(validation.messages);
    return;
  }

  currentStep.value = 2;
}

function handleStepTwoBack() {
  currentStep.value = 1;
}

function updateRating(value) {
  form.rating = value;
  stepTwoErrors.value.rating = '';

  const availableReplies = quickRepliesByRating[value] ?? [];
  form.quickReplies = form.quickReplies.filter((reply) => availableReplies.includes(reply));
}

function toggleQuickReply(value) {
  const index = form.quickReplies.indexOf(value);

  if (index === -1) {
    form.quickReplies.push(value);
    return;
  }

  form.quickReplies.splice(index, 1);
}

function handleSubmit() {
  const validation = validateStepTwo(form);
  stepTwoErrors.value = validation.errors;

  if (!validation.isValid) {
    showError(validation.messages);
    return;
  }

  screen.value = 'success';
}

function showError(messages) {
  validationErrors.value = messages;
  screen.value = 'error';
}

function handleErrorBack() {
  screen.value = 'form';
}

function handleCancel() {
  resetForm();
}

function handleHome() {
  resetForm();
}

function resetForm() {
  Object.assign(form, createInitialForm());
  stepOneErrors.value = createStepOneErrors();
  stepTwoErrors.value = createStepTwoErrors();
  validationErrors.value = [];
  currentStep.value = 1;
  screen.value = 'form';
}
</script>
