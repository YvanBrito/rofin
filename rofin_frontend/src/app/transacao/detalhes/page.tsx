'use client'
import { BudgetTable } from '@/components/budgetTable'

export default function DetailsBudgetPage() {
  return (
    <div className="m-4 lg:m-12">
      <h1>Detalhes do seu orçamento</h1>
      <BudgetTable />
    </div>
  )
}
