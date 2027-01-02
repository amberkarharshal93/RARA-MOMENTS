import { useLayoutEffect, useRef } from 'react'
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { ArrowRight, Home } from 'lucide-react'
import { Header, Footer, QuoteDock, WhatsAppButton } from './components/SiteChrome'
import { HomePage } from './pages/HomePage'
import { OccasionPage, ProductPage, QuotePage, ShopPage } from './pages/CataloguePages'
import { StoryPage } from './pages/StoryPages'
import { BagsAccessoriesPage } from './pages/BagsAccessoriesPage'
import { BabyKidsPage, HamperBasketsPage, ReturnGiftsPage } from './pages/SupplierCollectionPages'

function ScrollToTop() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const previousLocation = useRef(location)
  const scrollPositions = useRef(new Map<string, number>())

  useLayoutEffect(() => {
    const previous = previousLocation.current
    scrollPositions.current.set(previous.key, window.scrollY)

    if (navigationType === 'POP') {
      const returnState = previous.state as { raraReturn?: { locationKey?: string; scrollY?: number } } | null
      const savedPosition = scrollPositions.current.get(location.key)
      const returnPosition = returnState?.raraReturn?.locationKey === location.key ? returnState.raraReturn.scrollY : undefined
      window.scrollTo({ top: savedPosition ?? returnPosition ?? 0, left: 0, behavior: 'instant' })
    } else if (location.pathname !== previous.pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    previousLocation.current = location
  }, [location.key, navigationType])
  return null
}

function NotFound() {
  return <main className="wrap not-found"><span className="eyebrow">THIS PAGE IS STILL BEING WRAPPED</span><h1>A little moment<br /><em>to find your way.</em></h1><p>That page isn’t in this preview yet. Let’s take you back to the collection.</p><div className="not-found-actions"><Link to="/" className="button button-dark"><Home size={15} /> Go home</Link><Link to="/shop" className="text-action">Browse gifts <ArrowRight size={15} /></Link></div></main>
}

export function App() {
  const location = useLocation()
  return <>
    <ScrollToTop />
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/bags-accessories" element={<BagsAccessoriesPage />} />
      <Route path="/baby-kids" element={<BabyKidsPage />} />
      <Route path="/return-gifts" element={<ReturnGiftsPage />} />
      <Route path="/hamper-baskets" element={<HamperBasketsPage />} />
      <Route path="/occasions" element={<OccasionPage />} />
      <Route path="/products/:id" element={<ProductPage />} />
      <Route path="/quote" element={<QuotePage />} />
      <Route path="/wedding" element={<StoryPage kind="wedding" />} />
      <Route path="/corporate" element={<StoryPage kind="corporate" />} />
      <Route path="/custom-hampers" element={<StoryPage kind="custom-hampers" />} />
      <Route path="/about" element={<StoryPage kind="about" />} />
      <Route path="/contact" element={<StoryPage kind="contact" />} />
      <Route path="/privacy" element={<StoryPage kind="privacy" />} />
      <Route path="/terms" element={<StoryPage kind="terms" />} />
      <Route path="/shipping" element={<StoryPage kind="shipping" />} />
      <Route path="/faq" element={<StoryPage kind="faq" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
    {location.pathname !== '/quote' && <QuoteDock />}
    <WhatsAppButton />
  </>
}
