<template>
  <div class="kingdom-page">
    <!-- Loader global -->
    <div v-if="loading" class="page-loader">
      <div class="loader-content">
        <div class="loader-spinner"></div>
        <p>Chargement du royaume...</p>
      </div>
    </div>

    <!-- Message d'erreur -->
    <div v-else-if="error" class="page-error">
      <div class="error-content">
        <span class="error-icon">⚠️</span>
        <h2>Erreur</h2>
        <p>{{ error }}</p>
        <button @click="$router.push('/')" class="btn-home">
          Retour à l'accueil
        </button>
      </div>
    </div>

    <!-- Contenu principal -->
    <main v-else-if="kingdom">
      <!-- Header immersif -->
      <KingdomHeader :kingdom="kingdom" />

      <!-- Storytelling -->
      <KingdomStory
        :story="kingdom.story"
        :quote="kingdom.quote"
      />

      <!-- Personnages clés -->
      <KingdomCharacters :characters="characters" />

      <!-- Timeline des événements -->
      <KingdomTimeline :events="events" />

      <!-- Galerie -->
      <KingdomGallery :gallery="gallery" />

      <!-- Héritage culturel -->
      <KingdomHeritage :heritage="heritage" />

      <!-- Carte interactive -->
      <KingdomMap
        v-if="kingdom.geojson"
        :geojson="kingdom.geojson"
        :kingdom-name="kingdom.name"
      />

      <!-- Bouton retour -->
      <section class="back-section section">
        <div class="container">
          <button @click="$router.push('/')" class="btn-back">
            ← Retour aux royaumes
          </button>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useKingdoms } from '../composables/useKingdoms'
import { supabase } from '../lib/supabaseClient'
import KingdomHeader from '../components/kingdom/KingdomHeader.vue'
import KingdomStory from '../components/kingdom/KingdomStory.vue'
import KingdomCharacters from '../components/kingdom/KingdomCharacters.vue'
import KingdomTimeline from '../components/kingdom/KingdomTimeline.vue'
import KingdomGallery from '../components/kingdom/KingdomGallery.vue'
import KingdomHeritage from '../components/kingdom/KingdomHeritage.vue'
import KingdomMap from '../components/kingdom/KingdomMap.vue'

const route = useRoute()
const { currentKingdom: kingdom, loading, error, getKingdomById, getKingdomEvents } = useKingdoms()
const events = ref([])
const characters = ref([])
const gallery = ref([])
const heritage = ref([])

/**
 * Charge les données du royaume
 */
const loadKingdomData = async () => {
  const kingdomId = route.params.id

  console.log('🔍 ID du royaume depuis l\'URL:', kingdomId)

  if (!kingdomId) {
    error.value = 'ID du royaume manquant'
    console.error('❌ Aucun ID trouvé dans les paramètres de route')
    return
  }

  try {
    // Récupère le royaume
    console.log('🔄 Récupération du royaume...')
    await getKingdomById(kingdomId)

    console.log('✅ Royaume récupéré:', kingdom.value)

    if (!kingdom.value) {
      error.value = 'Royaume introuvable'
      console.error('❌ Aucun royaume trouvé avec l\'ID:', kingdomId)
      return
    }

    // Récupère les événements historiques
    console.log('🔄 Récupération des événements...')
    events.value = await getKingdomEvents(kingdomId)
    console.log('✅ Événements récupérés:', events.value)

    // Récupère les personnages
    console.log('🔄 Récupération des personnages...')
    const { data: charactersData } = await supabase
      .from('kingdom_characters')
      .select('*')
      .eq('kingdom_id', kingdomId)
      .order('reign_start', { ascending: true })

    characters.value = charactersData || []
    console.log('✅ Personnages récupérés:', characters.value)

    // Récupère la galerie
    console.log('🔄 Récupération de la galerie...')
    const { data: galleryData } = await supabase
      .from('kingdom_gallery')
      .select('*')
      .eq('kingdom_id', kingdomId)

    gallery.value = galleryData || []
    console.log('✅ Galerie récupérée:', gallery.value)

    // Récupère l'héritage
    console.log('🔄 Récupération de l\'héritage...')
    const { data: heritageData } = await supabase
      .from('kingdom_heritage')
      .select('*')
      .eq('kingdom_id', kingdomId)

    heritage.value = heritageData || []
    console.log('✅ Héritage récupéré:', heritage.value)

  } catch (err) {
    console.error('❌ Erreur lors du chargement du royaume:', err)
    error.value = 'Impossible de charger les données du royaume'
  }
}

onMounted(() => {
  loadKingdomData()
})
</script>

<style scoped>
.kingdom-page {
  min-height: 100vh;
}

/* Loader global */
.page-loader {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    135deg,
    var(--color-dark),
    var(--color-green)
  );
}

.loader-content {
  text-align: center;
  color: white;
}

.loader-spinner {
  width: 60px;
  height: 60px;
  border: 5px solid rgba(203, 161, 53, 0.3);
  border-top-color: var(--color-sand);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto var(--spacing-md);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loader-content p {
  font-size: 1.125rem;
  color: var(--color-sand);
}

/* Erreur */
.page-error {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-dark);
}

.error-content {
  text-align: center;
  color: white;
  max-width: 500px;
  padding: var(--spacing-xl);
}

.error-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-md);
}

.error-content h2 {
  color: var(--color-red);
  margin-bottom: var(--spacing-md);
}

.error-content p {
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: var(--spacing-xl);
}

.btn-home,
.btn-back {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--color-sand);
  color: var(--color-dark);
  font-weight: 600;
  border: none;
  border-radius: var(--border-radius-md);
  cursor: pointer;
  transition: all var(--transition-normal);
  font-size: 1rem;
  text-decoration: none;
}

.btn-home:hover,
.btn-back:hover {
  background: var(--color-sand-light);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

/* Section retour */
.back-section {
  background: var(--color-dark);
  text-align: center;
}

.btn-back {
  background: transparent;
  border: 2px solid var(--color-sand);
  color: var(--color-sand);
}

.btn-back:hover {
  background: var(--color-sand);
  color: var(--color-dark);
}

/* Responsive */
@media (max-width: 768px) {
  .loader-spinner {
    width: 50px;
    height: 50px;
  }

  .error-icon {
    font-size: 3rem;
  }
}
</style>
