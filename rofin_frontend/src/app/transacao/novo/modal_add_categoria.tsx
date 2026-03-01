'use client'

import Button from '@/components/design_system/button'
import Input from '@/components/design_system/input'
import RadioInput from '@/components/design_system/radio_input'
import Select from '@/components/design_system/select'
import { showToast } from '@/helpers/toast'
import { postCategory, postSubcategory } from '@/services'
import { Category } from '@/types'
import { useState } from 'react'

interface ModalAddCategoriaProps {
  options: Array<Category>
}

export default function ModalAddCategoria({ options }: ModalAddCategoriaProps) {
  const categories = [
    ...options,
    {
      id: -1,
      label: 'Nova categoria...',
      subcategories: [],
      type: '',
      value: '-1',
    },
  ]
  const [choosenCategory, setChoosenCategory] = useState<string>(
    categories[0].value,
  )
  const [newCategory, setNewCategory] = useState<string>('')
  const [newSubcategory, setNewSubcategory] = useState<string>('')
  const [type, setType] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (choosenCategory === '-1')
        await postCategory({ name: newCategory, type }).then((id) =>
          postSubcategory({ name: newSubcategory, categoryId: id }),
        )
      else
        await postSubcategory({
          name: newSubcategory,
          categoryId: parseInt(choosenCategory),
        })

      showToast('success', <p>Categoria salva!!</p>)
    } catch (err: unknown) {
      showToast('error', <p>{(err as Error).message}</p>)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex">
        <RadioInput
          id="receitaid"
          name="categoryType"
          label="Receita"
          value="RECEITA"
          onChange={(e) => setType(e.target.value)}
        />
        <RadioInput
          id="despesaid"
          name="categoryType"
          label="Despesa"
          value="DESPESA"
          onChange={(e) => setType(e.target.value)}
        />
      </div>
      <Select
        value={choosenCategory}
        label="Categoria"
        onChange={(e) => setChoosenCategory(e.target.value)}
        name="category"
        options={categories}
      />
      {choosenCategory === '-1' ? (
        <Input
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          label="Nova Categoria"
          name="newCategory"
        />
      ) : (
        ''
      )}
      <Input
        value={newSubcategory}
        onChange={(e) => setNewSubcategory(e.target.value)}
        label="Nova Subcategoria"
        name="newSubcategory"
      />
      <div className="mt-4 mx-auto">
        <Button type="submit" loading={loading}>
          Adicionar {choosenCategory === '-1' ? 'categoria e ' : ''}
          subcategoria
        </Button>
      </div>
    </form>
  )
}
