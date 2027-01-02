import { useEffect, useState, type FormEvent, type MouseEvent as ReactMouseEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { ArrowRight, Menu, MessageCircle, Minus, Plus, Search, ShoppingBag, Sparkles, X } from 'lucide-react'
import { categories, customerFacingDescription, customerFacingProductId, customerFacingProductName, imageUrl, type Product } from '../data/catalog'
import { useQuote } from '../context/QuoteContext'
import { productEnquiryMessage, whatsappHref, whatsappLink } from '../utils/whatsapp'

const collectionRoutes: Record<string, string> = {
  'Corporate Gifts': '/corporate',
  'Bags & Accessories': '/bags-accessories',
  Kids: '/baby-kids',
  'Return Gifts': '/return-gifts',
  'Hamper Baskets': '/hamper-baskets',
}

function InstagramIcon() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>
}

export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | RARA Moments`
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.append(meta)
    }
    meta.content = description
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = `${title} | RARA Moments`
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (ogDescription) ogDescription.content = description
    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
    if (!ogUrl) { ogUrl = document.createElement('meta'); ogUrl.setAttribute('property', 'og:url'); document.head.append(ogUrl) }
    ogUrl.content = window.location.href
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')
    if (twitterTitle) twitterTitle.content = `${title} | RARA Moments`
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')
    if (twitterDescription) twitterDescription.content = description
  }, [title, description])
  return null
}

export function CataloguePagination({ page, pageCount, productCount, ariaLabel, targetId, onPageChange }: {
  page: number
  pageCount: number
  productCount: number
  ariaLabel: string
  targetId?: string
  onPageChange: (nextPage: number) => void
}) {
  const visiblePageCount = Math.min(5, pageCount)
  const firstPage = Math.min(Math.max(1, page - Math.floor(visiblePageCount / 2)), pageCount - visiblePageCount + 1)
  const pages = Array.from({ length: visiblePageCount }, (_, index) => firstPage + index)
  const changePage = (nextPage: number) => {
    if (nextPage === page) return
    onPageChange(nextPage)
    const target = targetId ? document.getElementById(targetId) : null
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <nav className="catalog-pagination" aria-label={ariaLabel}>
    <div className="catalog-pagination-controls">
      <button type="button" className="catalog-pagination-step" disabled={page === 1} onClick={() => changePage(Math.max(1, page - 1))}>Previous</button>
      <div className="catalog-pagination-pages" aria-label="Choose a page">
        {pages.map((number) => <button key={number} type="button" className="catalog-pagination-page" aria-label={`Page ${number}`} aria-current={page === number ? 'page' : undefined} disabled={page === number} onClick={() => changePage(number)}>{number}</button>)}
      </div>
      <button type="button" className="catalog-pagination-step" disabled={page === pageCount} onClick={() => changePage(Math.min(pageCount, page + 1))}>Next</button>
    </div>
    <span className="catalog-pagination-summary">Page {page} of {pageCount} · {productCount} products</span>
  </nav>
}

export function QuantityStepper({ value, onChange, label = 'Quantity' }: {
  value: number
  onChange: (quantity: number) => void
  label?: string
}) {
  const [draft, setDraft] = useState(String(value))

  useEffect(() => { setDraft(String(value)) }, [value])

  const validQuantity = (raw: string) => {
    const parsed = Number(raw)
    return Number.isSafeInteger(parsed) && parsed >= 1 ? parsed : 1
  }

  const commit = (raw = draft) => {
    const next = validQuantity(raw)
    setDraft(String(next))
    onChange(next)
  }

  const step = (amount: number) => {
    const next = Math.max(1, validQuantity(draft) + amount)
    setDraft(String(next))
    onChange(next)
  }

  return <div className="quantity-stepper">
    <button type="button" aria-label={`Reduce ${label.toLowerCase()}`} onClick={() => step(-1)}><Minus size={15} /></button>
    <input
      type="number"
      inputMode="numeric"
      min="1"
      step="1"
      aria-label={label}
      value={draft}
      onChange={(event) => {
        const nextDraft = event.currentTarget.value
        setDraft(nextDraft)
        const parsed = Number(nextDraft)
        if (Number.isSafeInteger(parsed) && parsed >= 1) onChange(parsed)
      }}
      onBlur={(event) => commit(event.currentTarget.value)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') { event.preventDefault(); commit(event.currentTarget.value); event.currentTarget.blur() }
        if (event.key === 'Escape') { event.preventDefault(); setDraft(String(value)); onChange(value); event.currentTarget.value = String(value); event.currentTarget.blur() }
      }}
    />
    <button type="button" aria-label={`Increase ${label.toLowerCase()}`} onClick={() => step(1)}><Plus size={15} /></button>
  </div>
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()
  const { count } = useQuote()
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); setSearchOpen(false) } }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])
  const closeMenu = () => setMenuOpen(false)
  const doSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    navigate(`/shop?q=${encodeURIComponent(searchText)}`)
    setSearchOpen(false)
    setMenuOpen(false)
  }

  return <>
    <div className="announcement"><Sparkles size={13} /> Thoughtfully curated gifts for every special moment <span>•</span> Bulk gifting enquiries welcome</div>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <Link to="/" className="brand-lockup" aria-label="RARA Moments home">
          <img src={imageUrl('rara-moments-logo.jpeg')} alt="Official RARA Moments logo artwork with Wrapped with Grace tagline" />
          <span className="header-brand-copy"><b>RARAMOMENTS</b><small>Wrapped with Grace</small></span>
        </Link>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/corporate" onClick={closeMenu}>Corporate Gifts</NavLink>
          <NavLink to="/bags-accessories" onClick={closeMenu}>Bags & Accessories</NavLink>
          <NavLink to="/baby-kids" onClick={closeMenu}>Kids</NavLink>
          <NavLink to="/return-gifts" onClick={closeMenu}>Return Gifts</NavLink>
          <NavLink to="/hamper-baskets" onClick={closeMenu}>Hamper Baskets</NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label={searchOpen ? 'Close product search' : 'Search products'} aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}>{searchOpen ? <X /> : <Search />}</button>
          <Link className="quote-head" to="/quote" aria-label={`Open enquiry list, ${count} products`}><ShoppingBag size={19} /><span>Enquiry list</span>{count > 0 && <b className="count-badge">{count}</b>}</Link>
        </div>
      </div>
      {searchOpen && <form className="header-search" onSubmit={doSearch}><Search size={18} /><input autoFocus value={searchText} onChange={(e) => setSearchText(e.target.value)} placeholder="Search gifts, occasions and more" aria-label="Search gifts" /><button className="text-action">Search <ArrowRight size={15} /></button></form>}
    </header>
  </>
}

export function ProductVisual({ product, priority = false }: { product: Product; priority?: boolean }) {
  const name = customerFacingProductName(product)
  if (product.image) return <img src={product.image} alt={name} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
  return <div className="product-image-pending" role="img" aria-label={`${name}; image preview not available`}>
    <Sparkles size={24} aria-hidden="true" />
    <span>Product image</span>
    <small>Preview not available</small>
  </div>
}

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { add } = useQuote()
  const [added, setAdded] = useState(false)
  const addToEnquiry = () => {
    add(product.id)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1300)
  }
  const name = customerFacingProductName(product)
  const productPath = `/products/${customerFacingProductId(product)}`
  const openProduct = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    navigate(productPath, { state: { raraReturn: { locationKey: location.key, scrollY: window.scrollY } } })
  }
  const directEnquiry = whatsappHref(productEnquiryMessage(product))
  return <article className={`product-card ${compact ? 'product-card-compact' : ''}`}>
    <Link className="product-image-wrap" to={productPath} onClick={openProduct} aria-label={`View details for ${name}`}>
      <ProductVisual product={product} />
      {product.image && <span className="image-label">{product.imageQualityStatus === 'low-resolution-review' ? 'Catalogue preview' : 'Catalogue photograph'}</span>}
    </Link>
    <div className="product-card-copy">
      <span className="eyebrow product-category">{product.category}{product.subcategory ? ` · ${product.subcategory}` : ''}</span>
      <Link to={productPath} onClick={openProduct} className="product-name">{name}</Link>
      {!compact && product.description && <p>{customerFacingDescription(product.description)}</p>}
      <div className="product-card-price">Price on Request</div>
      {product.occasions.length > 0 && <div className="product-card-tags" aria-label="Suitable occasions">{product.occasions.slice(0, 3).map((occasion) => <span key={occasion}>{occasion}</span>)}</div>}
      <div className="product-card-bottom"><small className="product-card-id">Product ID: {customerFacingProductId(product)}</small><div className="product-card-actions">
        <Link className="product-details-link" to={productPath} onClick={openProduct}>View details <ArrowRight size={13} /></Link>
        <a className="product-enquire-link" href={directEnquiry} target="_blank" rel="noreferrer">Enquire now <ArrowRight size={13} /></a>
        <button className={`small-quote ${added ? 'added' : ''}`} onClick={addToEnquiry}>{added ? 'Added to enquiry list' : 'Add to enquiry list'}</button>
      </div></div>
    </div>
  </article>
}

export function QuoteDock() {
  const { count } = useQuote()
  if (!count) return null
  return <div className="quote-dock has-items">
    <div className="dock-copy"><span className="dock-icon"><ShoppingBag size={17} /></span><div><b>{count} {count === 1 ? 'product' : 'products'} in your enquiry list</b><small>Your selection is saved on this device.</small></div></div>
    <Link to="/quote" className="button button-dark dock-button">Enquire on WhatsApp <ArrowRight size={15} /></Link>
  </div>
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-main wrap">
      <div className="footer-brand"><Link to="/" className="footer-logo"><img src={imageUrl('rara-moments-logo.jpeg')} alt="RARA Moments official logo" /></Link><p className="footer-tagline">Wrapped with Grace.<br /><i>Handcrafted with Love.</i></p><p>Thoughtfully curated gifting for life's most beautiful celebrations.</p></div>
      <div className="footer-column"><h3>Explore</h3><Link to="/shop">Browse all products</Link>{categories.map((category) => <Link key={category} to={collectionRoutes[category]}>{category}</Link>)}</div>
      <div className="footer-column"><h3>RARA Moments</h3><Link to="/about">About RARA</Link><Link to="/contact">Contact</Link><Link to="/shipping">Shipping information</Link><Link to="/faq">Frequently asked questions</Link></div>
      <div className="footer-column footer-contact"><h3>Let’s connect</h3><p>For product, event and bulk gifting enquiries, start a selection and we’ll help you plan.</p><Link to="/quote" className="footer-link">Review your enquiry list <ArrowRight size={14} /></Link><a className="footer-link" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp Business: +91 98706 87792 <ArrowRight size={14} /></a></div>
    </div>
    <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} RARA Moments. Wrapped with Grace.</span><div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div><span className="sample-note">Product details confirmed by enquiry</span></div>
  </footer>
}

export function WhatsAppButton() {
  const [overProductImage, setOverProductImage] = useState(false)
  useEffect(() => {
    let frame = 0
    const checkForImageOverlap = () => {
      const stack = document.querySelector('.floating-contact-stack')
      if (!stack) return
      const stackRect = stack.getBoundingClientRect()
      const overlaps = Array.from(document.images).some((image) => {
        if (!image.complete || image.naturalWidth === 0 || getComputedStyle(image).visibility === 'hidden') return false
        const rect = image.getBoundingClientRect()
        return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > stackRect.left && rect.left < stackRect.right && rect.bottom > stackRect.top && rect.top < stackRect.bottom
      })
      setOverProductImage(overlaps)
    }
    const scheduleCheck = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(checkForImageOverlap)
    }
    scheduleCheck()
    window.addEventListener('scroll', scheduleCheck, { passive: true })
    window.addEventListener('resize', scheduleCheck)
    document.addEventListener('load', scheduleCheck, true)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleCheck)
      window.removeEventListener('resize', scheduleCheck)
      document.removeEventListener('load', scheduleCheck, true)
    }
  }, [])

  return <div className={'floating-contact-stack' + (overProductImage ? ' is-covered' : '')}>
    <a className="instagram-float" href="https://www.instagram.com/rara.moments/" target="_blank" rel="noreferrer" aria-label="Visit RARA Moments on Instagram"><InstagramIcon /><span>Instagram</span></a>
    <a className="whatsapp-float" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with RARA Moments on WhatsApp"><MessageCircle size={22} /><span>WhatsApp us</span></a>
  </div>
}

export function SectionHeading({ kicker, title, text, link, to = '/shop', light = false }: { kicker?: string; title: string; text?: string; link?: string; to?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'light' : ''}`}><div>{kicker && <span className="eyebrow">{kicker}</span>}<h2>{title}</h2>{text && <p>{text}</p>}</div>{link && <Link className="text-action" to={to}>{link} <ArrowRight size={15} /></Link>}</div>
}
