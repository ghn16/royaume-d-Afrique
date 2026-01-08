<template>
  <section class="kingdom-header">
    <div class="header-background" :style="backgroundStyle"></div>
    <div class="header-overlay"></div>
    <div class="header-content container">
      <h1 class="kingdom-title">{{ kingdom.name }}</h1>
      <div class="kingdom-divider"></div>
      <div class="kingdom-meta">
        <span class="meta-item">{{ kingdom.period }}</span>
        <span class="meta-separator">·</span>
        <span class="meta-item">Capitale : {{ kingdom.capital }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  kingdom: {
    type: Object,
    required: true
  }
})

const backgroundStyle = computed(() => {
  if (props.kingdom.image_url) {
    return {
      backgroundImage: `url(${props.kingdom.image_url})`
    }
  }
  return {}
})
</script>

<style scoped>
.kingdom-header {
  position: relative;
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: calc(-1 * var(--header-height));
  padding-top: var(--header-height);
  overflow: hidden;
}

.header-background {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-color: var(--color-blue-deep);
}

.header-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(14, 14, 14, 0.5) 0%,
    rgba(14, 14, 14, 0.85) 100%
  );
}

.header-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: var(--content-width);
  padding: var(--spacing-2xl) var(--spacing-lg);
}

.kingdom-title {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 700;
  color: var(--color-light);
  margin-bottom: var(--spacing-xl);
  letter-spacing: var(--letter-spacing-tight);
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
}

.kingdom-divider {
  width: 120px;
  height: 2px;
  background: var(--color-gold);
  margin: 0 auto var(--spacing-xl);
}

.kingdom-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}

.meta-item {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: var(--color-gold);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  font-weight: 500;
}

.meta-separator {
  color: rgba(201, 162, 77, 0.5);
  font-size: var(--font-size-xl);
}

@media (max-width: 768px) {
  .kingdom-header {
    min-height: 60vh;
  }
}
</style>
