// src/composables/useKingdoms.js
import { ref } from 'vue'
import { supabase } from '../lib/supabaseClient'

/**
 * Composable spécifique pour gérer les royaumes
 */
export function useKingdoms() {
  const kingdoms = ref([])
  const currentKingdom = ref(null)
  const loading = ref(false)
  const error = ref(null)

  /**
   * Récupère tous les royaumes
   */
  const getAllKingdoms = async () => {
    loading.value = true
    error.value = null

    try {
      console.log('🔍 Récupération des royaumes...')

      const { data, error: fetchError } = await supabase
        .from('kingdoms')
        .select('*')
        .order('name', { ascending: true })

      if (fetchError) {
        console.error('❌ Erreur Supabase:', fetchError)
        throw fetchError
      }

      console.log('✅ Royaumes récupérés:', data)
      kingdoms.value = data || []

      if (!data || data.length === 0) {
        console.warn('⚠️ Aucun royaume trouvé dans la base de données')
      }

      return data
    } catch (err) {
      error.value = err.message
      console.error('❌ Erreur lors de la récupération des royaumes:', err)
      return []
    } finally {
      loading.value = false
    }
  }

  /**
   * Récupère un royaume par son ID
   * @param {number|string} id - ID du royaume
   */
  const getKingdomById = async (id) => {
    loading.value = true
    error.value = null

    try {
      const { data, error: fetchError } = await supabase
        .from('kingdoms')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError) throw fetchError

      currentKingdom.value = data
      return data
    } catch (err) {
      error.value = err.message
      console.error('Erreur lors de la récupération du royaume:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Récupère les événements d'un royaume
   * @param {number|string} kingdomId - ID du royaume
   */
  const getKingdomEvents = async (kingdomId) => {
    try {
      const { data, error: fetchError } = await supabase
        .from('kingdom_events')
        .select('*')
        .eq('kingdom_id', kingdomId)
        .order('year', { ascending: true })

      if (fetchError) throw fetchError

      return data || []
    } catch (err) {
      console.error('Erreur lors de la récupération des événements:', err)
      return []
    }
  }

  return {
    kingdoms,
    currentKingdom,
    loading,
    error,
    getAllKingdoms,
    getKingdomById,
    getKingdomEvents
  }
}
