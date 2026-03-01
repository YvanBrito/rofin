import { fetchWithAuth } from '@/helpers/fetchWithAuth'

async function getCategories() {
  const API_ROUTE_URL = '/api/categoria'
  const response = await fetchWithAuth(API_ROUTE_URL)

  if (!response.ok) {
    throw new Error(`Erro na rede: ${response.statusText}`)
  }

  return await response.json()
}

export { getCategories }
