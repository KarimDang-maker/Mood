import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { CookieBanner } from './components/CookieBanner'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MotionLayer } from './components/MotionLayer'
import { OverlayProvider } from './components/Overlays'
import { About } from './pages/About'
import { ArticlePage, Blog } from './pages/Blog'
import { Contact } from './pages/Contact'
import { FaqPage } from './pages/FaqPage'
import { Home } from './pages/Home'
import { LegalNotice, Privacy } from './pages/Legal'
import { Method } from './pages/Method'
import { NotFound } from './pages/NotFound'
import { OfferDetail, Offers } from './pages/Offers'
import { CaseStudy, Projects } from './pages/Projects'
import { Quote } from './pages/Quote'
import { ServiceDetail, Services } from './pages/Services'
import { ContactThanks, QuoteThanks } from './pages/Thanks'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return <OverlayProvider>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <Header />
    <main id="contenu"><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/offres" element={<Offers />} />
      <Route path="/offres/:slug" element={<OfferDetail />} />
      <Route path="/realisations" element={<Projects />} />
      <Route path="/realisations/boutique-mobilier" element={<CaseStudy />} />
      <Route path="/methode" element={<Method />} />
      <Route path="/a-propos" element={<About />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<ArticlePage />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/contact/merci" element={<ContactThanks />} />
      <Route path="/devis" element={<Quote />} />
      <Route path="/devis/merci" element={<QuoteThanks />} />
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/mentions-legales" element={<LegalNotice />} />
      <Route path="/confidentialite" element={<Privacy />} />
      <Route path="*" element={<NotFound />} />
    </Routes></main>
    <Footer />
    <CookieBanner />
    <MotionLayer />
    <ScrollManager />
  </OverlayProvider>
}
