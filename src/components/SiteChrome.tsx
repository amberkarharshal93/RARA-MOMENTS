import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { ArrowRight, Check, ChevronDown, Heart, Menu, MessageCircle, Search, ShoppingBag, Sparkles, X } from 'lucide-react'
import { categories, imageUrl, occasions, type Product } from '../data/catalog'
import { useQuote } from '../context/QuoteContext'
import { useWishlist } from '../context/WishlistContext'
import { whatsappLink } from '../utils/whatsapp'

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

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [openDropdown, setOpenDropdown] = useState<'shop' | 'occasions' | null>(null)
  const navigate = useNavigate()
  const { count } = useQuote()
  const { count: savedCount } = useWishlist()
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpenDropdown(null); setMenuOpen(false) } }
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('.nav-dropdown')) setOpenDropdown(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    return () => { window.removeEventListener('keydown', closeOnEscape); document.removeEventListener('pointerdown', closeOutside) }
  }, [])
  const closeMenus = () => { setMenuOpen(false); setOpenDropdown(null) }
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
        <button className="icon-button mobile-menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <Link to="/" className="brand-lockup" aria-label="RARA Moments home"><img src={imageUrl('rara-gift-mark.jpg')} alt="RARA Moments gift mark" /><span className="header-brand-copy"><b>RARA Moments</b><small>Wrapped with Grace</small></span></Link>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" onMouseLeave={() => { if (window.matchMedia('(hover: hover)').matches) setOpenDropdown(null) }}>
          <NavLink to="/" end onClick={closeMenus}>Home</NavLink>
          <div className={`nav-dropdown ${openDropdown === 'shop' ? 'is-open' : ''}`} onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) setOpenDropdown('shop') }}>
            <button type="button" aria-expanded={openDropdown === 'shop'} aria-haspopup="true" onClick={() => setOpenDropdown(openDropdown === 'shop' ? null : 'shop')}>Shop <ChevronDown size={13} /></button>
            {openDropdown === 'shop' && <div className="dropdown-panel category-menu"><p className="menu-kicker">SHOP BY COLLECTION</p>{categories.map((category) => <Link key={category} to={`/shop?category=${encodeURIComponent(category)}`} onClick={closeMenus}>{category}<ArrowRight size={13} /></Link>)}</div>}
          </div>
          <div className={`nav-dropdown ${openDropdown === 'occasions' ? 'is-open' : ''}`} onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) setOpenDropdown('occasions') }}>
            <button type="button" aria-expanded={openDropdown === 'occasions'} aria-haspopup="true" onClick={() => setOpenDropdown(openDropdown === 'occasions' ? null : 'occasions')}>Occasions <ChevronDown size={13} /></button>
            {openDropdown === 'occasions' && <div className="dropdown-panel occasion-menu"><p className="menu-kicker">A GIFT FOR EVERY MOMENT</p>{occasions.map((occasion) => <Link key={occasion} to={`/occasions?occasion=${encodeURIComponent(occasion)}`} onClick={closeMenus}>{occasion}</Link>)}</div>}
          </div>
          <NavLink to="/wedding" onClick={closeMenus}>Wedding</NavLink>
          <NavLink to="/corporate" onClick={closeMenus}>Corporate</NavLink>
          <NavLink to="/custom-hampers" onClick={closeMenus}>Custom Hampers</NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search products" onClick={() => setSearchOpen(!searchOpen)}>{searchOpen ? <X /> : <Search />}</button>
          <Link className="icon-button wishlist-head" to="/shop?wishlist=1" aria-label={`Saved gifts, ${savedCount} items`}><Heart />{savedCount > 0 && <b className="count-badge">{savedCount}</b>}</Link>
          <Link className="quote-head" to="/quote" aria-label={`Open quote selection, ${count} items`}><ShoppingBag size={19} /><span>Quote</span>{count > 0 && <b className="count-badge">{count}</b>}</Link>
        </div>
      </div>
      {searchOpen && <form className="header-search" onSubmit={doSearch}><Search size={18} /><input autoFocus value={searchText} onChange={(e) => setSearchText(e.target.value)} placeholder="Search gifts, occasions and more" aria-label="Search gifts" /><button className="text-action">Search <ArrowRight size={15} /></button></form>}
    </header>
  </>
}

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { add } = useQuote()
  const { has, toggle } = useWishlist()
  const saved = has(product.id)
  const [added, setAdded] = useState(false)
  const addToQuote = () => {
    add(product.id)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1300)
  }
  return <article className={`product-card ${compact ? 'product-card-compact' : ''}`}>
    <Link className="product-image-wrap" to={`/products/${product.id}`} aria-label={`View ${product.name}`}>
      <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
      <span className="image-label">{product.imageQualityStatus === 'low-resolution-review' ? 'Catalogue preview' : 'Curated with care'}</span>
    </Link>
    <button type="button" className={`save-heart ${saved ? 'is-saved' : ''}`} aria-label={saved ? `Remove ${product.name} from saved gifts` : `Save ${product.name}`} aria-pressed={saved} onClick={() => toggle(product.id)}><Heart size={16} fill={saved ? 'currentColor' : 'none'} /></button>
    <div className="product-card-copy">
      <span className="eyebrow product-category">{product.category} · {product.subcategory}</span>
      <Link to={`/products/${product.id}`} className="product-name">{product.name}</Link>
      {!compact && <p>{product.description}</p>}
      {product.occasions.length > 0 && <div className="product-card-tags" aria-label="Suitable occasions">{product.occasions.slice(0, 3).map((occasion) => <span key={occasion}>{occasion}</span>)}</div>}
      <div className="product-card-bottom"><small className="product-card-id">Product ID: {product.id}</small><div className="product-card-actions"><Link className="product-details-link" to={`/products/${product.id}`}>View details <ArrowRight size={13} /></Link><button className={`small-quote ${added ? 'added' : ''}`} onClick={addToQuote}>{added ? <><Check size={14} /> Added</> : <>Add to quote <ArrowRight size={14} /></>}</button></div></div>
    </div>
  </article>
}

export function QuoteDock() {
  const { count } = useQuote()
  return <div className={`quote-dock ${count ? 'has-items' : ''}`}>
    <div className="dock-copy"><span className="dock-icon"><ShoppingBag size={17} /></span><div><b>{count ? `${count} ${count === 1 ? 'gift' : 'gifts'} in your selection` : 'Build a thoughtful selection'}</b><small>{count ? 'Your quote selection is saved on this device.' : 'Select gifts you like, or ask for a custom design.'}</small></div></div>
    <Link to="/quote" className="button button-dark dock-button">Get quote <ArrowRight size={15} /></Link>
  </div>
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-main wrap">
      <div className="footer-brand"><Link to="/" className="footer-logo"><img src={imageUrl('rara-moments-logo.jpeg')} alt="RARA Moments official logo" /></Link><p className="footer-tagline">Wrapped with Grace.<br /><i>Handcrafted with Love.</i></p><p>Thoughtfully curated gifting for life's most beautiful celebrations.</p></div>
      <div className="footer-column"><h3>Explore</h3><Link to="/shop">Shop all gifts</Link><Link to="/occasions">Shop by occasion</Link><Link to="/wedding">Wedding gifting</Link><Link to="/corporate">Corporate gifting</Link><Link to="/custom-hampers">Custom hampers</Link><Link to="/about">About RARA</Link></div>
      <div className="footer-column"><h3>Collections</h3>{categories.map((category) => <Link key={category} to={`/shop?category=${encodeURIComponent(category)}`}>{category}</Link>)}</div>
      <div className="footer-column footer-contact"><h3>Let’s connect</h3><p>For product, event and bulk gifting enquiries, start a quote and we’ll help you plan.</p><Link to="/contact" className="footer-link">Contact RARA <ArrowRight size={14} /></Link><a className="footer-link" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp Business: +91 98706 87792 <ArrowRight size={14} /></a><Link to="/shipping">Shipping information</Link><Link to="/faq">Frequently asked questions</Link></div>
    </div>
    <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} RARA Moments. Wrapped with Grace.</span><div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div><span className="sample-note">Product details confirmed by enquiry</span></div>
  </footer>
}

export function WhatsAppButton() {
  return <a className="whatsapp-float" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with RARA Moments on WhatsApp"><MessageCircle size={23} /><span>WhatsApp us</span></a>
}

export function SectionHeading({ kicker, title, text, link, to = '/shop', light = false }: { kicker?: string; title: string; text?: string; link?: string; to?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'light' : ''}`}><div>{kicker && <span className="eyebrow">{kicker}</span>}<h2>{title}</h2>{text && <p>{text}</p>}</div>{link && <Link className="text-action" to={to}>{link} <ArrowRight size={15} /></Link>}</div>
}
