import { Link } from 'react-router-dom'
import { site, whatsappLink } from '../config'
import { OPEN_COOKIES } from '../lib/consent'
import { Icon } from './Icon'
import { SmartLink } from './ui'

export function Footer() {
  return <footer className="foot"><div className="foot-top">
    <Link to="/" className="foot-logo" aria-label="MOOD, accueil"><Icon name="footerLogo" size={157} /></Link>
    <div><h2>À PROPOS</h2><Link to="/a-propos">MOOD Digital</Link><Link to="/methode">Notre méthode</Link><Link to="/realisations">Réalisations</Link></div>
    <div><h2>SERVICES</h2><Link to="/services">Tous les services</Link><Link to="/offres">Nos offres</Link><Link to="/blog">Ressources</Link></div>
    <div><h2>NOS PROJETS</h2><Link to="/services/applications">Projets web et mobiles</Link><Link to="/services/strategie">Stratégie marketing</Link></div>
    <div><h2>CONTACT</h2><Link to="/devis">Parlons de votre projet</Link><a href={`tel:+${site.whatsapp}`}>{site.phoneDisplay}</a></div>
  </div><div className="foot-bottom">
    <div><span>Cameroun</span><Link to="/a-propos">MOOD Digital</Link><Link to="/contact">Contact</Link></div>
    <div><h2>RÉSEAUX SOCIAUX</h2><div className="foot-social">
      <SmartLink to={site.instagram} aria-label="Instagram"><Icon name="instagram" size={22} /></SmartLink><SmartLink to={site.facebook} aria-label="Facebook"><Icon name="facebook" size={22} /></SmartLink>
      <SmartLink to={site.tiktok} aria-label="TikTok"><Icon name="tiktok" size={22} /></SmartLink><SmartLink to={whatsappLink()} aria-label="WhatsApp"><Icon name="whatsapp" size={22} /></SmartLink></div></div>
    <div><h2>INFORMATIONS</h2><Link to="/faq">Questions fréquentes</Link><Link to="/mentions-legales">Mentions légales</Link><Link to="/confidentialite">Confidentialité</Link>
      <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIES))}>Gérer les cookies</button></div>
    <p>© MOOD Digital</p>
  </div></footer>
}
