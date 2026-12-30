import { supplierCorporateProducts } from './corporate-supplier-products'
import aakashBagsCatalogue from './aakash-bags-accessories.json'
import { babyKidsReturnGiftCatalogue } from './baby-kids-return-gifts'

export type BudgetBand = 'under100' | '100-250' | '250-500' | '500-1000' | '1000-2500' | '2500plus'

export type Product = {
  id: string
  name: string
  category: string
  subcategory: string
  description: string
  image: string
  occasions: string[]
  budgetBand: BudgetBand | null
  minimumOrder: number | null
  inventoryStatus: 'not-provided'
  active: boolean
  quotationEligible: boolean
  collectionIds?: string[]
  additionalImages?: string[]
  productType?: string
  giftingType?: 'personal' | 'corporate' | 'both'
  collectionTags?: string[]
  searchTags?: string[]
  customisationStatus?: 'available' | 'not-confirmed' | 'not-available'
  customisationNote?: string
  supplierProductId?: string
  supplierUrl?: string
  supplierImageSources?: string[]
  verifiedSpecifications?: { label: string; value: string }[]
  sourceReference?: string
  imageQualityStatus?: 'reviewed' | 'low-resolution-review' | 'unusable'
  imageRightsStatus?: 'verified' | 'unverified'
  reviewStatus?: 'ready' | 'needs-review' | 'draft'
}

// These are the only customer-facing catalogue collections. Supplier-specific
// filters live inside each collection page rather than becoming extra categories.
export const collectionDefinitions = [
  { id: 'corporate-gifts', label: 'Corporate Gifts', subcategories: ['Diary', 'Pen', 'Flask & Mug', 'Key & Card Holder', 'New Joining Kit', 'Executive Hampers'] },
  { id: 'bags-accessories', label: 'Bags & Accessories', subcategories: ['Potli Bags', 'Ethnic Handbags', 'Wedding & Festive Pouches', 'Coin & Money Pouches', 'Wallets', 'Tote & Jute Bags', 'Cosmetic Bags', 'Jewellery Organizers', 'Gift Bags & Packaging', 'Other Relevant Accessories'] },
  { id: 'baby-kids', label: 'Baby & Kids', subcategories: ['Art & Craft Kits', 'Stationery and Art Sets', 'Lunch Boxes', 'Toys', 'Kids Accessories', 'Kids Drinkware', 'Kids Birthday Return Gifts'] },
  { id: 'return-gifts', label: 'Return Gifts', subcategories: ['Baby Shower Return Gifts', 'Kids Birthday Return Gifts', 'Pooja & Religious Gifts', 'Haldi & Mehndi Gifts', 'Wedding Return Gifts', 'Potlis and Pouches', 'Festive Return Gifts', 'Traditional Indian Gifts', 'Decorative Gift Items'] },
] as const

export const categories = collectionDefinitions.map((collection) => collection.label)

export const occasions = [
  'Wedding', 'Birthday', 'Housewarming', 'Anniversary', 'Engagement', 'Haldi',
  'Mehendi', 'Seemantham', 'Naming Ceremony', 'Festival', 'Corporate',
  'Baby Shower', 'Gratitude', 'Other',
]

export const quantityOptions = ['Just one', '2–10', '11–49', '50–99', '100+']

export const corporateCollections = [
  { id: 'diary', title: 'Diary', description: 'Supplier-listed diaries, notebooks and planners for everyday corporate gifting.' },
  { id: 'pen', title: 'Pen', description: 'Supplier-listed pens and writing gifts from Gifts & Beyond.' },
  { id: 'flask-mug', title: 'Flask & Mug', description: 'Supplier-listed flasks, bottles, mugs and travel drinkware.' },
  { id: 'key-card-holder', title: 'Key & Card Holder', description: 'Supplier-listed keychains and card holders for corporate gifting.' },
  { id: 'new-joining-kit', title: 'New Joining Kit', description: 'Share a welcome-kit brief and ask RARA Moments to discuss suitable items, branding and packaging.' },
  { id: 'executive-hampers', title: 'Executive Hampers', description: 'Supplier-listed executive gift sets and hampers, quoted on request.' },
]

// Relative paths keep product images working from the GitHub Pages subpath.
export const imageUrl = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const budgetOptions: { id: BudgetBand; label: string; ceiling: number }[] = [
  { id: 'under100', label: 'Under ₹100', ceiling: 100 },
  { id: '100-250', label: '₹100–250', ceiling: 250 },
  { id: '250-500', label: '₹250–500', ceiling: 500 },
  { id: '500-1000', label: '₹500–1,000', ceiling: 1000 },
  { id: '1000-2500', label: '₹1,000–2,500', ceiling: 2500 },
  { id: '2500plus', label: '₹2,500+', ceiling: 5000 },
]

const corporateProducts: Product[] = supplierCorporateProducts.map((product) => ({
  id: product.id,
  supplierProductId: product.id.replace(/^gb-/, ''),
  supplierUrl: product.sourceUrl,
  name: product.name,
  category: 'Corporate Gifts',
  subcategory: product.subcategory,
  description: product.description,
  image: imageUrl(product.imagePath),
  additionalImages: product.additionalImagePaths.map(imageUrl),
  occasions: ['Corporate'],
  budgetBand: null,
  minimumOrder: null,
  inventoryStatus: 'not-provided',
  active: true,
  quotationEligible: true,
  collectionIds: ['corporate-gifts'],
  productType: product.productType,
  giftingType: 'corporate',
  collectionTags: product.collectionTags,
  searchTags: product.searchTags,
  customisationStatus: 'not-confirmed',
  customisationNote: product.customisationNote,
  sourceReference: 'Gifts & Beyond supplier catalogue',
  imageQualityStatus: 'reviewed',
  imageRightsStatus: 'verified',
  reviewStatus: product.reviewStatus ?? 'ready',
}))

const aakashBagProducts: Product[] = aakashBagsCatalogue.map((product) => ({
  id: product.id,
  supplierProductId: product.supplierProductId,
  supplierUrl: product.supplierUrl,
  name: product.name,
  category: product.category,
  subcategory: product.subcategory,
  description: product.description,
  image: imageUrl(product.image),
  additionalImages: product.additionalImages.map(imageUrl),
  verifiedSpecifications: product.verifiedSpecifications,
  occasions: [],
  budgetBand: null,
  minimumOrder: null,
  inventoryStatus: 'not-provided',
  active: true,
  quotationEligible: true,
  collectionIds: product.collectionIds,
  searchTags: [product.subcategory, product.name],
  customisationStatus: 'not-confirmed',
  sourceReference: product.sourceReference,
  imageQualityStatus: 'reviewed',
  imageRightsStatus: 'verified',
  reviewStatus: 'ready',
}))

const babyKidsReturnGiftProducts: Product[] = babyKidsReturnGiftCatalogue.map((product) => ({
  id: product.id,
  name: product.name,
  category: product.category,
  subcategory: product.subcategory,
  description: product.description,
  image: imageUrl(product.imagePath),
  additionalImages: product.additionalImagePaths.map(imageUrl),
  supplierImageSources: product.supplierImageSources,
  supplierProductId: product.supplierProductId,
  supplierUrl: product.supplierUrl,
  sourceReference: product.sourceReference,
  verifiedSpecifications: product.verifiedSpecifications,
  occasions: product.occasions,
  budgetBand: null,
  minimumOrder: null,
  inventoryStatus: 'not-provided',
  active: true,
  quotationEligible: true,
  collectionIds: product.collectionIds,
  productType: product.subcategory,
  giftingType: product.giftingType,
  searchTags: product.searchTags,
  customisationStatus: 'not-confirmed',
  imageQualityStatus: 'reviewed',
  imageRightsStatus: 'verified',
  reviewStatus: 'ready',
}))

// Each record maps to a supplier catalogue entry and a checked local image path.
export const products: Product[] = [...corporateProducts, ...aakashBagProducts, ...babyKidsReturnGiftProducts]
  .filter((product) => product.active && product.quotationEligible)

export const categoryImage = (category: string) => {
  const collection = collectionDefinitions.find((item) => item.label === category)
  return products.find((product) => Boolean(collection && product.collectionIds?.includes(collection.id)))?.image ?? null
}

export function matchesBudget(product: Product, budget: BudgetBand) {
  // Prices are not public, so products with unknown prices remain enquiry eligible.
  if (!product.budgetBand) return true
  const order = budgetOptions.map((item) => item.id)
  return order.indexOf(product.budgetBand) <= order.indexOf(budget)
}
