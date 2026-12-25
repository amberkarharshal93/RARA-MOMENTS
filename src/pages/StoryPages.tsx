import { useState, type FormEvent, type MouseEvent as ReactMouseEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, Gift, Heart, MessageCircle, PackageCheck, Search, Sparkles } from 'lucide-react'
import { corporateCollections, imageUrl, products } from '../data/catalog'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'
import { useQuote } from '../context/QuoteContext'
import { openWhatsApp, whatsappLink } from '../utils/whatsapp'

type StoryKind = 'wedding' | 'corporate' | 'custom-hampers' | 'about' | 'contact' | 'privacy' | 'terms' | 'shipping' | 'faq'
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
  const examplesFor = (collectionId: string) => products
    .filter((product) => (product.collectionTags ?? []).includes(collectionId))
    .sort((first, second) => Number(second.sourceReference === 'Gifts & Beyond supplier catalogue') - Number(first.sourceReference === 'Gifts & Beyond supplier catalogue'))
  const term = search.trim().toLowerCase()
  const shownProducts = corporateProducts.filter((product) => {
    const categoryMatch = category === 'all' || (product.collectionTags ?? []).includes(category)
    const text = `${product.name} ${product.id} ${product.subcategory} ${product.description} ${product.productType ?? ''} ${(product.searchTags ?? []).join(' ')} ${(product.collectionTags ?? []).join(' ')}`.toLowerCase()
    return categoryMatch && (!term || text.includes(term))
  })
  return <>
    <section className="corporate-intro wrap"><span className="eyebrow">SIX WAYS TO GET STARTED</span><h2>Corporate gifting, <em>thoughtfully considered.</em></h2><p>Explore the areas below and tell us what you have in mind. Product details, availability, branding, pricing and minimum quantities are confirmed with RARA Moments.</p><div className="corporate-collection-grid">{corporateCollections.map((collection, index) => {
      const imageProduct = examplesFor(collection.id)[0]
      return <article className="corporate-collection-card" key={collection.id}><Link className="corporate-category-image" to={`/shop?collection=${encodeURIComponent(collection.id)}`} aria-label={`Browse ${collection.title}`}><img src={imageProduct?.image ?? products[0].image} alt={`${collection.title} catalogue product example`} loading="lazy" decoding="async" /></Link><span className="corporate-card-no">0{index + 1}</span><h3>{collection.title}</h3><p>{collection.description}</p><Link className="text-action" to={`/shop?collection=${encodeURIComponent(collection.id)}`}>Explore this collection <ArrowRight size={14} /></Link></article>
    })}</div></section>
    <section className="corporate-catalogue wrap" id="corporate-catalogue"><div className="corporate-catalogue-heading"><div><span className="eyebrow">SUPPLIER AND RARA MOMENTS CATALOGUE</span><h2>Corporate gifts to <em>consider.</em></h2><p>Browse verified supplier listings and existing RARA Moments catalogue items. Product details, price, availability and minimum quantities are confirmed for each enquiry.</p></div><Link to="/shop?category=Corporate%20Gifts" className="text-action">View corporate collection <ArrowRight size={15} /></Link></div><div className="shop-filters corporate-filters"><label className="collection-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search corporate gifts…" aria-label="Search corporate gifts" /></label><select aria-label="Filter corporate gifts by category" value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All corporate categories</option>{corporateCollections.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select><span className="result-count">{shownProducts.length} {shownProducts.length === 1 ? 'product' : 'products'}</span></div>{shownProducts.length ? <div className="product-grid">{shownProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div> : <div className="empty-panel"><Search /><h3>No matching gifts found.</h3><p>Try another name or category, or tell us what you are looking for in an enquiry.</p><a href="#corporate-enquiry" onClick={scrollToCorporateSection('corporate-enquiry')} className="button button-dark">Request a quote <ArrowRight size={15} /></a></div>}</section>
    <section className="corporate-customisation"><div className="wrap corporate-customisation-inner"><div><span className="eyebrow">BRANDING & BULK ENQUIRIES</span><h2>Make it <em>recognisably yours.</em></h2><p>The supplier lists embossing or UV printing for suitable diary covers and logo placement on hamper box lids. Each product, artwork position, packaging choice and branding method is checked before a quote.</p></div><a href="#corporate-enquiry" onClick={scrollToCorporateSection('corporate-enquiry')} className="button button-dark">Request a Corporate Quote <ArrowRight size={15} /></a></div></section>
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
