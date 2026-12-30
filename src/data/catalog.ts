import { supplierCorporateProducts } from './corporate-supplier-products'
import aakashBagsCatalogue from './aakash-bags-accessories.json'
import bagsPdfCatalogue from './bags-pdf-catalogue-products.json'
import { babyKidsReturnGiftCatalogue } from './baby-kids-return-gifts'
import returnGiftSupplierCatalogue from './return-gifts-supplier-products.json'
import hamperBasketsSupplierCatalogue from './hamper-baskets-supplier-products.json'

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
  { id: 'bags-accessories', label: 'Bags & Accessories', subcategories: ['Potli', 'Pouches', 'Jute Bags', 'Jewellery Organiser'] },
  { id: 'baby-kids', label: 'Kids', subcategories: ['Art & Craft Kits', 'Stationery and Art Sets', 'Lunch Boxes', 'Toys', 'Kids Accessories', 'Kids Drinkware', 'Kids Birthday Return Gifts'] },
  { id: 'return-gifts', label: 'Return Gifts', subcategories: ['Baby Shower Return Gifts', 'Kids Birthday Return Gifts', 'Pooja & Religious Gifts', 'Haldi & Mehndi Gifts', 'Wedding Return Gifts', 'Potlis and Pouches', 'Festive Return Gifts', 'Traditional Indian Gifts', 'Decorative Gift Items'] },
  { id: 'hamper-baskets', label: 'Hamper Baskets', subcategories: ['Baskets', 'Korai (Eco-Friendly)'] },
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

// Products extracted from the user-supplied bag, pouch and potli catalogues.
// Source-page and image-quality details live in the separate audit manifest;
// supplier prices and contact details are never included in customer data.
const bagsPdfProducts: Product[] = bagsPdfCatalogue.map((product) => ({
  id: product.id,
  name: product.name,
  category: 'Bags & Accessories',
  subcategory: product.subcategory,
  description: product.description,
  image: imageUrl(product.image),
  additionalImages: product.additionalImages.map(imageUrl),
  verifiedSpecifications: product.verifiedSpecifications,
  occasions: [],
  budgetBand: null,
  minimumOrder: product.minimumOrder,
  inventoryStatus: 'not-provided',
  active: true,
  quotationEligible: true,
  collectionIds: ['bags-accessories'],
  productType: product.subcategory,
  searchTags: product.searchTags,
  customisationStatus: 'not-confirmed',
  imageQualityStatus: product.imageQualityStatus === 'low-resolution-review' ? 'low-resolution-review' : 'reviewed',
  imageRightsStatus: 'verified',
  reviewStatus: product.reviewStatus === 'needs-review' ? 'needs-review' : 'ready',
}))

// These four supplier listings already existed as RARA products. Keep their
// IDs and descriptions while attaching the verified local supplier galleries.
const existingReturnGiftMedia: Record<string, { imagePath: string; additionalImagePaths: string[] }> = {
  'h2h-brass-peacock-dry-fruit-box': {
    imagePath: 'suppliers/house2home/brass-masala-box-with-peacock-color-inlay-8-inch-dry-46cfe9aaf1a8.webp',
    additionalImagePaths: [
      'suppliers/house2home/brass-masala-box-with-peacock-color-inlay-8-inch-dry-429337f045c1.webp',
      'suppliers/house2home/brass-masala-box-with-peacock-color-inlay-8-inch-dry-803ca25abe3f.webp',
    ],
  },
  'h2h-luxe-dry-fruit-gift-box': {
    imagePath: 'suppliers/house2home/luxe-dry-fruit-hamper-bhaji-sweet-box-with-decorativ-c9fccc676a6d.webp',
    additionalImagePaths: [
      'suppliers/house2home/luxe-dry-fruit-hamper-bhaji-sweet-box-with-decorativ-955b6f7b863f.webp',
      'suppliers/house2home/luxe-dry-fruit-hamper-bhaji-sweet-box-with-decorativ-b26acc689bad.webp',
      'suppliers/house2home/luxe-dry-fruit-hamper-bhaji-sweet-box-with-decorativ-53bbc97236c1.webp',
      'suppliers/house2home/luxe-dry-fruit-hamper-bhaji-sweet-box-with-decorativ-95fb322ebe6e.webp',
      'suppliers/house2home/luxe-dry-fruit-hamper-bhaji-sweet-box-with-decorativ-3ac0781bef94.webp',
      'suppliers/house2home/luxe-dry-fruit-hamper-bhaji-sweet-box-with-decorativ-42068661cb66.webp',
      'suppliers/house2home/luxe-dry-fruit-hamper-bhaji-sweet-box-with-decorativ-03ace09a1f93.webp',
    ],
  },
  'h2h-kohra-hamper-jar': {
    imagePath: 'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-024cd53a4d00.webp',
    additionalImagePaths: [
      'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-6a038626b26c.webp',
      'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-6f43259ee361.webp',
      'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-24fd81fca26c.webp',
      'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-9ded9204873e.webp',
      'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-5b1bf543d6e8.webp',
      'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-945162806a92.webp',
      'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-046346909f8b.webp',
      'suppliers/house2home/kohra-metal-jar-with-decorative-metal-knob-air-tight-13f5f6b9bdf2.webp',
    ],
  },
  'decorart-metal-rasgulla-handi': {
    imagePath: 'suppliers/decorart/metal-rasgulla-handi-for-gift-decor-art-0a6cfddca520.webp',
    additionalImagePaths: [
      'suppliers/decorart/metal-rasgulla-handi-for-gift-decor-art-666abe8bc4d0.webp',
      'suppliers/decorart/metal-rasgulla-handi-for-gift-decor-art-b9a0bfb52045.webp',
    ],
  },
}

const babyKidsReturnGiftProducts: Product[] = babyKidsReturnGiftCatalogue.map((product) => {
  const media = existingReturnGiftMedia[product.id]
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    subcategory: product.subcategory,
    description: product.description,
    image: media ? imageUrl(media.imagePath) : product.imagePath ? imageUrl(product.imagePath) : '',
    additionalImages: (media?.additionalImagePaths ?? product.additionalImagePaths).map(imageUrl),
    supplierImageSources: product.supplierImageSources,
    supplierProductId: product.supplierProductId,
    // Supplier URLs are retained in the internal research file; public detail
    // pages stay quotation based and do not expose supplier procurement prices.
    supplierUrl: product.category === 'Return Gifts' ? undefined : product.supplierUrl,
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
    imageQualityStatus: media ? 'reviewed' : product.imagePath ? product.imageQualityStatus ?? 'reviewed' : 'unusable',
    imageRightsStatus: media ? 'verified' : product.imageRightsStatus ?? 'verified',
    reviewStatus: media ? 'ready' : product.reviewStatus ?? 'ready',
  }
})

const expandedReturnGiftProducts: Product[] = returnGiftSupplierCatalogue.map((product) => ({
  id: product.id,
  name: product.name,
  category: 'Return Gifts',
  subcategory: product.subcategory,
  description: product.description,
  image: imageUrl(product.imagePath),
  additionalImages: product.additionalImagePaths.map(imageUrl),
  occasions: product.occasions,
  budgetBand: null,
  minimumOrder: null,
  inventoryStatus: 'not-provided',
  active: true,
  quotationEligible: true,
  collectionIds: ['return-gifts'],
  productType: product.subcategory,
  giftingType: 'personal',
  searchTags: product.searchTags,
  verifiedSpecifications: product.verifiedSpecifications,
  customisationStatus: 'not-confirmed',
  imageQualityStatus: 'reviewed',
  imageRightsStatus: 'verified',
  reviewStatus: 'ready',
}))

const hamperBasketProducts: Product[] = hamperBasketsSupplierCatalogue.map((product) => ({
  id: product.id,
  supplierProductId: product.supplierProductId,
  supplierUrl: product.supplierUrl,
  name: product.name,
  category: 'Hamper Baskets',
  subcategory: product.subcategory,
  description: product.description,
  image: imageUrl(product.image),
  additionalImages: product.additionalImages.map(imageUrl),
  occasions: product.occasions ?? [],
  budgetBand: null,
  minimumOrder: null,
  inventoryStatus: 'not-provided',
  active: true,
  quotationEligible: true,
  collectionIds: ['hamper-baskets'],
  productType: product.subcategory,
  searchTags: product.searchTags,
  verifiedSpecifications: product.verifiedSpecifications,
  customisationStatus: 'not-confirmed',
  sourceReference: product.sourceReference,
  imageQualityStatus: product.imageQualityStatus === 'low-resolution-review' ? 'low-resolution-review' : product.imageQualityStatus === 'unusable' ? 'unusable' : 'reviewed',
  imageRightsStatus: 'verified',
  reviewStatus: product.reviewStatus === 'needs-review' ? 'needs-review' : product.reviewStatus === 'draft' ? 'draft' : 'ready',
}))

// Each record maps to a supplier catalogue entry and a checked local image path.
export const products: Product[] = [...corporateProducts, ...aakashBagProducts, ...bagsPdfProducts, ...babyKidsReturnGiftProducts, ...expandedReturnGiftProducts, ...hamperBasketProducts]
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
