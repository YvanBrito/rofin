import { fetchWithAuth } from '@/helpers/fetchWithAuth'

interface ResquestPostBudget {
  value: number
  type: string
  date: string
  paymentMode_id: number
  category_id: number
  subcategory_id: number
  comment: string
}

async function postBudget(request: ResquestPostBudget) {
  const response = await fetchWithAuth('/api/budget', {
    method: 'POST',
    body: JSON.stringify(request),
  })
  if (!response.ok) {
    throw new Error('Erro ao salvar transação')
  }
}

export { postBudget }
