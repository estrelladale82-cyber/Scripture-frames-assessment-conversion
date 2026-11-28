export type Category = "wall-frame" | "desk-frame"

export interface Product {
  id: number
  title: string
  description: string
  price: number
  category: Category
  imageUrl: string
  verseText?: string
  scripture?: string
}

export type NewProduct = Omit<Product, "id">

export interface CategoryOption {
  value: Category
  label: string
}