import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowRight, Check, Minus, Plus, Sparkles, Trash2 } from 'lucide-react'
import { budgetOptions, categories, imageUrl, occasions, products, matchesBudget, type BudgetBand } from '../data/catalog'
import { useQuote } from '../context/QuoteContext'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'

export function ShopPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'All gifts'
  const query = params.get('q') ?? ''
  const [search, setSearch] = useState(query)
  const [selectedOccasion, setSelectedOccasion] = useState('All occasions')
  const [budget, setBudget] = useState<BudgetBand | 'any'>('any')
  const shown = useMemo(() => products.filter((product) => {
    const categoryMatch = category === 'All gifts' || product.category === category
    const term = search.toLowerCase().trim()
    const searchMatch = !term || `${product.name} ${product.category} ${product.description} ${product.occasions.join(' ')}`.toLowerCase().includes(term)
    const occasionMatch = selectedOccasion === 'All occasions' || product.occasions.includes(selectedOccasion)
    const budgetMatch = budget === 'any' || matchesBudget(product, budget)
    return categoryMatch && searchMatch && occasionMatch && budgetMatch
  }), [category, search, selectedOccasion, budget])
  const updateCategory = (next: string) => {
    const nextParams = new URLSearchParams(params)
    if (next === 'All gifts') nextParams.delete('category')
    else nextParams.set('category', next)
    setParams(nextParams)
  }
  return <main className="page-main">
    <Seo title={category === 'All gifts' ? 'Shop the Gift Collection' : category} description={`Explore thoughtful ${category.toLowerCase()} and gifting inspiration from RARA Moments. Ask us for a personal quote.`} />
    <section className="page-hero page-hero-shop"><div className="wrap"><span className="eyebrow">A COLLECTION OF LITTLE MOMENTS</span><h1>Gifts to make<br /><em>memories of.</em></h1><p>Thoughtfully chosen details for celebrations, keepsakes and meaningful gestures.</p><div className="crumb"><Link to="/">Home</Link><span>/</span><span>Shop</span></div></div><div className="page-hero-art"><img src={imageUrl('products/woven-colourful-round-boxes.jpg')} alt="Colourful woven round gift boxes" /></div></section>
    <section className="wrap shop-page-content"><SectionHeading kicker="EXPLORE THE COLLECTION" title={category === 'All gifts' ? 'Find your thoughtful little something.' : category} text="A sample selection to begin. Ask us about contents, availability and quantities." />
      <div className="shop-filters"><label className="collection-search"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search gifts, details or occasions…" aria-label="Search catalogue" /></label><select aria-label="Filter by category" value={category} onChange={(e) => updateCategory(e.target.value)}><option>All gifts</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by occasion" value={selectedOccasion} onChange={(e) => setSelectedOccasion(e.target.value)}><option>All occasions</option>{occasions.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Filter by budget" value={budget} onChange={(e) => setBudget(e.target.value as BudgetBand | 'any')}><option value="any">Any budget</option>{budgetOptions.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select><span className="result-count">{shown.length} sample {shown.length === 1 ? 'piece' : 'pieces'}</span></div>
      <div className="category-chips shop-category-chips"><button className={category === 'All gifts' ? 'selected' : ''} onClick={() => updateCategory('All gifts')}>All gifts</button>{categories.map((item) => <button key={item} className={category === item ? 'selected' : ''} onClick={() => updateCategory(item)}>{item}</button>)}</div>
      {shown.length ? <div className="product-grid">{shown.map((product) => <ProductCard product={product} key={product.id} />)}</div> : <div className="empty-panel"><Sparkles /><h3>We’ll help you find the right piece.</h3><p>There are no sample items in this collection yet. Share your occasion and we can help you explore.</p><Link to="/contact" className="button button-dark">Ask about this collection <ArrowRight size={15} /></Link></div>}
      <div className="catalogue-note"><Sparkles size={18} /><p><b>Looking for something specific?</b> This is a small sample from a much wider catalogue. Share the occasion and quantity in your quote and we’ll help you plan.</p><Link to="/contact" className="text-action">Talk to us <ArrowRight size={15} /></Link></div>
    </section>
  </main>
}

export function OccasionPage() {
  const [params, setParams] = useSearchParams()
  const selected = params.get('occasion') ?? 'Wedding'
  const filtered = products.filter((product) => product.occasions.includes(selected))
  return <main className="page-main">
    <Seo title={`Gifts for ${selected}`} description={`Thoughtful gifts and keepsake ideas for ${selected.toLowerCase()} celebrations from RARA Moments.`} />
    <section className="page-hero page-hero-occasion"><div className="wrap"><span className="eyebrow">A GIFT FOR EVERY MOMENT</span><h1>For the moments<br />that <em>bring us together.</em></h1><p>A thoughtful gift makes a lovely occasion feel even more like yours.</p><div className="crumb"><Link to="/">Home</Link><span>/</span><span>Occasions</span></div></div><div className="page-hero-art"><img src={imageUrl('products/wooden-scenic-round-box.jpg')} alt="Scenic wooden keepsake gift boxes" /></div></section>
    <section className="wrap occasion-page-content"><div className="occasion-select"><span className="eyebrow">CHOOSE YOUR MOMENT</span><div>{occasions.map((item) => <button key={item} className={selected === item ? 'selected' : ''} onClick={() => { const next = new URLSearchParams(params); next.set('occasion', item); setParams(next) }}>{item}</button>)}</div></div><SectionHeading kicker={`THOUGHTFUL IDEAS FOR ${selected.toUpperCase()}`} title="Made for your moment." text="These sample pieces are a starting point. We can help shape a thoughtful selection around your celebration." />{filtered.length ? <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-panel"><h3>Let’s curate something for {selected.toLowerCase()}.</h3><p>Our sample catalogue is still growing. Tell us what you’re celebrating and we’ll help with ideas.</p><Link to="/contact" className="button button-dark">Ask for ideas <ArrowRight size={15} /></Link></div>}</section>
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
    <section className="wrap product-detail"><div className="product-detail-image"><img src={product.image} alt={product.name} /><span className="image-label">Sample catalogue photograph</span></div><div className="product-detail-copy"><span className="eyebrow">{product.category.toUpperCase()} · {product.subcategory.toUpperCase()}</span><h1>{product.name}</h1><p className="product-detail-description">{product.description}</p><div className="detail-rule"></div><div className="detail-meta"><span>Price</span><b>Shared in your quote</b></div><div className="detail-meta"><span>Minimum order</span><b>To be confirmed</b></div><div className="detail-meta"><span>Availability</span><b>To be confirmed</b></div><p className="detail-context">Every celebration is a little different. We’ll confirm product details, quantity and pricing with you.</p><label className="quantity-label">Quantity<div className="quantity-stepper"><button aria-label="Reduce quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={15} /></button><input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))} /><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={15} /></button></div></label><button className={`button button-dark detail-add ${added ? 'added' : ''}`} onClick={() => { add(product.id, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 1400) }}>{added ? <><Check size={16} /> Added to quote selection</> : <>Add to quote <ArrowRight size={16} /></>}</button><Link className="detail-contact" to="/contact">Have a question about this piece? <ArrowRight size={14} /></Link><div className="occasion-tags">{product.occasions.map((tag) => <Link key={tag} to={`/occasions?occasion=${encodeURIComponent(tag)}`}>{tag}</Link>)}</div></div></section>
    <section className="wrap related-products"><SectionHeading kicker="YOU MAY ALSO LIKE" title="Keep exploring." link="See all gifts" /><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} compact />)}</div></section>
  </main>
}

export function QuotePage() {
  const { lines, setQuantity, remove, clear } = useQuote()
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const items = lines.map((line) => ({ ...line, product: products.find((product) => product.id === line.productId) })).filter((item) => item.product)
  const total = lines.reduce((sum, line) => sum + line.quantity, 0)
  return <main className="page-main quote-page"><Seo title="Your Quote Selection" description="Review your selected gifts and share your details to request a RARA Moments quotation." />
    <section className="page-hero page-hero-simple"><div className="wrap"><span className="eyebrow">A THOUGHTFUL SELECTION</span><h1>Your quote, <em>your way.</em></h1><p>Bring a few favourites together and tell us a little about what you’re planning.</p><div className="crumb"><Link to="/">Home</Link><span>/</span><span>Quote selection</span></div></div></section>
    <section className="wrap quote-layout"><div className="quote-items-panel"><div className="quote-panel-heading"><div><span className="eyebrow">YOUR SELECTION</span><h2>{total} {total === 1 ? 'gift' : 'gifts'} selected</h2></div>{items.length > 0 && <button className="clear-button" onClick={clear}><Trash2 size={14} /> Clear selection</button>}</div>
      {items.length ? <div className="quote-items">{items.map(({ product, quantity: qty }) => product && <article className="quote-line" key={product.id}><Link to={`/products/${product.id}`} className="quote-line-image"><img src={product.image} alt={product.name} /></Link><div className="quote-line-copy"><span className="eyebrow">{product.category}</span><Link to={`/products/${product.id}`}>{product.name}</Link><small>Price and MOQ to be confirmed</small></div><div className="quote-line-controls"><div className="quantity-stepper"><button aria-label={`Reduce ${product.name}`} onClick={() => setQuantity(product.id, qty - 1)}><Minus size={14} /></button><input aria-label={`${product.name} quantity`} type="number" min="1" value={qty} onChange={(e) => setQuantity(product.id, Number(e.target.value) || 1)} /><button aria-label={`Increase ${product.name}`} onClick={() => setQuantity(product.id, qty + 1)}><Plus size={14} /></button></div><button className="remove-line" onClick={() => remove(product.id)}><Trash2 size={14} /> Remove</button></div></article>)}</div> : <div className="quote-empty"><span className="empty-gift"><Sparkles /></span><h3>Your selection starts here.</h3><p>Save pieces that catch your eye and bring them together in one quote.</p><Link to="/shop" className="button button-dark">Explore gifts <ArrowRight size={15} /></Link></div>}
      <Link className="continue-shopping" to="/shop"><ArrowRight className="back-arrow" size={14} /> Continue exploring</Link>
      </div>
      <aside className="quote-form-panel"><span className="eyebrow">LET’S PLAN SOMETHING LOVELY</span><h2>Tell us a little <em>more.</em></h2><p>Share your contact details and occasion. This preview keeps your enquiry on this device; it does not send or store a request.</p>{submitted ? <div className="local-confirmation"><span><Check /></span><h3>Thank you{name ? `, ${name}` : ''}.</h3><p>Your sample enquiry is complete. In a live site, this is where RARA Moments would receive your quote request.</p><button onClick={() => setSubmitted(false)} className="text-action">Edit my details <ArrowRight size={14} /></button></div> : <form className="enquiry-form" onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}><label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="How should we address you?" /></label><div className="form-two"><label>Phone number<input required type="tel" inputMode="tel" placeholder="Your preferred number" /></label><label>Email address<input type="email" placeholder="Optional" /></label></div><label>What are you celebrating?<select defaultValue=""><option value="" disabled>Select an occasion</option>{occasions.map((item) => <option key={item}>{item}</option>)}</select></label><label>Anything else we should know?<textarea rows={4} placeholder="Date, location, quantity or a little about your vision…" /></label><button className="button button-dark form-submit">Request a quote <ArrowRight size={15} /></button><small className="form-disclaimer">Sample enquiry only · No request is sent or saved</small></form>}</aside>
    </section>
  </main>
}
