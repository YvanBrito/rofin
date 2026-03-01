import { fetchWithAuth } from '@/helpers/fetchWithAuth'

async function getResumo() {
  const API_ROUTE_URL = `/api/dashboard/resumo`
  const response = await fetchWithAuth(API_ROUTE_URL)
  return await response.json()
}

export { getResumo }
