'use client'

import { BudgetTable } from '@/components/budgetTable'
import { LineChart } from '@/components/charts/line'
import { PieChart } from '@/components/charts/pie'
import { ResumoChart } from '@/components/charts/resumo'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="w-[80vw] mx-auto my-8 place-items-center xl:place-items-stretch grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <ResumoChart />
      <LineChart
        title="Despesas e Receitas no ano"
        className="min-h-96 sm:col-span-2"
      />
      <PieChart
        tipoTransacao="RECEITA"
        title="Maiores receitas por categoria"
      />
      <PieChart
        tipoTransacao="DESPESA"
        title="Maiores despesas por categoria"
      />
      <div className="bg-white rounded-lg h-72 w-full shadow-md overflow-hidden relative col-span-1 sm:col-span-2 xl:col-span-4">
        <BudgetTable />
        <div className="bg-linear-to-t from-white to-transparent absolute bottom-0 w-full h-full">
          <Link
            href="transacao/detalhes"
            className="absolute bottom-0 right-1/2 pb-4 text-blue-500 hover:underline"
          >
            Mostrar mais
          </Link>
        </div>
      </div>
    </div>
  )
}
