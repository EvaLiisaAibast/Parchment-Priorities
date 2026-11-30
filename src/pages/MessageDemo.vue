<script setup>
import Message from '../components/Message.vue';

const colors = ['primary', 'link', 'info', 'success', 'warning', 'danger', 'dark'];
const sizes = ['small', 'normal', 'medium', 'large'];
</script>

<template>
  <main class="demo">
    <h1 class="demo-title">Message</h1>
    <p class="demo-intro">
      Bulma <code>message</code> elemendist tehtud korduvkasutatav komponent. Pärangud
      <code>color</code> ja <code>size</code> on valideeritud, sisu tuleb slotist.
    </p>

    <section class="demo-block">
      <h2>Värvid — <code>color</code></h2>
      <div class="demo-list">
        <Message v-for="color in colors" :key="color" :color="color">
          <code>color="{{ color }}"</code> — pealkiri tuleb komponendi vaikimisi tekstist.
        </Message>
      </div>
    </section>

    <section class="demo-block">
      <h2>Suurused — <code>size</code></h2>
      <div class="demo-list">
        <Message v-for="size in sizes" :key="size" color="info" :size="size">
          <template #title><code>size="{{ size }}"</code></template>
          Sama komponent, ainult suuruse pärang muutub.
        </Message>
      </div>
    </section>

    <section class="demo-block">
      <h2>Slot — pealkiri ja sisu</h2>
      <div class="demo-list">
        <Message color="success">
          <template #title>Pealkirja slot</template>
          <p>
            Tekst ei ole pärang, vaid vaikimisi slot. Seetõttu võib sees olla ükskõik milline
            märgendus:
          </p>
          <ul class="demo-slot-list">
            <li><strong>paks kiri</strong></li>
            <li><em>kaldkiri</em></li>
            <li><a href="#slot">link</a></li>
          </ul>
        </Message>

        <Message color="warning">
          Ilma pealkirja slotita kasutab komponent värvile vastavat vaikimisi pealkirja.
        </Message>
      </div>
    </section>

    <section class="demo-props">
      <h2>Pärangud</h2>
      <dl>
        <div>
          <dt>color — vaikimisi <code>dark</code></dt>
          <dd>
            Lubatud: <code>primary</code>, <code>link</code>, <code>info</code>,
            <code>success</code>, <code>warning</code>, <code>danger</code>, <code>dark</code>.
          </dd>
        </div>
        <div>
          <dt>size — vaikimisi <code>normal</code></dt>
          <dd>Lubatud: <code>small</code>, <code>normal</code>, <code>medium</code>, <code>large</code>.</dd>
        </div>
        <div>
          <dt>slot <code>title</code> — valikuline</dt>
          <dd>Pealkirja sisu; puudumisel kuvatakse värvile vastav vaikimisi tekst.</dd>
        </div>
        <div>
          <dt>vaikimisi slot — sisu</dt>
          <dd>Message’i põhitekst koos mis tahes märgendusega.</dd>
        </div>
      </dl>
    </section>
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

.demo-block {
  display: grid;
  gap: 0.75rem;
}

.demo-block h2,
.demo-props h2 {
  margin: 0;
  font: 700 0.8rem/1 var(--font-small, "Cormorant Garamond", Georgia, serif);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gilt-dk, #8d6420);
}

.demo-list {
  display: grid;
  gap: 0.85rem;
  padding: 0.9rem;
  background: var(--vellum-dk, #e3cf9f);
  border-top: 1px solid var(--gilt-dk, #8d6420);
}

.demo-slot-list {
  margin: 0.4rem 0 0;
  padding-left: 1.2rem;
  font: 0.95rem/1.5 var(--font-text, "IM Fell English", Georgia, serif);
}

.demo-props dl {
  display: grid;
  gap: 0.75rem;
  margin: 0.75rem 0 0;
}

.demo-props dl > div {
  padding-left: 0.9rem;
  border-left: 2px solid var(--gilt, #c9983a);
}

.demo-props dt {
  font: 700 0.9rem var(--font-small, "Cormorant Garamond", Georgia, serif);
  color: var(--oxblood, #7b1e26);
}

.demo-props dd {
  margin: 0.2rem 0 0;
  font: 0.9rem/1.45 var(--font-text, "IM Fell English", Georgia, serif);
}

code {
  font-family: var(--font-small, "Cormorant Garamond", Georgia, serif);
  font-size: 0.9em;
  background: var(--vellum, #f3e6c8);
  padding: 0 0.25em;
  border-radius: 2px;
}
</style>
