import { fetchWithAuth } from '@/helpers/fetchWithAuth'

async function getPaymentModes() {
  const API_ROUTE_URL = '/api/payment-modes'
  const response = await fetchWithAuth(API_ROUTE_URL)

  if (!response.ok) {
    throw new Error(`Erro na rede: ${response.statusText}`)
  }

  return await response.json()
}

export { getPaymentModes }
