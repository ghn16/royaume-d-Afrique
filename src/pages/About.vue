<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="hero-overlay"></div>
      <div class="hero-content container">
        <h1 class="hero-title">À Propos du Projet</h1>
        <div class="hero-divider"></div>
        <p class="hero-subtitle">
          Une plateforme éducative dédiée à l'histoire africaine précoloniale
        </p>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="mission-section section">
      <div class="container">
        <div class="content-wrapper">
          <div class="content-block">
            <h2 class="section-title">Notre Mission</h2>
            <div class="narrative-text">
              <p>
                Ce projet vise à mettre en lumière la richesse et la complexité des civilisations africaines
                avant la colonisation européenne. Trop souvent, l'histoire de l'Afrique est réduite à la
                période coloniale, occultant des millénaires de développement culturel, politique et économique.
              </p>
              <p>
                À travers une expérience interactive et immersive, nous souhaitons permettre au plus grand
                nombre de découvrir les grands empires, royaumes et civilisations qui ont façonné le continent
                africain : du puissant Empire du Mali aux mystérieux royaumes de Koush, en passant par les
                sophistiqués États-cités Yoruba.
              </p>
            </div>
          </div>

          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-number">5+</div>
              <div class="stat-label">Royaumes Documentés</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">3000+</div>
              <div class="stat-label">Années d'Histoire</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">50+</div>
              <div class="stat-label">Événements Historiques</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Divider -->
    <div class="page-divider">
      <div class="container">
        <div class="divider-line"></div>
      </div>
    </div>

    <!-- Objectifs Section -->
    <section class="objectives-section section">
      <div class="container">
        <h2 class="section-title text-center">Nos Objectifs</h2>

        <div class="objectives-grid">
          <div class="objective-card">
            <div class="objective-icon">É</div>
            <h3 class="objective-title">Éduquer</h3>
            <p class="objective-text">
              Fournir des ressources historiques fiables et accessibles sur les civilisations
              africaines précoloniales.
            </p>
          </div>

          <div class="objective-card">
            <div class="objective-icon">I</div>
            <h3 class="objective-title">Inspirer</h3>
            <p class="objective-text">
              Éveiller la curiosité et la fierté pour l'histoire africaine à travers des
              récits captivants.
            </p>
          </div>

          <div class="objective-card">
            <div class="objective-icon">C</div>
            <h3 class="objective-title">Connecter</h3>
            <p class="objective-text">
              Créer des ponts entre le passé et le présent pour mieux comprendre l'Afrique
              contemporaine.
            </p>
          </div>

          <div class="objective-card">
            <div class="objective-icon">R</div>
            <h3 class="objective-title">Rechercher</h3>
            <p class="objective-text">
              Valoriser les travaux des historiens et archéologues spécialistes de l'Afrique
              précoloniale.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Divider -->
    <div class="page-divider">
      <div class="container">
        <div class="divider-line"></div>
      </div>
    </div>

    <!-- Méthodologie Section -->
    <section class="methodology-section section">
      <div class="container">
        <h2 class="section-title text-center">Notre Approche</h2>

        <div class="methodology-content">
          <div class="method-item">
            <div class="method-number">01</div>
            <div class="method-content">
              <h3 class="method-title">Sources Académiques</h3>
              <p class="method-text">
                Nous nous appuyons sur des travaux d'historiens reconnus et des sources
                primaires (chroniques arabes, traditions orales, découvertes archéologiques).
              </p>
            </div>
          </div>

          <div class="method-item">
            <div class="method-number">02</div>
            <div class="method-content">
              <h3 class="method-title">Storytelling Immersif</h3>
              <p class="method-text">
                L'histoire est présentée de manière narrative et engageante, avec des
                visuels et des animations pour une expérience mémorable.
              </p>
            </div>
          </div>

          <div class="method-item">
            <div class="method-number">03</div>
            <div class="method-content">
              <h3 class="method-title">Technologie Interactive</h3>
              <p class="method-text">
                Cartes interactives, timelines animées et navigation intuitive pour
                explorer l'histoire à son rythme.
              </p>
            </div>
          </div>

          <div class="method-item">
            <div class="method-number">04</div>
            <div class="method-content">
              <h3 class="method-title">Mise à Jour Continue</h3>
              <p class="method-text">
                Le projet évolue constamment avec l'ajout de nouveaux royaumes, événements
                et ressources pédagogiques.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section section">
      <div class="container">
        <div class="cta-card">
          <h2 class="cta-title">Explorez l'Histoire Africaine</h2>
          <p class="cta-text">
            Découvrez les grands empires et royaumes qui ont marqué l'histoire du continent africain.
          </p>
          <router-link to="/" class="cta-button">
            Découvrir les Royaumes
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { gsap } from 'gsap'

onMounted(() => {
  // Animations subtiles
  gsap.from('.hero-title', {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.2,
    ease: 'power3.out'
  })

  gsap.from('.hero-divider', {
    scaleX: 0,
    duration: 0.8,
    delay: 0.4,
    ease: 'power3.out'
  })

  gsap.from('.hero-subtitle', {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.6,
    ease: 'power3.out'
  })
})
</script>

<style scoped>
.about-page {
  background: var(--color-dark);
  min-height: 100vh;
}

/* Hero */
.about-hero {
  position: relative;
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-blue-deep) 0%, var(--color-dark) 100%);
  margin-top: calc(-1 * var(--header-height));
  padding-top: var(--header-height);
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    transparent 0%,
    rgba(14, 14, 14, 0.5) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: var(--content-width);
  padding: var(--spacing-2xl) var(--spacing-lg);
}

.hero-title {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  color: var(--color-light);
  margin-bottom: var(--spacing-xl);
  letter-spacing: var(--letter-spacing-tight);
}

.hero-divider {
  width: 100px;
  height: 2px;
  background: var(--color-gold);
  margin: 0 auto var(--spacing-xl);
}

.hero-subtitle {
  font-family: var(--font-body);
  font-size: var(--font-size-xl);
  color: rgba(245, 244, 239, 0.8);
  line-height: var(--line-height-relaxed);
}

/* Mission Section */
.mission-section {
  background: var(--color-dark);
}

.content-wrapper {
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3xl);
}

.content-block {
  text-align: center;
}

.section-title {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-xl);
  letter-spacing: var(--letter-spacing-tight);
}

.text-center {
  text-align: center;
}

.narrative-text {
  max-width: var(--content-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.narrative-text p {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: rgba(245, 244, 239, 0.7);
  text-align: justify;
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-xl);
}

.stat-card {
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  border: var(--border-width-thin) solid var(--border-color);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-xl);
  text-align: center;
  transition: all var(--transition-normal);
}

.stat-card:hover {
  border-color: var(--color-gold);
  box-shadow: var(--glow-gold);
  transform: translateY(-4px);
}

.stat-number {
  font-family: var(--font-heading);
  font-size: var(--font-size-5xl);
  font-weight: 700;
  color: var(--color-gold);
  margin-bottom: var(--spacing-xs);
}

.stat-label {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: rgba(245, 244, 239, 0.6);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
}

/* Divider */
.page-divider {
  padding: var(--spacing-3xl) 0;
}

.divider-line {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-gold),
    transparent
  );
  opacity: 0.5;
}

/* Objectifs */
.objectives-section {
  background: var(--color-dark);
}

.objectives-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-2xl);
  margin-top: var(--spacing-3xl);
}

.objective-card {
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  border: var(--border-width-thin) solid var(--border-color);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-2xl);
  text-align: center;
  transition: all var(--transition-normal);
}

.objective-card:hover {
  border-color: var(--color-gold);
  box-shadow: var(--glow-gold);
  transform: translateY(-8px);
}

.objective-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--spacing-lg);
  border-radius: 50%;
  background: rgba(201, 162, 77, 0.1);
  border: 2px solid var(--color-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-gold);
}

.objective-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-sm);
}

.objective-text {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: rgba(245, 244, 239, 0.6);
}

/* Méthodologie */
.methodology-section {
  background: var(--color-dark);
}

.methodology-content {
  max-width: 900px;
  margin: var(--spacing-3xl) auto 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

.method-item {
  display: flex;
  gap: var(--spacing-xl);
  align-items: flex-start;
}

.method-number {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(201, 162, 77, 0.1);
  border: 2px solid var(--color-gold);
  border-radius: 50%;
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-gold);
}

.method-content {
  flex: 1;
}

.method-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-sm);
}

.method-text {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: rgba(245, 244, 239, 0.7);
}

/* CTA */
.cta-section {
  background: var(--color-dark);
}

.cta-card {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  padding: var(--spacing-3xl);
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  border: 2px solid var(--color-gold);
  border-radius: var(--border-radius-xl);
}

.cta-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-md);
}

.cta-text {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: rgba(245, 244, 239, 0.7);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-xl);
}

.cta-button {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-2xl);
  background: var(--color-gold);
  color: var(--color-dark);
  font-family: var(--font-body);
  font-weight: 600;
  font-size: var(--font-size-base);
  text-decoration: none;
  border-radius: var(--border-radius-md);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  transition: all var(--transition-normal);
}

.cta-button:hover {
  background: var(--color-sand-light);
  box-shadow: var(--glow-gold-hover);
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .objectives-grid,
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .method-item {
    flex-direction: column;
    text-align: center;
  }

  .method-number {
    margin: 0 auto;
  }

  .narrative-text p {
    text-align: left;
  }
}
</style>
