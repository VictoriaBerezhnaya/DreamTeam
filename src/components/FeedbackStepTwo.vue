<template>
  <form class="feedback-form" @submit.prevent="$emit('submit')" novalidate>
    <div class="feedback-form__grid">
      <div class="feedback-form__group feedback-form__group--full">
        <label class="feedback-form__label" for="comment">Дополнительная информация</label>
        <textarea
          id="comment"
          class="feedback-form__textarea"
          rows="4"
          placeholder="Расскажите, что можно улучшить"
          :value="comment"
          @input="$emit('input-comment', $event.target.value)"
        />
      </div>

      <div class="feedback-form__group">
        <label class="feedback-form__label" for="level">Уровень</label>
        <select
          id="level"
          class="feedback-form__select"
          :value="level"
          @change="$emit('input-level', $event.target.value)"
        >
          <option value="" disabled>Выберите уровень</option>
          <option v-for="option in levelOptions" :key="option" :value="option">{{ option }}</option>
        </select>
        <p v-if="errors.level" class="feedback-form__error">{{ errors.level }}</p>
      </div>

      <div class="feedback-form__group">
        <span class="feedback-form__label">Оценка</span>
        <StarRating :model-value="rating" @update:model-value="$emit('input-rating', $event)" />
        <p v-if="errors.rating" class="feedback-form__error">{{ errors.rating }}</p>
      </div>

      <div v-if="quickReplyOptions.length" class="feedback-form__group feedback-form__group--full">
        <span class="feedback-form__label">Быстрые ответы</span>
        <div class="feedback-form__chips">
          <button
            v-for="option in quickReplyOptions"
            :key="option"
            type="button"
            class="chip"
            :class="{ 'chip--active': quickReplies.includes(option) }"
            @click="$emit('toggle-quick-reply', option)"
          >
            {{ option }}
          </button>
        </div>
      </div>
    </div>

    <div class="feedback-form__actions">
      <button type="button" class="btn btn--outline" @click="$emit('back')">Назад</button>
      <button type="submit" class="btn btn--primary">Отправить</button>
    </div>
  </form>
</template>

<script setup>
import StarRating from './ui/StarRating.vue';

defineProps({
  comment: {
    type: String,
    required: true,
  },
  level: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
  },
  quickReplies: {
    type: Array,
    required: true,
  },
  quickReplyOptions: {
    type: Array,
    required: true,
  },
  levelOptions: {
    type: Array,
    required: true,
  },
  errors: {
    type: Object,
    required: true,
  },
});

defineEmits([
  'input-comment',
  'input-level',
  'input-rating',
  'toggle-quick-reply',
  'back',
  'submit',
]);
</script>
