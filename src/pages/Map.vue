<template>
  <div class="map-page">
    <!-- Hero Section -->
    <section class="map-hero">
      <div class="hero-overlay"></div>
      <div class="hero-content container">
        <h1 class="hero-title">Carte des Royaumes</h1>
        <div class="hero-divider"></div>
        <p class="hero-subtitle">
          Explorez la géographie des grands empires africains
        </p>
      </div>
    </section>

    <!-- Légende et Contrôles -->
    <section class="map-controls">
      <div class="container">
        <div class="controls-wrapper">
          <!-- Filtres -->
          <div class="filters">
            <h3 class="filters-title">Filtrer par période</h3>
            <div class="filter-buttons">
              <button
                v-for="period in periods"
                :key="period.value"
                class="filter-btn"
                :class="{ 'filter-active': activePeriod === period.value }"
                @click="activePeriod = period.value"
              >
                {{ period.label }}
              </button>
            </div>
          </div>

          <!-- Stats -->
          <div class="map-stats">
            <div class="stat-item">
              <div class="stat-info">
                <span class="stat-number">{{ filteredKingdoms.length }}</span>
                <span class="stat-label">Royaumes affichés</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Carte Interactive -->
    <section class="map-container-section">
      <div class="container">
        <div v-if="loading" class="map-loader">
          <div class="loader-spinner"></div>
          <p>Chargement de la carte...</p>
        </div>

        <div v-else-if="error" class="map-error">
          <p>{{ error }}</p>
        </div>

        <div v-else class="map-wrapper">
          <!-- Carte Leaflet -->
          <div id="interactive-map" ref="mapRef" class="interactive-map"></div>

          <!-- Liste des royaumes -->
          <div class="kingdoms-sidebar">
            <h3 class="sidebar-title">Royaumes</h3>
            <div class="kingdoms-list">
              <div
                v-for="kingdom in filteredKingdoms"
                :key="kingdom.id"
                class="kingdom-item"
                @click="focusOnKingdom(kingdom)"
                @mouseenter="highlightKingdom(kingdom.id)"
                @mouseleave="unhighlightKingdom()"
              >
                <div class="kingdom-color" :style="{ background: getKingdomColor(kingdom.id) }"></div>
                <div class="kingdom-info">
                  <h4 class="kingdom-name">{{ kingdom.name }}</h4>
                  <p class="kingdom-period">{{ kingdom.period }}</p>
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
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useKingdoms } from '../composables/useKingdoms'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const router = useRouter()
const { kingdoms, loading, error, getAllKingdoms } = useKingdoms()
const mapRef = ref(null)
const activePeriod = ref('all')
const highlightedKingdomId = ref(null)

let map = null
const geoJsonLayers = new Map()

const periods = [
  { label: 'Toutes les périodes', value: 'all' },
  { label: 'Antiquité', value: 'antiquity' },
  { label: 'Moyen Âge', value: 'medieval' },
  { label: 'Époque moderne', value: 'modern' }
]

const kingdomColors = [
  '#C9A24D', '#102A43', '#1F3D2B', '#8B7355',
  '#D4B166', '#0D1F2D', '#162E1F', '#A68729'
]

const getKingdomColor = (kingdomId) => {
  return kingdomColors[(kingdomId - 1) % kingdomColors.length]
}

const getKingdomPeriod = (period) => {
  const yearMatch = period.match(/(\d+)/)
  if (!yearMatch) return 'medieval'

  const year = parseInt(yearMatch[1])
  if (year < 500) return 'antiquity'
  if (year < 1500) return 'medieval'
  return 'modern'
}

const filteredKingdoms = computed(() => {
  if (activePeriod.value === 'all') {
    return kingdoms.value
  }
  return kingdoms.value.filter(k => getKingdomPeriod(k.period) === activePeriod.value)
})

const initMap = () => {
  if (!mapRef.value) return

  map = L.map('interactive-map', {
    center: [5, 20],
    zoom: 4,
    minZoom: 3,
    maxZoom: 7,
    scrollWheelZoom: true,
    zoomControl: true
  })

  // Style de carte sombre
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap contributors © CARTO',
    maxZoom: 18
  }).addTo(map)

  addKingdomsToMap()
}

const addKingdomsToMap = () => {
  if (!map) return

  geoJsonLayers.forEach(layer => map.removeLayer(layer))
  geoJsonLayers.clear()

  filteredKingdoms.value.forEach((kingdom) => {
    if (!kingdom.geojson) return

    try {
      const geoData = typeof kingdom.geojson === 'string'
        ? JSON.parse(kingdom.geojson)
        : kingdom.geojson

      const color = getKingdomColor(kingdom.id)

      const layer = L.geoJSON(geoData, {
        style: {
          fillColor: color,
          fillOpacity: 0.4,
          color: color,
          weight: 2,
          opacity: 0.8
        },
        onEachFeature: (feature, layer) => {
          layer.bindPopup(`
            <div style="text-align: center; min-width: 200px; padding: 8px;">
              <strong style="color: ${color}; font-size: 1.2rem; display: block; margin-bottom: 8px; font-family: 'Playfair Display', serif;">
                ${kingdom.name}
              </strong>
              <p style="margin: 8px 0; color: rgba(245, 244, 239, 0.7); font-size: 0.9rem; font-family: 'Inter', sans-serif;">
                ${kingdom.period}
              </p>
              <button
                onclick="window.location.href='#/kingdom/${kingdom.id}'"
                style="
                  margin-top: 12px;
                  padding: 8px 16px;
                  background: ${color};
                  color: #0E0E0E;
                  border: none;
                  border-radius: 6px;
                  cursor: pointer;
                  font-weight: 600;
                  font-family: 'Inter', sans-serif;
                "
              >
                Explorer
              </button>
            </div>
          `)

          layer.on('mouseover', () => {
            layer.setStyle({
              fillOpacity: 0.7,
              weight: 3
            })
            highlightedKingdomId.value = kingdom.id
          })

          layer.on('mouseout', () => {
            if (highlightedKingdomId.value === kingdom.id) {
              layer.setStyle({
                fillOpacity: 0.4,
                weight: 2
              })
              highlightedKingdomId.value = null
            }
          })

          layer.on('click', () => {
            router.push(`/kingdom/${kingdom.id}`)
          })
        }
      }).addTo(map)

      geoJsonLayers.set(kingdom.id, layer)
    } catch (err) {
      console.error(`Erreur GeoJSON pour ${kingdom.name}:`, err)
    }
  })

  if (geoJsonLayers.size > 0) {
    const group = L.featureGroup(Array.from(geoJsonLayers.values()))
    map.fitBounds(group.getBounds(), { padding: [50, 50] })
  }
}

const focusOnKingdom = (kingdom) => {
  const layer = geoJsonLayers.get(kingdom.id)
  if (layer && map) {
    map.fitBounds(layer.getBounds(), {
      padding: [50, 50],
      maxZoom: 6
    })
    layer.openPopup()
  }
}

const highlightKingdom = (kingdomId) => {
  const layer = geoJsonLayers.get(kingdomId)
  if (layer) {
    layer.setStyle({
      fillOpacity: 0.8,
      weight: 4
    })
  }
}

const unhighlightKingdom = () => {
  geoJsonLayers.forEach((layer, id) => {
    if (id !== highlightedKingdomId.value) {
      layer.setStyle({
        fillOpacity: 0.4,
        weight: 2
      })
    }
  })
}

watch(activePeriod, () => {
  if (map) {
    addKingdomsToMap()
  }
})

onMounted(async () => {
  await getAllKingdoms()
  setTimeout(() => {
    initMap()
  }, 100)
})

onUnmounted(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>

<style scoped>
.map-page {
  background: var(--color-dark);
  min-height: 100vh;
}

/* Hero */
.map-hero {
  position: relative;
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-green-deep) 0%, var(--color-dark) 100%);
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
  padding: var(--spacing-2xl) var(--spacing-lg);
}

.hero-title {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  color: var(--color-light);
  margin-bottom: var(--spacing-lg);
  letter-spacing: var(--letter-spacing-tight);
}

.hero-divider {
  width: 100px;
  height: 2px;
  background: var(--color-gold);
  margin: 0 auto var(--spacing-lg);
}

.hero-subtitle {
  font-family: var(--font-body);
  font-size: var(--font-size-xl);
  color: rgba(245, 244, 239, 0.8);
}

/* Contrôles */
.map-controls {
  position: sticky;
  top: var(--header-height);
  z-index: 100;
  background: rgba(14, 14, 14, 0.95);
  backdrop-filter: blur(20px);
  padding: var(--spacing-lg) 0;
  border-bottom: var(--border-width-thin) solid var(--border-color);
}

.controls-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-xl);
  flex-wrap: wrap;
}

.filters-title {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-gold);
  margin-bottom: var(--spacing-sm);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  font-weight: 600;
}

.filter-buttons {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.filter-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  background: rgba(201, 162, 77, 0.1);
  border: var(--border-width-thin) solid var(--border-color);
  border-radius: var(--border-radius-md);
  font-family: var(--font-body);
  font-weight: 500;
  font-size: var(--font-size-sm);
  color: rgba(245, 244, 239, 0.7);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wide);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-btn:hover {
  border-color: var(--color-gold);
  color: var(--color-gold);
  background: rgba(201, 162, 77, 0.15);
}

.filter-active {
  background: rgba(201, 162, 77, 0.2);
  border-color: var(--color-gold);
  color: var(--color-gold);
}

.map-stats {
  display: flex;
  gap: var(--spacing-lg);
}

.stat-item {
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--border-radius-md);
  border: var(--border-width-thin) solid var(--border-color);
}

.stat-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-number {
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-gold);
  line-height: 1;
}

.stat-label {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: rgba(245, 244, 239, 0.6);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  margin-top: var(--spacing-xs);
}

/* Carte */
.map-container-section {
  padding: var(--spacing-2xl) 0 var(--spacing-3xl);
  background: var(--color-dark);
}

.map-loader,
.map-error {
  text-align: center;
  padding: var(--spacing-3xl);
  color: rgba(245, 244, 239, 0.7);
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

.map-wrapper {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: var(--spacing-xl);
  height: 70vh;
  min-height: 600px;
}

.interactive-map {
  width: 100%;
  height: 100%;
  border-radius: var(--border-radius-lg);
  border: var(--border-width-thin) solid var(--border-color);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

/* Sidebar */
.kingdoms-sidebar {
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
  border-radius: var(--border-radius-lg);
  border: var(--border-width-thin) solid var(--border-color);
  padding: var(--spacing-lg);
  overflow-y: auto;
}

.sidebar-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-gold);
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-sm);
  border-bottom: var(--border-width-thin) solid var(--border-color);
}

.kingdoms-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.kingdom-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-md);
  cursor: pointer;
  transition: all var(--transition-normal);
  background: rgba(201, 162, 77, 0.05);
  border: var(--border-width-thin) solid transparent;
}

.kingdom-item:hover {
  background: rgba(201, 162, 77, 0.15);
  border-color: var(--color-gold);
  transform: translateX(4px);
}

.kingdom-color {
  width: 4px;
  height: 40px;
  border-radius: 2px;
  flex-shrink: 0;
}

.kingdom-info {
  flex: 1;
}

.kingdom-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-base);
  color: var(--color-light);
  margin-bottom: 4px;
  font-weight: 600;
}

.kingdom-period {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-gold);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wide);
}

/* Leaflet popup override */
:deep(.leaflet-popup-content-wrapper) {
  background: rgba(14, 14, 14, 0.95);
  backdrop-filter: blur(10px);
  border-radius: var(--border-radius-md);
  border: var(--border-width-thin) solid var(--border-color);
  box-shadow: var(--shadow-lg);
}

:deep(.leaflet-popup-content) {
  margin: var(--spacing-md);
}

:deep(.leaflet-popup-tip) {
  background: rgba(14, 14, 14, 0.95);
}

/* Responsive */
@media (max-width: 1024px) {
  .map-wrapper {
    grid-template-columns: 1fr;
    height: auto;
  }

  .interactive-map {
    height: 500px;
  }

  .kingdoms-sidebar {
    max-height: 400px;
  }
}

@media (max-width: 768px) {
  .controls-wrapper {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-buttons {
    justify-content: center;
  }

  .map-stats {
    justify-content: center;
  }

  .interactive-map {
    height: 400px;
  }
}
</style>
