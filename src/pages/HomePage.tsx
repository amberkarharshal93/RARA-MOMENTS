import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { categories, categoryImage, imageUrl, products } from '../data/catalog'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'
import { whatsappLink } from '../utils/whatsapp'

const featuredOccasions = ['Wedding', 'Birthday', 'Anniversary', 'Housewarming', 'Engagement', 'Haldi', 'Baby Shower', 'Festival']

export function HomePage() {
  return <>
    <Seo title="Thoughtful Indian Gifts for Every Moment" description="Explore return gifts, wedding favours, keepsakes and thoughtful bulk gifting from RARA Moments. Wrapped with Grace." />
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow hero-kicker"><span></span> FOR THE MOMENTS THAT MATTER</span>
          <h1>Make every<br /><em>moment</em> special.</h1>
          <p className="hero-tagline">Wrapped with Grace</p>
          <p className="hero-desc">Thoughtfully curated gifts for life’s most beautiful celebrations.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/shop">Explore the catalogue <ArrowRight size={16} /></Link><Link className="button button-outline" to="/corporate">Corporate gifting <ArrowUpRight size={16} /></Link></div>
          <div className="hero-signoff"><span className="signoff-line"></span><span>Handcrafted with Love</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-main"><img src={imageUrl('products/ornate-elephant-gift-box.jpg')} alt="Ornate elephant gift box from the RARA Moments collection" fetchPriority="high" decoding="async" /></div>
          <div className="hero-photo-small"><img src={imageUrl('products/wooden-floral-round-box.jpg')} alt="Floral wooden keepsake gift box" decoding="async" /></div>
          <div className="hero-note"><span className="note-spark">✳</span><span>Little details.<br /><i>Lasting memories.</i></span></div>
          <span className="hero-orbit orbit-one"></span><span className="hero-orbit orbit-two"></span>
        </div>
        <Link className="hero-scroll" to="/shop"><ArrowRight size={15} /> DISCOVER THE COLLECTION</Link>
      </section>

      <section className="home-intro wrap"><span className="eyebrow">RARA MOMENTS · WRAPPED WITH GRACE</span><p>From a small thank-you to a celebration shared with many, explore thoughtful gifts and tell us what you have in mind. We’ll confirm product details, availability and pricing with you.</p></section>

      <section className="category-section wrap section-space"><SectionHeading kicker="A LITTLE SOMETHING FOR EVERYONE" title="Find your kind of gifting." text="Browse the collections and open any piece for its details and enquiry options." link="View all gifts" />
        <div className="category-grid">{categories.map((item, index) => { const photo = categoryImage(item); const path = item === 'Return Gifts' ? '/return-gifts' : item === 'Baby & Kids' ? '/baby-kids' : `/shop?category=${encodeURIComponent(item)}`; return <Link key={item} className={`category-card category-card-${index + 1} ${photo ? '' : 'category-card-coming-soon'}`} to={path}>{photo && <img src={photo} alt={`${item} catalogue product`} loading="lazy" decoding="async" />}<span className="category-overlay"></span><span className="category-index">0{index + 1}</span><span className="category-copy"><small>{photo ? 'EXPLORE THE COLLECTION' : 'ENQUIRE ABOUT THIS COLLECTION'}</small><b>{item}</b></span><span className="category-arrow"><ArrowUpRight size={17} /></span></Link> })}</div>
      </section>

      <section className="occasion-section"><div className="wrap"><SectionHeading kicker="CELEBRATE THE LITTLE THINGS" title="Made for your moments." text="Choose an occasion to see related catalogue pieces." link="Browse occasions" to="/occasions" /><div className="occasion-grid">{featuredOccasions.map((item, index) => <Link className="occasion-card" key={item} to={`/occasions?occasion=${encodeURIComponent(item)}`}><span className="occasion-no">0{index + 1}</span><span className="occasion-glyph">{['✳', '❀', '♡', '⌂', '✧', '❋', '☼', '✺'][index]}</span><b>{item}</b><ArrowUpRight size={16} /></Link>)}</div></div></section>

      <section className="featured-section wrap section-space"><SectionHeading kicker="A FEW FAVOURITES TO BEGIN" title="Thoughtful finds, chosen with care." text="Every product is available to enquire about. We confirm the current details with you." link="Browse all products" /><div className="product-grid featured-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}</div></section>

      <section className="bulk-section"><div className="bulk-image"><img src={imageUrl('products/velvet-box-silver-tumbler-set.jpg')} alt="Velvet presentation box with a silver decorative vessel" loading="lazy" decoding="async" /></div><div className="bulk-content"><span className="eyebrow">FOR TEAMS, CLIENTS AND CELEBRATIONS</span><h2>Make a big moment<br /><em>feel personal.</em></h2><p>Explore corporate gifting for employee welcome kits, client appreciation and festive celebrations. Select products for one combined enquiry.</p><div className="bulk-use-cases"><span><Check size={15} /> Employee joining kits</span><span><Check size={15} /> Executive gift sets</span><span><Check size={15} /> Festive corporate gifts</span><span><Check size={15} /> Event gifting</span></div><Link className="button button-light" to="/corporate">Explore corporate gifts <ArrowRight size={15} /></Link></div><span className="bulk-deco">✳</span></section>

      <section className="home-cta wrap"><span className="eyebrow">YOUR OCCASION, YOUR WAY</span><h2>Let’s make it <em>meaningful.</em></h2><p>Have a gift in mind or want to plan a custom hamper? Start a WhatsApp conversation with RARA Moments.</p><a className="button button-dark" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Enquire on WhatsApp</a><span className="cta-flower">✳</span></section>
    </main>
  </>
}
