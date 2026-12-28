import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowRight, Search, Sparkles } from 'lucide-react'
import { products } from '../data/catalog'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'

const bagProducts = products.filter((product) => product.collectionIds?.includes('bags-accessories'))
const categoryOrder = ['Potli Bags', 'Ethnic Handbags', 'Wedding & Festive Pouches', 'Coin & Money Pouches', 'Wallets', 'Tote & Jute Bags', 'Cosmetic Bags', 'Jewellery Organizers', 'Gift Bags & Packaging', 'Other Relevant Accessories']
const categoryNames = categoryOrder.filter((category) => bagProducts.some((product) => product.subcategory === category))
const featuredProducts = ['2099', '2077', '754', '174']
  .map((supplierProductId) => bagProducts.find((product) => product.supplierProductId === supplierProductId))
  .filter((product) => product !== undefined)

export function BagsAccessoriesPage() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All bags & accessories')
  const [page, setPage] = useState(1)

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return bagProducts.filter((product) => {
      const matchesCategory = selectedCategory === 'All bags & accessories' || product.subcategory === selectedCategory
      const specs = (product.verifiedSpecifications ?? []).map((specification) => `${specification.label} ${specification.value}`).join(' ')
      const searchable = `${product.name} ${product.id} ${product.supplierProductId ?? ''} ${product.subcategory} ${product.description} ${specs}`.toLowerCase()
      return matchesCategory && (!term || searchable.includes(term))
    })
  }, [search, selectedCategory])
  const pageSize = 24
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / pageSize))
  const pageProducts = visibleProducts.slice((page - 1) * pageSize, page * pageSize)

  const setCategoryAndBrowse = (category: string) => {
    setSelectedCategory(category)
    setPage(1)
    document.getElementById('bags-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const browseAll = () => document.getElementById('bags-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const heroProduct = bagProducts.find((product) => product.supplierProductId === '2099') ?? bagProducts[0]
  const secondHeroProduct = bagProducts.find((product) => product.supplierProductId === '2207') ?? bagProducts[1]

  return <main className="page-main bags-accessories-page">
    <Seo title="Bags & Accessories Catalogue" description="Explore RARA Moments' curated bags, potlis, pouches, totes, organisers and gifting accessories. Add products to an enquiry list and request a quotation on WhatsApp." />
    <section className="bags-hero">
      <div className="wrap bags-hero-inner">
        <div className="bags-hero-copy">
          <span className="eyebrow"><Sparkles size={13} /> THE RARA MOMENTS COLLECTION</span>
          <h1>Carry a little<br /><em>celebration.</em></h1>
          <p>Thoughtful bags and accessories for weddings, festive moments, gifting and everyday use. Explore the catalogue and ask us for a quote on the pieces you love.</p>
          <div className="bags-hero-actions"><button type="button" onClick={browseAll} className="button button-dark">Explore the collection <ArrowDown size={15} /></button><Link to="/quote" className="button button-outline">Start an enquiry <ArrowRight size={15} /></Link></div>
          <div className="bags-hero-signoff">Wrapped with Grace <span>·</span> Handcrafted with Love</div>
        </div>
        <div className="bags-hero-art" aria-label="Featured RARA Moments bags and accessories">
          <div className="bags-hero-main-photo"><img src={heroProduct.image} alt={`${heroProduct.name} from the RARA Moments catalogue`} fetchPriority="high" /></div>
          <div className="bags-hero-small-photo"><img src={secondHeroProduct.image} alt={`${secondHeroProduct.name} from the RARA Moments catalogue`} /></div>
          <span className="bags-hero-note">A thoughtful detail<br />for every moment</span>
          <span className="bags-hero-orbit bags-hero-orbit-one"></span><span className="bags-hero-orbit bags-hero-orbit-two"></span>
        </div>
      </div>
    </section>

    <section className="wrap bags-category-section">
      <SectionHeading kicker="FIND YOUR FAVOURITE" title="A place for every little treasure." text="Browse by style, then add one or more pieces to your enquiry list." />
      <div className="bags-category-grid">
        {categoryNames.map((category, index) => {
          const categoryProducts = bagProducts.filter((product) => product.subcategory === category)
          const image = categoryProducts[0]
          return <button className="bags-category-card" type="button" key={category} onClick={() => setCategoryAndBrowse(category)} aria-label={`Browse ${category}, ${categoryProducts.length} products`}>
            <img src={image.image} alt={`${category} from the RARA Moments catalogue`} loading="lazy" decoding="async" />
            <span className="bags-category-shade"></span><span className="bags-category-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="bags-category-copy"><small>{categoryProducts.length} {categoryProducts.length === 1 ? 'PIECE' : 'PIECES'}</small><b>{category}</b></span><span className="bags-category-arrow"><ArrowRight size={16} /></span>
          </button>
        })}
      </div>
    </section>

    <section className="bags-featured-section">
      <div className="wrap">
        <SectionHeading kicker="A FEW LOVELY PLACES TO BEGIN" title="Pieces made to be remembered." text="Explore a few catalogue favourites, then browse all available styles." />
        <div className="bags-featured-link"><button type="button" className="text-action" onClick={browseAll}>See every piece <ArrowRight size={15} /></button></div>
        <div className="product-grid">{featuredProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div>
      </div>
    </section>

    <section className="wrap bags-catalogue-section" id="bags-catalogue">
      <SectionHeading kicker="THE BAGS & ACCESSORIES CATALOGUE" title="Find the piece for your moment." text={`${bagProducts.length} supplier-listed catalogue ideas, available to enquire about. Details and pricing are confirmed for your selection.`} />
      <div className="bags-catalogue-controls">
        <label className="bags-search"><Search size={18} /><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} placeholder="Search bags, pouches, styles or product IDs" aria-label="Search bags and accessories" /></label>
        <label className="bags-select-wrap"><span className="sr-only">Filter by category</span><select value={selectedCategory} onChange={(event) => { setSelectedCategory(event.target.value); setPage(1) }}><option>All bags & accessories</option>{categoryNames.map((category) => <option key={category}>{category}</option>)}</select></label>
        <span className="bags-result-count">{visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}</span>
      </div>
      <div className="bags-filter-chips" aria-label="Filter bags by category">
        <button type="button" className={selectedCategory === 'All bags & accessories' ? 'is-selected' : ''} onClick={() => setCategoryAndBrowse('All bags & accessories')}>All styles</button>
        {categoryNames.map((category) => <button type="button" key={category} className={selectedCategory === category ? 'is-selected' : ''} onClick={() => setCategoryAndBrowse(category)}>{category}</button>)}
      </div>
      {visibleProducts.length > 0 ? (
        <>
          <div className="product-grid bags-product-grid">{pageProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div>
          {pageCount > 1 && <nav className="catalog-pagination" aria-label="Bags catalogue pages">
            <button type="button" disabled={page === 1} onClick={() => { setPage((current) => Math.max(1, current - 1)); document.getElementById('bags-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>Previous</button>
            <span>Page {page} of {pageCount} · {visibleProducts.length} products</span>
            <button type="button" disabled={page === pageCount} onClick={() => { setPage((current) => Math.min(pageCount, current + 1)); document.getElementById('bags-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>Next</button>
          </nav>}
        </>
      ) : <div className="empty-panel"><Search size={24} /><h3>No pieces match that search.</h3><p>Try another name or choose a different category.</p><button type="button" className="button button-dark" onClick={() => { setSearch(''); setSelectedCategory('All bags & accessories'); setPage(1) }}>Show all bags & accessories <ArrowRight size={15} /></button></div>}
    </section>

    <section className="wrap bags-enquiry-banner">
      <div><span className="eyebrow">A THOUGHTFUL SELECTION, MADE SIMPLE</span><h2>Have a few favourites in mind?</h2><p>Add the products and quantities you like to your enquiry list. We’ll help confirm the details and prepare a quotation with you on WhatsApp.</p></div>
      <Link to="/quote" className="button button-dark">Review your enquiry list <ArrowRight size={16} /></Link>
    </section>
  </main>
}
