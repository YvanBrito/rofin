'use client'
import Button from '@/components/design_system/button'
import CurrencyInput from '@/components/design_system/currency_input'
import Input from '@/components/design_system/input'
import Modal from '@/components/design_system/modal'
import Select from '@/components/design_system/select'
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FormEvent, useEffect, useState } from 'react'
import ModalAddCategoria from './modal_add_categoria'
import { showToast } from '@/helpers/toast'
import {
  Category,
  CategoryResponse,
  Subcategory,
  PaymentMode,
  PaymentModeResponse,
} from '@/types'
import { categoryFromResponse, paymentModeFromResponse } from '@/mappers'
import { getPaymentModes, postBudget } from '@/services'
import { getCategories } from '@/services/getCategories'

export default function NewBudgetPage() {
  const [comment, setComment] = useState<string>('')
  const [value, setValue] = useState<number>(0)
  const [type, setType] = useState<string>('DESPESA')
  const [paymentMode, setPaymentMode] = useState<string>('')
  const [date, setDate] = useState<string>(new Date().toISOString())
  const [category, setCategory] = useState<string>('')
  const [subcategory, setSubcategory] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [showModal, setShowModal] = useState<boolean>(false)
  const [categories, setCategories] = useState<Array<Category>>([])
  const [subcategories, setSubcategories] = useState<Array<Subcategory>>([])
  const [paymentModes, setPaymentModes] = useState<Array<PaymentMode>>([])

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    setLoading(true)
    const request = {
      value,
      type,
      date,
      paymentMode_id: +paymentMode,
      category_id: +category,
      subcategory_id: +subcategory,
      comment,
    }
    try {
      await postBudget(request)
      showToast('success', <p>Transação salva!</p>)
    } catch (e: unknown) {
      showToast('error', <p>{(e as Error).message}</p>)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const responseCategories = await getCategories()
        setCategories(() => {
          const newValue: Array<Category> = responseCategories.map(
            (j: CategoryResponse) => categoryFromResponse(j),
          )
          setSubcategories(newValue[0]?.subcategories || [])
          setCategory(newValue[0]?.value || '')
          setSubcategory(newValue[0]?.subcategories[0]?.value || '')
          return newValue
        })

        const responsePaymentModes = await getPaymentModes()
        setPaymentModes(() => {
          const newValue: Array<PaymentMode> = responsePaymentModes.map(
            (j: PaymentModeResponse) => paymentModeFromResponse(j),
          )
          setPaymentMode(newValue[0]?.value || '')
          return newValue
        })
      } catch (err: unknown) {
        showToast('error', <p>{(err as Error).message}</p>)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <Modal showModal={showModal} onClose={() => setShowModal(false)}>
        <ModalAddCategoria options={categories} />
      </Modal>
      <div className="w-full">
        <h1 className="mx-auto">Adicionar nova transação</h1>
        <form
          onSubmit={handleSubmit}
          className="w-[90vw] sm:w-[40vw] mx-auto flex flex-col gap-4 justify-center items-center"
        >
          <CurrencyInput
            name="value"
            label="Valor"
            value={value}
            onChange={(e) => setValue(e)}
          />
          <Select
            value={paymentMode}
            label="Forma de Pagamento"
            onChange={(e) => setPaymentMode(e.target.value)}
            name="type"
            options={paymentModes}
          />
          <div className="w-full flex gap-7">
            <Select
              value={type}
              label="Tipo"
              onChange={(e) => setType(e.target.value)}
              name="type"
              options={[
                { label: 'Despesa', value: 'DESPESA' },
                { label: 'Receita', value: 'RECEITA' },
              ]}
            />
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(new Date(e.target.value).toISOString())}
              label="Data"
              name="date"
            />
          </div>
          <div className="w-full flex gap-7">
            <Select
              value={category}
              label="Categoria"
              onChange={(e) => {
                setCategory((_oldValue?: string) => {
                  const subcs: Array<Subcategory> = categories.filter(
                    ({ value }) => value === e.target.value,
                  )[0].subcategories
                  setSubcategories(subcs)
                  return e.target.value
                })
              }}
              name="category"
              options={categories}
            />
            <Select
              value={subcategory}
              label="Subcategoria"
              onChange={(e) => {
                setSubcategory(e.target.value)
              }}
              name="subcategory"
              options={subcategories}
            />
          </div>
          <Button variant="link" onClick={() => setShowModal(true)}>
            <FontAwesomeIcon icon={faCirclePlus} /> Adicionar nova
            categoria/subcategoria
          </Button>
          <Input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            label="Comentário"
            name="email"
          />
          <Button type="submit" loading={loading}>
            Adicionar orçamento
          </Button>
        </form>
      </div>
    </>
  )
}
