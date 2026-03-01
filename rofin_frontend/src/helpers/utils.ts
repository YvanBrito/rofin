export function formatDate(isoDate: string): string {
  const date = new Date(isoDate)

  const dia = String(date.getDate()).padStart(2, '0')
  const mes = String(date.getMonth() + 1).padStart(2, '0')
  const ano = date.getFullYear()

  const formatoBrasileiro = `${dia}/${mes}/${ano}`
  return formatoBrasileiro
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}
