'use client'

import { Line } from 'react-chartjs-2'

interface LineChartProps {
  title: string
  className?: string
}

export function LineChart({ title, className }: LineChartProps) {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: title,
      },
    },
  }

  const labels = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
  ]

  const data = {
    labels,
    datasets: [
      {
        label: 'Despesas',
        data: labels.map(() => Math.floor(Math.random() * 2001) - 1000),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
      {
        label: 'Receitas',
        data: labels.map(() => Math.floor(Math.random() * 2001) - 1000),
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
    ],
  }

  return (
    <div
      className={
        (className ?? '') +
        ' flex justify-center w-full bg-white p-4 rounded-lg shadow-md'
      }
    >
      <Line options={options} data={data} />
    </div>
  )
}
