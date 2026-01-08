<template>
  <div class="home-page">
    <!-- Hero Section Immersif -->
    <section class="hero">
      <div class="hero-background"></div>
      <div class="hero-overlay"></div>
      <div class="hero-content container">
        <h1 class="hero-title">Royaumes d'Afrique Précoloniale</h1>
        <p class="hero-subtitle">
          Explorez 3000 ans d'histoire, de la splendeur des empires aux récits des grandes dynasties
        </p>
        <div class="hero-divider"></div>
        <p class="hero-quote">
          « L'histoire africaine ne commence pas avec la colonisation. Elle est millénaire, complexe et fascinante. »
        </p>
      </div>
      <div class="hero-scroll-indicator">
        <span class="scroll-text">Découvrir</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <!-- Section Royaumes -->
    <section class="kingdoms-section section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Les Grands Royaumes</h2>
          <p class="section-description">
            Découvrez les civilisations qui ont façonné l'Afrique, des rives du Nil aux côtes de l'Atlantique
          </p>
        </div>

        <!-- Loader -->
        <div v-if="loading" class="kingdoms-loader">
          <div class="loader-spinner"></div>
          <p class="loader-text">Chargement des royaumes...</p>
        </div>

        <!-- Erreur -->
        <div v-else-if="error" class="kingdoms-error">
          <p>{{ error }}</p>
        </div>

        <!-- Grille de royaumes -->
        <div v-else class="kingdoms-grid">
          <router-link
            v-for="kingdom in kingdoms"
            :key="kingdom.id"
            :to="`/kingdom/${kingdom.id}`"
            class="kingdom-card"
          >
            <div class="card-image">
              <img
                v-if="kingdom.image_url"
                :src="kingdom.image_url"
                :alt="kingdom.name"
                loading="lazy"
              />
              <div class="card-image-overlay"></div>
            </div>

            <div class="card-content">
              <h3 class="card-title">{{ kingdom.name }}</h3>
              <p class="card-period">{{ kingdom.period }}</p>
              <div class="card-footer">
                <span class="card-cta">Explorer</span>
                <svg class="card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useKingdoms } from '../composables/useKingdoms'
import { gsap } from 'gsap'

const { kingdoms, loading, error, getAllKingdoms } = useKingdoms()

onMounted(async () => {
  await getAllKingdoms()
  await nextTick()

  // Animations subtiles
  gsap.from('.hero-title', {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.2,
    ease: 'power3.out'
  })

  gsap.from('.hero-subtitle', {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.4,
    ease: 'power3.out'
  })

  gsap.from('.hero-divider', {
    scaleX: 0,
    duration: 1,
    delay: 0.6,
    ease: 'power3.out'
  })

  gsap.from('.hero-quote', {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.8,
    ease: 'power3.out'
  })

  gsap.from('.hero-scroll-indicator', {
    opacity: 0,
    y: -20,
    duration: 1,
    delay: 1,
    ease: 'power3.out'
  })

  // Animation des cartes
  if (kingdoms.value.length > 0) {
    setTimeout(() => {
      const cards = document.querySelectorAll('.kingdom-card')
      if (cards.length > 0) {
        gsap.fromTo(cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
          }
        )
      }
    }, 100)
  }
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: var(--color-dark);
}

/* Hero Section */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  margin-top: calc(-1 * var(--header-height));
  padding-top: var(--header-height);
}

.hero-background {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(135deg, var(--color-blue-deep) 0%, var(--color-dark) 50%, var(--color-green-deep) 100%);
  opacity: 0.6;
}

.hero-background::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 30%, rgba(201, 162, 77, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(16, 42, 67, 0.2) 0%, transparent 50%);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    transparent 0%,
    rgba(14, 14, 14, 0.4) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: var(--content-width);
  padding: 0 var(--spacing-lg);
}

.hero-title {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 700;
  color: var(--color-light);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
  margin-bottom: var(--spacing-lg);
}

.hero-subtitle {
  font-family: var(--font-body);
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: rgba(245, 244, 239, 0.8);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-xl);
}

.hero-divider {
  width: 100px;
  height: 1px;
  background: var(--color-gold);
  margin: 0 auto var(--spacing-xl);
}

.hero-quote {
  font-family: var(--font-heading);
  font-size: clamp(1rem, 2vw, 1.125rem);
  font-style: italic;
  color: var(--color-gold);
  line-height: var(--line-height-relaxed);
  max-width: 600px;
  margin: 0 auto;
}

.hero-scroll-indicator {
  position: absolute;
  bottom: var(--spacing-2xl);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  z-index: 1;
}

.scroll-text {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-gold);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  font-weight: 500;
}

.scroll-line {
  width: 1px;
  height: 40px;
  background: linear-gradient(
    180deg,
    var(--color-gold),
    transparent
  );
  animation: scrollPulse 2s ease-in-out infinite;
}

@keyframes scrollPulse {
  0%, 100% {
    opacity: 0.3;
    transform: translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateY(10px);
  }
}

/* Section Royaumes */
.kingdoms-section {
  background: var(--color-dark);
  padding: var(--spacing-4xl) 0;
}

.section-header {
  text-align: center;
  max-width: var(--content-width);
  margin: 0 auto var(--spacing-3xl);
}

.section-title {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-md);
  letter-spacing: var(--letter-spacing-tight);
}

.section-description {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: rgba(245, 244, 239, 0.6);
  line-height: var(--line-height-relaxed);
}

/* Loader */
.kingdoms-loader {
  text-align: center;
  padding: var(--spacing-3xl);
}

.loader-spinner {
  width: 50px;
  height: 50px;
  border: 2px solid rgba(201, 162, 77, 0.2);
  border-top-color: var(--color-gold);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto var(--spacing-md);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loader-text {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: rgba(245, 244, 239, 0.5);
}

.kingdoms-error {
  text-align: center;
  padding: var(--spacing-3xl);
  color: var(--color-gold);
}

/* Grille Royaumes */
.kingdoms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-2xl);
}

.kingdom-card {
  position: relative;
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  border: var(--border-width-thin) solid var(--border-color);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  text-decoration: none;
  transition: all var(--transition-normal);
  opacity: 0;
}

.kingdom-card:hover {
  border-color: var(--color-gold);
  box-shadow: var(--glow-gold);
  transform: translateY(-8px);
}

.card-image {
  position: relative;
  width: 100%;
  height: 280px;
  overflow: hidden;
  background: var(--color-blue-deep);
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.kingdom-card:hover .card-image img {
  transform: scale(1.05);
}

.card-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(14, 14, 14, 0.8) 100%
  );
}

.card-content {
  padding: var(--spacing-xl);
}

.card-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-xs);
  letter-spacing: var(--letter-spacing-tight);
}

.card-period {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-gold);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  font-weight: 500;
  margin-bottom: var(--spacing-lg);
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--spacing-md);
  border-top: var(--border-width-thin) solid rgba(201, 162, 77, 0.2);
}

.card-cta {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-gold);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  font-weight: 600;
  transition: transform var(--transition-fast);
}

.kingdom-card:hover .card-cta {
  transform: translateX(4px);
}

.card-arrow {
  width: 20px;
  height: 20px;
  color: var(--color-gold);
  transition: transform var(--transition-fast);
}

.kingdom-card:hover .card-arrow {
  transform: translateX(4px);
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    min-height: 80vh;
  }

  .kingdoms-grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }

  .card-image {
    height: 220px;
  }
}
</style>
