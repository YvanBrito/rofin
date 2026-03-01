import { showToast } from '@/helpers/toast'
import { formatCurrency, formatDate } from '@/helpers/utils'
import { getBugdets } from '@/services'
import { TableRow } from '@/types/design_system/table'
import { useState, useEffect } from 'react'
import { Pagination } from '../design_system/pagination'
import Table from '../design_system/table'

export function BudgetTable() {
  const [loading, setLoading] = useState<boolean>(true)
  const [itensTable, setItensTable] = useState<Array<TableRow>>([])
  const [totalItems, setTotalItems] = useState<number>(0)
  const [totalPages, setTotalPages] = useState<number>(0)
  const [page, setPage] = useState<number>(0)
  const [hasNext, setHasNext] = useState<boolean>(false)
  const [hasPrevious, setHasPrevious] = useState<boolean>(false)

  const columns: Array<{ label: string; attribute: string }> = [
    { label: 'Valor', attribute: 'value' },
    { label: 'Tipo', attribute: 'type' },
    { label: 'Categoria', attribute: 'category' },
    { label: 'Subcategoria', attribute: 'subcategory' },
    { label: 'Data', attribute: 'date' },
    { label: 'Comentário', attribute: 'comment' },
    { label: 'Forma de Pagamento', attribute: 'paymentMode' },
  ]

  const updateTable = async (
    page: number = 0,
    size: number = 10,
    sort: '' | 'date,asc' | 'date,desc' = 'date,desc',
  ) => {
    try {
      setLoading(true)
      const response = await getBugdets({ page, size, sort })
      setTotalItems(response.totalElements)
      setHasNext(response.hasNext)
      setHasPrevious(response.hasPrevious)
      setPage(response.pageNumber)
      setTotalPages(response.totalPages)
      setItensTable(
        response.content.map(
          (item: {
            id: number
            value: number
            category: { name: string }
            subcategory: { name: string }
            date: string
            comment: string
            paymentMode: { name: string }
            type: string
          }) => ({
            id: item.id,
            value: (
              <span
                className={
                  (item.type === 'DESPESA'
                    ? 'text-red-500'
                    : 'text-green-500') + ' font-bold'
                }
              >
                {item.type === 'DESPESA' ? '-' : '+'}
                {formatCurrency(item.value)}
              </span>
            ),
            type: (
              <span
                className={
                  (item.type === 'DESPESA'
                    ? 'text-red-500 border-red-500 bg-red-50'
                    : 'text-green-500 border-green-500 bg-green-50') +
                  ' border rounded-full px-3 py-1 text-sm'
                }
              >
                {item.type}
              </span>
            ),
            category: item.category.name,
            subcategory: item.subcategory.name,
            date: formatDate(item.date),
            comment: item.comment,
            paymentMode: item.paymentMode.name,
          }),
        ),
      )
    } catch (err: unknown) {
      showToast('error', <p>{(err as Error).message}</p>, {
        toastId: (err as Error).message,
      })
    } finally {
      setLoading(false)
    }
  }

  const onPageChange = (page: number, itemsPerPage: number) => {
    updateTable(page, itemsPerPage, 'date,desc')
  }

  useEffect(() => {
    async function fetchData() {
      await updateTable()
    }

    fetchData()
  }, [])

  return (
    <>
      <Table columns={columns} itens={itensTable} loading={loading} />
      <Pagination
        totalItems={totalItems}
        totalPages={totalPages}
        page={page}
        hasNext={hasNext}
        hasPrevious={hasPrevious}
        onPageChange={onPageChange}
        loading={loading}
      />
    </>
  )
}
