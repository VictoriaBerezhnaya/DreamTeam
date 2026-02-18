<template>
  <section class="feedback-state feedback-state--success">
    <div class="feedback-state__icon" aria-hidden="true">✓</div>
    <h2 class="feedback-state__title">Спасибо, ваш ответ отправлен</h2>
    <p class="feedback-state__text">
      Мы учтем ваш отзыв и используем его для улучшения теста.
    </p>
    <button type="button" class="btn btn--primary" @click="$emit('home')">На главную</button>
  </section>
</template>

<script setup>
defineEmits(['home']);
</script>
