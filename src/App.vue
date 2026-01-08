<template>
  <div id="app">
    <!-- Header de navigation -->
    <AppHeader />

    <!-- Contenu principal avec padding pour le header fixe -->
    <main class="app-main">
      <router-view />
    </main>

    <!-- Footer (optionnel) -->
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
</script>

<style>
.app-main {
  padding-top: var(--header-height);
  min-height: 100vh;
}
</style>
