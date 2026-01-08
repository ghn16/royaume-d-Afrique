<template>
  <section class="kingdom-map section">
    <div class="container">
      <!-- Titre de section -->
      <div class="map-header">
        <h2 class="map-title">Localisation du Royaume</h2>
        <div class="title-underline"></div>
      </div>

      <!-- Conteneur de la carte -->
      <div class="map-container">
        <div id="kingdom-map" ref="mapRef" class="map"></div>

        <!-- Loader pendant le chargement -->
        <div v-if="loading" class="map-loader">
          <div class="loader-spinner"></div>
          <p>Chargement de la carte...</p>
        </div>

        <!-- Message d'erreur -->
        <div v-if="error" class="map-error">
          <p>{{ error }}</p>
        </div>

        <!-- Légende -->
        <div class="map-legend" v-if="!loading && !error">
          <div class="legend-item">
            <span class="legend-color" style="background: var(--color-gold)"></span>
            <span class="legend-label">Territoire du royaume</span>
          </div>
          <div class="legend-item">
            <span class="legend-color influence" style="background: var(--color-gold); opacity: 0.4;"></span>
            <span class="legend-label">Zone d'influence</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const props = defineProps({
  geojson: {
    type: [Object, String],
    required: true
  },
  kingdomName: {
    type: String,
    required: true
  }
})

const mapRef = ref(null)
const loading = ref(true)
const error = ref(null)
let map = null
let geoJsonLayer = null

const initMap = () => {
  try {
    const geoData = typeof props.geojson === 'string'
      ? JSON.parse(props.geojson)
      : props.geojson

    map = L.map('kingdom-map', {
      center: [0, 20],
      zoom: 4,
      scrollWheelZoom: true,
      zoomControl: true
    })

    // Style de carte sombre
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      maxZoom: 18
    }).addTo(map)

    // Style du royaume en or
    const kingdomStyle = {
      fillColor: '#C9A24D',
      fillOpacity: 0.5,
      color: '#C9A24D',
      weight: 2,
      opacity: 0.8
    }

    geoJsonLayer = L.geoJSON(geoData, {
      style: kingdomStyle,
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`
          <div style="text-align: center; padding: 8px;">
            <strong style="color: #C9A24D; font-size: 1.2rem; display: block; margin-bottom: 8px; font-family: 'Playfair Display', serif;">
              ${props.kingdomName}
            </strong>
            <p style="margin-top: 8px; color: rgba(245, 244, 239, 0.7); font-size: 0.9rem; font-family: 'Inter', sans-serif;">
              ${feature.properties?.description || 'Royaume historique d\'Afrique'}
            </p>
          </div>
        `)

        layer.on('mouseover', () => {
          layer.setStyle({
            fillOpacity: 0.7,
            weight: 3
          })
        })

        layer.on('mouseout', () => {
          layer.setStyle({
            fillOpacity: 0.5,
            weight: 2
          })
        })
      }
    }).addTo(map)

    map.fitBounds(geoJsonLayer.getBounds(), {
      padding: [50, 50]
    })

    loading.value = false
  } catch (err) {
    console.error('Erreur lors de l\'initialisation de la carte:', err)
    error.value = 'Impossible de charger la carte du royaume'
    loading.value = false
  }
}

watch(() => props.geojson, () => {
  if (map && geoJsonLayer) {
    map.removeLayer(geoJsonLayer)
    initMap()
  }
})

onMounted(() => {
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
.kingdom-map {
  background: var(--color-dark);
  border-top: var(--border-width-thin) solid var(--border-color);
}

.map-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.map-title {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 600;
  color: var(--color-light);
  letter-spacing: var(--letter-spacing-tight);
}

.title-underline {
  width: 120px;
  height: 2px;
  background: var(--color-gold);
  margin: var(--spacing-md) auto 0;
  border-radius: 2px;
}

.map-container {
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  border: var(--border-width-thin) solid var(--border-color);
  box-shadow: var(--shadow-lg);
  background: rgba(14, 14, 14, 0.6);
  backdrop-filter: blur(10px);
}

.map {
  width: 100%;
  height: 600px;
  z-index: 1;
}

.map-loader,
.map-error {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(14, 14, 14, 0.9);
  backdrop-filter: blur(10px);
  z-index: 2;
}

.loader-spinner {
  width: 50px;
  height: 50px;
  border: 2px solid rgba(201, 162, 77, 0.2);
  border-top-color: var(--color-gold);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: var(--spacing-md);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.map-loader p {
  font-family: var(--font-body);
  color: rgba(245, 244, 239, 0.7);
  font-size: var(--font-size-base);
}

.map-error p {
  font-family: var(--font-body);
  color: var(--color-gold);
  font-size: var(--font-size-base);
}

.map-legend {
  position: absolute;
  bottom: var(--spacing-lg);
  right: var(--spacing-lg);
  background: rgba(14, 14, 14, 0.9);
  backdrop-filter: blur(10px);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-md);
  border: var(--border-width-thin) solid var(--border-color);
  box-shadow: var(--shadow-md);
  z-index: 1000;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}

.legend-item:last-child {
  margin-bottom: 0;
}

.legend-color {
  width: 24px;
  height: 24px;
  border-radius: var(--border-radius-sm);
  border: var(--border-width-thin) solid var(--color-gold);
  flex-shrink: 0;
}

.legend-label {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: rgba(245, 244, 239, 0.8);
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

:deep(.leaflet-container) {
  font-family: var(--font-body);
}

/* Responsive */
@media (max-width: 768px) {
  .map {
    height: 400px;
  }

  .map-legend {
    bottom: var(--spacing-sm);
    right: var(--spacing-sm);
    padding: var(--spacing-sm);
  }

  .legend-color {
    width: 20px;
    height: 20px;
  }

  .legend-label {
    font-size: var(--font-size-xs);
  }
}
</style>
