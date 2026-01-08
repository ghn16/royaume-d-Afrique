<template>
  <div class="timeline-page">
    <!-- Hero Section -->
    <section class="timeline-hero">
      <div class="hero-content container">
        <h1 class="hero-title">Chronologie Historique</h1>
        <p class="hero-subtitle">
          3000 ans d'histoire africaine précoloniale
        </p>
      </div>
    </section>

    <!-- Filters -->
    <section class="filters-section">
      <div class="container">
        <div class="filters">
          <button
            v-for="filter in filters"
            :key="filter.value"
            class="filter-btn"
            :class="{ 'filter-active': activeFilter === filter.value }"
            @click="activeFilter = filter.value"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="timeline-section section">
      <div class="container">
        <div v-if="loading" class="timeline-loader">
          <div class="loader-spinner"></div>
          <p>Chargement de la chronologie...</p>
        </div>

        <div v-else-if="error" class="timeline-error">
          <p>{{ error }}</p>
        </div>

        <div v-else class="timeline-container">
          <!-- Ligne centrale -->
          <div class="timeline-line"></div>

          <!-- Groupes par période -->
          <div
            v-for="(group, index) in groupedEvents"
            :key="index"
            class="period-group"
          >
            <div class="period-header">
              <h2 class="period-title">{{ group.period }}</h2>
              <span class="period-count">{{ group.events.length }} événements</span>
            </div>

            <!-- Événements -->
            <div class="events-list">
              <div
                v-for="(event, idx) in group.events"
                :key="event.id"
                class="timeline-event"
                :class="{ 'event-right': idx % 2 !== 0 }"
              >
                <!-- Point sur la ligne -->
                <div class="event-point" :style="{ background: getEventColor(event.type) }">
                  <span class="point-pulse"></span>
                </div>

                <!-- Carte événement -->
                <div class="event-card">
                  <div class="event-header">
                    <span class="event-year">{{ event.year }}</span>
                    <span class="event-badge" :class="`badge-${event.type}`">
                      {{ getEventTypeLabel(event.type) }}
                    </span>
                  </div>

                  <h3 class="event-title">{{ event.title }}</h3>
                  <p class="event-description">{{ event.description }}</p>

                  <router-link
                    v-if="event.kingdom"
                    :to="`/kingdom/${event.kingdom_id}`"
                    class="event-link"
                  >
                    Voir le royaume {{ event.kingdom }} →
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { supabase } from '../lib/supabaseClient'

const loading = ref(true)
const error = ref(null)
const allEvents = ref([])
const activeFilter = ref('all')

const filters = [
  { label: 'Tous', value: 'all' },
  { label: 'Batailles', value: 'battle' },
  { label: 'Traités', value: 'treaty' },
  { label: 'Culturel', value: 'cultural' },
  { label: 'Économique', value: 'economic' },
  { label: 'Politique', value: 'political' }
]

// Couleurs par type
const getEventColor = (type) => {
  const colors = {
    battle: '#B33F2D',
    treaty: '#4A90E2',
    cultural: '#CBA135',
    economic: '#2F4F2F',
    political: '#8B2F9F'
  }
  return colors[type] || '#CBA135'
}

// Labels des types
const getEventTypeLabel = (type) => {
  const labels = {
    battle: '⚔️ Bataille',
    treaty: '📜 Traité',
    cultural: '🎭 Culturel',
    economic: '💰 Économique',
    political: '👑 Politique'
  }
  return labels[type] || type
}

// Filtrer les événements
const filteredEvents = computed(() => {
  if (activeFilter.value === 'all') {
    return allEvents.value
  }
  return allEvents.value.filter(e => e.type === activeFilter.value)
})

// Grouper par période
const groupedEvents = computed(() => {
  const events = [...filteredEvents.value].sort((a, b) => a.year - b.year)

  const groups = []
  let currentPeriod = null
  let currentGroup = null

  events.forEach(event => {
    const period = getPeriod(event.year)

    if (period !== currentPeriod) {
      if (currentGroup) {
        groups.push(currentGroup)
      }
      currentPeriod = period
      currentGroup = {
        period,
        events: []
      }
    }

    currentGroup.events.push(event)
  })

  if (currentGroup) {
    groups.push(currentGroup)
  }

  return groups
})

// Détermine la période
const getPeriod = (year) => {
  if (year < 0) {
    const century = Math.ceil(Math.abs(year) / 100)
    return `${century}e siècle av. J.-C.`
  } else if (year < 500) {
    return '1er - 5e siècle'
  } else if (year < 1000) {
    return '6e - 10e siècle'
  } else if (year < 1500) {
    return '11e - 15e siècle'
  } else if (year < 1800) {
    return '16e - 18e siècle'
  } else {
    return '19e - 20e siècle'
  }
}

// Charge tous les événements
const loadAllEvents = async () => {
  loading.value = true
  error.value = null

  try {
    const { data: eventsData, error: eventsError } = await supabase
      .from('kingdom_events')
      .select(`
        *,
        kingdoms (name)
      `)
      .order('year', { ascending: true })

    if (eventsError) throw eventsError

    // Ajoute le nom du royaume à chaque événement
    allEvents.value = eventsData.map(event => ({
      ...event,
      kingdom: event.kingdoms?.name
    }))

  } catch (err) {
    console.error('Erreur chargement timeline:', err)
    error.value = 'Impossible de charger la chronologie'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadAllEvents()
})
</script>

<style scoped>
/* Hero */
.timeline-hero {
  background: linear-gradient(135deg, var(--color-dark), var(--color-red));
  color: white;
  padding: calc(var(--header-height) + var(--spacing-2xl)) var(--spacing-lg) var(--spacing-2xl);
  text-align: center;
  margin-top: calc(-1 * var(--header-height));
}

.hero-title {
  color: white;
  margin-bottom: var(--spacing-md);
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--color-sand);
}

/* Filters */
.filters-section {
  background: var(--color-beige);
  padding: var(--spacing-lg) 0;
  position: sticky;
  top: var(--header-height);
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.filters {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
  justify-content: center;
}

.filter-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  background: white;
  border: 2px solid transparent;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-normal);
  color: var(--color-dark);
}

.filter-btn:hover {
  border-color: var(--color-sand);
  transform: translateY(-2px);
}

.filter-active {
  background: var(--color-sand);
  border-color: var(--color-sand);
}

/* Timeline */
.timeline-section {
  background: var(--color-light);
}

.timeline-loader,
.timeline-error {
  text-align: center;
  padding: var(--spacing-2xl);
}

.loader-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid var(--color-beige);
  border-top-color: var(--color-sand);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto var(--spacing-md);
}

.timeline-container {
  position: relative;
  max-width: 1000px;
  margin: 0 auto;
  padding-bottom: var(--spacing-2xl);
  min-height: 100vh;
}

.timeline-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, var(--color-sand), var(--color-red));
  transform: translateX(-50%);
  z-index: 0;
}

/* Périodes */
.period-group {
  margin-bottom: var(--spacing-2xl);
  position: relative;
  z-index: 1;
}

.period-header {
  text-align: center;
  margin-bottom: var(--spacing-xl);
  background: var(--color-dark);
  color: white;
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  position: relative;
  z-index: 1;
}

.period-title {
  color: var(--color-sand);
  margin: 0;
}

.period-count {
  font-size: 0.875rem;
  opacity: 0.8;
}

/* Événements */
.events-list {
  position: relative;
  z-index: 1;
}

.timeline-event {
  position: relative;
  width: 50%;
  padding: 0 var(--spacing-xl);
  margin-bottom: var(--spacing-2xl);
  z-index: 1;
}

.event-right {
  margin-left: 50%;
}

.event-point {
  position: absolute;
  top: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 4px solid white;
  z-index: 2;
  box-shadow: 0 0 0 4px rgba(203, 161, 53, 0.2);
}

.timeline-event:not(.event-right) .event-point {
  right: calc(-10px - var(--spacing-xl));
}

.event-right .event-point {
  left: calc(-10px - var(--spacing-xl));
}

.point-pulse {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  background: inherit;
  opacity: 0.4;
  animation: pulse 2s ease-out infinite;
}

.event-card {
  background: white;
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
  position: relative;
  z-index: 1;
}

.event-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.event-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
}

.event-year {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-sand);
}

.event-badge {
  font-size: 0.75rem;
  padding: 4px 12px;
  border-radius: 12px;
  font-weight: 600;
}

.badge-battle { background: rgba(179, 63, 45, 0.2); color: var(--color-red); }
.badge-treaty { background: rgba(74, 144, 226, 0.2); color: var(--color-blue); }
.badge-cultural { background: rgba(203, 161, 53, 0.2); color: var(--color-sand); }
.badge-economic { background: rgba(47, 79, 47, 0.2); color: var(--color-green); }
.badge-political { background: rgba(139, 47, 159, 0.2); color: #8B2F9F; }

.event-title {
  font-size: 1.25rem;
  color: var(--color-dark);
  margin-bottom: var(--spacing-sm);
}

.event-description {
  color: var(--color-dark);
  line-height: 1.6;
  margin-bottom: var(--spacing-md);
}

.event-link {
  display: inline-block;
  color: var(--color-sand);
  font-weight: 600;
  text-decoration: none;
  transition: transform var(--transition-fast);
}

.event-link:hover {
  transform: translateX(5px);
}

/* Responsive */
@media (max-width: 768px) {
  .timeline-line {
    left: 30px;
  }

  .timeline-event,
  .event-right {
    width: 100%;
    margin-left: 0;
    padding-left: 70px;
    padding-right: var(--spacing-md);
  }

  .event-point {
    left: 20px !important;
    right: auto !important;
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 0.4;
  }
  50% {
    transform: scale(1.3);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
