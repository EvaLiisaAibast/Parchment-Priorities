<script setup>
import { ref } from 'vue';
import Modal from '../components/modal.vue';
import ImageModal from '../components/imagemodal.vue';
import Message from '../components/Message.vue';
import photo from '../assets/kass-portree.jpg';

const textOpen = ref(false);
const imageOpen = ref(false);
</script>

<template>
  <main class="demo">
    <h1 class="demo-title">Modal</h1>
    <p class="demo-intro">
      <code>open</code> ja <code>title</code> on kohustuslikud; <code>ImageModal</code> lisab
      <code>src</code>, <code>alt</code> ja <code>caption</code>. Esc või taust sulgeb.
    </p>

    <div class="demo-actions">
      <button type="button" @click="textOpen = true">Ava tekstimodaal</button>
      <button type="button" @click="imageOpen = true">Ava pildimodaal</button>
    </div>

    <Modal :open="textOpen" title="Register of Duties" @close="textOpen = false">
      <Message color="success">
        Modaali sisu tuleb vaikimisi slotist, seega sobib sinna ükskõik milline komponent.
      </Message>
    </Modal>

    <ImageModal
      :open="imageOpen"
      :src="photo"
      alt="Kass portreefotol"
      caption="Pilt: INSA pildipank (Jaak Aibast) — sama pildipanga eelvaade nagu instruktori lehel."
      @close="imageOpen = false"
    />
  </main>
</template>

<style scoped>
.demo {
  width: min(95vw, 40rem);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  color: var(--ink, #2b1a14);
  background: var(--vellum, #f3e6c8);
  border: 1px solid var(--gilt-dk, #8d6420);
  box-shadow: inset 0 0 0 3px var(--vellum), inset 0 0 0 4px var(--gilt);
}

.demo-title {
  margin: 0;
  font: 700 2.2rem/1.1 var(--font-display, "UnifrakturCook", serif);
  color: var(--oxblood, #7b1e26);
}

.demo-intro {
  margin: 0;
  font: italic 1rem/1.5 var(--font-text, "IM Fell English", Georgia, serif);
}

.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.demo-actions button {
  font-family: var(--font-small, "Cormorant Garamond", Georgia, serif);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.45rem 1rem;
  color: var(--gilt-lt, #f0d589);
  background: var(--oxblood, #7b1e26);
  border: 0;
  border-radius: 4px;
  cursor: pointer;
}

code {
  font-family: var(--font-small, "Cormorant Garamond", Georgia, serif);
  font-size: 0.9em;
  background: var(--vellum, #f3e6c8);
  padding: 0 0.25em;
  border-radius: 2px;
}
</style>
