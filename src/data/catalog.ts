import { catalogueSelections } from './catalogue-selections'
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

export const collectionDefinitions = [
  { id: 'return-gifts', label: 'Return Gifts', subcategories: ['Potlis and Pouches', 'Clutches and Handbags', 'Fabric Pouches', 'Gift Bags', 'Woven Baskets', 'Brass Gifts', 'German Silver Gifts', 'Meenakari Gifts', 'Decorative Boxes', 'Jewellery Organisers', 'Candles', 'Pooja Gifts', 'Pooja & Religious Gifts', 'Traditional Gift Sets', 'Traditional Indian Gifts', 'Decorative Gift Items', 'Festive Return Gifts', 'Haldi & Mehndi Gifts', 'Baby Shower Return Gifts', 'Kids Birthday Return Gifts', 'Keepsakes', 'Wedding Return Gifts'] },
  { id: 'bags-accessories', label: 'Bags & Accessories', subcategories: ['Potli Bags', 'Ethnic Handbags', 'Wedding & Festive Pouches', 'Coin & Money Pouches', 'Wallets', 'Tote & Jute Bags', 'Cosmetic Bags', 'Jewellery Organizers', 'Gift Bags & Packaging', 'Other Relevant Accessories'] },
  { id: 'gift-hampers', label: 'Gift Hampers', subcategories: ['Traditional Hampers', 'Wedding Hampers', 'Festive Hampers', 'Corporate Hampers', 'Personalised Hampers', 'Ready-made Hampers', 'Custom Hampers', 'Luxury Gift Boxes', 'Dry Fruit Gift Sets'] },
  { id: 'wedding-gifts', label: 'Wedding Gifts', subcategories: ['Haldi Gifts', 'Mehendi Gifts', 'Bridal Gifts', 'Wedding Favours', 'Welcome Hampers', 'Pooja and Ceremony Gifts', 'Wedding Return Gifts', 'Guest Gifting', 'Wedding Gift Trays', 'Wedding Keepsakes'] },
  { id: 'corporate-gifts', label: 'Corporate Gifts', subcategories: ['Employee Joining Kits', 'Executive Gift Sets', 'Corporate Hampers', 'Custom-Branded Gifts', 'Festive Corporate Gifts', 'Corporate Drinkware and Office Essentials'] },
  { id: 'personalised-gifts', label: 'Personalised Gifts', subcategories: ['Engraved Gifts', 'Personalised Frames', 'Name-based Gifts', 'Custom Gift Boxes', 'Personalised Keepsakes', 'Customised Gift Sets'] },
  { id: 'festive-gifts', label: 'Festive Gifts', subcategories: ['Diwali', 'Ganesh Chaturthi', 'Navratri', 'Holi', 'Raksha Bandhan', 'Christmas and New Year', 'Festival Hampers', 'Celebration Gifts'] },
  { id: 'home-lifestyle', label: 'Home & Lifestyle', subcategories: ['Home Decor', 'Decorative Trays', 'Candles', 'Bottles and Tumblers', 'Drinkware', 'Organisers', 'Utility Gifts', 'Table Accessories', 'Decorative Gift Sets'] },
  { id: 'baby-kids', label: 'Baby & Kids', subcategories: ['Baby Shower Gifts', 'Baby Shower Return Gifts', 'Newborn Gifts', 'Kids Birthday Return Gifts', 'Kids Drinkware', 'Lunch Boxes', 'Toys', 'Stationery and Art Sets', 'Kids Accessories', 'Desk Gifts', 'Personalised Baby Gifts', 'Baby Keepsakes', 'Kids Gift Sets'] },
] as const

export const categories = collectionDefinitions.map((collection) => collection.label)

export const occasions = [
  'Wedding', 'Birthday', 'Housewarming', 'Anniversary', 'Engagement', 'Haldi',
  'Mehendi', 'Seemantham', 'Naming Ceremony', 'Festival', 'Corporate',
  'Baby Shower', 'Gratitude', 'Other',
]

export const quantityOptions = ['Just one', '2–10', '11–49', '50–99', '100+']

export const corporateCollections = [
  { id: 'joining-kits', title: 'Employee Joining Kits', description: 'Supplier-listed welcome sets with room to discuss your preferred items, branding and packaging.' },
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
  imageQualityStatus: 'low-resolution-review',
  imageRightsStatus: 'unverified',
  reviewStatus: 'needs-review',
  ...product,
  collectionIds: product.collectionIds ?? [categoryId(product.category), ...(product.collectionTags?.length ? ['corporate-gifts'] : [])].filter((id): id is string => Boolean(id)),
}))

type PhotoProfile = {
  name: string
  category: string
  subcategory: string
  productType: string
  description: string
  occasions: string[]
  collectionIds: string[]
  collectionTags: string[]
}

type ProfileRange = { from: number; to: number; profile: PhotoProfile }

const photoProfile = (name: string, category: string, subcategory: string, productType: string, description: string, occasions: string[], collectionIds: string[], collectionTags: string[] = []): PhotoProfile => ({
  name, category, subcategory, productType, description, occasions, collectionIds, collectionTags,
})

const bagRanges: ProfileRange[] = [
  { from: 1, to: 40, profile: photoProfile('Embroidered Festive Potli Bag', 'Return Gifts', 'Potlis and Pouches', 'Potli bag', 'An embroidered drawstring potli style shown in the supplied bags catalogue.', ['Wedding', 'Engagement', 'Haldi', 'Mehendi', 'Festival'], ['return-gifts', 'wedding-gifts', 'festive-gifts']) },
  { from: 41, to: 43, profile: photoProfile('Celebration Gift Carry Bag', 'Return Gifts', 'Gift Bags', 'Gift bag', 'A gift carry bag style shown in the supplied bags catalogue.', ['Wedding', 'Birthday', 'Festival', 'Gratitude'], ['return-gifts', 'gift-hampers']) },
  { from: 44, to: 44, profile: photoProfile('Decorative Round Gift Box', 'Return Gifts', 'Decorative Boxes', 'Decorative gift box', 'A colourful round gift container shown in the supplied bags catalogue.', ['Birthday', 'Wedding', 'Festival'], ['return-gifts', 'gift-hampers', 'festive-gifts']) },
  { from: 45, to: 50, profile: photoProfile('Embroidered Fabric Clutch', 'Return Gifts', 'Clutches and Handbags', 'Fabric clutch', 'A small fabric clutch style shown in the supplied bags catalogue.', ['Wedding', 'Birthday', 'Festival', 'Gratitude'], ['return-gifts', 'wedding-gifts']) },
  { from: 51, to: 59, profile: photoProfile('Printed Fabric Gift Pouch', 'Return Gifts', 'Fabric Pouches', 'Fabric pouch', 'A printed fabric pouch style shown in the supplied bags catalogue.', ['Wedding', 'Birthday', 'Haldi', 'Mehendi', 'Festival'], ['return-gifts', 'wedding-gifts', 'festive-gifts']) },
  { from: 60, to: 70, profile: photoProfile('Embellished Festive Potli Bag', 'Return Gifts', 'Potlis and Pouches', 'Potli bag', 'An embellished drawstring potli style shown in the supplied bags catalogue.', ['Wedding', 'Engagement', 'Haldi', 'Mehendi', 'Festival'], ['return-gifts', 'wedding-gifts', 'festive-gifts']) },
  { from: 71, to: 80, profile: photoProfile('Printed Gift Clutch', 'Return Gifts', 'Clutches and Handbags', 'Fabric clutch', 'A printed clutch or small handbag style shown in the supplied bags catalogue.', ['Wedding', 'Birthday', 'Festival', 'Gratitude'], ['return-gifts', 'wedding-gifts']) },
  { from: 81, to: 88, profile: photoProfile('Fabric Gift Tote', 'Return Gifts', 'Gift Bags', 'Tote bag', 'A fabric tote or carry bag style shown in the supplied bags catalogue.', ['Birthday', 'Baby Shower', 'Wedding', 'Gratitude'], ['return-gifts', 'baby-kids', 'gift-hampers']) },
  { from: 89, to: 97, profile: photoProfile('Baby Celebration Gift Tote', 'Baby & Kids', 'Baby Shower Gifts', 'Gift tote', 'A baby-themed gift tote style shown in the supplied bags catalogue.', ['Baby Shower', 'Naming Ceremony', 'Newborn Gifts'], ['baby-kids', 'return-gifts']) },
  { from: 98, to: 124, profile: photoProfile('Woven Gift Basket', 'Return Gifts', 'Woven Baskets', 'Woven basket', 'A woven basket or small organiser style shown in the supplied bags catalogue.', ['Housewarming', 'Birthday', 'Wedding', 'Festival'], ['return-gifts', 'gift-hampers', 'home-lifestyle']) },
]

const drinkwareRanges: ProfileRange[] = [
  { from: 1, to: 25, profile: photoProfile('Kids’ Character Sipper', 'Baby & Kids', 'Kids Drinkware', 'Kids sipper', 'A children’s bottle or sipper style shown in the supplied drinkware catalogue.', ['Birthday', 'Baby Shower', 'Naming Ceremony'], ['baby-kids']) },
  { from: 26, to: 50, profile: photoProfile('Playful Kids’ Drink Cup', 'Baby & Kids', 'Kids Drinkware', 'Kids drink cup', 'A playful children’s drinkware style shown in the supplied drinkware catalogue.', ['Birthday', 'Baby Shower', 'Naming Ceremony'], ['baby-kids']) },
  { from: 51, to: 75, profile: photoProfile('Bottle or Travel Tumbler', 'Home & Lifestyle', 'Bottles and Tumblers', 'Bottle or tumbler', 'A bottle, tumbler or travel cup style shown in the supplied drinkware catalogue.', ['Birthday', 'Corporate', 'Festival', 'Gratitude'], ['home-lifestyle', 'corporate-gifts']) },
  { from: 76, to: 97, profile: photoProfile('Everyday Drinkware Selection', 'Home & Lifestyle', 'Bottles and Tumblers', 'Drinkware', 'A bottle, sipper or drinking cup style shown in the supplied drinkware catalogue.', ['Birthday', 'Corporate', 'Festival', 'Gratitude'], ['home-lifestyle', 'corporate-gifts']) },
]

const kidsRanges: ProfileRange[] = [
  { from: 1, to: 1, profile: photoProfile('Kids’ Creative Art Set', 'Baby & Kids', 'Stationery and Art Sets', 'Art set', 'A children’s creative activity set shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 2, to: 4, profile: photoProfile('Kids’ Alarm Clock', 'Baby & Kids', 'Desk Gifts', 'Kids clock', 'A decorative children’s clock shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 5, to: 8, profile: photoProfile('Kids’ Stationery Gift Set', 'Baby & Kids', 'Stationery and Art Sets', 'Stationery set', 'A children’s stationery or gift set shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 9, to: 25, profile: photoProfile('Kids’ Lunch Box', 'Baby & Kids', 'Lunch Boxes', 'Lunch box', 'A children’s lunch box or food container shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 26, to: 34, profile: photoProfile('Kids’ Activity and Play Set', 'Baby & Kids', 'Kids Gift Sets', 'Kids activity set', 'A children’s activity, stationery or play item shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 35, to: 35, profile: photoProfile('Kids’ Novelty Camera', 'Baby & Kids', 'Toys', 'Toy camera', 'A novelty camera-style children’s gift shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 36, to: 49, profile: photoProfile('Kids’ Lunch Box', 'Baby & Kids', 'Lunch Boxes', 'Lunch box', 'A children’s lunch box or food container shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 50, to: 52, profile: photoProfile('Kids’ Desk Lamp', 'Baby & Kids', 'Desk Gifts', 'Desk lamp', 'A children’s desk lamp shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 53, to: 60, profile: photoProfile('Kids’ Stationery Set', 'Baby & Kids', 'Stationery and Art Sets', 'Stationery set', 'A children’s stationery set shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 61, to: 65, profile: photoProfile('Kids’ Clock or Desk Gift', 'Baby & Kids', 'Desk Gifts', 'Kids desk gift', 'A novelty clock or desk gift shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 66, to: 67, profile: photoProfile('Kids’ Desk Lamp', 'Baby & Kids', 'Desk Gifts', 'Desk lamp', 'A children’s desk lamp shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 68, to: 95, profile: photoProfile('Kids’ Stationery and Activity Set', 'Baby & Kids', 'Stationery and Art Sets', 'Stationery or activity set', 'A children’s stationery or activity selection shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 96, to: 100, profile: photoProfile('Kids’ Pop-it Toy or Pouch', 'Baby & Kids', 'Toys', 'Pop-it toy or pouch', 'A colourful children’s toy or accessory shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 101, to: 110, profile: photoProfile('Kids’ Lunch Box', 'Baby & Kids', 'Lunch Boxes', 'Lunch box', 'A children’s lunch box or food container shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 111, to: 113, profile: photoProfile('Kids’ Creative Gift Set', 'Baby & Kids', 'Stationery and Art Sets', 'Creative gift set', 'A children’s creative activity set shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
  { from: 114, to: 115, profile: photoProfile('Kids’ Drawing Board', 'Baby & Kids', 'Stationery and Art Sets', 'Drawing board', 'A children’s drawing board shown in the supplied kids catalogue.', ['Birthday', 'Kids Birthday Return Gifts'], ['baby-kids']) },
]

const candleRanges: ProfileRange[] = [
  { from: 1, to: 25, profile: photoProfile('Sculpted Decorative Candle', 'Home & Lifestyle', 'Candles', 'Decorative candle', 'A sculpted candle design shown in the supplied candles catalogue.', ['Birthday', 'Wedding', 'Anniversary', 'Festival'], ['home-lifestyle', 'return-gifts', 'festive-gifts']) },
  { from: 26, to: 50, profile: photoProfile('Novelty Shape Candle', 'Home & Lifestyle', 'Candles', 'Decorative candle', 'A novelty-shaped candle design shown in the supplied candles catalogue.', ['Birthday', 'Wedding', 'Anniversary', 'Festival'], ['home-lifestyle', 'return-gifts', 'festive-gifts']) },
  { from: 51, to: 65, profile: photoProfile('Sculptural Character Candle', 'Home & Lifestyle', 'Candles', 'Decorative candle', 'A sculptural character candle shown in the supplied candles catalogue.', ['Birthday', 'Wedding', 'Anniversary', 'Festival'], ['home-lifestyle', 'return-gifts', 'festive-gifts']) },
  { from: 66, to: 74, profile: photoProfile('Decorative Candle Set', 'Home & Lifestyle', 'Candles', 'Candle set', 'A decorative candle or candle set shown in the supplied candles catalogue.', ['Birthday', 'Wedding', 'Anniversary', 'Festival'], ['home-lifestyle', 'return-gifts', 'festive-gifts']) },
  { from: 75, to: 100, profile: photoProfile('Floral or Novelty Candle', 'Home & Lifestyle', 'Candles', 'Decorative candle', 'A floral or novelty candle design shown in the supplied candles catalogue.', ['Birthday', 'Wedding', 'Anniversary', 'Festival'], ['home-lifestyle', 'return-gifts', 'festive-gifts']) },
  { from: 101, to: 106, profile: photoProfile('Decorative Candle Selection', 'Home & Lifestyle', 'Candles', 'Decorative candle', 'A decorative candle style shown in the supplied candles catalogue.', ['Birthday', 'Wedding', 'Anniversary', 'Festival'], ['home-lifestyle', 'return-gifts', 'festive-gifts']) },
]

const corporateRanges: ProfileRange[] = [
  { from: 1, to: 28, profile: photoProfile('Corporate Bottle Gift Selection', 'Corporate Gifts', 'Corporate Drinkware and Office Essentials', 'Corporate bottle', 'A bottle or drinkware selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'branded-gifts', 'office-essentials']) },
  { from: 29, to: 50, profile: photoProfile('Corporate Travel Mug', 'Corporate Gifts', 'Corporate Drinkware and Office Essentials', 'Travel mug', 'A travel mug or tumbler selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'branded-gifts', 'office-essentials']) },
  { from: 51, to: 146, profile: photoProfile('Corporate Bottle or Mug', 'Corporate Gifts', 'Corporate Drinkware and Office Essentials', 'Bottle or mug', 'A bottle, flask, tumbler or mug selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'branded-gifts', 'office-essentials']) },
  { from: 148, to: 169, profile: photoProfile('Corporate Cup or Tumbler', 'Corporate Gifts', 'Corporate Drinkware and Office Essentials', 'Cup or tumbler', 'A cup, tumbler or drinkware selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'branded-gifts', 'office-essentials']) },
  { from: 175, to: 233, profile: photoProfile('Corporate Notebook or Organiser', 'Corporate Gifts', 'Executive Gift Sets', 'Notebook or organiser', 'A notebook, diary or organiser selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'branded-gifts', 'office-essentials']) },
  { from: 236, to: 260, profile: photoProfile('Corporate Tech or Travel Accessory', 'Corporate Gifts', 'Executive Gift Sets', 'Tech or travel accessory', 'A tech or travel accessory selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'branded-gifts', 'office-essentials']) },
  { from: 261, to: 280, profile: photoProfile('Corporate Desk Clock or Accessory', 'Corporate Gifts', 'Executive Gift Sets', 'Desk clock or accessory', 'A desk clock or desk accessory selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'branded-gifts', 'office-essentials']) },
  { from: 281, to: 288, profile: photoProfile('Corporate Desk Gadget', 'Corporate Gifts', 'Executive Gift Sets', 'Desk gadget', 'A desk gadget or presentation accessory shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['executive-gifts', 'corporate-hampers', 'office-essentials']) },
  { from: 289, to: 296, profile: photoProfile('Corporate Travel Accessory', 'Corporate Gifts', 'Executive Gift Sets', 'Travel accessory', 'A travel or everyday accessory selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'office-essentials']) },
  { from: 297, to: 299, profile: photoProfile('Corporate Umbrella', 'Corporate Gifts', 'Executive Gift Sets', 'Umbrella', 'An umbrella selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['executive-gifts', 'corporate-hampers']) },
  { from: 300, to: 308, profile: photoProfile('Corporate Work Bag', 'Corporate Gifts', 'Executive Gift Sets', 'Work bag', 'A work bag selection shown in the supplied corporate catalogue.', ['Corporate', 'Festival', 'Gratitude'], ['corporate-gifts'], ['joining-kits', 'executive-gifts', 'corporate-hampers', 'branded-gifts', 'office-essentials']) },
  { from: 309, to: 323, profile: photoProfile('Corporate Award or Trophy', 'Corporate Gifts', 'Executive Gift Sets', 'Award or trophy', 'An award or trophy selection shown in the supplied corporate catalogue.', ['Corporate', 'Gratitude'], ['corporate-gifts'], ['executive-gifts']) },
]

const comingSoonIds = new Set(['corporate-145', 'corporate-146', 'corporate-147', 'corporate-170', 'corporate-171', 'corporate-172', 'corporate-173', 'corporate-174', 'corporate-212', 'corporate-215', 'corporate-216', 'corporate-220', 'corporate-221', 'corporate-222', 'corporate-223', 'corporate-234', 'corporate-235'])

function profileForPhoto(id: string): PhotoProfile | null {
  const match = /^(bags|drinkware|kids|candles|corporate)-(\d+)$/.exec(id)
  if (!match) return null
  const [, family, numberText] = match
  const number = Number(numberText)
  const ranges = family === 'bags' ? bagRanges : family === 'drinkware' ? drinkwareRanges : family === 'kids' ? kidsRanges : family === 'candles' ? candleRanges : corporateRanges
  return ranges.find((range) => number >= range.from && number <= range.to)?.profile ?? null
}

// Photo dimensions are 178×150 or 194×229. Keep products quoteable, but flag
// every catalogue thumbnail for replacement with a sharper approved image.
export const cataloguePhotoSelections = catalogueSelections.map((selection) => {
  const profile = profileForPhoto(selection.id)
  const draft = comingSoonIds.has(selection.id) || !profile
  const number = selection.id.slice(selection.id.lastIndexOf('-') + 1)
  const publicName = draft ? 'Corporate catalogue image — coming soon' : `${profile.name} · Style ${number}`
  return {
    ...selection,
    name: publicName,
    category: profile?.category ?? 'Corporate Gifts',
    subcategory: profile?.subcategory ?? 'Awaiting product details',
    productType: profile?.productType ?? 'Unconfirmed catalogue image',
    description: profile?.description ?? 'This catalogue image is marked as coming soon and is not currently offered as a product.',
    occasions: profile?.occasions ?? [],
    collectionIds: profile?.collectionIds ?? ['corporate-gifts'],
    tags: profile?.collectionTags ?? [],
    publicationStatus: draft ? 'draft' as const : 'active' as const,
    quotationEligible: !draft,
    imageQualityStatus: 'low-resolution-review' as const,
    imageRightsStatus: 'unverified' as const,
    reviewStatus: draft ? 'draft' as const : 'needs-review' as const,
  }
})

const catalogueProducts: Product[] = cataloguePhotoSelections.map((photo): Product => ({
  id: photo.id,
  name: photo.name,
  category: photo.category,
  subcategory: photo.subcategory,
  description: photo.description,
  image: imageUrl(photo.image),
  occasions: photo.occasions,
  budgetBand: null,
  minimumOrder: null,
  inventoryStatus: 'not-provided',
  active: photo.publicationStatus === 'active',
  quotationEligible: photo.quotationEligible,
  collectionIds: photo.collectionIds,
  productType: photo.productType,
  giftingType: photo.giftingType,
  collectionTags: photo.tags,
  customisationStatus: 'not-confirmed',
  sourceReference: photo.sourceReference,
  imageQualityStatus: photo.imageQualityStatus,
  imageRightsStatus: photo.imageRightsStatus,
  reviewStatus: photo.reviewStatus,
}))

export const draftCatalogueSelections = cataloguePhotoSelections.filter((photo) => photo.publicationStatus === 'draft')
const supplierProducts: Product[] = supplierCorporateProducts.map((product) => ({
  id: product.id,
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
  reviewStatus: 'ready',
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

export const products: Product[] = [...curatedProducts, ...catalogueProducts, ...supplierProducts, ...aakashBagProducts, ...babyKidsReturnGiftProducts].filter((product) => product.active && product.quotationEligible)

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
