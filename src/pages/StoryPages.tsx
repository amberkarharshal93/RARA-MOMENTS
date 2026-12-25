import { useState, type FormEvent, type MouseEvent as ReactMouseEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, Gift, Heart, MessageCircle, PackageCheck, Search, Sparkles } from 'lucide-react'
import { imageUrl, products } from '../data/catalog'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'
import { useQuote } from '../context/QuoteContext'
import { openWhatsApp, whatsappLink } from '../utils/whatsapp'

type StoryKind = 'wedding' | 'corporate' | 'custom-hampers' | 'about' | 'contact' | 'privacy' | 'terms' | 'shipping' | 'faq'
type CorporateProduct = typeof products[number]
type CorporateCategory = {
  id: string
  title: string
  description: string
  matches: (product: CorporateProduct) => boolean
  imagePreference?: (product: CorporateProduct) => boolean
}

const corporateSearchText = (product: CorporateProduct) => `${product.name} ${product.id} ${product.subcategory} ${product.description} ${product.productType ?? ''} ${(product.searchTags ?? []).join(' ')} ${(product.collectionTags ?? []).join(' ')}`.toLowerCase()
const diaryTerms = /diary|diaries|notebook|notepad|journal|planner/i

const corporateBrowseCategories: CorporateCategory[] = [
  { id: 'drinkware', title: 'Drinkware', description: 'Bottles, mugs and tumblers for thoughtful everyday gifting.', matches: (product) => product.productType === 'Drinkware' || product.subcategory === 'Drinkware' },
  { id: 'bamboo-cork', title: 'Bamboo & Cork', description: 'Browse catalogue pieces featuring bamboo or cork details.', matches: (product) => /bamboo|cork/i.test(corporateSearchText(product)), imagePreference: (product) => product.productType === 'Stationery' && /bamboo|cork/i.test(product.name) },
  { id: 'diaries-notebooks', title: 'Diaries & Notebooks', description: 'Diaries, notebooks, planners and writing companions.', matches: (product) => diaryTerms.test(corporateSearchText(product)), imagePreference: (product) => diaryTerms.test(product.name) && !/bamboo|cork/i.test(product.name) },
  { id: 'gadgets-electronics', title: 'Gadgets & Electronics', description: 'Explore catalogue-listed technology and desk gadgets.', matches: (product) => product.productType === 'Technology gift', imagePreference: (product) => product.productType === 'Technology gift' && /laptop stand|speaker|desk lamp|digital clock/i.test(product.name) },
  { id: 'office-essentials', title: 'Office Essentials', description: 'Stationery and desk gifts for a well-considered workday.', matches: (product) => product.productType === 'Stationery' && !diaryTerms.test(corporateSearchText(product)), imagePreference: (product) => product.productType === 'Stationery' && /desk organiser|calendar/i.test(product.name) },
  { id: 'bags-accessories', title: 'Bags & Accessories', description: 'Useful bags, pouches and everyday travel accessories.', matches: (product) => product.productType === 'Bag' || /bag|pouch|umbrella|key.?chain|card holder|neck pillow|luggage|wallet|travel adapter|cable/i.test(corporateSearchText(product)) },
  { id: 'executive-gifts', title: 'Executive Gift Sets', description: 'Considered gift sets for clients, partners and leadership teams.', matches: (product) => (product.collectionTags ?? []).includes('executive-gifts') || /executive.*gift|gift.*set/i.test(corporateSearchText(product)) },
  { id: 'corporate-hampers', title: 'Corporate Gift Hampers', description: 'Supplier-listed hamper ideas for teams and client gifting.', matches: (product) => (product.collectionTags ?? []).includes('corporate-hampers') || /gift hamper/i.test(corporateSearchText(product)), imagePreference: (product) => /gift hamper/i.test(product.name) },
  { id: 'branded-gifts', title: 'Custom-Branded Gifts', description: 'Ask us to check branding options for the products you select.', matches: (product) => (product.collectionTags ?? []).includes('branded-gifts'), imagePreference: (product) => product.productType === 'Stationery' && /diary|notebook/i.test(product.name) },
  { id: 'festive-corporate', title: 'Festive Corporate Gifts', description: 'Explore festive gifting ideas for teams and business relationships.', matches: (product) => (product.collectionTags ?? []).includes('festive-corporate'), imagePreference: (product) => product.id === 'gold-tree-diya-pair' },
]

const scrollToCorporateSection = (id: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
  event.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const pageCopy: Record<StoryKind, { title: string; italic: string; lead: string; kicker: string }> = {
  wedding: { title: 'A day to remember.', italic: 'A gift to keep.', lead: 'Thoughtful wedding favours, welcome gifts and keepsakes, shaped around your celebration.', kicker: 'WEDDING GIFTING' },
  corporate: { title: 'Thoughtful gestures.', italic: 'Lasting connections.', lead: 'Premium corporate gifting for teams, clients, joining days and celebrations, with products selected around your brief.', kicker: 'CORPORATE & BULK GIFTING' },
  'custom-hampers': { title: 'Gathered around', italic: 'your moment.', lead: 'Tell us what you’re celebrating and let’s curate a hamper that reflects your vision.', kicker: 'CUSTOM HAMPERS' },
  about: { title: 'Thoughtful gifts.', italic: 'Meaningful moments.', lead: 'RARA Moments brings together the little details that make a celebration feel personal.', kicker: 'OUR STORY' },
  contact: { title: 'Let’s make it', italic: 'meaningful.', lead: 'Tell us about your occasion, your guest list and the feeling you’d like to create.', kicker: 'GET IN TOUCH' },
  privacy: { title: 'Privacy,', italic: 'with care.', lead: 'A clear note about what this website stores and how WhatsApp enquiries work.', kicker: 'PRIVACY INFORMATION' },
  terms: { title: 'A few helpful', italic: 'details.', lead: 'The information you need before confirming a gift or enquiry.', kicker: 'TERMS & CONDITIONS' },
  shipping: { title: 'Thoughtful delivery,', italic: 'planned together.', lead: 'We confirm delivery details with each enquiry once the order and destination are known.', kicker: 'SHIPPING INFORMATION' },
  faq: { title: 'A few answers,', italic: 'to get started.', lead: 'Find the first details about enquiries, customisation, availability and delivery.', kicker: 'FREQUENTLY ASKED QUESTIONS' },
}

function SimpleEnquiryForm({ kind }: { kind: StoryKind }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [occasion, setOccasion] = useState('')
  const [quantity, setQuantity] = useState('')
  const [when, setWhen] = useState('')
  const [extra, setExtra] = useState('')
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    openWhatsApp([
      `Hello RARA Moments, I would like to ask about ${kind === 'wedding' ? 'wedding gifts' : kind === 'custom-hampers' ? 'a custom hamper' : 'gifting'}.`,
      `Name: ${name}`, `Phone: ${phone}`, email && `Email: ${email}`, occasion && `Occasion: ${occasion}`,
      quantity && `Approximate quantity: ${quantity}`, when && `Needed by: ${when}`, extra && `Additional details: ${extra}`,
    ].filter(Boolean).join('\n'))
  }
  return <div className="service-form-card"><span className="eyebrow">START A CONVERSATION</span><h2>Tell us a little <em>about it.</em></h2><p>Fill in what you know and continue in WhatsApp. Please press Send there to send your enquiry.</p><form className="enquiry-form" onSubmit={send}>
    <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="How should we address you?" /></label>
    <div className="form-two"><label>Phone number<input required type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your preferred number" /></label><label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Optional" /></label></div>
    <label>What are you planning?<select value={occasion} onChange={(e) => setOccasion(e.target.value)}><option value="">Select an occasion</option><option>Wedding</option><option>Birthday</option><option>Housewarming</option><option>Corporate event</option><option>Festival gifting</option><option>Other</option></select></label>
    <div className="form-two"><label>Approximate quantity<select value={quantity} onChange={(e) => setQuantity(e.target.value)}><option value="">Choose one</option><option>1–10</option><option>11–49</option><option>50–99</option><option>100+</option><option>Not sure yet</option></select></label><label>When do you need it?<input type="date" value={when} onChange={(e) => setWhen(e.target.value)} /></label></div>
    <label>Tell us a little more<textarea rows={4} value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="Your occasion, ideas, colours or anything you already have in mind…" /></label>
    <button className="button button-dark form-submit">Continue in WhatsApp <ArrowRight size={15} /></button><small className="form-disclaimer">This opens a WhatsApp draft. Press Send in WhatsApp to send it. This website does not receive your enquiry.</small>
  </form></div>
}

function CorporateEnquiryForm() {
  const { lines } = useQuote()
  const selectedProducts = lines.map((line) => ({ ...line, product: products.find((product) => product.id === line.productId) })).filter((line) => line.product)
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [quantity, setQuantity] = useState('')
  const [brandingPackaging, setBrandingPackaging] = useState('')
  const [extra, setExtra] = useState('')
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const selected = selectedProducts.length
      ? selectedProducts.map(({ product, quantity }, index) => `${index + 1}. ${product?.name} (ID: ${product?.id}) — quantity: ${quantity}`).join('\n')
      : 'No products selected yet; please suggest suitable options.'
    openWhatsApp([
      'Hello RARA Moments!', '', 'I would like to discuss corporate gifting.',
      `Contact: ${name}`, company && `Company: ${company}`, `Phone: ${phone}`, email && `Email: ${email}`,
      `Selected products:\n${selected}`, quantity && `Approximate quantity: ${quantity}`,
      brandingPackaging && `Branding and packaging requirements: ${brandingPackaging}`,
      extra && `Additional information: ${extra}`, '',
      'Please share pricing, availability and delivery details.',
    ].filter(Boolean).join('\n'))
  }
  return <div className="service-form-card corporate-form-card" id="corporate-enquiry"><span className="eyebrow">CORPORATE ENQUIRY</span><h2>Plan a gift that feels <em>like yours.</em></h2><p>Share the essentials. Your selected products and quantities will be included in the WhatsApp draft.</p><form className="enquiry-form" onSubmit={send}>
    <div className="form-two"><label>Contact person<input required value={name} onChange={(event) => setName(event.target.value)} /></label><label>Company name<input required value={company} onChange={(event) => setCompany(event.target.value)} /></label></div>
    <div className="form-two"><label>Phone number<input required type="tel" inputMode="tel" pattern="[0-9+() -]{8,18}" value={phone} onChange={(event) => setPhone(event.target.value)} /></label><label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label></div>
    <div className="corporate-selected-products"><div><span className="eyebrow">PRODUCTS IN YOUR ENQUIRY</span><p>{selectedProducts.length ? selectedProducts.map(({ product, quantity }) => `${product?.name} × ${quantity}`).join(' · ') : 'No products selected yet. You can still ask about a category or general corporate gifting.'}</p></div><Link to="/quote" className="text-action">Review list <ArrowRight size={14} /></Link></div>
    <div className="form-two"><label>Approximate quantity (optional)<input type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} placeholder="For example, 100" /></label><label>Branding and packaging<textarea rows={2} value={brandingPackaging} onChange={(event) => setBrandingPackaging(event.target.value)} placeholder="Share any preferences" /></label></div>
    <label>Anything else?<textarea rows={3} value={extra} onChange={(event) => setExtra(event.target.value)} placeholder="Event, delivery city or other details" /></label>
    <button className="button button-dark form-submit">Enquire on WhatsApp <ArrowRight size={15} /></button><small className="form-disclaimer">WhatsApp opens a message draft. Review it and press Send there. Product details, customisation, availability and delivery are confirmed by enquiry.</small>
  </form></div>
}

function CorporateContent() {
  const catalogueProductIds = ['corporate-003', 'corporate-031', 'corporate-137', 'corporate-180', 'corporate-240', 'corporate-262', 'corporate-301', 'corporate-309', 'gold-tree-diya-pair', 'rose-shaped-candles', 'embroidered-potli-bags']
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const corporateProducts = products.filter((product) => catalogueProductIds.includes(product.id) || product.sourceReference === 'Gifts & Beyond supplier catalogue')
  const productsForCategory = (selected: CorporateCategory) => corporateProducts
    .filter(selected.matches)
    .sort((first, second) => Number(second.sourceReference === 'Gifts & Beyond supplier catalogue') - Number(first.sourceReference === 'Gifts & Beyond supplier catalogue'))
  const categoryProducts = new Map(corporateBrowseCategories.map((item) => [item.id, productsForCategory(item)]))
  const categoryExamples = new Map(corporateBrowseCategories.map((item) => {
    const matches = categoryProducts.get(item.id) ?? []
    return [item.id, (item.imagePreference ? matches.find(item.imagePreference) : undefined) ?? matches[0]]
  }))
  const term = search.trim().toLowerCase()
  const shownProducts = corporateProducts.filter((product) => {
    const selectedCategory = corporateBrowseCategories.find((item) => item.id === category)
    const categoryMatch = !selectedCategory || selectedCategory.matches(product)
    const text = corporateSearchText(product)
    return categoryMatch && (!term || text.includes(term))
  })
  const featuredProducts = [
    categoryExamples.get('drinkware'),
    categoryExamples.get('diaries-notebooks'),
    categoryExamples.get('gadgets-electronics'),
    categoryExamples.get('office-essentials'),
  ].filter((product): product is CorporateProduct => Boolean(product))
  const chooseCategory = (nextCategory: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setCategory(nextCategory)
    document.getElementById('corporate-catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return <>
    <section className="corporate-intro wrap"><span className="eyebrow">TEN WAYS TO GET STARTED</span><h2>Corporate gifting, <em>thoughtfully considered.</em></h2><p>Explore the supplier catalogue by product type, then add the pieces you like to one enquiry. RARA Moments will confirm current details, availability, branding options and pricing with you.</p><div className="corporate-collection-grid">{corporateBrowseCategories.map((item, index) => {
      const imageProduct = categoryExamples.get(item.id)
      return <article className="corporate-collection-card" key={item.id}><a className="corporate-category-image" href="#corporate-catalogue" onClick={chooseCategory(item.id)} aria-label={`Browse ${item.title}`}><img src={imageProduct?.image ?? imageUrl('products/ornate-elephant-gift-box.jpg')} alt={imageProduct ? `${imageProduct.name}, an example from ${item.title}` : `${item.title} catalogue example`} loading="lazy" decoding="async" /></a><div className="corporate-category-copy"><span className="corporate-card-no">{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.description}</p><span className="corporate-category-count">{categoryProducts.get(item.id)?.length ?? 0} catalogue options</span><a className="text-action" href="#corporate-catalogue" onClick={chooseCategory(item.id)}>Explore this category <ArrowRight size={14} /></a></div></article>
    })}</div></section>
    <section className="corporate-welcome"><div className="wrap corporate-welcome-inner"><div className="corporate-welcome-art"><img src={categoryExamples.get('drinkware')?.image ?? imageUrl('products/ornate-elephant-gift-box.jpg')} alt="Corporate catalogue drinkware example for an employee welcome kit enquiry" loading="lazy" decoding="async" /></div><div><span className="eyebrow">A WARM WELCOME FOR EVERY NEW TEAM MEMBER</span><h2>Employee kits, shaped <em>around your team.</em></h2><p>Share the items you have in mind, your quantity, branding and packaging preferences. RARA Moments can check suitable catalogue options and discuss a kit that fits your brief.</p><a href="#corporate-enquiry" onClick={scrollToCorporateSection('corporate-enquiry')} className="button button-dark">Plan a joining kit <ArrowRight size={15} /></a></div></div></section>
    <section className="corporate-featured wrap"><div className="corporate-catalogue-heading"><div><span className="eyebrow">A FEW PLACES TO BEGIN</span><h2>Featured corporate <em>gift ideas.</em></h2><p>Explore a small selection from the existing supplier catalogue. Add any item to your enquiry list to ask about it.</p></div><a href="#corporate-catalogue" onClick={chooseCategory('all')} className="text-action">Browse the full catalogue <ArrowRight size={15} /></a></div><div className="product-grid">{featuredProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div></section>
    <section className="corporate-catalogue wrap" id="corporate-catalogue"><div className="corporate-catalogue-heading"><div><span className="eyebrow">SUPPLIER AND RARA MOMENTS CATALOGUE</span><h2>Find a gift to <em>make your own.</em></h2><p>Search existing catalogue listings and RARA Moments selections. Every item is quotation-based; details, pricing, availability and minimum quantities are confirmed for each enquiry.</p></div><Link to="/shop?category=Corporate%20Gifts" className="text-action">View corporate collection <ArrowRight size={15} /></Link></div><div className="shop-filters corporate-filters"><label className="collection-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search corporate gifts…" aria-label="Search corporate gifts" /></label><select aria-label="Filter corporate gifts by category" value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All corporate categories</option>{corporateBrowseCategories.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select><span className="result-count">{shownProducts.length} {shownProducts.length === 1 ? 'product' : 'products'}</span></div>{shownProducts.length ? <div className="product-grid">{shownProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div> : <div className="empty-panel"><Search /><h3>No matching gifts found.</h3><p>Try another name or category, or tell us what you are looking for in an enquiry.</p><a href="#corporate-enquiry" onClick={scrollToCorporateSection('corporate-enquiry')} className="button button-dark">Request a quote <ArrowRight size={15} /></a></div>}</section>
    <section className="corporate-customisation"><div className="wrap corporate-customisation-inner"><div><span className="eyebrow">BRANDING & BULK ENQUIRIES</span><h2>Make it <em>recognisably yours.</em></h2><p>Share your logo, artwork and packaging preferences with your request. RARA Moments will check which options suit the products you select before preparing a quote.</p></div><a href="#corporate-enquiry" onClick={scrollToCorporateSection('corporate-enquiry')} className="button button-dark">Request a Corporate Quote <ArrowRight size={15} /></a></div></section>
    <section className="corporate-process"><div className="wrap corporate-process-inner"><div><PackageCheck /><h3>Plan it around your brief.</h3><p>Share your company, contact details, quantity, selected products, branding and packaging. RARA will confirm what is possible before you decide.</p></div><a href={whatsappLink} target="_blank" rel="noreferrer" className="button button-light"><MessageCircle size={16} /> WhatsApp RARA Moments</a></div></section>
    <section className="wrap corporate-enquiry-layout"><div className="corporate-enquiry-copy"><span className="eyebrow">FOR YOUR TEAM, CLIENTS OR EVENT</span><h2>Let’s make the details <em>work together.</em></h2><p>Use the form to share your company, selected products and quantities, plus any branding or packaging preferences. The details will be included in a WhatsApp draft.</p><div className="service-list"><span><Check size={15} /> One combined product enquiry</span><span><Check size={15} /> Quantity guidance</span><span><Check size={15} /> Branding and packaging preferences</span></div></div><CorporateEnquiryForm /></section>
  </>
}

function InformationPage({ kind }: { kind: 'privacy' | 'terms' | 'shipping' | 'faq' }) {
  if (kind === 'faq') return <section className="wrap info-page"><span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span><h2>Answers to start <em>a conversation.</em></h2><div className="faq-list">
    <details><summary>How do I get a price?</summary><p>Add products to your enquiry list or contact RARA on WhatsApp. Price, availability and any minimum quantity are confirmed for your request.</p></details>
    <details><summary>Can I personalise a gift?</summary><p>Some products may support branding or custom details. The available method and artwork are confirmed for each product before you proceed.</p></details>
    <details><summary>Are joining kits ready to order?</summary><p>The supplier lists sample employee welcome sets. You can request changes to the diary, bottle, other items, branding and packaging; RARA will confirm final contents, availability and pricing.</p></details>
    <details><summary>How do I enquire?</summary><p>Use an enquiry button or form to open a prefilled WhatsApp draft. Press Send in WhatsApp to send it to RARA Moments.</p></details>
    <details><summary>How much is shipping and how long does delivery take?</summary><p>Shipping regions, delivery timing and charges have not been provided for this website. Please ask RARA Moments to confirm for your destination and order.</p></details>
  </div><Link to="/contact" className="button button-dark">Ask RARA Moments <ArrowRight size={15} /></Link></section>
  if (kind === 'shipping') return <section className="wrap info-page"><span className="eyebrow">SHIPPING INFORMATION</span><h2>Delivery details are <em>confirmed per enquiry.</em></h2><p>Delivery coverage, delivery timelines, charges, dispatch schedules and tracking details have not yet been supplied for this website. RARA Moments will confirm them with your enquiry before an order is agreed.</p><div className="missing-business-input"><b>Business details to add before launch</b><span>Shipping areas · estimated dispatch and transit times · charges · returns or damage process · order contact</span></div><Link to="/contact" className="button button-dark">Ask about delivery <ArrowRight size={15} /></Link></section>
  return <section className="wrap info-page"><span className="eyebrow">{kind === 'privacy' ? 'PRIVACY INFORMATION' : 'ORDER INFORMATION'}</span><h2>{kind === 'privacy' ? 'What happens to your details?' : 'Please confirm these details before ordering.'}</h2>{kind === 'privacy' ? <><p>Your enquiry list is stored in this browser using local storage. When you use an enquiry form, the website opens a WhatsApp draft containing the details you entered. The website itself does not receive those details; they are sent only if you press Send in WhatsApp.</p><p>WhatsApp is operated separately. Please see WhatsApp’s own privacy information for how it handles messages.</p><div className="missing-business-input"><b>Business privacy details to add before launch</b><span>Business legal name and address · contact for privacy requests · retention and deletion process · any analytics or external services used</span></div></> : <><p>This website is a catalogue and enquiry experience. It does not take payments or create an order. Product prices, availability, minimum quantities, customisation, delivery charges and timelines are confirmed with RARA Moments before an order is agreed.</p><div className="missing-business-input"><b>Business terms to add before launch</b><span>Legal business name · payment and cancellation terms · returns and damaged goods policy · delivery terms · dispute contact and governing jurisdiction</span></div></>}<Link to="/contact" className="text-action">Contact RARA Moments <ArrowRight size={15} /></Link></section>
}

export function StoryPage({ kind }: { kind: StoryKind }) {
  const copy = pageCopy[kind]
  const isForm = ['wedding', 'custom-hampers', 'contact'].includes(kind)
  const selectedProducts = kind === 'wedding' ? products.filter((product) => product.occasions.includes('Wedding')) : products.slice(0, 3)
  return <main className="page-main story-page">
    <Seo title={kind === 'custom-hampers' ? 'Custom Gift Hampers' : kind === 'corporate' ? 'Corporate Gifting' : copy.kicker[0] + copy.kicker.slice(1).toLowerCase()} description={copy.lead} />
    <section className={`page-hero page-hero-story page-hero-${kind}`}><div className="wrap"><span className="eyebrow">{copy.kicker}</span><h1>{kind === 'corporate' ? 'Corporate gifting,' : copy.title}<br /><em>{kind === 'corporate' ? 'wrapped with grace.' : copy.italic}</em></h1><p>{kind === 'corporate' ? 'Thoughtfully curated gifting solutions for employees, clients, partners and business celebrations.' : copy.lead}</p>{kind === 'corporate' && <div className="hero-actions corporate-hero-actions"><a href="#corporate-catalogue" onClick={scrollToCorporateSection('corporate-catalogue')} className="button button-dark">Explore Corporate Gifts <ArrowRight size={15} /></a><a href="#corporate-enquiry" onClick={scrollToCorporateSection('corporate-enquiry')} className="button button-outline">Request a Corporate Quote <ArrowRight size={15} /></a></div>}<div className="crumb"><Link to="/">Home</Link><span>/</span><span>{kind === 'custom-hampers' ? 'Custom hampers' : copy.kicker.toLowerCase()}</span></div></div><div className="page-hero-art"><img src={imageUrl(kind === 'corporate' ? 'suppliers/giftsandbeyond/executive-wooden-hamper.jpg' : kind === 'custom-hampers' ? 'products/brass-pot-with-spoon.jpg' : 'products/ornate-elephant-gift-box.jpg')} alt={kind === 'corporate' ? 'Supplier-listed corporate hamper with diary, glass bottle, pen, key chain and card holder' : 'A sample piece from RARA Moments gifting collection'} fetchPriority="high" decoding="async" /></div></section>
    {kind === 'corporate' ? <CorporateContent /> : isForm ? <section className="wrap service-layout"><div className="service-story"><span className="eyebrow">A LITTLE THOUGHT GOES A LONG WAY</span><h2>{kind === 'wedding' ? 'A lovely detail for' : 'A little gifting idea'}<br /><em>{kind === 'wedding' ? 'thank you for being here.' : 'make it yours.'}</em></h2><p>{kind === 'wedding' ? 'From the first welcome to the final favour, we can help you bring thoughtful details into your celebration.' : 'Share your plans, colours and occasion. We’ll start with a conversation and explore a direction together.'}</p><div className="service-list">{(kind === 'wedding' ? ['Guest welcome gifts', 'Return favours', 'Engagement celebrations', 'Haldi and mehendi gifting'] : ['A hamper for your occasion', 'A considered colour story', 'A personal message or finishing touch', 'A quantity that works for you']).map((item) => <span key={item}><Heart size={15} /> {item}</span>)}</div><div className="service-callout"><Gift size={19} /><span>Quantities, product details and pricing are confirmed with each enquiry.</span></div>{kind === 'contact' && <a className="button button-outline direct-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp RARA Moments</a>}</div><SimpleEnquiryForm kind={kind} /></section> : kind === 'about' ? <section className="wrap about-content"><div className="about-story-card"><span className="eyebrow">WRAPPED WITH GRACE</span><h2>A little care goes<br />a <em>long way.</em></h2><p>RARA Moments is a gifting brand shaped around thoughtful details, the joy of giving and the traditions we share. From keepsake gifts to carefully gathered hampers, each moment begins with what matters to you.</p><p>This preview introduces the brand direction. Add your founder story, craft details and the real people behind RARA Moments here as the final content is ready.</p><Link to="/contact" className="text-action">Let’s talk about your occasion <ArrowRight size={15} /></Link></div><div className="about-photo"><img src={imageUrl('products/wooden-floral-round-box.jpg')} alt="Floral wooden keepsake gift box, a sample RARA Moments product" /><span>HANDCRAFTED WITH LOVE</span></div><div className="about-values"><div><Sparkles /><h3>Thoughtfully chosen</h3><p>Considered pieces for each person and occasion.</p></div><div><Heart /><h3>Made personal</h3><p>A gifting experience shaped around your moment.</p></div><div><Gift /><h3>Wrapped with care</h3><p>Meaningful details from the first idea to the final gift.</p></div></div></section> : ['privacy', 'terms', 'shipping', 'faq'].includes(kind) ? <InformationPage kind={kind as 'privacy' | 'terms' | 'shipping' | 'faq'} /> : null}
    {(kind === 'wedding' || kind === 'custom-hampers') && <section className="wrap service-products"><SectionHeading kicker="A FEW IDEAS TO BEGIN" title={kind === 'wedding' ? 'Thoughtful wedding details.' : 'A little inspiration to start.'} link="Browse all gifts" /><div className="product-grid">{selectedProducts.slice(0, 4).map((product) => <ProductCard product={product} key={product.id} compact />)}</div><div className="centered-cta"><Link className="button button-outline" to="/custom-hampers">Ask about a custom selection <ArrowRight size={15} /></Link></div></section>}
    {kind === 'about' && <section className="wrap about-featured"><SectionHeading kicker="A FIRST LOOK AT THE COLLECTION" title="Made for moments worth keeping." link="Explore the gifts" to="/shop" /><div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard product={product} key={product.id} compact />)}</div></section>}
  </main>
}
