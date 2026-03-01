import { fetchWithAuth } from '@/helpers/fetchWithAuth'

interface PostCategoryBody {
  name: string
  type: string
}

async function postCategory({ name, type }: PostCategoryBody): Promise<number> {
  const API_ROUTE_URL = '/api/categoria'

  const body = { name, type }

  const response = await fetchWithAuth(API_ROUTE_URL, {
    body: JSON.stringify(body),
    method: 'POST',
  })
  const { id, error } = await response.json()

  if (!response.ok) {
    throw new Error(error)
  }

  return id
}

export { postCategory }
