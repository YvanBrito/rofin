import { formatTextForUrl } from '@/helpers/from-text-to-url'
import { Subcategory, SubcategoryRequest, SubcategoryResponse } from '@/types'

const subcategoryToResquest = ({
  label,
  id,
}: Subcategory): SubcategoryRequest => ({
  name: label,
  categoryId: id,
})

const subcategoryFromResponse = ({
  id,
  name,
}: SubcategoryResponse): Subcategory => ({
  id,
  label: name,
  value: `${id}`,
})

export { subcategoryToResquest, subcategoryFromResponse }
