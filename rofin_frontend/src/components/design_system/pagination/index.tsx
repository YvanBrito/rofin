import { useState } from 'react'
import Select from '../select'
import Button from '../button'

interface PaginationProps {
  page: number
  totalItems: number
  totalPages: number
  hasNext?: boolean
  hasPrevious?: boolean
  first?: boolean
  last?: boolean
  loading?: boolean
  onPageChange?: (page: number, itemsPerPage: number) => void
}

export function Pagination({
  page,
  totalItems,
  totalPages,
  hasNext,
  hasPrevious,
  first,
  last,
  loading,
  onPageChange,
}: PaginationProps) {
  const [itensPerPage, setItensPerPage] = useState<number>(10)
  return (
    <div className="flex justify-between items-center">
      <div className="flex gap-4 items-center">
        <span className="w-[22%]">Itens por página: </span>
        <Select
          disabled={loading}
          value={`${itensPerPage}`}
          className="w-[60px]"
          onChange={(e) => {
            setItensPerPage(+e.target.value)
            if (onPageChange) onPageChange(page, +e.target.value)
          }}
          name="type"
          options={[5, 10, 15, 20, 50, 100].map((num) => ({
            label: `${num}`,
            value: `${num}`,
          }))}
        />
        <span className="w-[21vw]">
          Mostrando {page * itensPerPage + 1}-
          {Math.min(page * itensPerPage + itensPerPage, totalItems)} de{' '}
          {totalItems} resultados
        </span>
      </div>
      <div className="flex gap-2 h-10">
        {!first && hasPrevious && (
          <Button
            variant="primary"
            disabled={loading}
            onClick={() => {
              if (onPageChange) onPageChange(0, itensPerPage)
            }}
          >
            &lt;&lt;
          </Button>
        )}
        {hasPrevious && (
          <Button
            variant="primary"
            disabled={loading}
            onClick={() => {
              if (onPageChange) onPageChange(page - 1, itensPerPage)
            }}
          >
            {page}
          </Button>
        )}
        <Button variant="primary" disabled={true}>
          {page + 1}
        </Button>
        {hasNext && (
          <Button
            variant="primary"
            disabled={loading}
            onClick={() => {
              if (onPageChange) onPageChange(page + 1, itensPerPage)
            }}
          >
            {page + 2}
          </Button>
        )}
        {!last && hasNext && (
          <Button
            variant="primary"
            disabled={loading}
            onClick={() => {
              if (onPageChange) onPageChange(totalPages - 1, itensPerPage)
            }}
          >
            &gt;&gt;
          </Button>
        )}
      </div>
    </div>
  )
}
