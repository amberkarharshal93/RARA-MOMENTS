import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react'
import { categories, categoryImage, products } from '../data/catalog'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'
import { whatsappHref, whatsappLink } from '../utils/whatsapp'

const googleReviewsUrl = 'https://www.google.com/maps/place/RARA+MOMENTS+-+Customised+Return+Gifting+Solutions/@13.106613,77.581149,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae19500bd88a79:0x5b5e0fb3604e19f9!8m2!3d13.106613!4d77.581149!16s%2Fg%2F11yrksmr1b?entry=ttu'

const googleReviews = [
  { name: 'Harshitha Shivaprakash', text: 'return gift bags for my housewarming function', rating: 5 },
  { name: 'Suneet Gupta', text: 'I was pleasantly surprised!', rating: 5 },
  { name: 'NISHA MENON SHREYA', text: 'Ordered return gifts from Rara Moments and was really pleased', rating: 5 },
]

function WhatsAppFollowUpOptIn() {
  const [consented, setConsented] = useState(false)
  const [opened, setOpened] = useState(false)
  const requestMessage = 'Hello RARA Moments! I consent to receive one WhatsApp follow-up with gifting ideas from RARA Moments. I understand I can opt out by replying STOP.'

  return <section className="follow-up-opt-in wrap" aria-labelledby="follow-up-heading">
    <div className="follow-up-copy">
      <span className="eyebrow">A LITTLE HELP, IF YOU’D LIKE IT</span>
      <h2 id="follow-up-heading">A thoughtful nudge<br /><em>for your next celebration.</em></h2>
      <p>Ask RARA Moments to follow up once with gifting ideas. Browsing the website alone never sends a WhatsApp message.</p>
    </div>
    <div className="follow-up-action">
      <label className="follow-up-consent"><input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} /><span>I agree to receive one WhatsApp follow-up from RARA Moments. I can opt out by replying STOP.</span></label>
      <button className="button button-dark" type="button" disabled={!consented} onClick={() => { window.open(whatsappHref(requestMessage), '_blank', 'noopener,noreferrer'); setOpened(true) }}><MessageCircle size={16} /> Prepare my opt-in in WhatsApp</button>
      <small>{opened ? 'WhatsApp is open. Tap Send there to complete your request.' : 'You’ll review and send the request yourself in WhatsApp.'}</small>
    </div>
  </section>
}

const collectionDetails: Record<string, { supplier: string; path: string; summary: string }> = {
  'Corporate Gifts': { supplier: 'Gifts & Beyond', path: '/corporate', summary: 'Thoughtful gifts for teams, clients and business occasions.' },
  'Bags & Accessories': { supplier: 'Aakash Wholesaler', path: '/bags-accessories', summary: 'Bags, pouches and useful accessories for gifting.' },
  Kids: { supplier: 'Miniwrap', path: '/baby-kids', summary: 'Playful finds, art sets, toys and children’s essentials.' },
  'Return Gifts': { supplier: 'Chaukhat Gifts · Ratna Handicrafts', path: '/return-gifts', summary: 'Traditional favours and keepsakes for celebrations.' },
  'Hamper Baskets': { supplier: 'Multiple verified catalogues', path: '/hamper-baskets', summary: 'Decorative hamper containers and handwoven Korai gift boxes.' },
}

const featuredProducts = categories
  .map((category) => products.find((product) => product.category === category))
  .filter((product) => product !== undefined)

const heroProduct = products.find((product) => product.category === 'Corporate Gifts')
const detailProduct = products.find((product) => product.category === 'Return Gifts')

export function HomePage() {
  return <>
    <Seo title="Supplier-Backed Indian Gifting Catalogues" description="Explore five supplier-backed RARA Moments catalogues for corporate gifts, bags and accessories, kids gifts, return gifts and hamper baskets. Request a quotation on WhatsApp." />
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow hero-kicker"><span></span> RARA MOMENTS · WRAPPED WITH GRACE</span>
          <h1>Thoughtful gifts<br /><em>for every moment.</em></h1>
          <p className="hero-tagline">Elegant Indian gifting, made easy.</p>
          <p className="hero-desc">Explore five focused supplier catalogues and bring your favourites together in one enquiry.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/shop">Explore the catalogues <ArrowRight size={16} /></Link><Link className="button button-outline" to="/quote">Start a quote <ArrowUpRight size={16} /></Link></div>
          <div className="hero-signoff"><span className="signoff-line"></span><span>Handpicked for your occasion</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-main"><img src={heroProduct?.image ?? categoryImage('Corporate Gifts') ?? ''} alt={heroProduct?.name ?? 'Supplier-listed corporate gift from RARA Moments'} fetchPriority="high" decoding="async" /></div>
          {detailProduct && <div className="hero-photo-small"><img src={detailProduct.image} alt={detailProduct.name} decoding="async" /></div>}
          <div className="hero-note"><span className="note-spark">✳</span><span>Little details.<br /><i>Lasting memories.</i></span></div>
          <span className="hero-orbit orbit-one"></span><span className="hero-orbit orbit-two"></span>
        </div>
        <Link className="hero-scroll" to="/shop"><ArrowRight size={15} /> DISCOVER THE FIVE CATALOGUES</Link>
      </section>

      <section className="home-intro wrap"><span className="eyebrow">FIVE CATALOGUES · ONE RARA MOMENTS ENQUIRY</span><p>Browse supplier-listed products, select the quantities you need and send one combined WhatsApp enquiry. RARA Moments will confirm current details and pricing with you.</p></section>

      <section className="category-section wrap section-space"><SectionHeading kicker="EXPLORE OUR CATALOGUES" title="Find your kind of gifting." text="Five focused collections, each connected to its supplier catalogue." link="Browse all products" to="/shop" />
        <div className="category-grid">{categories.map((item, index) => { const photo = categoryImage(item); const details = collectionDetails[item]; return <Link key={item} className={`category-card category-card-${index + 1}`} to={details.path}>{photo && <img src={photo} alt={`${item}: supplier catalogue example`} loading="lazy" decoding="async" />}<span className="category-overlay"></span><span className="category-index">0{index + 1}</span><span className="category-copy"><small>{details.supplier}</small><b>{item}</b></span><span className="category-arrow"><ArrowUpRight size={17} /></span></Link> })}</div>
      </section>

      <section className="featured-section wrap section-space"><SectionHeading kicker="A FEW CATALOGUE STARTING POINTS" title="Thoughtful finds, chosen with care." text="Open a product to view its supplier reference, available images and enquiry details." link="See all products" to="/shop" /><div className="product-grid featured-grid">{featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>

      <section className="customer-love-section wrap section-space" aria-labelledby="customer-love-heading">
        <div className="customer-love-heading">
          <div><span className="eyebrow">KIND WORDS FROM GOOGLE</span><h2 id="customer-love-heading">Customer Love</h2><p>Thoughtful gifts, memorable celebrations and happy customers.</p></div>
          <div className="google-rating"><b>4.9</b><span aria-label="4.9 out of 5 stars">★★★★★</span><small>25 Google reviews</small><a href={googleReviewsUrl} target="_blank" rel="noreferrer">Read all Google reviews <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="customer-review-grid">{googleReviews.map((review) => <article className="customer-review-card" key={review.name}>
          <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>★★★★★</span>
          <blockquote>“{review.text}”</blockquote>
          <div className="review-attribution"><b>{review.name}</b><span>Google review · {review.rating}/5</span></div>
        </article>)}</div>
        <p className="google-attribution">Reviews and ratings are shown from <a href={googleReviewsUrl} target="_blank" rel="noreferrer">RARA Moments on Google</a>.</p>
      </section>

      <WhatsAppFollowUpOptIn />

      <section className="home-cta wrap"><span className="eyebrow">YOUR OCCASION, YOUR WAY</span><h2>Let’s make it <em>meaningful.</em></h2><p>{collectionDetails['Return Gifts'].summary} Select several products and quantities, then ask for one quotation.</p><a className="button button-dark" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Enquire on WhatsApp</a><span className="cta-flower">✳</span></section>
    </main>
  </>
}
