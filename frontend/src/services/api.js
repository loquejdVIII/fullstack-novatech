const BASE_URL = import.meta.env.VITE_API_URL || '/api'

const defaultHeaders = {
  'Content-Type': 'application/json',
}

console.log('[api] BASE_URL configurada:', BASE_URL)

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Error en la API')
  }
  return response.json()
}

const get = async (endpoint) => {
  const url = `${BASE_URL}${endpoint}`
  console.log('[api.get] Llamando a:', url)
  const response = await fetch(url, {
    method: 'GET',
    headers: defaultHeaders,
  })
  return handleResponse(response)
}

const post = async (endpoint, data) => {
  const url = `${BASE_URL}${endpoint}`
  console.log('[api.post] Llamando a:', url)
  const response = await fetch(url, {
    method: 'POST',
    headers: defaultHeaders,
    body: JSON.stringify(data),
  })
  return handleResponse(response)
}

const put = async (endpoint, data) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'PUT',
    headers: defaultHeaders,
    body: JSON.stringify(data),
  })
  return handleResponse(response)
}

const remove = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'DELETE',
    headers: defaultHeaders,
  })
  return handleResponse(response)
}

export default {
  get,
  post,
  put,
  delete: remove,
}
