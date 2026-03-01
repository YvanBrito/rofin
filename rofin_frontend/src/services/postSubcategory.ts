import { fetchWithAuth } from '@/helpers/fetchWithAuth'

interface PostSubcategoryBody {
  name: string
  categoryId: number
}

async function postSubcategory({
  name,
  categoryId,
}: PostSubcategoryBody): Promise<void> {
  const API_ROUTE_URL = '/api/subcategoria'

  const body = {
    name,
    categoryId,
  }

  const response = await fetchWithAuth(API_ROUTE_URL, {
    body: JSON.stringify(body),
    method: 'POST',
  })
  const teste = await response.json()

  if (!response.ok) {
    throw new Error(teste.error)
  }
}

export { postSubcategory }
