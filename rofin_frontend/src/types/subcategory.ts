export interface Subcategory {
  label: string
  value: string
  id: number
}

export interface SubcategoryRequest {
  name: string
  categoryId: number
}

export interface SubcategoryResponse {
  id: number
  name: string
}
