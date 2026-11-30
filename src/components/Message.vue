<script setup>
import { computed } from 'vue';

const props = defineProps({
  color: {
    type: String,
    default: 'dark',
    validator: (value) =>
      ['primary', 'link', 'info', 'success', 'warning', 'danger', 'dark'].includes(value),
  },
  size: {
    type: String,
    default: 'normal',
    validator: (value) => ['small', 'normal', 'medium', 'large'].includes(value),
  },
});

const labels = {
  primary: 'Peamine',
  link: 'Link',
  info: 'Info',
  success: 'Edukalt',
  warning: 'Hoiatus',
  danger: 'Viga',
  dark: 'Teade',
};

const sizeClass = computed(() => (props.size === 'normal' ? null : `is-${props.size}`));
</script>

<template>
  <article class="message" :class="[`is-${color}`, sizeClass]">
    <div class="message-header">
      <slot name="title">{{ labels[color] }}</slot>
    </div>
    <div class="message-body">
      <slot />
    </div>
  </article>
</template>

<style scoped>
.message {
  font-family: var(--font-text, "IM Fell English", Georgia, serif);
  box-shadow: 0 0 0 1px #8d642055;
}

.message-header {
  font-family: var(--font-small, "Cormorant Garamond", Georgia, serif);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.message-body {
  background: var(--vellum, #f3e6c8);
  color: var(--ink, #2b1a14);
}
</style>
