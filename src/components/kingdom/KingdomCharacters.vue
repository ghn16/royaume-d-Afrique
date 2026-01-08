<template>
  <section class="characters-section section">
    <div class="container">
      <h2 class="section-title">Personnages Clés</h2>

      <div v-if="kings.length > 0" class="characters-category">
        <h3 class="category-title">Les Rois</h3>
        <div class="characters-grid">
          <div
            v-for="king in kings"
            :key="king.id"
            class="character-card"
          >
            <div class="character-header">
              <h4 class="character-name">{{ king.name }}</h4>
              <span class="character-title">{{ king.title }}</span>
              <span v-if="king.reign_start" class="character-reign">
                {{ king.reign_start }} - {{ king.reign_end }}
              </span>
            </div>
            <p class="character-description">{{ king.description }}</p>
            <div v-if="king.achievements" class="character-achievements">
              <strong>Réalisations :</strong>
              <p>{{ king.achievements }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-if="warriors.length > 0" class="characters-category">
        <h3 class="category-title">Les Guerriers</h3>
        <div class="characters-grid">
          <div
            v-for="warrior in warriors"
            :key="warrior.id"
            class="character-card warrior-card"
          >
            <div class="character-header">
              <h4 class="character-name">{{ warrior.name }}</h4>
              <span class="character-title">{{ warrior.title }}</span>
            </div>
            <p class="character-description">{{ warrior.description }}</p>
            <div v-if="warrior.achievements" class="character-achievements">
              <strong>Exploits :</strong>
              <p>{{ warrior.achievements }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-if="characters.length === 0" class="no-content">
        <p>Aucun personnage historique disponible.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  characters: {
    type: Array,
    default: () => []
  }
})

const kings = computed(() => props.characters.filter(c => c.role === 'king'))
const warriors = computed(() => props.characters.filter(c => c.role === 'warrior'))
</script>

<style scoped>
.characters-section {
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

.characters-category {
  margin-bottom: var(--spacing-3xl);
}

.category-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-gold);
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.characters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-xl);
}

.character-card {
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-lg);
  border: var(--border-width-thin) solid var(--border-color);
  transition: all var(--transition-normal);
}

.character-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-gold);
  box-shadow: var(--glow-gold);
}

.warrior-card {
  border-left: 4px solid var(--color-gold);
}

.character-header {
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-md);
  border-bottom: var(--border-width-thin) solid rgba(201, 162, 77, 0.2);
}

.character-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-xs);
}

.character-title {
  display: block;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-gold);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  margin-bottom: var(--spacing-xs);
}

.character-reign {
  display: block;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: rgba(245, 244, 239, 0.6);
}

.character-description {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: rgba(245, 244, 239, 0.7);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-md);
}

.character-achievements {
  background: rgba(201, 162, 77, 0.1);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-md);
  border-left: 2px solid var(--color-gold);
}

.character-achievements strong {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-gold);
  display: block;
  margin-bottom: var(--spacing-xs);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wide);
}

.character-achievements p {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: rgba(245, 244, 239, 0.7);
  line-height: var(--line-height-relaxed);
}

.no-content {
  text-align: center;
  padding: var(--spacing-3xl);
  color: rgba(245, 244, 239, 0.5);
}

@media (max-width: 768px) {
  .characters-grid {
    grid-template-columns: 1fr;
  }
}
</style>
