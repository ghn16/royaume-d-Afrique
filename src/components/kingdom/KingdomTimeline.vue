<template>
  <section class="kingdom-timeline section">
    <div class="container">
      <h2 class="section-title">Chronologie des Événements</h2>

      <div v-if="events.length === 0" class="no-events">
        <p>Aucun événement historique disponible.</p>
      </div>

      <div v-else class="timeline-container">
        <div class="timeline-line"></div>

        <div
          v-for="(event, index) in sortedEvents"
          :key="event.id"
          class="timeline-item"
          :class="{ 'item-right': index % 2 !== 0 }"
        >
          <div class="timeline-marker">
            <span class="marker-dot"></span>
          </div>

          <div class="timeline-content">
            <div class="content-header">
              <span class="event-year">{{ event.year }}</span>
              <span class="event-badge" :class="`badge-${event.type}`">
                {{ getEventTypeLabel(event.type) }}
              </span>
            </div>

            <h3 class="event-title">{{ event.title }}</h3>
            <p class="event-description">{{ event.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  events: {
    type: Array,
    default: () => []
  }
})

const sortedEvents = computed(() => {
  return [...props.events].sort((a, b) => a.year - b.year)
})

const getEventTypeLabel = (type) => {
  const labels = {
    battle: 'Bataille',
    treaty: 'Traité',
    cultural: 'Culturel',
    economic: 'Économique',
    political: 'Politique'
  }
  return labels[type] || type
}
</script>

<style scoped>
.kingdom-timeline {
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

.no-events {
  text-align: center;
  padding: var(--spacing-3xl);
  color: rgba(245, 244, 239, 0.5);
  font-family: var(--font-body);
}

.timeline-container {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: var(--spacing-2xl) 0;
}

.timeline-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, var(--color-gold), transparent);
  transform: translateX(-50%);
  z-index: 1;
}

.timeline-item {
  position: relative;
  width: 50%;
  padding: 0 var(--spacing-2xl);
  margin-bottom: var(--spacing-2xl);
}

.item-right {
  margin-left: 50%;
}

.timeline-marker {
  position: absolute;
  top: 0;
  width: 20px;
  height: 20px;
  z-index: 2;
}

.timeline-item:not(.item-right) .timeline-marker {
  right: calc(-10px - var(--spacing-2xl));
}

.item-right .timeline-marker {
  left: calc(-10px - var(--spacing-2xl));
}

.marker-dot {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--color-gold);
  border-radius: 50%;
  border: 3px solid var(--color-dark);
  box-shadow: 0 0 0 3px rgba(201, 162, 77, 0.2);
  position: relative;
}

.marker-dot::after {
  content: '';
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  background: var(--color-gold);
  opacity: 0.3;
  animation: pulse 2s ease-out infinite;
}

.timeline-content {
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  border: var(--border-width-thin) solid var(--border-color);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-lg);
  transition: all var(--transition-normal);
}

.timeline-content:hover {
  border-color: var(--color-gold);
  box-shadow: var(--glow-gold);
  transform: translateY(-4px);
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-sm);
  border-bottom: var(--border-width-thin) solid rgba(201, 162, 77, 0.2);
}

.event-year {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-gold);
}

.event-badge {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  padding: 4px 12px;
  border-radius: var(--border-radius-sm);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wide);
}

.badge-battle { background: rgba(201, 162, 77, 0.2); color: var(--color-gold); }
.badge-treaty { background: rgba(16, 42, 67, 0.3); color: rgba(245, 244, 239, 0.8); }
.badge-cultural { background: rgba(201, 162, 77, 0.2); color: var(--color-gold); }
.badge-economic { background: rgba(31, 61, 43, 0.3); color: rgba(245, 244, 239, 0.8); }
.badge-political { background: rgba(201, 162, 77, 0.2); color: var(--color-gold); }

.event-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-light);
  margin-bottom: var(--spacing-sm);
  letter-spacing: var(--letter-spacing-tight);
}

.event-description {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: rgba(245, 244, 239, 0.7);
  line-height: var(--line-height-relaxed);
}

/* Responsive */
@media (max-width: 768px) {
  .timeline-line {
    left: 30px;
  }

  .timeline-item,
  .item-right {
    width: 100%;
    margin-left: 0;
    padding-left: 60px;
    padding-right: var(--spacing-md);
  }

  .timeline-marker {
    left: 20px !important;
    right: auto !important;
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.3);
    opacity: 0;
  }
}
</style>
