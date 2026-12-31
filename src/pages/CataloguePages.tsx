import { useEffect, useMemo, useRef, useState, type FormEvent, type TouchEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowRight, Check, Minus, Plus, Search, Sparkles, Trash2, X } from 'lucide-react'
import { categories, collectionDefinitions, imageUrl, occasions, products } from '../data/catalog'
import { useQuote } from '../context/QuoteContext'
import { ProductCard, ProductVisual, SectionHeading, Seo } from '../components/SiteChrome'
import { openWhatsApp, productEnquiryMessage, whatsappHref } from '../utils/whatsapp'

export function ShopPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'All gifts'
  const query = params.get('q') ?? ''
  const collection = params.get('collection') ?? ''
  const [search, setSearch] = useState(query)
  const selectedCollection = collectionDefinitions.find((item) => item.label === category)
  const collectionInfo = collectionDefinitions.find((item) => item.id === collection)
  useEffect(() => setSearch(query), [query])

  const shown = useMemo(() => products.filter((product) => {
    const categoryMatch = category === 'All gifts' || Boolean(selectedCollection && product.collectionIds?.includes(selectedCollection.id))
    const term = search.toLowerCase().trim()
    const searchMatch = !term || `${product.name} ${product.id} ${product.category} ${product.subcategory} ${product.description} ${product.occasions.join(' ')} ${(product.searchTags ?? []).join(' ')}`.toLowerCase().includes(term)
    const collectionMatch = !collection || (product.collectionTags ?? []).includes(collection) || (product.collectionIds ?? []).includes(collection)
    return product.active && categoryMatch && searchMatch && collectionMatch
  }), [category, selectedCollection, search, collection])
  const [page, setPage] = useState(1)
  const pageSize = 24
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize))
  const visibleProducts = shown.slice((page - 1) * pageSize, page * pageSize)
  useEffect(() => { setPage(1) }, [shown])

  const updateCategory = (next: string) => {
    const nextParams = new URLSearchParams(params)
    if (next === 'All gifts') nextParams.delete('category')
    else nextParams.set('category', next)
    setParams(nextParams)
  }
  const clearFilters = () => {
    setSearch('')
    setParams(new URLSearchParams())
  }
  const pageTitle = collectionInfo?.label ?? category

  return <main className="page-main">
    <Seo title={category === 'All gifts' && !collection ? 'Shop the Gift Collection' : pageTitle} description={`Explore thoughtful ${pageTitle.toLowerCase()} and gifting inspiration from RARA Moments. Ask us about price and availability.`} />
    <section className="page-hero page-hero-shop"><div className="wrap"><span className="eyebrow">A COLLECTION OF LITTLE MOMENTS</span><h1>Gifts to make<br /><em>memories of.</em></h1><p>Thoughtfully chosen details for celebrations, keepsakes and meaningful gestures.</p><div className="crumb"><Link to="/">Home</Link><span>/</span><span>Shop</span></div></div><div className="page-hero-art"><img src={imageUrl('products/woven-colourful-round-boxes.jpg')} alt="Colourful woven round gift boxes" fetchPriority="high" decoding="async" /></div></section>
    <section className="wrap shop-page-content"><SectionHeading kicker={collectionInfo ? 'EXPLORE THIS COLLECTION' : 'EXPLORE THE COLLECTION'} title={collection === '' ? (category === 'All gifts' ? 'Find your thoughtful little something.' : category) : pageTitle} text="Browse catalogue photographs and enquire about any piece. Product details, price and availability are confirmed with you." />
      <div className="shop-filters"><label className="collection-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products or IDs…" aria-label="Search products" /></label><select aria-label="Filter by collection" value={category} onChange={(event) => updateCategory(event.target.value)}><option>All gifts</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><span className="result-count">{shown.length} {shown.length === 1 ? 'product' : 'products'}</span>{(category !== 'All gifts' || collection || search) && <button type="button" className="clear-filters" onClick={clearFilters}>Clear</button>}</div>
      {shown.length ? <>
        <div className="product-grid">{visibleProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div>
        {pageCount > 1 && <nav className="catalog-pagination" aria-label="Catalogue pages"><button type="button" disabled={page === 1} onClick={() => { setPage((current) => Math.max(1, current - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Previous</button><span>Page {page} of {pageCount} · {shown.length} products</span><button type="button" disabled={page === pageCount} onClick={() => { setPage((current) => Math.min(pageCount, current + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Next</button></nav>}
      </> : <div className="empty-panel"><Search /><h3>No products match that search.</h3><p>Try a different product name or browse the full catalogue.</p><button type="button" className="button button-dark" onClick={clearFilters}>Show all products <ArrowRight size={15} /></button></div>}
      <div className="catalogue-note"><Sparkles size={18} /><p><b>Looking for something specific?</b> Ask us to confirm the exact design, specifications, price and availability for your quantity.</p><Link to="/contact" className="text-action">Talk to us <ArrowRight size={15} /></Link></div>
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
  const productImages = product ? [product.image, ...(product.additionalImages ?? [])].filter((image): image is string => Boolean(image)) : []
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [zoomedImageIndex, setZoomedImageIndex] = useState<number | null>(null)
  const [zoomLevel, setZoomLevel] = useState(1)
  const pinchStartRef = useRef<{ distance: number; zoom: number } | null>(null)
  const closeLightboxRef = useRef<HTMLButtonElement | null>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const { add } = useQuote()
  useEffect(() => {
    if (zoomedImageIndex === null) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoomedImageIndex(null)
      else if (event.key === 'ArrowLeft' && productImages.length > 1) setZoomedImageIndex((index) => index === null ? null : (index - 1 + productImages.length) % productImages.length)
      else if (event.key === 'ArrowRight' && productImages.length > 1) setZoomedImageIndex((index) => index === null ? null : (index + 1) % productImages.length)
      else if ((event.key === '+' || event.key === '=') && zoomLevel < 3) setZoomLevel((level) => Math.min(3, level + 0.5))
      else if (event.key === '-' && zoomLevel > 1) setZoomLevel((level) => Math.max(1, level - 0.5))
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [zoomedImageIndex, productImages.length, zoomLevel])
  const isLightboxOpen = zoomedImageIndex !== null
  useEffect(() => {
    if (!isLightboxOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeLightboxRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      restoreFocusRef.current?.focus()
    }
  }, [isLightboxOpen])
  useEffect(() => { setZoomLevel(1); pinchStartRef.current = null }, [zoomedImageIndex])
  if (!product) return <main className="wrap not-found"><Seo title="Gift not found" description="Browse thoughtful gifts from RARA Moments." /><span className="eyebrow">A LITTLE DETOUR</span><h1>This gift is still being wrapped.</h1><Link to="/shop" className="button button-dark">Back to the collection <ArrowRight size={15} /></Link></main>
  const related = products.filter((item) => item.id !== product.id && (item.category === product.category || item.occasions.some((occasion) => product.occasions.includes(occasion)))).slice(0, 4)
  const enquiryHref = whatsappHref(productEnquiryMessage(product, quantity))
  const openImage = (index: number) => {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setZoomedImageIndex(index)
  }
  const closeImage = () => setZoomedImageIndex(null)
  const moveImage = (direction: number) => setZoomedImageIndex((index) => index === null || productImages.length < 2 ? index : (index + direction + productImages.length) % productImages.length)
  const handlePinchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length === 2) {
      const distance = Math.hypot(event.touches[0].clientX - event.touches[1].clientX, event.touches[0].clientY - event.touches[1].clientY)
      pinchStartRef.current = { distance, zoom: zoomLevel }
    }
  }
  const handlePinchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 2 || !pinchStartRef.current) return
    const distance = Math.hypot(event.touches[0].clientX - event.touches[1].clientX, event.touches[0].clientY - event.touches[1].clientY)
    setZoomLevel(Math.max(1, Math.min(3, pinchStartRef.current.zoom * distance / pinchStartRef.current.distance)))
  }
  return <main className="page-main product-detail-page"><Seo title={product.name} description={`${product.description} Ask RARA Moments for price and current availability.`} />
    <div className="wrap crumb product-crumb"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{product.name}</span></div>
    <section className="wrap product-detail">
      <div className="product-detail-image">
        {product.image && product.imageQualityStatus !== 'low-resolution-review' ? (
          <button className="product-image-zoom-trigger" type="button" aria-label={'View full-size image of ' + product.name} onClick={() => openImage(0)}>
            <ProductVisual product={product} priority />
          </button>
        ) : (
          <ProductVisual product={product} priority />
        )}
        {product.image && <span className="image-label">{product.imageQualityStatus === 'low-resolution-review' ? 'Catalogue preview' : 'Catalogue photograph · select to enlarge'}</span>}
        {product.additionalImages && product.additionalImages.length > 0 && (
          <div className="product-image-gallery" aria-label={product.name + ' additional product images'}>
            {product.additionalImages.map((image, index) => { const imageIndex = (product.image ? 1 : 0) + index; return <button key={`${image}-${index}`} type="button" className="product-gallery-thumb" aria-label={`Enlarge ${product.name}, image ${imageIndex + 1}`} onClick={() => openImage(imageIndex)}><img src={image} alt="" loading="lazy" decoding="async" /></button> })}
          </div>
        )}
      </div>
      <div className="product-detail-copy">
        <span className="eyebrow">{product.category.toUpperCase()}{product.subcategory ? ' · ' + product.subcategory.toUpperCase() : ''}</span>
        <h1>{product.name}</h1>
        {product.description && <p className="product-detail-description">{product.description}</p>}
        {product.verifiedSpecifications && product.verifiedSpecifications.length > 0 && (
          <section className="verified-product-specs" aria-label="Verified product details">
            <h2>Product details</h2>
            <dl>{product.verifiedSpecifications.map((specification, index) => <div key={specification.label + '-' + index}><dt>{specification.label}</dt><dd>{specification.value}</dd></div>)}</dl>
          </section>
        )}
        {product.customisationNote && <div className="product-customisation-note"><b>Customisation to ask about</b><p>{product.customisationNote}</p></div>}
        <div className="detail-rule"></div>
        <div className="detail-meta"><span>Product ID</span><b>{product.id}</b></div>
        <div className="detail-meta"><span>Price</span><b>Price on request</b></div>
        <p className="detail-context">We’ll confirm product details, quantity and pricing with you.</p>
        <label className="quantity-label">Quantity
          <div className="quantity-stepper">
            <button aria-label="Reduce quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={15} /></button>
            <input type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))} />
            <button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={15} /></button>
          </div>
        </label>
        <div className="product-detail-actions">
          <a className="button button-dark" href={enquiryHref} onClick={(event) => { event.preventDefault(); openWhatsApp(productEnquiryMessage(product, quantity)) }} target="_blank" rel="noreferrer">Enquire now <ArrowRight size={16} /></a>
          <button className={'button button-outline detail-add ' + (added ? 'added' : '')} onClick={() => { add(product.id, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 1400) }}>{added ? <><Check size={16} /> Added to enquiry list</> : <>Add to enquiry list <ArrowRight size={15} /></>}</button>
        </div>
        <div className="occasion-tags">{product.occasions.map((tag) => <Link key={tag} to={'/occasions?occasion=' + encodeURIComponent(tag)}>{tag}</Link>)}</div>
      </div>
    </section>
    {zoomedImageIndex !== null && productImages[zoomedImageIndex] && (
      <div className="product-image-lightbox" role="dialog" aria-modal="true" aria-label={'Full-size product images of ' + product.name} onClick={closeImage}>
        <button ref={closeLightboxRef} type="button" className="lightbox-close" aria-label="Close enlarged product images" onClick={(event) => { event.stopPropagation(); closeImage() }}><X size={22} /></button>
        {productImages.length > 1 && <button type="button" className="lightbox-nav lightbox-previous" aria-label="Previous product image" onClick={(event) => { event.stopPropagation(); moveImage(-1) }}><ArrowRight size={20} /></button>}
        <div className="lightbox-image-viewport" onClick={(event) => event.stopPropagation()} onTouchStart={handlePinchStart} onTouchMove={handlePinchMove} onTouchEnd={(event) => { if (event.touches.length < 2) pinchStartRef.current = null }} onWheel={(event) => setZoomLevel((level) => Math.max(1, Math.min(3, level - Math.sign(event.deltaY) * 0.25)))}>
          <img src={productImages[zoomedImageIndex]} alt={`${product.name}, image ${zoomedImageIndex + 1} of ${productImages.length}`} style={{ transform: `scale(${zoomLevel})` }} onDoubleClick={() => setZoomLevel((level) => level > 1 ? 1 : 2)} draggable={false} />
        </div>
        {productImages.length > 1 && <button type="button" className="lightbox-nav lightbox-next" aria-label="Next product image" onClick={(event) => { event.stopPropagation(); moveImage(1) }}><ArrowRight size={20} /></button>}
        <div className="lightbox-controls" onClick={(event) => event.stopPropagation()}>
          <button type="button" aria-label="Zoom out" disabled={zoomLevel <= 1} onClick={() => setZoomLevel((level) => Math.max(1, level - 0.5))}>−</button>
          <span>{Math.round(zoomLevel * 100)}%{productImages.length > 1 ? ` · ${zoomedImageIndex + 1} of ${productImages.length}` : ''}</span>
          <button type="button" aria-label="Zoom in" disabled={zoomLevel >= 3} onClick={() => setZoomLevel((level) => Math.min(3, level + 0.5))}>+</button>
        </div>
      </div>
    )}
    <section className="wrap related-products"><SectionHeading kicker="YOU MAY ALSO LIKE" title="Keep exploring." link="See all gifts" /><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} compact />)}</div></section>
  </main>
}

export function QuotePage() {
  const { lines, setQuantity, remove, clear } = useQuote()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [extra, setExtra] = useState('')
  const items = lines.map((line) => ({ ...line, product: products.find((product) => product.id === line.productId) })).filter((item) => item.product)
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)
  const sendEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const siteBase = `${window.location.origin}${window.location.pathname}`
    const selected = items.map(({ product, quantity }, index) => product
      ? `${index + 1}. ${product.name} (ID: ${product.id}) — Quantity: ${quantity}\n   ${siteBase}#/products/${encodeURIComponent(product.id)}`
      : '').filter(Boolean).join('\n')
    openWhatsApp([
      'Hello RARA Moments!',
      '',
      'I would like to enquire about these products:',
      selected,
      name && `Name: ${name}`,
      phone && `Phone: ${phone}`,
      extra && `Additional note: ${extra}`,
      '',
      'Please share pricing, availability and delivery details.',
    ].filter(Boolean).join('\n'))
  }
  return <main className="page-main quote-page"><Seo title="Your Enquiry List" description="Review your selected gifts and send one combined WhatsApp enquiry to RARA Moments." />
    <section className="page-hero page-hero-simple"><div className="wrap"><span className="eyebrow">YOUR PRODUCT SELECTION</span><h1>Your enquiry, <em>your way.</em></h1><p>Bring a few favourites together and ask RARA Moments about price, availability and delivery.</p><div className="crumb"><Link to="/">Home</Link><span>/</span><span>Enquiry list</span></div></div></section>
    <section className="wrap quote-layout"><div className="quote-items-panel"><div className="quote-panel-heading"><div><span className="eyebrow">YOUR ENQUIRY LIST</span><h2>{items.length} {items.length === 1 ? 'product' : 'products'} · {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}</h2></div>{items.length > 0 && <button className="clear-button" onClick={clear}><Trash2 size={14} /> Clear list</button>}</div>
      {items.length ? <div className="quote-items">{items.map(({ product, quantity }) => product && <article className="quote-line" key={product.id}><Link to={`/products/${product.id}`} className="quote-line-image"><ProductVisual product={product} /></Link><div className="quote-line-copy"><span className="eyebrow">{product.category} · {product.id}</span><Link to={`/products/${product.id}`}>{product.name}</Link><small>Price on request</small></div><div className="quote-line-controls"><div className="quantity-stepper"><button aria-label={`Reduce ${product.name}`} onClick={() => setQuantity(product.id, quantity - 1)}><Minus size={14} /></button><input aria-label={`${product.name} quantity`} type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(product.id, Number(event.target.value) || 1)} /><button aria-label={`Increase ${product.name}`} onClick={() => setQuantity(product.id, quantity + 1)}><Plus size={14} /></button></div><button className="remove-line" onClick={() => remove(product.id)}><Trash2 size={14} /> Remove</button></div></article>)}</div> : <div className="quote-empty"><span className="empty-gift"><Sparkles /></span><h3>Your enquiry list starts here.</h3><p>Add products you like and ask about them together in one WhatsApp message.</p><Link to="/shop" className="button button-dark">Explore products <ArrowRight size={15} /></Link></div>}
      <Link className="continue-shopping" to="/shop"><ArrowRight className="back-arrow" size={14} /> Continue browsing</Link>
      </div>
      {items.length > 0 && <aside className="quote-form-panel"><span className="eyebrow">ONE MESSAGE, ALL YOUR FAVOURITES</span><h2>Ask us about <em>your selection.</em></h2><p>We’ll open a WhatsApp draft with every selected product and quantity. Review it and press Send in WhatsApp.</p><form className="enquiry-form" onSubmit={sendEnquiry}><label>Your name (optional)<input value={name} onChange={(event) => setName(event.target.value)} placeholder="How should we address you?" /></label><label>Phone number (optional)<input type="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Your preferred number" /></label><label>Anything else?<textarea rows={4} value={extra} onChange={(event) => setExtra(event.target.value)} placeholder="Occasion, location or a detail you have in mind…" /></label><button className="button button-dark form-submit">Enquire on WhatsApp <ArrowRight size={15} /></button><small className="form-disclaimer">This opens a WhatsApp draft. Press Send there to send your enquiry. This website does not receive the message.</small></form></aside>}
    </section>
  </main>
}
