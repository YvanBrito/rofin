'use client'

import { getCategoriaValor } from '@/services'
import { showToast } from '@/helpers/toast'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useState } from 'react'
import { Pie } from 'react-chartjs-2'
import { TransactionType } from '@/types'

interface PieChartProps {
  title: string
  tipoTransacao: TransactionType
  className?: string
}

interface ChartData {
  labels: string[]
  datasets: Array<{
    label: string
    data: number[]
    backgroundColor: string[]
    borderColor: string[]
    borderWidth: number
  }>
}

export function PieChart({ title, tipoTransacao, className }: PieChartProps) {
  const [loading, setLoading] = useState<boolean>(true)
  const [chartData, setChartData] = useState<ChartData>({
    labels: [],
    datasets: [],
  })

  const updatePieChart = async () => {
    try {
      setLoading(true)
      const response = await getCategoriaValor(tipoTransacao)
      setChartData({
        labels: response.labels,
        datasets: [
          {
            label: 'R$',
            data: response.data,
            backgroundColor: [
              'rgba(255, 99, 132, 0.2)',
              'rgba(54, 162, 235, 0.2)',
              'rgba(255, 206, 86, 0.2)',
              'rgba(75, 192, 192, 0.2)',
              'rgba(153, 102, 255, 0.2)',
              'rgba(255, 159, 64, 0.2)',
            ],
            borderColor: [
              'rgba(255, 99, 132, 1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(153, 102, 255, 1)',
              'rgba(255, 159, 64, 1)',
            ],
            borderWidth: 1,
          },
        ],
      })
    } catch (error) {
      showToast('error', <p>{(error as Error).message}</p>, {
        toastId: (error as Error).message,
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    async function fetchData() {
      await updatePieChart()
    }

    fetchData()
  }, [])

  return (
    <div
      className={
        (className ?? '') +
        'bg-white p-4 rounded-lg shadow-md relative flex flex-col justify-center items-center max-w-xs'
      }
    >
      <span className="mb-4 font-bold">{title}</span>
      <Pie data={chartData} />
      {loading && (
        <div className="bg-[#ccc6] absolute bottom-0 top-0 left-0 right-0 flex justify-center items-center">
          <FontAwesomeIcon icon={faSpinner} spin className="text-4xl" />
        </div>
      )}
    </div>
  )
}
