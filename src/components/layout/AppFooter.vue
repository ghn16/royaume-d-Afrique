<template>
  <footer class="app-footer">
    <div class="footer-container container">
      <!-- Séparateur doré -->
      <div class="footer-divider"></div>

      <!-- Contenu principal -->
      <div class="footer-content">
        <!-- À propos -->
        <div class="footer-section">
          <h3 class="footer-title">Royaumes d'Afrique</h3>
          <p class="footer-description">
            Plateforme éducative dédiée à l'exploration de l'histoire des grands empires et royaumes africains précoloniaux.
          </p>
        </div>

        <!-- Navigation -->
        <div class="footer-section">
          <h4 class="footer-heading">Navigation</h4>
          <nav class="footer-links">
            <router-link to="/" class="footer-link">Accueil</router-link>
            <router-link to="/about" class="footer-link">À propos</router-link>
            <router-link to="/timeline" class="footer-link">Chronologie</router-link>
            <router-link to="/map" class="footer-link">Carte</router-link>
          </nav>
        </div>

        <!-- Ressources -->
        <div class="footer-section">
          <h4 class="footer-heading">Ressources</h4>
          <nav class="footer-links">
            <a href="#" class="footer-link" @click.prevent>Documentation</a>
            <a href="#" class="footer-link" @click.prevent>Bibliographie</a>
            <a href="#" class="footer-link" @click.prevent>Sources</a>
            <a href="#" class="footer-link" @click.prevent>Contact</a>
          </nav>
        </div>

        <!-- Développeur -->
        <div class="footer-section">
          <h4 class="footer-heading">Développeur</h4>
          <div class="developer-info">
            <p class="developer-name">GBEHOUENOU Silvio</p>
            <a
              href="https://www.linkedin.com/in/silvio-gbehouenou-819b89375"
              target="_blank"
              rel="noopener noreferrer"
              class="linkedin-link"
            >
              <svg class="linkedin-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="footer-bottom">
        <p class="footer-copyright">
          © 2026 Royaumes d'Afrique. Projet réalisé par <strong>GBEHOUENOU Silvio</strong>.
        </p>
        <div class="footer-meta">
          <a href="#" class="footer-meta-link" @click.prevent>Mentions légales</a>
          <span class="footer-separator">·</span>
          <a href="#" class="footer-meta-link" @click.prevent>Confidentialité</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Pas de logique nécessaire
</script>

<style scoped>
.app-footer {
  background: var(--color-dark);
  color: var(--color-light);
  padding: var(--spacing-3xl) 0 var(--spacing-xl);
  margin-top: var(--spacing-4xl);
}

.footer-container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}

/* Divider */
.footer-divider {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-gold),
    transparent
  );
  margin-bottom: var(--spacing-3xl);
  opacity: 0.5;
}

/* Contenu */
.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: var(--spacing-3xl);
  margin-bottom: var(--spacing-3xl);
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.footer-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-gold);
  margin-bottom: var(--spacing-xs);
  letter-spacing: var(--letter-spacing-tight);
}

.footer-description {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  color: rgba(245, 244, 239, 0.6);
}

.footer-heading {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-gold);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  margin-bottom: var(--spacing-sm);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.footer-link {
  color: rgba(245, 244, 239, 0.6);
  text-decoration: none;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  transition: all var(--transition-fast);
  width: fit-content;
}

.footer-link:hover {
  color: var(--color-gold);
  transform: translateX(4px);
}

/* Développeur */
.developer-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.developer-name {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: var(--font-size-base);
  color: var(--color-light);
}

.linkedin-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  background: rgba(201, 162, 77, 0.1);
  border: var(--border-width-thin) solid var(--border-color);
  border-radius: var(--border-radius-md);
  color: var(--color-gold);
  text-decoration: none;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: var(--font-size-sm);
  width: fit-content;
  transition: all var(--transition-normal);
}

.linkedin-link:hover {
  background: rgba(201, 162, 77, 0.2);
  border-color: var(--color-gold);
  box-shadow: var(--glow-gold);
  transform: translateY(-2px);
}

.linkedin-icon {
  width: 16px;
  height: 16px;
}

/* Bottom */
.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--spacing-xl);
  border-top: var(--border-width-thin) solid rgba(201, 162, 77, 0.1);
  gap: var(--spacing-lg);
  flex-wrap: wrap;
}

.footer-copyright {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: rgba(245, 244, 239, 0.5);
  letter-spacing: var(--letter-spacing-wide);
}

.footer-copyright strong {
  color: var(--color-gold);
  font-weight: 600;
}

.footer-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.footer-meta-link {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: rgba(245, 244, 239, 0.5);
  text-decoration: none;
  letter-spacing: var(--letter-spacing-wide);
  transition: color var(--transition-fast);
}

.footer-meta-link:hover {
  color: var(--color-gold);
}

.footer-separator {
  color: rgba(201, 162, 77, 0.3);
  font-size: var(--font-size-sm);
}

/* Responsive */
@media (max-width: 1024px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-2xl);
  }
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
    gap: var(--spacing-md);
  }

  .footer-meta {
    flex-direction: column;
    gap: var(--spacing-xs);
  }

  .footer-separator {
    display: none;
  }

  .linkedin-link {
    margin: 0 auto;
  }
}
</style>
