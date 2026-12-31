import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { categories, categoryImage, customerFacingProductName, products } from '../data/catalog'
import { ProductCard, SectionHeading, Seo } from '../components/SiteChrome'
import { whatsappHref, whatsappLink } from '../utils/whatsapp'

const googleReviewsUrl = 'https://www.google.com/maps/place/RARA+MOMENTS+-+Customised+Return+Gifting+Solutions/@13.106613,77.581149,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae19500bd88a79:0x5b5e0fb3604e19f9!8m2!3d13.106613!4d77.581149!16s%2Fg%2F11yrksmr1b?entry=ttu'

const googleReviews = [
  { name: 'Harshitha Shivaprakash', text: 'return gift bags for my housewarming function', rating: 5 },
  { name: 'Suneet Gupta', text: 'I was pleasantly surprised!', rating: 5 },
  { name: 'NISHA MENON SHREYA', text: 'Ordered return gifts from Rara Moments and was really pleased', rating: 5 },
]

function WhatsAppFollowUpOptIn() {
  const requestKey = 'rara:whatsapp-follow-up-draft'
  const enquiryKey = 'rara:enquiry-started'
  const [isOpen, setIsOpen] = useState(false)
  const [countryCode, setCountryCode] = useState('+91')
  const [phone, setPhone] = useState('')
  const [consented, setConsented] = useState(false)
  const [draftOpened, setDraftOpened] = useState(() => {
    try { return Boolean(sessionStorage.getItem(requestKey)) } catch { return false }
  })

  useEffect(() => {
    const hasSessionFlag = (key: string) => {
      try { return Boolean(sessionStorage.getItem(key)) } catch { return false }
    }
    let timer: number | undefined
    const markWhatsAppEnquiry = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element) || !target.closest('a[href*="wa.me"]')) return
      if (timer !== undefined) window.clearTimeout(timer)
      try { sessionStorage.setItem(enquiryKey, '1') } catch { /* WhatsApp still opens if storage is unavailable. */ }
      setIsOpen(false)
    }
    document.addEventListener('click', markWhatsAppEnquiry, true)
    if (!hasSessionFlag(requestKey) && !hasSessionFlag(enquiryKey) && !hasSessionFlag('rara:whatsapp-opt-in-dismissed')) {
      try { sessionStorage.setItem('rara:eligible-browsing-session', new Date().toISOString()) } catch { /* This is only an in-browser session marker. */ }
      timer = window.setTimeout(() => setIsOpen(true), 12000)
      return () => { if (timer !== undefined) window.clearTimeout(timer); document.removeEventListener('click', markWhatsAppEnquiry, true) }
    }
    return () => document.removeEventListener('click', markWhatsAppEnquiry, true)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') dismiss() }
    document.addEventListener('keydown', closeOnEscape)
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', closeOnEscape) }
  }, [isOpen])

  const dismiss = () => {
    try { sessionStorage.setItem('rara:whatsapp-opt-in-dismissed', '1') } catch { /* The popup can still be dismissed without storage. */ }
    setIsOpen(false)
  }

  const submitOptIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (draftOpened) return
    const phoneDigits = phone.replace(/\D/g, '')
    if (!consented || phoneDigits.length < 7 || phoneDigits.length > 15) return
    const consentedAt = new Date().toISOString()
    const customerNumber = `${countryCode}${phoneDigits}`
    const approvedFollowUp = 'Every occasion deserves a thoughtful touch. ✨\n\nThank you for exploring RARA Moments.\n\nIf you haven\'t found exactly what you\'re looking for, we\'d be delighted to help you discover something beautiful for your special occasion.\n\nLet\'s make your celebrations a little more memorable. 💝\n\nWrapped with Grace, always. ✨'
    const requestMessage = [
      'Hello RARA Moments,',
      '',
      'Please record my request for one WhatsApp gifting follow-up.',
      `My WhatsApp number: ${customerNumber}`,
      'I explicitly consent to receive one WhatsApp follow-up from RARA Moments and understand that I can opt out by replying STOP.',
      `Consent timestamp (UTC): ${consentedAt}`,
      '',
      'Requested follow-up message:',
      approvedFollowUp,
    ].join('\n')
    try {
      sessionStorage.setItem(requestKey, consentedAt)
      sessionStorage.setItem(enquiryKey, '1')
    } catch { /* The customer can still send the consent request in WhatsApp. */ }
    window.open(whatsappHref(requestMessage), '_blank', 'noopener,noreferrer')
    setDraftOpened(true)
    setIsOpen(false)
  }

  return <>
    <section className="follow-up-opt-in wrap" aria-labelledby="follow-up-heading">
      <div className="follow-up-copy">
        <span className="eyebrow">A LITTLE HELP, IF YOU’D LIKE IT</span>
        <h2 id="follow-up-heading">Stay Connected with<br /><em>RARA Moments ✨</em></h2>
        <p>Discover thoughtful gifting ideas, special collections and inspiration for every celebration.</p>
      </div>
      <div className="follow-up-action">
        <p className="follow-up-summary">Choose whether you would like one WhatsApp follow-up from RARA Moments.</p>
        <button className="button button-dark" type="button" onClick={() => setIsOpen(true)}><MessageCircle size={16} /> {draftOpened ? 'Request another follow-up' : 'Choose WhatsApp updates'}</button>
        <small>{draftOpened ? 'Your request is in a WhatsApp draft. Tap Send there; RARA Moments will reply manually.' : 'Browsing the site never sends a WhatsApp message.'}</small>
      </div>
    </section>
    {isOpen && <div className="marketing-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) dismiss() }}>
      <section className="marketing-dialog" role="dialog" aria-modal="true" aria-labelledby="marketing-dialog-heading" aria-describedby="marketing-dialog-copy">
        <button className="marketing-dialog-close" type="button" aria-label="Dismiss WhatsApp updates" onClick={dismiss}><X size={19} /></button>
        <span className="eyebrow">RARA MOMENTS · WRAPPED WITH GRACE</span>
        <h2 id="marketing-dialog-heading">Stay Connected with RARA Moments ✨</h2>
        <p id="marketing-dialog-copy">Discover thoughtful gifting ideas, special collections and inspiration for every celebration.</p>
        <form className="marketing-opt-in-form" onSubmit={submitOptIn}>
          <label className="marketing-phone-label">WhatsApp number
        <span className="marketing-phone-input"><select aria-label="Country calling code" value={countryCode} onChange={(event) => setCountryCode(event.target.value)}><option value="+91">India (+91)</option><option value="+1">US / Canada (+1)</option><option value="+44">United Kingdom (+44)</option><option value="+61">Australia (+61)</option><option value="+65">Singapore (+65)</option><option value="+971">United Arab Emirates (+971)</option><option value="+49">Germany (+49)</option><option value="+33">France (+33)</option></select><input required type="tel" inputMode="tel" autoComplete="tel-national" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Your number" aria-label="WhatsApp phone number" pattern="[0-9()+ -]{7,18}" title="Enter 7 to 18 digits, spaces, parentheses or plus signs." minLength={7} maxLength={18} /></span>
          </label>
          <label className="follow-up-consent marketing-consent"><input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} /><span>I agree to receive one WhatsApp follow-up from RARA Moments. I understand I can reply STOP to unsubscribe.</span></label>
          <p className="marketing-automation-note">Your consent request opens as a WhatsApp draft. Tap Send to submit it. Automated follow-ups are not connected on this website.</p>
          <div className="marketing-dialog-actions"><button className="button button-dark" type="submit" disabled={!consented || draftOpened}><MessageCircle size={16} /> {draftOpened ? 'Request already prepared' : 'Subscribe via WhatsApp'}</button><button className="button button-soft" type="button" onClick={dismiss}>Dismiss</button></div>
        </form>
      </section>
    </div>}
  </>
}

const collectionDetails: Record<string, { path: string; summary: string }> = {
  'Corporate Gifts': { path: '/corporate', summary: 'Thoughtful gifts for teams, clients and business occasions.' },
  'Bags & Accessories': { path: '/bags-accessories', summary: 'Bags, pouches and useful accessories for gifting.' },
  Kids: { path: '/baby-kids', summary: 'Playful finds, art sets, toys and children’s essentials.' },
  'Return Gifts': { path: '/return-gifts', summary: 'Traditional favours and keepsakes for celebrations.' },
  'Hamper Baskets': { path: '/hamper-baskets', summary: 'Decorative hamper containers and handwoven Korai gift boxes.' },
}

const featuredProducts = categories
  .map((category) => products.find((product) => product.category === category))
  .filter((product) => product !== undefined)

const heroProduct = products.find((product) => product.category === 'Corporate Gifts')
const detailProduct = products.find((product) => product.category === 'Return Gifts')

export function HomePage() {
  return <>
    <Seo title="RARA Moments | Indian Gifting for Every Occasion" description="Explore RARA Moments collections for corporate gifts, bags and accessories, kids gifts, return gifts and hamper baskets. Request a personalised quotation on WhatsApp." />
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow hero-kicker"><span></span> RARA MOMENTS · WRAPPED WITH GRACE</span>
          <h1>Thoughtful gifts<br /><em>for every moment.</em></h1>
          <p className="hero-tagline">Elegant Indian gifting, made easy.</p>
          <p className="hero-desc">Explore five thoughtful collections and bring your favourites together in one enquiry.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/shop">Explore the catalogues <ArrowRight size={16} /></Link><Link className="button button-outline" to="/quote">Start a quote <ArrowUpRight size={16} /></Link></div>
          <div className="hero-signoff"><span className="signoff-line"></span><span>Handpicked for your occasion</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-main"><img src={heroProduct?.image ?? categoryImage('Corporate Gifts') ?? ''} alt={heroProduct ? customerFacingProductName(heroProduct) : 'Corporate gift from RARA Moments'} fetchPriority="high" decoding="async" /></div>
          {detailProduct && <div className="hero-photo-small"><img src={detailProduct.image} alt={customerFacingProductName(detailProduct)} decoding="async" /></div>}
          <div className="hero-note"><span className="note-spark">✳</span><span>Little details.<br /><i>Lasting memories.</i></span></div>
          <span className="hero-orbit orbit-one"></span><span className="hero-orbit orbit-two"></span>
        </div>
        <Link className="hero-scroll" to="/shop"><ArrowRight size={15} /> DISCOVER THE FIVE CATALOGUES</Link>
      </section>

      <section className="home-intro wrap"><span className="eyebrow">FIVE COLLECTIONS · ONE RARA MOMENTS ENQUIRY</span><p>Browse the products, select the quantities you need and send one combined WhatsApp enquiry. RARA Moments will confirm current details and pricing with you.</p></section>

      <section className="category-section wrap section-space"><SectionHeading kicker="EXPLORE OUR COLLECTIONS" title="Find your kind of gifting." text="Five thoughtful collections for every kind of celebration." link="Browse all products" to="/shop" />
        <div className="bags-category-grid">{categories.map((item, index) => { const photo = categoryImage(item); const details = collectionDetails[item]; const count = products.filter((product) => product.category === item).length; return <Link key={item} className="bags-category-card" to={details.path} aria-label={`Browse ${item}, ${count} products`}>{photo && <img src={photo} alt={`${item} from the RARA Moments collection`} loading="lazy" decoding="async" />}<span className="bags-category-shade"></span><span className="bags-category-number">0{index + 1}</span><span className="bags-category-copy"><small>{count} {count === 1 ? 'PIECE' : 'PIECES'}</small><b>{item}</b></span><span className="bags-category-arrow"><ArrowUpRight size={17} /></span></Link> })}</div>
      </section>

      <section className="featured-section wrap section-space"><SectionHeading kicker="A FEW CATALOGUE STARTING POINTS" title="Thoughtful finds, chosen with care." text="Open a product to view available images and enquiry details." link="See all products" to="/shop" /><div className="product-grid featured-grid">{featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>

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
