import { fetchWithAuth } from '@/helpers/fetchWithAuth'

interface Pagination {
  page: number
  size: number
  sort: '' | 'date,asc' | 'date,desc'
}

async function getBugdets(
  { page, size, sort }: Pagination = { page: 0, size: 10, sort: 'date,desc' },
) {
  const API_ROUTE_URL =
    '/api/budget?page=' + page + '&size=' + size + '&sort=' + sort

  const response = await fetchWithAuth(API_ROUTE_URL)

  if (!response.ok) {
    throw new Error(`Erro na rede: ${response.statusText}`)
  }

  return await response.json()
}

export { getBugdets }
