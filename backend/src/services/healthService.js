import api from './api.js'

/**
 * Obtiene el estado de salud de la API
 * @returns {Promise<object>} Estado de la API
 */
export const getHealth = async () => {
  return await api.get('/health')
}
