import api from './api'

export const getHealth = async () => {
  return api.get('/health')
}