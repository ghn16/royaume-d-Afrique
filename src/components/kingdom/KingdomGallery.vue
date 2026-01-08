<template>
  <section class="gallery-section section">
    <div class="container">
      <h2 class="section-title">Galerie Historique</h2>

      <div v-if="gallery.length > 0" class="gallery-grid">
        <div
          v-for="item in gallery"
          :key="item.id"
          class="gallery-item"
        >
          <div class="gallery-image">
            <img
              :src="item.image_url"
              :alt="item.title"
              @error="handleImageError"
            />
            <div class="gallery-overlay">
              <span class="gallery-category">{{ item.category }}</span>
            </div>
          </div>
          <div class="gallery-info">
            <h4 class="gallery-title">{{ item.title }}</h4>
            <p class="gallery-description">{{ item.description }}</p>
            <span v-if="item.year" class="gallery-year">{{ item.year }}</span>
          </div>
        </div>
      </div>

      <div v-else class="no-content">
        <p>Aucune image disponible.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  gallery: {
    type: Array,
    default: () => []
  }
})

const handleImageError = (e) => {
  e.target.style.display = 'none'
}
</script>

<style scoped>
.gallery-section {
  background: var(--color-dark);
  border-top: var(--border-width-thin) solid var(--border-color);
}

.section-title {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 600;
  color: var(--color-light);
  text-align: center;
  margin-bottom: var(--spacing-3xl);
  letter-spacing: var(--letter-spacing-tight);
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--spacing-xl);
}

.gallery-item {
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  border: var(--border-width-thin) solid var(--border-color);
  transition: all var(--transition-normal);
}

.gallery-item:hover {
  transform: translateY(-8px);
  border-color: var(--color-gold);
  box-shadow: var(--glow-gold);
}

.gallery-image {
  position: relative;
  width: 100%;
  height: 280px;
  overflow: hidden;
  background: var(--color-blue-deep);
}

.gallery-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.gallery-item:hover .gallery-image img {
  transform: scale(1.05);
}

.gallery-overlay {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
}

.gallery-category {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  padding: 6px 12px;
  background: rgba(14, 14, 14, 0.8);
  backdrop-filter: blur(10px);
  color: var(--color-gold);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  border-radius: var(--border-radius-sm);
  border: var(--border-width-thin) solid var(--border-color);
}

.gallery-info {
  padding: var(--spacing-lg);
}

.gallery-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-sm);
}

.gallery-description {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: rgba(245, 244, 239, 0.7);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-sm);
}

.gallery-year {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-gold);
  font-weight: 600;
}

.no-content {
  text-align: center;
  padding: var(--spacing-3xl);
  color: rgba(245, 244, 239, 0.5);
}

@media (max-width: 768px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }

  .gallery-image {
    height: 220px;
  }
}
</style>
