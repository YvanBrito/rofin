import { formatTextForUrl } from '@/helpers/from-text-to-url'
import { Category, CategoryRequest, CategoryResponse } from '@/types'
import { subcategoryFromResponse } from './subcategories'

const categoryToResquest = ({ label, type }: Category): CategoryRequest => ({
  name: label,
  type,
})

const categoryFromResponse = ({
  id,
  name,
  subcategories,
  type,
}: CategoryResponse): Category => ({
  id,
  type,
  label: name,
  value: `${id}`,
  subcategories: subcategories.map((sub) => subcategoryFromResponse(sub)),
})

export { categoryToResquest, categoryFromResponse }
