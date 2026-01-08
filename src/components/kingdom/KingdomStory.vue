<template>
  <section class="kingdom-story section">
    <div class="container">
      <div class="story-content">
        <h2 class="section-title">L'Histoire Épique</h2>

        <div class="narrative-text">
          <p v-if="story">{{ story }}</p>
          <p v-else>
            Découvrez l'histoire fascinante de ce royaume qui a marqué l'Afrique précoloniale
            par sa puissance, sa culture et son rayonnement.
          </p>
        </div>

        <div v-if="quote" class="story-quote">
          <div class="quote-mark">"</div>
          <p class="quote-text">{{ quote }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  story: {
    type: String,
    default: null
  },
  quote: {
    type: String,
    default: null
  }
})
</script>

<style scoped>
.kingdom-story {
  background: var(--color-dark);
  border-top: var(--border-width-thin) solid var(--border-color);
}

.story-content {
  max-width: var(--content-width);
  margin: 0 auto;
  text-align: center;
}

.section-title {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-2xl);
  letter-spacing: var(--letter-spacing-tight);
}

.narrative-text {
  margin-bottom: var(--spacing-3xl);
}

.narrative-text p {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: rgba(245, 244, 239, 0.8);
  text-align: justify;
  margin-bottom: var(--spacing-lg);
}

.story-quote {
  position: relative;
  padding: var(--spacing-2xl);
  background: rgba(201, 162, 77, 0.05);
  border-left: 4px solid var(--color-gold);
  border-radius: var(--border-radius-md);
  margin-top: var(--spacing-2xl);
}

.quote-mark {
  position: absolute;
  top: var(--spacing-lg);
  left: var(--spacing-lg);
  font-family: var(--font-heading);
  font-size: 4rem;
  color: var(--color-gold);
  opacity: 0.3;
  line-height: 1;
}

.quote-text {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-style: italic;
  color: var(--color-gold);
  line-height: var(--line-height-relaxed);
  position: relative;
  z-index: 1;
  padding-left: var(--spacing-xl);
}
</style>
