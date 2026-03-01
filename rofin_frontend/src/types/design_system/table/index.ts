export interface TableColumn {
  label: string
  attribute: string
}

export interface TableRow {
  id: string | number
  [key: string]: string | number | React.ReactNode
}

export interface TableProps {
  columns: Array<TableColumn>
  itens: Array<TableRow>
  loading?: boolean
}
