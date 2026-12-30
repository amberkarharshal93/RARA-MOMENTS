import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react'
import { categories, categoryImage, products } from '../data/catalog'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'
import { whatsappLink } from '../utils/whatsapp'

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

      <section className="home-cta wrap"><span className="eyebrow">YOUR OCCASION, YOUR WAY</span><h2>Let’s make it <em>meaningful.</em></h2><p>{collectionDetails['Return Gifts'].summary} Select several products and quantities, then ask for one quotation.</p><a className="button button-dark" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Enquire on WhatsApp</a><span className="cta-flower">✳</span></section>
    </main>
  </>
}
