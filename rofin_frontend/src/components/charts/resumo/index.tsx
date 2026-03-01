'use client'
import { showToast } from '@/helpers/toast'
import { formatCurrency } from '@/helpers/utils'
import { getResumo } from '@/services'
import { faCircleQuestion } from '@fortawesome/free-regular-svg-icons'
import {
  faArrowDown,
  faArrowUp,
  faMoneyCheckDollar,
  faSpinner,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useState } from 'react'

interface IResumoData {
  carteira: number
  despesas: number
  receitas: number
  credito: number
}

export function ResumoChart() {
  const [loading, setLoading] = useState<boolean>(true)
  const [resumoData, setResumoData] = useState<IResumoData>({
    carteira: 0,
    despesas: 0,
    receitas: 0,
    credito: 0,
  })

  const updateResumoChart = async () => {
    try {
      setLoading(true)
      const { carteira, despesas, receitas, credito } = await getResumo()
      setResumoData({ carteira, despesas, receitas, credito })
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
      await updateResumoChart()
    }

    fetchData()
  }, [])

  return (
    <>
      <div className="bg-blue-100 rounded-2xl p-4 w-full xl:w-[16vw]">
        <div className="flex justify-between items-center">
          <span className="block">Carteira do mês</span>
          <FontAwesomeIcon
            className="text-blue-500"
            icon={faMoneyCheckDollar}
          />
        </div>
        <span className="text-3xl font-bold">
          {loading ? (
            <FontAwesomeIcon icon={faSpinner} spin className="text-2xl" />
          ) : (
            formatCurrency(resumoData.carteira)
          )}
        </span>
      </div>
      <div className="bg-red-100 rounded-2xl p-4 w-full xl:w-[16vw]">
        <div className="flex justify-between items-center">
          <span className="block">Despesas no mês</span>
          <FontAwesomeIcon className="text-red-500" icon={faArrowDown} />
        </div>
        <span className="text-3xl font-bold">
          {loading ? (
            <FontAwesomeIcon icon={faSpinner} spin className="text-2xl" />
          ) : (
            formatCurrency(resumoData.despesas)
          )}
        </span>
      </div>
      <div className="bg-green-100 rounded-2xl p-4 w-full xl:w-[16vw]">
        <div className="flex justify-between items-center">
          <span className="block">Receitas no mês</span>
          <FontAwesomeIcon className="text-green-500" icon={faArrowUp} />
        </div>
        <span className="text-3xl font-bold">
          {loading ? (
            <FontAwesomeIcon icon={faSpinner} spin className="text-2xl" />
          ) : (
            formatCurrency(resumoData.receitas)
          )}
        </span>
      </div>
      <div className="bg-red-100 rounded-2xl p-4 w-full xl:w-[16vw]">
        <div className="flex justify-between items-center">
          <div>
            <span>Cartão de crédito</span>
            <div className="relative group inline ml-2">
              <FontAwesomeIcon icon={faCircleQuestion} />
              <div
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2
                hidden group-hover:block
                bg-gray-800 text-white text-sm rounded px-3 py-2
                whitespace-break-spaces z-10 w-3xs"
              >
                Compras efetuadas no crédito <strong>não</strong> são
                contabilizadas no mês atual, somente no mês seguinte da compra
                efetuada
              </div>
            </div>
          </div>
          <FontAwesomeIcon className="text-red-500" icon={faArrowDown} />
        </div>
        <span className="text-3xl font-bold">
          {loading ? (
            <FontAwesomeIcon icon={faSpinner} spin className="text-2xl" />
          ) : (
            formatCurrency(resumoData.credito)
          )}
        </span>
      </div>
    </>
  )
}
