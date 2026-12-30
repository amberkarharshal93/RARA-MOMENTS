import supplierProductData from './corporate-supplier-products.json'

export type SupplierCorporateProduct = {
  id: string
  name: string
  subcategory: string
  productType: string
  imagePath: string
  additionalImagePaths: string[]
  description: string
  collectionTags: string[]
  searchTags: string[]
  sourceUrl: string
  previousSubcategory?: string
  reviewStatus?: 'ready' | 'needs-review'
  customisationNote?: string
}

// Product records are kept as readable JSON so the catalogue is straightforward to maintain.
export const supplierCorporateProducts = supplierProductData as SupplierCorporateProduct[]
