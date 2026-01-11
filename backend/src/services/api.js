// BASE_URL de la API
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'

// Configuración base para fetch
const defaultHeaders = {
  'Content-Type': 'application/json',
}

/**
 * Realiza una petición GET
 * @param {string} endpoint - Ruta del endpoint
 * @returns {Promise}
 */
const get = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'GET',
    headers: defaultHeaders,
  })
  return response.json()
}

/**
 * Realiza una petición POST
 * @param {string} endpoint - Ruta del endpoint
 * @param {object} data - Datos a enviar
 * @returns {Promise}
 */
const post = async (endpoint, data) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: defaultHeaders,
    body: JSON.stringify(data),
  })
  return response.json()
}

/**
 * Realiza una petición PUT
 * @param {string} endpoint - Ruta del endpoint
 * @param {object} data - Datos a actualizar
 * @returns {Promise}
 */
const put = async (endpoint, data) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'PUT',
    headers: defaultHeaders,
    body: JSON.stringify(data),
  })
  return response.json()
}

/**
 * Realiza una petición DELETE
 * @param {string} endpoint - Ruta del endpoint
 * @returns {Promise}
 */
const deleteRequest = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'DELETE',
    headers: defaultHeaders,
  })
  return response.json()
}

// Exportar instancia base de API
const api = {
  get,
  post,
  put,
  delete: deleteRequest,
}

export default api
