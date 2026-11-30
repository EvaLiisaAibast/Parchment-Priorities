<script>
let openCount = 0;
let savedOverflow = '';

function lockBody() {
  if (openCount === 0) savedOverflow = document.body.style.overflow;
  openCount += 1;
  document.body.style.overflow = 'hidden';
}

function unlockBody() {
  openCount = Math.max(0, openCount - 1);
  if (openCount === 0) document.body.style.overflow = savedOverflow;
}
</script>

<script setup>
import { nextTick, onBeforeUnmount, ref, useId, watch } from 'vue';

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    required: true,
    validator: (value) => typeof value === 'string' && value.trim().length > 0,
  },
});

const emit = defineEmits(['close']);
const titleId = useId();
const closeButton = ref(null);
let locked = false;
let previouslyFocused = null;

function onKeydown(event) {
  if (event.key === 'Escape') emit('close');
}

watch(
  () => props.open,
  (open) => {
    if (open && !locked) {
      locked = true;
      previouslyFocused = document.activeElement;
      lockBody();
      window.addEventListener('keydown', onKeydown);
      nextTick(() => closeButton.value?.focus());
    } else if (!open && locked) {
      locked = false;
      unlockBody();
      window.removeEventListener('keydown', onKeydown);
      previouslyFocused?.focus?.();
      previouslyFocused = null;
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  if (locked) {
    locked = false;
    unlockBody();
  }
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="modal-overlay" @click.self="emit('close')">
      <div class="modal-panel" role="dialog" aria-modal="true" :aria-labelledby="titleId">
        <header class="modal-head">
          <h2 :id="titleId">{{ title }}</h2>
          <button
            ref="closeButton"
            type="button"
            class="modal-close"
            aria-label="Sulge"
            @click="emit('close')"
          >
            &times;
          </button>
        </header>
        <div class="modal-body">
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: rgb(43 26 20 / 65%);
}

.modal-panel {
  display: flex;
  flex-direction: column;
  width: min(100%, 34rem);
  max-height: 90vh;
  background: var(--vellum, #f3e6c8);
  color: var(--ink, #2b1a14);
  border: 1px solid var(--gilt-dk, #8d6420);
  border-radius: 2px;
  box-shadow: 0 12px 40px rgb(43 26 20 / 35%);
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--gilt-dk, #8d6420);
}

.modal-head h2 {
  margin: 0;
  font: 700 1.15rem/1.2 var(--font-display, "UnifrakturCook", serif);
  color: var(--oxblood, #7b1e26);
}

.modal-close {
  padding: 0 0.4rem;
  font-size: 1.4rem;
  line-height: 1;
  color: var(--oxblood, #7b1e26);
  background: transparent;
  border: 0;
  cursor: pointer;
}

.modal-body {
  padding: 1rem;
  overflow: auto;
}
</style>
