import { catalogueSelections } from './catalogue-selections'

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
  customisationStatus?: 'available' | 'not-confirmed' | 'not-available'
  sourceReference?: string
}

export const collectionDefinitions = [
  { id: 'return-gifts', label: 'Return Gifts', subcategories: ['Potlis and Pouches', 'Clutches and Handbags', 'Brass Gifts', 'German Silver Gifts', 'Meenakari Gifts', 'Decorative Boxes', 'Jewellery Organisers', 'Candles', 'Pooja Gifts', 'Traditional Gift Sets', 'Keepsakes', 'Wedding Return Gifts'] },
  { id: 'gift-hampers', label: 'Gift Hampers', subcategories: ['Traditional Hampers', 'Wedding Hampers', 'Festive Hampers', 'Corporate Hampers', 'Personalised Hampers', 'Ready-made Hampers', 'Custom Hampers', 'Luxury Gift Boxes', 'Dry Fruit Gift Sets'] },
  { id: 'wedding-gifts', label: 'Wedding Gifts', subcategories: ['Haldi Gifts', 'Mehendi Gifts', 'Bridal Gifts', 'Wedding Favours', 'Welcome Hampers', 'Pooja and Ceremony Gifts', 'Wedding Return Gifts', 'Guest Gifting', 'Wedding Gift Trays', 'Wedding Keepsakes'] },
  { id: 'corporate-gifts', label: 'Corporate Gifts', subcategories: ['Employee Joining Kits', 'Executive Gift Sets', 'Corporate Hampers', 'Custom-Branded Gifts', 'Festive Corporate Gifts', 'Corporate Drinkware and Office Essentials'] },
  { id: 'personalised-gifts', label: 'Personalised Gifts', subcategories: ['Engraved Gifts', 'Personalised Frames', 'Name-based Gifts', 'Custom Gift Boxes', 'Personalised Keepsakes', 'Customised Gift Sets'] },
  { id: 'festive-gifts', label: 'Festive Gifts', subcategories: ['Diwali', 'Ganesh Chaturthi', 'Navratri', 'Holi', 'Raksha Bandhan', 'Christmas and New Year', 'Festival Hampers', 'Celebration Gifts'] },
  { id: 'home-lifestyle', label: 'Home & Lifestyle', subcategories: ['Home Decor', 'Decorative Trays', 'Candles', 'Drinkware', 'Organisers', 'Utility Gifts', 'Table Accessories', 'Decorative Gift Sets'] },
  { id: 'baby-kids', label: 'Baby & Kids', subcategories: ['Baby Shower Gifts', 'Newborn Gifts', 'Kids Birthday Return Gifts', 'Toys', 'Stationery', 'Personalised Baby Gifts', 'Baby Keepsakes', 'Kids Gift Sets'] },
] as const

export const categories = collectionDefinitions.map((collection) => collection.label)

export const occasions = [
  'Wedding', 'Birthday', 'Housewarming', 'Anniversary', 'Engagement', 'Haldi',
  'Mehendi', 'Seemantham', 'Naming Ceremony', 'Festival', 'Corporate',
  'Baby Shower', 'Gratitude', 'Other',
]

export const quantityOptions = ['Just one', '2–10', '11–49', '50–99', '100+']

export const corporateCollections = [
  { id: 'joining-kits', title: 'Employee Joining Kits', description: 'A welcome selection planned around your team, brand and budget. Kit contents and availability are confirmed for each enquiry.', comingSoon: true },
  { id: 'executive-gifts', title: 'Executive Gift Sets', description: 'Considered drinkware, keepsakes and desk gifts for clients, leaders and special milestones.' },
  { id: 'corporate-hampers', title: 'Corporate Hampers', description: 'A thoughtful mix for teams, clients and festive occasions, curated after we learn your brief.' },
  { id: 'branded-gifts', title: 'Custom-Branded Gifts', description: 'Ask about branding on selected gifts. Method, artwork and feasibility are confirmed per item.' },
  { id: 'festive-corporate', title: 'Festive Corporate Gifts', description: 'Celebration gifting for teams and clients, shaped around the occasion and quantity.' },
  { id: 'office-essentials', title: 'Corporate Drinkware and Office Essentials', description: 'Bottle and tumbler options from the supplied catalogues for your office gifting brief.' },
]

// Keep public image paths relative so this project also works on a GitHub Pages subpath.
export const imageUrl = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const budgetOptions: { id: BudgetBand; label: string; ceiling: number }[] = [
  { id: 'under100', label: 'Under ₹100', ceiling: 100 },
  { id: '100-250', label: '₹100–250', ceiling: 250 },
  { id: '250-500', label: '₹250–500', ceiling: 500 },
  { id: '500-1000', label: '₹500–1,000', ceiling: 1000 },
  { id: '1000-2500', label: '₹1,000–2,500', ceiling: 2500 },
  { id: '2500plus', label: '₹2,500+', ceiling: 5000 },
]

// Budget bands are internal discovery hints only; they are never displayed as product prices.
// Stock and minimum order quantities remain unconfirmed until the catalogue is supplied.
type ProductDraft = Omit<Product, 'additionalImages' | 'productType' | 'giftingType' | 'collectionTags' | 'customisationStatus' | 'collectionIds'>
  & Partial<Pick<Product, 'additionalImages' | 'productType' | 'giftingType' | 'collectionTags' | 'customisationStatus' | 'collectionIds'>>

const productRecords: ProductDraft[] = [
  {
    id: 'ornate-elephant-box', name: 'Ornate Elephant Gift Box', category: 'Wedding Gifts',
    subcategory: 'Traditional decorative boxes', description: 'A keepsake box with intricate elephant-inspired detailing and a rich festive finish.',
    image: imageUrl('products/ornate-elephant-gift-box.jpg'), occasions: ['Wedding', 'Engagement', 'Festival', 'Gratitude'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'velvet-silver-vessel', name: 'Velvet Presentation & Silver-tone Vessel', category: 'Home & Lifestyle',
    subcategory: 'Decorative Gift Sets', description: 'A velvet presentation box with a silver-tone vessel, shown together in the supplied catalogue.',
    image: imageUrl('products/velvet-box-silver-tumbler-set.jpg'), occasions: ['Wedding', 'Anniversary', 'Engagement', 'Gratitude', 'Corporate'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true, giftingType: 'both', collectionTags: ['executive-gifts', 'corporate-hampers'],
  },
  {
    id: 'wooden-scenic-box', name: 'Scenic Round Keepsake Box', category: 'Return Gifts',
    subcategory: 'Keepsakes', description: 'A round keepsake box with a colourful scenic design.',
    image: imageUrl('products/wooden-scenic-round-box.jpg'), occasions: ['Wedding', 'Housewarming', 'Festival', 'Gratitude'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'wooden-floral-box', name: 'Floral Round Keepsake Box', category: 'Return Gifts',
    subcategory: 'Decorative Boxes', description: 'A round keepsake box with a floral print.',
    image: imageUrl('products/wooden-floral-round-box.jpg'), occasions: ['Wedding', 'Birthday', 'Baby Shower', 'Naming Ceremony'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'woven-round-boxes', name: 'Colourful Round Gift Boxes', category: 'Return Gifts',
    subcategory: 'Decorative Boxes', description: 'Colourful round boxes shown in the supplied catalogue.',
    image: imageUrl('products/woven-colourful-round-boxes.jpg'), occasions: ['Wedding', 'Haldi', 'Mehendi', 'Birthday'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'floral-print-bottle', name: 'Floral Print Bottle', category: 'Home & Lifestyle',
    subcategory: 'Drinkware', description: 'A bottle with a floral print, shown in the supplied drinkware catalogue.',
    image: imageUrl('products/floral-print-bottle.jpg'), occasions: ['Corporate', 'Birthday', 'Gratitude', 'Festival'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true, giftingType: 'both', collectionTags: ['joining-kits', 'executive-gifts', 'branded-gifts', 'office-essentials'], customisationStatus: 'not-confirmed',
  },
  {
    id: 'gold-tree-diya-pair', name: 'Tree-shaped Diya Pair', category: 'Festive Gifts',
    subcategory: 'Celebration Gifts', description: 'A pair of tree-shaped diyas shown in the supplied catalogue.',
    image: imageUrl('products/gold-tree-diya-pair.jpg'), occasions: ['Festival', 'Housewarming', 'Wedding', 'Gratitude', 'Corporate'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true, giftingType: 'both', collectionTags: ['festive-corporate', 'corporate-hampers'],
  },
  {
    id: 'decorative-tins', name: 'Assorted Decorative Tins', category: 'Return Gifts',
    subcategory: 'Decorative Boxes', description: 'A colourful assortment of decorative tins shown in the supplied catalogue.',
    image: imageUrl('products/assorted-decorative-tins.jpg'), occasions: ['Birthday', 'Baby Shower', 'Naming Ceremony', 'Festival'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'blue-decorative-jar', name: 'Blue Decorative Jar', category: 'Home & Lifestyle',
    subcategory: 'Home Decor', description: 'A decorative jar in blue, shown in the supplied catalogue.',
    image: imageUrl('products/blue-decorative-jar.jpg'), occasions: ['Housewarming', 'Wedding', 'Anniversary', 'Gratitude'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'brass-pot-spoon', name: 'Brass Pot with Spoon', category: 'Wedding Gifts',
    subcategory: 'Pooja and Ceremony Gifts', description: 'A brass pot and spoon shown together in the supplied catalogue.',
    image: imageUrl('products/brass-pot-with-spoon.jpg'), occasions: ['Wedding', 'Housewarming', 'Festival', 'Engagement'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'embroidered-potli-bags', name: 'Colourful Potli Bags', category: 'Return Gifts',
    subcategory: 'Potlis and Pouches', description: 'Colourful potli bags shown in the supplied bags catalogue.',
    image: imageUrl('products/embroidered-potli-bags.jpg'), occasions: ['Wedding', 'Engagement', 'Haldi', 'Mehendi', 'Festival'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
    productType: 'Potli bag', giftingType: 'both', collectionTags: ['corporate-hampers', 'festive-corporate'], customisationStatus: 'not-confirmed', sourceReference: 'Bags catalogue, page 2',
  },
  {
    id: 'character-water-bottles', name: 'Character Water Bottles', category: 'Baby & Kids',
    subcategory: 'Kids Gift Sets', description: 'Character water bottles shown in the supplied catalogue. Ask us to confirm current styles and details.',
    image: imageUrl('products/character-water-bottles.jpg'), occasions: ['Birthday', 'Baby Shower', 'Naming Ceremony'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
    productType: 'Bottle', giftingType: 'personal', collectionTags: [], customisationStatus: 'not-confirmed', sourceReference: 'Bottles, Sippers & Tumblers catalogue, page 2',
  },
  {
    id: 'kids-cutlery-set', name: 'Kids Cutlery Set', category: 'Baby & Kids',
    subcategory: 'Kids Gift Sets', description: 'A colourful cutlery set shown in the supplied kids catalogue.',
    image: imageUrl('products/kids-cutlery-set.jpg'), occasions: ['Birthday', 'Baby Shower', 'Naming Ceremony'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
    productType: 'Kids gift', giftingType: 'personal', collectionTags: [], customisationStatus: 'not-confirmed', sourceReference: 'Kids Gifts catalogue, page 2',
  },
  {
    id: 'rose-shaped-candles', name: 'Rose-shaped Candles', category: 'Home & Lifestyle',
    subcategory: 'Candles', description: 'Rose-shaped candles shown in the supplied candles catalogue.',
    image: imageUrl('products/rose-shaped-candles.jpg'), occasions: ['Wedding', 'Birthday', 'Anniversary', 'Housewarming', 'Festival'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
    productType: 'Candle', giftingType: 'both', collectionTags: ['corporate-hampers', 'festive-corporate'], customisationStatus: 'not-confirmed', sourceReference: 'Candles catalogue, page 2',
  },
  {
    id: 'floral-fabric-gift-pouch', name: 'Floral Fabric Gift Pouch', category: 'Return Gifts',
    subcategory: 'Potlis and Pouches', description: 'A printed fabric pouch shown in the supplied bags catalogue. Ask us to confirm current designs.',
    image: imageUrl('products/floral-fabric-gift-pouch.jpg'), occasions: ['Wedding', 'Birthday', 'Haldi', 'Mehendi', 'Festival'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
    productType: 'Gift pouch', giftingType: 'both', collectionTags: ['corporate-hampers', 'festive-corporate'], customisationStatus: 'not-confirmed', sourceReference: 'Bags catalogue, page 2',
  },
  {
    id: 'pastel-straw-tumblers', name: 'Pastel Tumblers', category: 'Home & Lifestyle',
    subcategory: 'Drinkware', description: 'Pastel tumblers shown in the supplied drinkware catalogue. Product details are confirmed on enquiry.',
    image: imageUrl('products/pastel-straw-tumblers.jpg'), occasions: ['Birthday', 'Corporate', 'Festival', 'Gratitude'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
    productType: 'Tumbler', giftingType: 'both', collectionTags: ['joining-kits', 'executive-gifts', 'branded-gifts', 'office-essentials'], customisationStatus: 'not-confirmed', sourceReference: 'Bottles, Sippers & Tumblers catalogue, page 2',
  },
  {
    id: 'animal-cutlery-cases', name: 'Animal Cutlery Cases', category: 'Baby & Kids',
    subcategory: 'Kids Gift Sets', description: 'Animal-themed cutlery cases shown in the supplied kids catalogue. Ask us about the available styles.',
    image: imageUrl('products/animal-cutlery-cases.jpg'), occasions: ['Birthday', 'Baby Shower', 'Naming Ceremony'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
    productType: 'Kids gift', giftingType: 'personal', collectionTags: [], customisationStatus: 'not-confirmed', sourceReference: 'Kids Gifts catalogue, page 2',
  },
  {
    id: 'decorative-cupcake-candles', name: 'Cupcake-shaped Candles', category: 'Home & Lifestyle',
    subcategory: 'Candles', description: 'Cupcake-shaped candles shown in the supplied candles catalogue. Ask us to confirm the current selection.',
    image: imageUrl('products/decorative-cupcake-candles.jpg'), occasions: ['Birthday', 'Wedding', 'Anniversary', 'Festival'], budgetBand: null, minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
    productType: 'Candle', giftingType: 'both', collectionTags: ['corporate-hampers', 'festive-corporate'], customisationStatus: 'not-confirmed', sourceReference: 'Candles catalogue, page 2',
  },
]

// Normalise every catalogue record so new filters and screens can rely on the same fields.
const categoryId = (label: string) => collectionDefinitions.find((collection) => collection.label === label)?.id

const curatedProducts: Product[] = productRecords.map((product): Product => ({
  additionalImages: [],
  productType: product.subcategory,
  giftingType: product.category === 'Corporate Gifts' ? 'corporate' : 'personal',
  collectionTags: [],
  customisationStatus: 'not-confirmed',
  ...product,
  collectionIds: product.collectionIds ?? [categoryId(product.category), ...(product.collectionTags?.length ? ['corporate-gifts'] : [])].filter((id): id is string => Boolean(id)),
}))

// The 765 catalogue selections below are retained as a source-photo index only.
// They are not public listings until their product names and details are verified.
export const cataloguePhotoSelections = catalogueSelections
export const products: Product[] = curatedProducts.filter((product) => product.active && product.quotationEligible)

export const hamperSeries = [
  { id: 'classic', name: 'Classic direction', note: 'Thoughtful little details', image: products[7].image, description: 'A visual starting point for a custom selection. Contents and pricing are confirmed in your enquiry.' },
  { id: 'premium', name: 'Premium direction', note: 'A little more to treasure', image: products[0].image, description: 'A visual starting point for a custom selection. Contents and pricing are confirmed in your enquiry.' },
  { id: 'royal', name: 'Traditional direction', note: 'Tradition, beautifully wrapped', image: products[1].image, description: 'A visual starting point for a custom selection. Contents and pricing are confirmed in your enquiry.' },
  { id: 'luxury', name: 'Celebration direction', note: 'Make it a moment', image: products[9].image, description: 'A visual starting point for a custom selection. Contents and pricing are confirmed in your enquiry.' },
]

export const categoryImage = (category: string) => {
  const collection = collectionDefinitions.find((item) => item.label === category)
  const product = collection?.id === 'corporate-gifts'
    ? products.find((item) => (item.collectionTags ?? []).length > 0)
    : products.find((item) => Boolean(collection && item.collectionIds?.includes(collection.id)))
  return product?.image ?? null
}

export function matchesBudget(product: Product, budget: BudgetBand) {
  // Unknown prices remain eligible ideas; final suitability is confirmed in the quote.
  if (!product.budgetBand) return true
  const order = budgetOptions.map((item) => item.id)
  return order.indexOf(product.budgetBand) <= order.indexOf(budget)
}
