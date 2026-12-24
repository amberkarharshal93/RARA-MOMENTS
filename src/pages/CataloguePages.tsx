import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowRight, Check, Minus, Plus, Sparkles, Trash2 } from 'lucide-react'
import { categories, collectionDefinitions, imageUrl, occasions, products } from '../data/catalog'
import { useQuote } from '../context/QuoteContext'
import { useWishlist } from '../context/WishlistContext'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'
import { openWhatsApp } from '../utils/whatsapp'

export function ShopPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'All gifts'
  const query = params.get('q') ?? ''
  const collection = params.get('collection') ?? ''
  const wishlistOnly = params.get('wishlist') === '1'
  const maxBudget = Number(params.get('maxBudget')) || null
  const [search, setSearch] = useState(query)
  const [selectedOccasion, setSelectedOccasion] = useState(params.get('occasion') ?? 'All occasions')
  const [subcategory, setSubcategory] = useState(params.get('subcategory') ?? 'All subcategories')
  const [productTypeFilter, setProductTypeFilter] = useState(params.get('type') ?? 'any')
  const [giftType, setGiftType] = useState('any')
  const [customisation, setCustomisation] = useState('any')
  const { ids: savedIds } = useWishlist()
  const selectedCollection = collectionDefinitions.find((item) => item.label === category)
  const subcategoryOptions = selectedCollection
    ? [...selectedCollection.subcategories]
    : Array.from(new Set(products.map((product) => product.subcategory))).sort()
  const shown = useMemo(() => products.filter((product) => {
    const categoryMatch = category === 'All gifts' || Boolean(selectedCollection && product.collectionIds?.includes(selectedCollection.id))
    const term = search.toLowerCase().trim()
    const searchMatch = !term || `${product.name} ${product.id} ${product.category} ${product.subcategory} ${product.description} ${product.occasions.join(' ')} ${product.productType ?? ''} ${(product.collectionTags ?? []).join(' ')} ${(product.searchTags ?? []).join(' ')}`.toLowerCase().includes(term)
    const occasionMatch = selectedOccasion === 'All occasions' || product.occasions.includes(selectedOccasion)
    // Prices are quote-based and no verified product prices are stored, so budget is never used to hide products.
    const budgetMatch = true
    const subcategoryMatch = subcategory === 'All subcategories' || product.subcategory === subcategory
    const typeMatch = giftType === 'any' || (product.giftingType ?? 'personal') === giftType || product.giftingType === 'both'
    const productTypeMatch = productTypeFilter === 'any' || product.productType === productTypeFilter
    const customMatch = customisation === 'any' || (product.customisationStatus ?? 'not-confirmed') === customisation
    const collectionMatch = !collection || (product.collectionTags ?? []).includes(collection)
    const wishlistMatch = !wishlistOnly || savedIds.includes(product.id)
    return categoryMatch && searchMatch && occasionMatch && budgetMatch && subcategoryMatch && typeMatch && productTypeMatch && customMatch && collectionMatch && wishlistMatch
  }), [category, selectedCollection, search, selectedOccasion, subcategory, productTypeFilter, giftType, customisation, collection, wishlistOnly, savedIds])
  const [page, setPage] = useState(1)
  const pageSize = 24
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize))
  const visibleProducts = shown.slice((page - 1) * pageSize, page * pageSize)
  useEffect(() => { setPage(1) }, [shown])
  const updateCategory = (next: string) => {
    const nextParams = new URLSearchParams(params)
    if (next === 'All gifts') nextParams.delete('category')
    else nextParams.set('category', next)
    nextParams.delete('subcategory')
    setSubcategory('All subcategories')
    setParams(nextParams)
  }
  const clearFilters = () => {
    setSearch('')
    setSelectedOccasion('All occasions')
    setSubcategory('All subcategories')
    setProductTypeFilter('any')
    setGiftType('any')
    setCustomisation('any')
    setParams(new URLSearchParams())
  }
  return <main className="page-main">
    <Seo title={wishlistOnly ? 'Saved Gifts' : category === 'All gifts' ? 'Shop the Gift Collection' : category} description={`Explore thoughtful ${category.toLowerCase()} and gifting inspiration from RARA Moments. Ask us for a personal quote.`} />
    <section className="page-hero page-hero-shop"><div className="wrap"><span className="eyebrow">A COLLECTION OF LITTLE MOMENTS</span><h1>Gifts to make<br /><em>memories of.</em></h1><p>Thoughtfully chosen details for celebrations, keepsakes and meaningful gestures.</p><div className="crumb"><Link to="/">Home</Link><span>/</span><span>Shop</span></div></div><div className="page-hero-art"><img src={imageUrl('products/woven-colourful-round-boxes.jpg')} alt="Colourful woven round gift boxes" fetchPriority="high" decoding="async" /></div></section>
    <section className="wrap shop-page-content"><SectionHeading kicker={wishlistOnly ? 'YOUR SAVED IDEAS' : 'EXPLORE THE COLLECTION'} title={wishlistOnly ? 'Gifts you have saved.' : category === 'All gifts' ? 'Find your thoughtful little something.' : category} text="Browse catalogue photographs and send us a quote request. We confirm product details, price and availability with you." />
      {maxBudget && <p className="budget-request-note">Budget request: under ₹{maxBudget.toLocaleString('en-IN')}. Product prices are quote-based, so this request does not filter by unverified prices.</p>}
      <div className="shop-filters"><label className="collection-search"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search gifts, IDs or occasions…" aria-label="Search catalogue" /></label><select aria-label="Filter by category" value={category} onChange={(e) => updateCategory(e.target.value)}><option>All gifts</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by subcategory" value={subcategory} onChange={(e) => setSubcategory(e.target.value)}><option>All subcategories</option>{subcategoryOptions.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by occasion" value={selectedOccasion} onChange={(e) => setSelectedOccasion(e.target.value)}><option>All occasions</option>{occasions.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by product type" value={productTypeFilter} onChange={(e) => setProductTypeFilter(e.target.value)}><option value="any">All product types</option>{Array.from(new Set(products.map((product) => product.productType).filter((item): item is string => Boolean(item)))).sort().map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by gifting type" value={giftType} onChange={(e) => setGiftType(e.target.value)}><option value="any">Personal & corporate</option><option value="personal">Personal gifting</option><option value="corporate">Corporate gifting</option></select><select aria-label="Filter by personalisation" value={customisation} onChange={(e) => setCustomisation(e.target.value)}><option value="any">Any customisation</option><option value="available">Confirmed customisation</option><option value="not-confirmed">Ask about customisation</option><option value="not-available">Not customisable</option></select><span className="result-count">{shown.length} catalogue {shown.length === 1 ? 'option' : 'options'}</span><button type="button" className="clear-filters" onClick={clearFilters}>Clear filters</button></div>
      <div className="category-chips shop-category-chips"><button className={category === 'All gifts' ? 'selected' : ''} onClick={() => updateCategory('All gifts')}>All gifts</button>{categories.map((item) => <button key={item} className={category === item ? 'selected' : ''} onClick={() => updateCategory(item)}>{item}</button>)}</div>
      {shown.length ? (
        <>
          <div className="product-grid">{visibleProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div>
          {pageCount > 1 && <nav className="catalog-pagination" aria-label="Catalogue pages">
            <button type="button" disabled={page === 1} onClick={() => { setPage((current) => Math.max(1, current - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Previous</button>
            <span>Page {page} of {pageCount} · {shown.length} gifts</span>
            <button type="button" disabled={page === pageCount} onClick={() => { setPage((current) => Math.min(pageCount, current + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Next</button>
          </nav>}
        </>
      ) : (
        <div className="empty-panel"><Sparkles /><h3>{wishlistOnly && !savedIds.length ? 'No saved gifts yet.' : 'We’ll help you find the right piece.'}</h3><p>{wishlistOnly && !savedIds.length ? 'Tap the heart on any gift to save it here.' : 'There are no catalogue items listed in this collection yet. Ask us about a custom selection.'}</p><Link to="/shop" className="button button-dark">Explore gifts <ArrowRight size={15} /></Link></div>
      )}
      <div className="catalogue-note"><Sparkles size={18} /><p><b>Looking for something specific?</b> Product photos are catalogue previews. Ask us to confirm the exact design, specifications, price and availability for your quantity.</p><Link to="/contact" className="text-action">Talk to us <ArrowRight size={15} /></Link></div>
    </section>
  </main>
}

export function OccasionPage() {
  const [params, setParams] = useSearchParams()
  const selected = params.get('occasion') ?? 'Wedding'
  const filtered = products.filter((product) => product.occasions.includes(selected))
  return <main className="page-main">
    <Seo title={`Gifts for ${selected}`} description={`Thoughtful gifts and keepsake ideas for ${selected.toLowerCase()} celebrations from RARA Moments.`} />
    <section className="page-hero page-hero-occasion"><div className="wrap"><span className="eyebrow">A GIFT FOR EVERY MOMENT</span><h1>For the moments<br />that <em>bring us together.</em></h1><p>A thoughtful gift makes a lovely occasion feel even more like yours.</p><div className="crumb"><Link to="/">Home</Link><span>/</span><span>Occasions</span></div></div><div className="page-hero-art"><img src={imageUrl('products/wooden-scenic-round-box.jpg')} alt="Scenic wooden keepsake gift boxes" fetchPriority="high" decoding="async" /></div></section>
    <section className="wrap occasion-page-content"><div className="occasion-select"><span className="eyebrow">CHOOSE YOUR MOMENT</span><div>{occasions.map((item) => <button key={item} className={selected === item ? 'selected' : ''} onClick={() => { const next = new URLSearchParams(params); next.set('occasion', item); setParams(next) }}>{item}</button>)}</div></div><SectionHeading kicker={`THOUGHTFUL IDEAS FOR ${selected.toUpperCase()}`} title="Made for your moment." text="Browse catalogue ideas for your celebration. Ask us to confirm exact details and availability." />{filtered.length ? <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-panel"><h3>Let’s curate something for {selected.toLowerCase()}.</h3><p>Share what you’re celebrating and we’ll help with ideas from the catalogue.</p><Link to="/contact" className="button button-dark">Ask for ideas <ArrowRight size={15} /></Link></div>}</section>
  </main>
}

export function ProductPage() {
  const { id = '' } = useParams()
  const product = products.find((item) => item.id === id)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { add } = useQuote()
  if (!product) return <main className="wrap not-found"><Seo title="Gift not found" description="Browse thoughtful gifts from RARA Moments." /><span className="eyebrow">A LITTLE DETOUR</span><h1>This gift is still being wrapped.</h1><Link to="/shop" className="button button-dark">Back to the collection <ArrowRight size={15} /></Link></main>
  const related = products.filter((item) => item.id !== product.id && (item.category === product.category || item.occasions.some((occasion) => product.occasions.includes(occasion)))).slice(0, 4)
  return <main className="page-main product-detail-page"><Seo title={product.name} description={`${product.description} Ask RARA Moments for a quote and current availability.`} />
    <div className="wrap crumb product-crumb"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{product.name}</span></div>
    <section className="wrap product-detail"><div className="product-detail-image"><img src={product.image} alt={product.name} fetchPriority="high" decoding="async" /><span className="image-label">{product.imageQualityStatus === 'low-resolution-review' ? 'Catalogue preview · image review' : 'Catalogue photograph'}</span>{product.additionalImages && product.additionalImages.length > 0 && <div className="product-image-gallery" aria-label={`${product.name} additional product images`}>{product.additionalImages.map((image, index) => <img key={image} src={image} alt={`${product.name}, additional view ${index + 2}`} loading="lazy" decoding="async" />)}</div>}</div><div className="product-detail-copy"><span className="eyebrow">{product.category.toUpperCase()} · {product.subcategory.toUpperCase()}</span><h1>{product.name}</h1><p className="product-detail-description">{product.description}</p>{product.customisationNote && <div className="product-customisation-note"><b>Customisation to ask about</b><p>{product.customisationNote}</p></div>}<div className="detail-rule"></div><div className="detail-meta"><span>Price</span><b>Price on request</b></div><div className="detail-meta"><span>Minimum order</span><b>To be confirmed</b></div><div className="detail-meta"><span>Availability</span><b>To be confirmed</b></div>{product.sourceReference && <div className="detail-meta"><span>Catalogue reference</span><b>{product.sourceReference}</b></div>}<p className="detail-context">Every celebration is a little different. We’ll confirm product details, quantity and pricing with you.</p><label className="quantity-label">Quantity<div className="quantity-stepper"><button aria-label="Reduce quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={15} /></button><input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))} /><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={15} /></button></div></label><button className={`button button-dark detail-add ${added ? 'added' : ''}`} onClick={() => { add(product.id, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 1400) }}>{added ? <><Check size={16} /> Added to quote selection</> : <>Add to quote <ArrowRight size={16} /></>}</button><Link className="detail-contact" to="/contact">Have a question about this piece? <ArrowRight size={14} /></Link><div className="occasion-tags">{product.occasions.map((tag) => <Link key={tag} to={`/occasions?occasion=${encodeURIComponent(tag)}`}>{tag}</Link>)}</div></div></section>
    <section className="wrap related-products"><SectionHeading kicker="YOU MAY ALSO LIKE" title="Keep exploring." link="See all gifts" /><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} compact />)}</div></section>
  </main>
}

export function QuotePage() {
  const { lines, setQuantity, remove, clear } = useQuote()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [giftingType, setGiftingType] = useState('')
  const [occasion, setOccasion] = useState('')
  const [extra, setExtra] = useState('')
  const items = lines.map((line) => ({ ...line, product: products.find((product) => product.id === line.productId) })).filter((item) => item.product)
  const total = lines.reduce((sum, line) => sum + line.quantity, 0)
  const sendQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const siteBase = `${window.location.origin}${window.location.pathname}`
    const selected = items.map(({ product, quantity }) => product
      ? `• ${product.name} (ID: ${product.id}) — quantity: ${quantity}\n  ${siteBase}#/products/${product.id}`
      : '').filter(Boolean).join('\n')
    openWhatsApp([
      'Hello RARA Moments, I would like a quote for these gifts.',
      name && `Name: ${name}`, phone && `Phone: ${phone}`, email && `Email: ${email}`,
      giftingType && `Gifting type: ${giftingType}`, occasion && `Occasion: ${occasion}`,
      `Selected products:\n${selected}`, extra && `Additional requirements: ${extra}`,
    ].filter(Boolean).join('\n'))
  }
  return <main className="page-main quote-page"><Seo title="Your Quote Selection" description="Review your selected gifts and share your details to request a RARA Moments quotation." />
    <section className="page-hero page-hero-simple"><div className="wrap"><span className="eyebrow">A THOUGHTFUL SELECTION</span><h1>Your quote, <em>your way.</em></h1><p>Bring a few favourites together and tell us a little about what you’re planning.</p><div className="crumb"><Link to="/">Home</Link><span>/</span><span>Quote selection</span></div></div></section>
    <section className="wrap quote-layout"><div className="quote-items-panel"><div className="quote-panel-heading"><div><span className="eyebrow">YOUR SELECTION</span><h2>{total} {total === 1 ? 'gift' : 'gifts'} selected</h2></div>{items.length > 0 && <button className="clear-button" onClick={clear}><Trash2 size={14} /> Clear selection</button>}</div>
      {items.length ? <div className="quote-items">{items.map(({ product, quantity: qty }) => product && <article className="quote-line" key={product.id}><Link to={`/products/${product.id}`} className="quote-line-image"><img src={product.image} alt={product.name} loading="lazy" decoding="async" /></Link><div className="quote-line-copy"><span className="eyebrow">{product.category} · {product.id}</span><Link to={`/products/${product.id}`}>{product.name}</Link><small>Price and availability are confirmed in your quote.</small></div><div className="quote-line-controls"><div className="quantity-stepper"><button aria-label={`Reduce ${product.name}`} onClick={() => setQuantity(product.id, qty - 1)}><Minus size={14} /></button><input aria-label={`${product.name} quantity`} type="number" min="1" step="1" value={qty} onChange={(e) => setQuantity(product.id, Number(e.target.value) || 1)} /><button aria-label={`Increase ${product.name}`} onClick={() => setQuantity(product.id, qty + 1)}><Plus size={14} /></button></div><button className="remove-line" onClick={() => remove(product.id)}><Trash2 size={14} /> Remove</button></div></article>)}</div> : <div className="quote-empty"><span className="empty-gift"><Sparkles /></span><h3>Your selection starts here.</h3><p>Save pieces that catch your eye and bring them together in one quote.</p><Link to="/shop" className="button button-dark">Explore gifts <ArrowRight size={15} /></Link></div>}
      <Link className="continue-shopping" to="/shop"><ArrowRight className="back-arrow" size={14} /> Continue exploring</Link>
      </div>
      {items.length > 0 && <aside className="quote-form-panel"><span className="eyebrow">LET’S PLAN SOMETHING LOVELY</span><h2>Tell us a little <em>more.</em></h2><p>Complete your details to open a prefilled WhatsApp message with your selection.</p><form className="enquiry-form" onSubmit={sendQuote}><label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="How should we address you?" /></label><div className="form-two"><label>Phone number<input required type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your preferred number" /></label><label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Optional" /></label></div><label>Gifting for<select value={giftingType} onChange={(e) => setGiftingType(e.target.value)}><option value="">Choose if known</option><option>Personal gifting</option><option>Corporate gifting</option><option>Both / not sure yet</option></select></label><label>What are you celebrating?<select required value={occasion} onChange={(e) => setOccasion(e.target.value)}><option value="" disabled>Select an occasion</option>{occasions.map((item) => <option key={item}>{item}</option>)}</select></label><label>Anything else we should know?<textarea rows={4} value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="Date, location or a little about your vision…" /></label><button className="button button-dark form-submit">Continue in WhatsApp <ArrowRight size={15} /></button><small className="form-disclaimer">WhatsApp opens a message draft. Please review it and press Send in WhatsApp. This website does not receive or store the message.</small></form></aside>}
    </section>
  </main>
}
