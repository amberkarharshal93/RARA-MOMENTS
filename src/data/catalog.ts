export type BudgetBand = 'under100' | '100-250' | '250-500' | '500-1000' | '1000-2500' | '2500plus'

export type Product = {
  id: string
  name: string
  category: string
  subcategory: string
  description: string
  image: string
  occasions: string[]
  budgetBand: BudgetBand
  minimumOrder: number | null
  inventoryStatus: 'not-provided'
  active: boolean
  quotationEligible: boolean
}

export const categories = [
  'Return Gifts', 'Gift Hampers', 'Wedding Gifts', 'Corporate Gifts',
  'Personalised Gifts', 'Festive Gifts', 'Home & Lifestyle', 'Baby & Kids',
]

export const occasions = [
  'Wedding', 'Birthday', 'Housewarming', 'Anniversary', 'Engagement', 'Haldi',
  'Mehendi', 'Seemantham', 'Naming Ceremony', 'Festival', 'Corporate',
  'Baby Shower', 'Gratitude', 'Other',
]

export const quantityOptions = ['Just one', '2–10', '11–49', '50–99', '100+']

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
export const products: Product[] = [
  {
    id: 'ornate-elephant-box', name: 'Ornate Elephant Gift Box', category: 'Wedding Gifts',
    subcategory: 'Traditional decorative boxes', description: 'A keepsake box with intricate elephant-inspired detailing and a rich festive finish.',
    image: imageUrl('products/ornate-elephant-gift-box.jpg'), occasions: ['Wedding', 'Engagement', 'Festival', 'Gratitude'], budgetBand: '250-500', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'velvet-silver-vessel', name: 'Velvet & Silver Keepsake', category: 'Gift Hampers',
    subcategory: 'Premium gift sets', description: 'A jewel-toned velvet presentation with a decorative silver-tone vessel.',
    image: imageUrl('products/velvet-box-silver-tumbler-set.jpg'), occasions: ['Wedding', 'Anniversary', 'Engagement', 'Gratitude'], budgetBand: '1000-2500', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'wooden-scenic-box', name: 'Scenic Wooden Round Box', category: 'Return Gifts',
    subcategory: 'Wooden gifting', description: 'A round wooden keepsake box decorated with a colourful Indian scene.',
    image: imageUrl('products/wooden-scenic-round-box.jpg'), occasions: ['Wedding', 'Housewarming', 'Festival', 'Gratitude'], budgetBand: '250-500', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'wooden-floral-box', name: 'Floral Wooden Keepsake Box', category: 'Personalised Gifts',
    subcategory: 'Wooden gifting', description: 'A compact round keepsake with a cheerful floral print and handcrafted feel.',
    image: imageUrl('products/wooden-floral-round-box.jpg'), occasions: ['Wedding', 'Birthday', 'Baby Shower', 'Naming Ceremony'], budgetBand: '100-250', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'woven-round-boxes', name: 'Colourful Woven Gift Boxes', category: 'Return Gifts',
    subcategory: 'Handcrafted gifting', description: 'Bright, woven round boxes that bring a playful pop of colour to a celebration.',
    image: imageUrl('products/woven-colourful-round-boxes.jpg'), occasions: ['Wedding', 'Haldi', 'Mehendi', 'Birthday'], budgetBand: '100-250', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'floral-print-bottle', name: 'Floral Print Bottle', category: 'Corporate Gifts',
    subcategory: 'Bottles and drinkware', description: 'A useful bottle finished with an elegant floral pattern for everyday gifting.',
    image: imageUrl('products/floral-print-bottle.jpg'), occasions: ['Corporate', 'Birthday', 'Gratitude', 'Festival'], budgetBand: '250-500', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'gold-tree-diya-pair', name: 'Gold Tree Diya Pair', category: 'Festive Gifts',
    subcategory: 'Festive decor', description: 'A pair of ornamental tree-shaped diyas with a warm golden finish.',
    image: imageUrl('products/gold-tree-diya-pair.jpg'), occasions: ['Festival', 'Housewarming', 'Wedding', 'Gratitude'], budgetBand: '500-1000', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'decorative-tins', name: 'Assorted Decorative Tins', category: 'Baby & Kids',
    subcategory: 'Decorative containers', description: 'A joyful assortment of colourful little tins for thoughtful return gifting.',
    image: imageUrl('products/assorted-decorative-tins.jpg'), occasions: ['Birthday', 'Baby Shower', 'Naming Ceremony', 'Festival'], budgetBand: 'under100', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'blue-decorative-jar', name: 'Blue Decorative Jar', category: 'Home & Lifestyle',
    subcategory: 'Decorative containers', description: 'A vivid blue jar with traditional character, ready to brighten a home.',
    image: imageUrl('products/blue-decorative-jar.jpg'), occasions: ['Housewarming', 'Wedding', 'Anniversary', 'Gratitude'], budgetBand: '250-500', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
  {
    id: 'brass-pot-spoon', name: 'Brass Pot with Spoon', category: 'Wedding Gifts',
    subcategory: 'Traditional serveware', description: 'A traditional brass-tone pot and spoon, presented as a distinctive keepsake gift.',
    image: imageUrl('products/brass-pot-with-spoon.jpg'), occasions: ['Wedding', 'Housewarming', 'Festival', 'Engagement'], budgetBand: '500-1000', minimumOrder: null, inventoryStatus: 'not-provided', active: true, quotationEligible: true,
  },
]

export const hamperSeries = [
  { id: 'classic', name: 'Classic Series', note: 'Thoughtful little details', image: products[7].image, description: 'A warm, considered selection for everyday celebrations.' },
  { id: 'premium', name: 'Premium Series', note: 'A little more to treasure', image: products[0].image, description: 'A beautiful presentation with keepsakes chosen around your occasion.' },
  { id: 'royal', name: 'Royal Series', note: 'Tradition, beautifully wrapped', image: products[1].image, description: 'Rich colours and traditional accents for a memorable gesture.' },
  { id: 'luxury', name: 'Luxury Series', note: 'Make it a moment', image: products[9].image, description: 'A bespoke direction for celebrations that call for something special.' },
]

export const categoryImage = (category: string) => products.find((p) => p.category === category)?.image ?? products[0].image

export function matchesBudget(product: Product, budget: BudgetBand) {
  const order = budgetOptions.map((item) => item.id)
  return order.indexOf(product.budgetBand) <= order.indexOf(budget)
}
