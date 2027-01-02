import { useEffect, useMemo } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowRight, ArrowUpRight, Search, Sparkles } from 'lucide-react'
import { customerFacingProductId, customerFacingProductName, products, type Product } from '../data/catalog'
import { CataloguePagination, ProductCard, SectionHeading, Seo } from '../components/SiteChrome'
import { useCatalogueQuery } from '../hooks/useCatalogueQuery'

type CollectionFilter = {
  id: string
  label: string
  productIds?: string[]
  subcategories?: string[]
  occasions?: string[]
  searchTags?: string[]
  preferredProductId?: string
}

type CollectionPageConfig = {
  id: string
  label: string
  seoTitle: string
  seoDescription: string
  kicker: string
  heading: string
  headingAccent: string
  introduction: string
  heroProductId: string
  featuredProductIds: string[]
  filters: CollectionFilter[]
  searchPlaceholder: string
  catalogueKicker: string
  catalogueHeading: string
  catalogueDescription: string
  enquiryHeading: string
  enquiryText: string
}

const kidsPage: CollectionPageConfig = {
  id: 'baby-kids',
  label: 'Kids',
  seoTitle: 'Kids Gifts and Return Favours',
  seoDescription: 'Browse children’s toys, craft activities, stationery, lunch boxes and drinkware from RARA Moments.',
  kicker: 'LITTLE GIFTS, BIG SMILES',
  heading: 'Little wonders',
  headingAccent: 'big memories.',
  introduction: 'Playful finds and thoughtful favours for birthdays, school celebrations and the little moments that stay with you.',
  heroProductId: 'mw-memory-chess-game',
  featuredProductIds: ['mw-wooden-cube-puzzle', 'mw-24-piece-art-marker-set', 'mw-animal-face-lunch-box', 'mw-jelly-backpack'],
  filters: [
    { id: 'craft', label: 'Art & craft sets', productIds: ['mw-kids-diamond-painting', 'mw-24-piece-art-marker-set', 'mw-diy-wooden-pen-stand-kit', 'mw-mini-coloring-book-set', 'mw-diy-coloring-pencil-pouch'], subcategories: ['Art & Craft Kits'], preferredProductId: 'mw-24-piece-art-marker-set' },
    { id: 'toys', label: 'Toys & puzzles', subcategories: ['Toys'], preferredProductId: 'mw-memory-chess-game' },
    { id: 'stationery', label: 'Stationery & pencil cases', productIds: ['mw-3d-diary-set-with-pen', 'mw-kawai-crocs-pencil-case'], subcategories: ['Stationery and Art Sets'], preferredProductId: 'mw-kawai-crocs-pencil-case' },
    { id: 'lunch', label: 'Lunch boxes', productIds: ['mw-animal-face-lunch-box'], subcategories: ['Lunch Boxes'], preferredProductId: 'mw-animal-face-lunch-box' },
    { id: 'drinkware', label: 'Kids drinkware', subcategories: ['Kids Drinkware'], preferredProductId: 'mw-animal-bottles' },
    { id: 'bags', label: 'Backpacks & accessories', subcategories: ['Kids Accessories'], preferredProductId: 'mw-jelly-backpack' },
    { id: 'birthday-favours', label: 'Birthday favours', productIds: ['cg-kids-birthday-keychains'], subcategories: ['Kids Birthday Return Gifts'], preferredProductId: 'cg-kids-birthday-keychains' },
  ],
  searchPlaceholder: 'Search toys, stationery, gifts or product IDs',
  catalogueKicker: 'KIDS CATALOGUE',
  catalogueHeading: 'Find their next favourite.',
  catalogueDescription: 'Browse thoughtful ideas, then ask us to confirm the exact design, quantity and quotation.',
  enquiryHeading: 'Planning a little celebration?',
  enquiryText: 'Add the products and quantities you like to your enquiry list. We’ll help you put together one clear WhatsApp quotation request.',
}

const returnGiftsPage: CollectionPageConfig = {
  id: 'return-gifts',
  label: 'Return Gifts',
  seoTitle: 'Return Gifts for Weddings, Festivals and Celebrations',
  seoDescription: 'Explore traditional Indian return gifts, pooja pieces, wedding favours, potlis and thoughtful keepsakes from RARA Moments.',
  kicker: 'A SMALL THANK YOU, BEAUTIFULLY GIVEN',
  heading: 'A little gift',
  headingAccent: 'of gratitude.',
  introduction: 'Thoughtful pieces for weddings, pooja, haldi, mehndi, baby showers and festive gatherings, chosen to make every guest feel remembered.',
  heroProductId: 'cg-bangle-bindi-mehndi-hamper',
  featuredProductIds: ['cg-baby-shower-favour-hamper', 'cg-marathi-haldi-kumkum', 'rh-meenakari-pooja-thali', 'rh-decorated-diya'],
  filters: [
    { id: 'wedding', label: 'Wedding return gifts', occasions: ['Wedding'], preferredProductId: 'cg-bangle-bindi-mehndi-hamper' },
    { id: 'haldi-mehndi', label: 'Haldi & mehndi', occasions: ['Haldi', 'Mehendi'], preferredProductId: 'cg-marathi-haldi-kumkum' },
    { id: 'baby-shower', label: 'Baby shower favours', occasions: ['Baby Shower'], preferredProductId: 'cg-baby-shower-favour-hamper' },
    { id: 'birthday', label: 'Birthday return gifts', productIds: ['cg-kids-birthday-keychains'], preferredProductId: 'cg-kids-birthday-keychains' },
    { id: 'pooja', label: 'Pooja & religious gifts', subcategories: ['Pooja & Religious Gifts', 'Pooja Gifts'], preferredProductId: 'rh-meenakari-pooja-thali' },
    { id: 'hampers', label: 'Gift hampers & sets', productIds: ['cg-bangle-bindi-mehndi-hamper', 'cg-baby-shower-favour-hamper'], searchTags: ['gift hamper', 'gift box', 'gift basket', 'gift set'], preferredProductId: 'cg-baby-shower-favour-hamper' },
    { id: 'festive', label: 'Festive return gifts', occasions: ['Festival'], preferredProductId: 'rh-decorated-diya' },
    { id: 'pouches', label: 'Potlis & pouches', subcategories: ['Potlis and Pouches'], preferredProductId: 'cg-festive-coin-pouch-set' },
    { id: 'traditional', label: 'Traditional keepsakes', subcategories: ['Traditional Indian Gifts', 'Traditional Gift Sets', 'Decorative Gift Items'], preferredProductId: 'cg-minakari-chowki' },
  ],
  searchPlaceholder: 'Search by gift, occasion or product ID',
  catalogueKicker: 'RETURN GIFTS CATALOGUE',
  catalogueHeading: 'Choose a thoughtful thank you.',
  catalogueDescription: 'Browse occasion gifts and designs. Product details and quotation are confirmed with you.',
  enquiryHeading: 'Planning gifts for your guests?',
  enquiryText: 'Choose the pieces you like and add them to one enquiry list. Tell us your occasion and quantity when you request a quote.',
}

const hamperBasketsPage: CollectionPageConfig = {
  id: 'hamper-baskets',
  label: 'Hamper Baskets',
  seoTitle: 'Hamper Baskets and Korai Gift Containers',
  seoDescription: 'Browse hamper baskets, decorative gift containers and Korai eco-friendly baskets from RARA Moments. Request a quotation on WhatsApp.',
  kicker: 'THOUGHTFUL CONTAINERS, BEAUTIFULLY GIFTED',
  heading: 'A lovely home',
  headingAccent: 'for every gift.',
  introduction: 'Explore decorative hamper baskets and boxes, along with handwoven Korai containers for celebrations, gifting and keepsakes.',
  heroProductId: 'hb-pdf-baskets-p002',
  featuredProductIds: ['hb-pdf-baskets-p002', 'hb-pdf-trunk-baskets-trays-p030', 'hb-korai-korai-mat-basket', 'hb-korai-square-brocade-korai-box'],
  filters: [
    { id: 'baskets', label: 'Baskets', subcategories: ['Baskets'], preferredProductId: 'hb-pdf-baskets-p002' },
    { id: 'korai', label: 'Korai (Eco-Friendly)', subcategories: ['Korai (Eco-Friendly)'], preferredProductId: 'hb-korai-korai-mat-basket' },
  ],
  searchPlaceholder: 'Search baskets, gift boxes, Korai or product IDs',
  catalogueKicker: 'HAMPER BASKETS CATALOGUE',
  catalogueHeading: 'Find the right way to present it.',
  catalogueDescription: 'Browse baskets and eco-friendly Korai containers. Product details and quotation are confirmed with you.',
  enquiryHeading: 'Putting together a thoughtful hamper?',
  enquiryText: 'Choose the baskets or containers you like and add them to one enquiry list. Share your occasion and quantity when you request a quote.',
}

function matchesFilter(product: Product, filter: CollectionFilter) {
  return Boolean(
    filter.productIds?.includes(product.id)
    || filter.subcategories?.includes(product.subcategory)
    || filter.searchTags?.some((tag) => product.searchTags?.includes(tag))
    || filter.occasions?.some((occasion) => product.occasions.includes(occasion)),
  )
}

function SupplierCollectionPage({ config }: { config: CollectionPageConfig }) {
  const { params, page, setPage, updateParams } = useCatalogueQuery()
  const search = params.get('q') ?? ''
  const activeFilter = params.get('filter') ?? 'all'
  const collectionProducts = useMemo(() => products.filter((product) => product.collectionIds?.includes(config.id)), [config.id])
  const heroProduct = collectionProducts.find((product) => product.id === config.heroProductId) ?? collectionProducts[0]
  const featured = config.featuredProductIds
    .map((id) => collectionProducts.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product))
    .slice(0, 4)
  const currentFilter = config.filters.find((filter) => filter.id === activeFilter)
  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return collectionProducts.filter((product) => {
      const categoryMatch = !currentFilter || matchesFilter(product, currentFilter)
      const searchable = `${product.name} ${customerFacingProductId(product)} ${product.id} ${product.supplierProductId ?? ''} ${product.subcategory} ${product.description} ${product.occasions.join(' ')} ${(product.searchTags ?? []).join(' ')}`.toLowerCase()
      return categoryMatch && (!term || searchable.includes(term))
    })
  }, [collectionProducts, currentFilter, search])
  const pageSize = 24
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / pageSize))
  const pageProducts = visibleProducts.slice((page - 1) * pageSize, page * pageSize)

  useEffect(() => { if (page > pageCount) setPage(pageCount, true) }, [page, pageCount, setPage])

  const browseFilter = (id: string) => {
    updateParams({ filter: id === 'all' ? null : id, page: null })
    document.getElementById('supplier-collection-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (!heroProduct) return null

  return <main className="page-main supplier-collection-page">
    <Seo title={config.seoTitle} description={config.seoDescription} />
    <section className={`page-hero supplier-collection-hero ${config.id === 'baby-kids' ? 'page-hero-kids' : 'page-hero-returns'}`}>
      <div className="wrap">
        <span className="eyebrow"><Sparkles size={13} /> {config.kicker}</span>
        <h1>{config.heading}<br /><em>{config.headingAccent}</em></h1>
        <p>{config.introduction}</p>
        <div className="hero-actions">
          <button className="button button-dark" type="button" onClick={() => document.getElementById('supplier-collection-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>Browse the collection <ArrowDown size={15} /></button>
          <Link className="button button-outline" to="/quote">Start an enquiry <ArrowRight size={15} /></Link>
        </div>
        <div className="crumb"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{config.label}</span></div>
      </div>
      <div className="page-hero-art"><img src={heroProduct.image} alt={`${customerFacingProductName(heroProduct)} from the ${config.label} catalogue`} fetchPriority="high" decoding="async" /></div>
    </section>

    <section className="wrap supplier-category-section">
      <SectionHeading kicker="BROWSE BY COLLECTION" title={config.id === 'baby-kids' ? 'A little something for every age.' : 'Find a gift for your occasion.'} text={config.id === 'baby-kids' ? 'Explore playful finds, practical gifts and celebration favours by type.' : 'Explore thoughtful gifts for the celebrations and traditions you share.'} />
      <div className="supplier-category-grid">
        {config.filters.map((filter, index) => {
          const matches = collectionProducts.filter((product) => matchesFilter(product, filter))
          const imageProduct = collectionProducts.find((product) => product.id === filter.preferredProductId) ?? matches[0]
          if (!imageProduct || matches.length === 0) return null
          return <button className="supplier-category-card" type="button" key={filter.id} onClick={() => browseFilter(filter.id)} aria-label={`Browse ${filter.label}, ${matches.length} products`}>
            <img src={imageProduct.image} alt={`${filter.label} product from the RARA Moments catalogue`} loading="lazy" decoding="async" />
            <span className="supplier-category-shade"></span>
            <span className="supplier-category-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="supplier-category-copy"><small>{matches.length} {matches.length === 1 ? 'PIECE' : 'PIECES'}</small><b>{filter.label}</b></span>
            <span className="supplier-category-arrow"><ArrowUpRight size={16} /></span>
          </button>
        })}
      </div>
    </section>

    <section className="supplier-featured-section">
      <div className="wrap">
        <SectionHeading kicker="A FEW LOVELY PLACES TO BEGIN" title={config.id === 'baby-kids' ? 'A few favourites for little ones.' : 'Thoughtful pieces, chosen with care.'} text="Every product is available to enquire about. We confirm exact details and pricing with you." />
        <div className="product-grid">{featured.map((product) => <ProductCard product={product} key={product.id} />)}</div>
      </div>
    </section>

    <section className="wrap supplier-catalogue-section" id="supplier-collection-catalogue">
      <SectionHeading kicker={config.catalogueKicker} title={config.catalogueHeading} text={`${config.catalogueDescription} ${collectionProducts.length} products to explore.`} />
      <div className="supplier-catalogue-controls">
        <label className="bags-search supplier-search"><Search size={18} /><input value={search} onChange={(event) => updateParams({ q: event.target.value, page: null })} placeholder={config.searchPlaceholder} aria-label={`Search ${config.label} products`} /></label>
        <label className="supplier-filter-select"><span className="sr-only">Filter by collection</span><select value={activeFilter} onChange={(event) => browseFilter(event.target.value)}><option value="all">All {config.label.toLowerCase()}</option>{config.filters.map((filter) => <option key={filter.id} value={filter.id}>{filter.label}</option>)}</select></label>
        <span className="supplier-result-count">{visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}</span>
      </div>
      <div className="bags-filter-chips supplier-filter-chips" aria-label={`Filter ${config.label} products`}>
        <button type="button" className={activeFilter === 'all' ? 'is-selected' : ''} onClick={() => browseFilter('all')}>All styles</button>
        {config.filters.map((filter) => <button type="button" key={filter.id} className={activeFilter === filter.id ? 'is-selected' : ''} onClick={() => browseFilter(filter.id)}>{filter.label}</button>)}
      </div>
      {visibleProducts.length > 0 ? <><div className="product-grid supplier-product-grid">{pageProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div>{pageCount > 1 && <CataloguePagination page={page} pageCount={pageCount} productCount={visibleProducts.length} ariaLabel={`${config.label} catalogue pages`} targetId="supplier-collection-catalogue" onPageChange={setPage} />}</> : <div className="empty-panel"><Search size={24} /><h3>No pieces match that search.</h3><p>Try a different product name or choose another collection.</p><button type="button" className="button button-dark" onClick={() => updateParams({ q: null, filter: null, page: null })}>Show all products <ArrowRight size={15} /></button></div>}
    </section>

    <section className="wrap bags-enquiry-banner supplier-enquiry-banner">
      <div><span className="eyebrow">A THOUGHTFUL SELECTION, MADE SIMPLE</span><h2>{config.enquiryHeading}</h2><p>{config.enquiryText}</p></div>
      <Link to="/quote" className="button button-dark">Review your enquiry list <ArrowRight size={16} /></Link>
    </section>
  </main>
}

export function BabyKidsPage() {
  return <SupplierCollectionPage config={kidsPage} />
}

export function ReturnGiftsPage() {
  return <SupplierCollectionPage config={returnGiftsPage} />
}

export function HamperBasketsPage() {
  return <SupplierCollectionPage config={hamperBasketsPage} />
}
