<template>
  <section class="feedback-state feedback-state--error">
    <div class="feedback-state__icon" aria-hidden="true">!</div>
    <h2 class="feedback-state__title">Не удалось отправить форму</h2>
    <p class="feedback-state__text">Исправьте ошибки и попробуйте снова.</p>

    <ul v-if="errors.length" class="feedback-state__list">
      <li v-for="error in errors" :key="error">{{ error }}</li>
    </ul>

    <button type="button" class="btn btn--primary" @click="$emit('back')">Вернуться к форме</button>
  </section>
</template>

<script setup>
defineProps({
  errors: {
    type: Array,
    required: true,
  },
});

defineEmits(['back']);
</script>
