<script setup>
import Modal from './modal.vue';

defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  src: {
    type: String,
    required: true,
    validator: (value) => typeof value === 'string' && value.trim().length > 0,
  },
  alt: {
    type: String,
    required: true,
    validator: (value) => typeof value === 'string' && value.trim().length > 0,
  },
  caption: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['close']);
</script>

<template>
  <Modal :open="open" :title="alt" @close="emit('close')">
    <figure class="figure">
      <img :src="src" :alt="alt" />
      <figcaption v-if="caption">{{ caption }}</figcaption>
    </figure>
  </Modal>
</template>

<style scoped>
.figure {
  margin: 0;
}

.figure img {
  display: block;
  width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border: 1px solid var(--gilt-dk, #8d6420);
}

.figure figcaption {
  margin-top: 0.6rem;
  font: italic 0.85rem/1.4 var(--font-small, "Cormorant Garamond", Georgia, serif);
  color: var(--gilt-dk, #8d6420);
}
</style>
