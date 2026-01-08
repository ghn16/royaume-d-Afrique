// src/composables/useSupabase.js
import { ref } from 'vue'
import { supabase } from '../lib/supabaseClient'

/**
 * Composable générique pour interagir avec Supabase
 */
export function useSupabase() {
  const loading = ref(false)
  const error = ref(null)

  /**
   * Récupère des données d'une table
   * @param {string} table - Nom de la table
   * @param {object} options - Options de requête (select, filter, etc.)
   */
  const fetchData = async (table, options = {}) => {
    loading.value = true
    error.value = null

    try {
      let query = supabase.from(table).select(options.select || '*')

      // Applique les filtres si présents
      if (options.filter) {
        Object.entries(options.filter).forEach(([key, value]) => {
          query = query.eq(key, value)
        })
      }

      // Applique l'ordre si présent
      if (options.order) {
        query = query.order(options.order.column, { ascending: options.order.ascending })
      }

      const { data, error: fetchError } = await query

      if (fetchError) throw fetchError

      return data
    } catch (err) {
      error.value = err.message
      console.error('Erreur Supabase:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    fetchData
  }
}
