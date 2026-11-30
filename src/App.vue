<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <div class="app-shell">
    <nav class="app-nav">
      <RouterLink to="/" exact-active-class="active">Registr</RouterLink>
      <RouterLink to="/message" active-class="active">Message demo</RouterLink>
      <RouterLink to="/modal" active-class="active">Modal demo</RouterLink>
    </nav>

    <RouterView />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
}

.app-nav {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.app-nav a {
  font-family: var(--font-small, "Cormorant Garamond", Georgia, serif);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  background: transparent;
  border: 1px solid var(--gilt-dk, #8d6420);
  color: var(--ink, #2b1a14);
  padding: 0.4rem 1rem;
  border-radius: 4px;
}

.app-nav a.active {
  background: var(--oxblood, #7b1e26);
  color: var(--gilt-lt, #f0d589);
  border-color: var(--oxblood, #7b1e26);
}
</style>
