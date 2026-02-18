<template>
  <div class="star-rating" role="radiogroup" aria-label="Оценка качества">
    <button
      v-for="star in max"
      :key="star"
      type="button"
      class="star-rating__button"
      :class="{ 'star-rating__button--active': star <= modelValue }"
      :aria-label="`Оценка ${star}`"
      @click="$emit('update:modelValue', star)"
    >
      {{ star <= modelValue ? '★' : '☆' }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 5,
  },
});

defineEmits(['update:modelValue']);
</script>

<style scoped lang="scss">
.star-rating {
  display: inline-flex;
  gap: 16px;
  justify-content: center;
}

.star-rating__button {
  border: 0;
  background: transparent;
  color: #cfd5e8;
  font-size: 46px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s ease, transform 0.2s ease;
}

.star-rating__button:hover {
  color: #a7afcb;
  transform: translateY(-1px) scale(1.03);
}

.star-rating__button--active {
  color: #f2cd1a;
}

@media (max-width: 768px) {
  .star-rating {
    gap: 10px;
  }

  .star-rating__button {
    font-size: 36px;
  }
}
</style>
