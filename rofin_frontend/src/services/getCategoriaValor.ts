import { fetchWithAuth } from '@/helpers/fetchWithAuth'
import { TransactionType } from '@/types'

async function getCategoriaValor(tipo: TransactionType) {
  const API_ROUTE_URL = `/api/dashboard/categoria-valor?tipo=${tipo}`
  const response = await fetchWithAuth(API_ROUTE_URL)
  return await response.json()
}

export { getCategoriaValor }
