import { SubcategoryResponse } from './subcategory'
import { Subcategory } from './subcategory'

export interface Category {
  label: string
  value: string
  type: string
  id: number
  subcategories: Array<Subcategory>
}

export interface CategoryRequest {
  name: string
  type: string
}

export interface CategoryResponse {
  id: number
  name: string
  type: string
  subcategories: Array<SubcategoryResponse>
}
