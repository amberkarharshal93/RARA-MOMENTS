import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, Gift, Heart, Sparkles } from 'lucide-react'
import { budgetOptions, categories, categoryImage, collectionDefinitions, hamperSeries, imageUrl, occasions, products, quantityOptions, matchesBudget, type BudgetBand } from '../data/catalog'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'

const featuredOccasions = ['Wedding', 'Birthday', 'Anniversary', 'Housewarming', 'Engagement', 'Haldi', 'Baby Shower', 'Festival', 'Corporate']
const storyLabels = ['Wedding favours', 'Celebration gifting', 'Corporate appreciation']

export function HomePage() {
  const [activeTab, setActiveTab] = useState<'finder' | 'browse' | 'hampers'>('finder')
  const [occasion, setOccasion] = useState('Wedding')
  const [quantity, setQuantity] = useState('Just one')
  const [budget, setBudget] = useState<BudgetBand>('500-1000')
  const [finderRun, setFinderRun] = useState(false)
  const [category, setCategory] = useState('All gifts')
  const [search, setSearch] = useState('')

  const budgetIndex = budgetOptions.findIndex((item) => item.id === budget)
  const selectedCollection = collectionDefinitions.find((item) => item.label === category)
  const browseProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All gifts' || Boolean(selectedCollection && product.collectionIds?.includes(selectedCollection.id))
    const needle = search.trim().toLowerCase()
    const matchesSearch = !needle || `${product.name} ${product.description} ${product.category} ${product.occasions.join(' ')}`.toLowerCase().includes(needle)
    return matchesCategory && matchesSearch
  }), [category, selectedCollection, search])
  const finderProducts = products.filter((product) => (occasion === 'Other' || product.occasions.includes(occasion)) && matchesBudget(product, budget))
  const setSlider = (index: number) => setBudget(budgetOptions[Number(index)]?.id ?? budgetOptions[0].id)

  return <>
    <Seo title="Thoughtful Indian Gifts for Every Moment" description="Explore return gifts, wedding favours, keepsakes and thoughtful bulk gifting from RARA Moments. Wrapped with Grace." />
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow hero-kicker"><span></span> FOR THE MOMENTS THAT MATTER</span>
          <h1>Make every<br /><em>moment</em> special.</h1>
          <p className="hero-tagline">Wrapped with Grace</p>
          <p className="hero-desc">Thoughtfully curated gifts for life’s most beautiful celebrations.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/shop">Explore collections <ArrowRight size={16} /></Link><Link className="button button-outline" to="/corporate">Bulk gifting <ArrowUpRight size={16} /></Link></div>
          <div className="hero-signoff"><span className="signoff-line"></span><span>Handcrafted with Love</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-main"><img src={imageUrl('products/ornate-elephant-gift-box.jpg')} alt="Ornate elephant gift box from the RARA Moments collection" /></div>
          <div className="hero-photo-small"><img src={imageUrl('products/wooden-floral-round-box.jpg')} alt="Floral wooden keepsake gift box" /></div>
          <div className="hero-note"><span className="note-spark">✳</span><span>Little details.<br /><i>Lasting memories.</i></span></div>
          <span className="hero-orbit orbit-one"></span><span className="hero-orbit orbit-two"></span>
        </div>
        <Link className="hero-scroll" to="/shop"><ArrowDown size={15} /> DISCOVER THE COLLECTION</Link>
      </section>

      <section className="budget-banner wrap" aria-label="Browse gifts by budget"><div className="budget-banner-heading"><span className="eyebrow">A LOVELY LITTLE SOMETHING FOR EVERY BUDGET</span><h2>Find gifts by <em>budget.</em></h2></div><div className="budget-banner-links">{[100, 500, 1000, 2000, 5000].map((amount) => <Link key={amount} to={`/shop?maxBudget=${amount}`}><small>GIFTS</small><b>Under ₹{amount.toLocaleString('en-IN')}</b><ArrowRight size={15} /></Link>)}</div><p>Browse ideas within a guide range. Final products and quote prices are confirmed with RARA Moments.</p></section>

      <section className="discover-section" id="discover">
        <div className="wrap">
          <div className="discover-intro"><span className="eyebrow">YOUR GIFTING JOURNEY</span><h2>A lovely place to <em>begin.</em></h2><p>Find a thoughtful gift, explore the collection, or let us curate a hamper just for you.</p></div>
          <div className="shopping-tabs" role="tablist" aria-label="Ways to discover gifts">
            <button role="tab" aria-selected={activeTab === 'finder'} className={activeTab === 'finder' ? 'active' : ''} onClick={() => setActiveTab('finder')}><span className="tab-number">01</span><span><b>Smart Gift Finder</b><small>A little help finding the one</small></span><ChevronRight size={17} /></button>
            <button role="tab" aria-selected={activeTab === 'browse'} className={activeTab === 'browse' ? 'active' : ''} onClick={() => setActiveTab('browse')}><span className="tab-number">02</span><span><b>Browse Collections</b><small>Explore every little detail</small></span><ChevronRight size={17} /></button>
            <button role="tab" aria-selected={activeTab === 'hampers'} className={activeTab === 'hampers' ? 'active' : ''} onClick={() => setActiveTab('hampers')}><span className="tab-number">03</span><span><b>Hampers & Combos</b><small>Thoughtfully gathered together</small></span><ChevronRight size={17} /></button>
          </div>

          {activeTab === 'finder' && <div className="finder-panel" role="tabpanel">
            <div className="finder-heading"><span className="eyebrow">A THOUGHTFUL START</span><h3>Let’s find the <em>perfect gift.</em></h3><p>Tell us a little about your moment and we’ll show you a few ideas.</p></div>
            <div className="finder-fields">
              <label>What’s the occasion?<select value={occasion} onChange={(e) => { setOccasion(e.target.value); setFinderRun(false) }}>{occasions.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>How many gifts?<select value={quantity} onChange={(e) => { setQuantity(e.target.value); setFinderRun(false) }}>{quantityOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
              <div className="range-field"><div className="range-label"><label htmlFor="budget-range">Budget per gift</label><span>{budgetOptions[budgetIndex]?.label}</span></div><input id="budget-range" type="range" min="0" max="5" value={budgetIndex} onChange={(e) => setSlider(Number(e.target.value))} /><div className="range-ends"><span>Under ₹100</span><span>₹2,500+</span></div></div>
              <button className="button button-dark finder-button" onClick={() => setFinderRun(true)}>Find my gifts <ArrowRight size={16} /></button>
            </div>
            {finderRun && <div className="finder-results" aria-live="polite"><div className="finder-results-top"><div><span className="eyebrow">A FEW IDEAS FOR {occasion.toUpperCase()}</span><h4>{finderProducts.length ? 'Picked with your moment in mind.' : 'Let’s find something together.'}</h4></div><Link to="/contact" className="text-action">Ask us to help <ArrowRight size={15} /></Link></div>{finderProducts.length ? <div className="product-grid finder-grid">{finderProducts.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} compact />)}</div> : <p className="empty-copy">We don’t have a sample match for that combination yet. Tell us what you have in mind and our team can help curate it.</p>}<p className="budget-discovery-note">Budget is a request guide only. Product prices and suitability are confirmed with RARA Moments.</p>{['50–99', '100+'].includes(quantity) && <div className="bulk-hint"><Sparkles size={17} /><span><b>Planning a larger celebration?</b> We can help with a considered bulk selection for {quantity} gifts.</span><Link to="/corporate">Explore bulk gifting <ArrowRight size={14} /></Link></div>}</div>}
          </div>}

          {activeTab === 'browse' && <div className="browse-panel" role="tabpanel">
            <div className="browse-controls"><label className="collection-search"><span className="sr-only">Search gifts</span><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search gifts, materials, occasions…" /></label><span className="result-count">{browseProducts.length} sample pieces</span></div>
            <div className="category-chips"><button className={category === 'All gifts' ? 'selected' : ''} onClick={() => setCategory('All gifts')}>All gifts</button>{categories.map((item) => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
            <div className="product-grid">{browseProducts.slice(0, 8).map((product) => <ProductCard key={product.id} product={product} />)}</div>
            {browseProducts.length === 0 && <p className="empty-copy">No sample pieces match just yet. Try another search or browse all gifts.</p>}
            <div className="browse-foot"><span>{browseProducts.length > 8 ? `Showing 8 of ${browseProducts.length} matching gifts.` : 'These photographs are catalogue selections.'}</span><Link className="text-action" to="/shop">View catalogue <ArrowRight size={15} /></Link></div>
          </div>}

          {activeTab === 'hampers' && <div className="hamper-panel" role="tabpanel">
            <div className="hamper-intro"><div><span className="eyebrow">GIFTING, GATHERED TOGETHER</span><h3>Little treasures, <em>beautifully gathered.</em></h3><p>Explore a few hamper directions. Contents and pricing are curated with you when you enquire.</p></div><Link to="/custom-hampers" className="text-action">How custom hampers work <ArrowRight size={15} /></Link></div>
            <div className="hamper-grid">{hamperSeries.map((hamper, index) => <article className="hamper-card" key={hamper.id}><div className="hamper-image"><img src={hamper.image} alt={`Catalogue product shown as ${hamper.name.toLowerCase()} inspiration`} loading="lazy" /><span className="hamper-number">0{index + 1}</span></div><div><span className="eyebrow">{hamper.note}</span><h4>{hamper.name}</h4><p>{hamper.description}</p><Link className="text-action" to="/custom-hampers">Plan a hamper in this direction <ArrowRight size={14} /></Link></div></article>)}</div>
            <div className="custom-strip"><span className="custom-icon"><Gift size={22} /></span><div><span className="eyebrow">MADE AROUND YOUR MOMENT</span><h4>Create something special.</h4><p>Tell us about your occasion and let us curate a hamper that reflects your vision.</p></div><Link className="button button-dark" to="/custom-hampers">Enquire about custom hampers <ArrowRight size={15} /></Link></div>
          </div>}
        </div>
      </section>

      <section className="category-section wrap section-space"><SectionHeading kicker="A LITTLE SOMETHING FOR EVERYONE" title="Find your kind of gifting." text="Explore thoughtfully chosen pieces for every celebration and every person on your list." link="View all collections" />
        <div className="category-grid">{categories.map((item, index) => { const photo = categoryImage(item); return <Link key={item} className={`category-card category-card-${index + 1} ${photo ? '' : 'category-card-coming-soon'}`} to={`/shop?category=${encodeURIComponent(item)}`}>{photo && <img src={photo} alt={`${item} catalogue product`} loading="lazy" />}<span className="category-overlay"></span><span className="category-index">0{index + 1}</span><span className="category-copy"><small>{photo ? 'EXPLORE THE COLLECTION' : 'ENQUIRE ABOUT THIS COLLECTION'}</small><b>{item}</b></span><span className="category-arrow"><ArrowUpRight size={17} /></span></Link> })}</div>
      </section>

      <section className="occasion-section"><div className="wrap"><SectionHeading kicker="CELEBRATE THE LITTLE THINGS" title="Made for your moments." text="A gift for the vows, the new home, the little one and every lovely day in between." link="Explore occasions" to="/occasions" /><div className="occasion-grid">{featuredOccasions.map((item, index) => <Link className="occasion-card" key={item} to={`/occasions?occasion=${encodeURIComponent(item)}`}><span className="occasion-no">0{index + 1}</span><span className="occasion-glyph">{['✳', '❀', '♡', '⌂', '✧', '❋', '☼', '✺', '◇'][index]}</span><b>{item}</b><ArrowUpRight size={16} /></Link>)}</div></div></section>

      <section className="featured-section wrap section-space"><SectionHeading kicker="A FEW FAVOURITES TO BEGIN" title="Thoughtful finds, chosen with care." text="A first look at pieces from the RARA Moments sample collection." link="Browse the catalogue" /><div className="product-grid featured-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}</div></section>

      <section className="popular-section wrap"><div className="popular-heading"><SectionHeading kicker="A FEW MORE CATALOGUE PIECES" title="Thoughtful finds, ready to explore." text="A closer look at individual products from the supplied RARA Moments catalogues." link="Explore catalogue pieces" /><span className="popular-mark">✳</span></div><div className="product-grid">{products.slice(4, 8).map((product) => <ProductCard key={product.id} product={product} compact />)}</div></section>

      <section className="ready-hampers wrap section-space"><SectionHeading kicker="CUSTOM HAMPER VISUAL IDEAS" title="A lovely gift, gathered together." text="These are visual directions only, not ready-made hamper listings. Final contents and pricing are planned with you." link="Create a custom hamper" to="/custom-hampers" /><div className="ready-hamper-grid">{hamperSeries.map((hamper) => <article className="ready-hamper-card" key={hamper.id}><Link to="/custom-hampers" className="ready-hamper-image"><img src={hamper.image} alt={`Catalogue product shown as ${hamper.name.toLowerCase()} inspiration`} loading="lazy" /><span>{hamper.note}</span></Link><div><h3>{hamper.name}</h3><Link to="/custom-hampers" className="text-action">Plan a hamper in this direction <ArrowRight size={14} /></Link></div></article>)}</div></section>

      <section className="bulk-section"><div className="bulk-image"><img src={imageUrl('products/velvet-box-silver-tumbler-set.jpg')} alt="Velvet presentation box with a silver decorative vessel" loading="lazy" /></div><div className="bulk-content"><span className="eyebrow">FOR THE MOMENTS WE SHARE</span><h2>Make a big moment<br /><em>feel personal.</em></h2><p>From wedding favours to team celebrations, thoughtful gifting can make every guest feel remembered. Let’s plan something lovely, together.</p><div className="bulk-use-cases"><span><Check size={15} /> Wedding favours</span><span><Check size={15} /> Employee welcome kits</span><span><Check size={15} /> Festive corporate gifts</span><span><Check size={15} /> Event gifting</span></div><Link className="button button-light" to="/corporate">Let’s plan your gifting <ArrowRight size={15} /></Link><small>Quantities, availability and pricing are confirmed with each enquiry.</small></div><span className="bulk-deco">✳</span></section>

      <section className="stories-section wrap section-space"><div className="story-heading"><div><span className="eyebrow">A PLACEHOLDER FOR YOUR STORIES</span><h2>Trusted with their<br /><em>special moments.</em></h2><p>Customer stories will appear here as RARA Moments’ gifting journeys are shared.</p></div><span className="story-stamp"><Heart size={18} /><small>MADE WITH<br />MEANING</small></span></div><div className="story-grid">{storyLabels.map((label, index) => <article className="story-card" key={label}><div className="story-card-top"><span className="sample-logo">{index === 0 ? 'R' : index === 1 ? 'M' : 'A'}</span><span className="eyebrow">SAMPLE STORY · TO BE REPLACED</span></div><h3>{label}</h3><p>“Add your customer’s story here once you have their permission to share it.”</p><span className="story-caption">Customer or company name to be added</span></article>)}</div></section>

      <section className="gallery-section"><div className="wrap"><SectionHeading kicker="LITTLE DETAILS, LOVELY MOMENTS" title="A peek at the collection." text="Real sample product photographs supplied for the RARA Moments catalogue." /></div><div className="gallery-row">{products.slice(2, 8).map((product, index) => <Link to={`/products/${product.id}`} key={product.id} className="gallery-item"><img src={product.image} alt={product.name} loading="lazy" /><span>{index % 2 ? 'A thoughtful detail' : 'Made to be remembered'}</span></Link>)}</div></section>

      <section className="home-cta wrap"><span className="eyebrow">YOUR OCCASION, YOUR WAY</span><h2>Let’s make it <em>meaningful.</em></h2><p>Share a few details and let’s shape a gift that feels like yours.</p><Link to="/custom-hampers" className="button button-dark">Tell us what you’re celebrating <ArrowRight size={15} /></Link><span className="cta-flower">✳</span></section>
    </main>
  </>
}
