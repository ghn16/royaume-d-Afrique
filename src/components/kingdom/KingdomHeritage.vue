<template>
  <section class="heritage-section section">
    <div class="container">
      <h2 class="section-title">Héritage Culturel</h2>

      <div v-if="heritage.length > 0" class="heritage-grid">
        <div
          v-for="item in heritage"
          :key="item.id"
          class="heritage-card"
        >
          <div class="heritage-icon">
            {{ getCategoryIcon(item.category) }}
          </div>
          <div class="heritage-content">
            <span class="heritage-category">{{ getCategoryLabel(item.category) }}</span>
            <h4 class="heritage-title">{{ item.title }}</h4>
            <p class="heritage-description">{{ item.description }}</p>
          </div>
        </div>
      </div>

      <div v-else class="no-content">
        <p>Aucune information disponible.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  heritage: {
    type: Array,
    default: () => []
  }
})

const getCategoryIcon = (category) => {
  const icons = {
    religion: 'R',
    art: 'A',
    architecture: 'Ar',
    traditions: 'T',
    music: 'M',
    literature: 'L'
  }
  return icons[category] || 'C'
}

const getCategoryLabel = (category) => {
  const labels = {
    religion: 'Religion',
    art: 'Arts',
    architecture: 'Architecture',
    traditions: 'Traditions',
    music: 'Musique',
    literature: 'Littérature'
  }
  return labels[category] || category
}
</script>

<style scoped>
.heritage-section {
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

.heritage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-xl);
}

.heritage-card {
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  padding: var(--spacing-2xl);
  border-radius: var(--border-radius-lg);
  border: var(--border-width-thin) solid var(--border-color);
  text-align: center;
  transition: all var(--transition-normal);
}

.heritage-card:hover {
  transform: translateY(-8px);
  border-color: var(--color-gold);
  box-shadow: var(--glow-gold);
}

.heritage-icon {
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
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-gold);
}

.heritage-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.heritage-category {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-gold);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
}

.heritage-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-sm);
}

.heritage-description {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: rgba(245, 244, 239, 0.7);
  line-height: var(--line-height-relaxed);
}

.no-content {
  text-align: center;
  padding: var(--spacing-3xl);
  color: rgba(245, 244, 239, 0.5);
}

@media (max-width: 768px) {
  .heritage-grid {
    grid-template-columns: 1fr;
  }

  .heritage-icon {
    width: 70px;
    height: 70px;
    font-size: var(--font-size-xl);
  }
}
</style>
