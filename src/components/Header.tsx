import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site, whatsappLink } from '../config'
import { articles, themes } from '../data/articles'
import { services } from '../data/services'
import { Icon } from './Icon'
import type { IconName } from './icons.data'
import { useOverlay } from './Overlays'
import { Button, IconLink, LinkCard, SmartLink } from './ui'

const links: { to: string; label: string; icon: IconName }[] = [
  { to: '/offres', label: 'Nos offres', icon: 'offer' },
  { to: '/realisations', label: 'Réalisations', icon: 'laptop' },
  { to: '/methode', label: 'Méthode', icon: 'layers' },
]
const mobileLinks: { to: string; label: string; icon: IconName }[] = [
  { to: '/services', label: 'Services', icon: 'gears' }, { to: '/offres', label: 'Nos offres', icon: 'offer' },
  { to: '/realisations', label: 'Réalisations', icon: 'laptop' }, { to: '/methode', label: 'Notre méthode', icon: 'layers' },
  { to: '/blog', label: 'Blog et ressources', icon: 'news' }, { to: '/a-propos', label: 'À propos', icon: 'info' },
  { to: '/faq', label: 'Questions fréquentes', icon: 'help' },
]
type Menu = 'services' | 'lang' | 'blog' | null

export function Header() {
  const [menu, setMenu] = useState<Menu>(null)
  const [mobile, setMobile] = useState(false)
  const { pathname, key } = useLocation()
  const ref = useRef<HTMLElement>(null)
  const openOverlay = useOverlay()

  useEffect(() => { setMenu(null); setMobile(false) }, [key])
  useEffect(() => {
    if (!menu && !mobile) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenu(null); setMobile(false) } }
    const onPointer = (event: PointerEvent) => { if (!ref.current?.contains(event.target as Node)) setMenu(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer) }
  }, [menu, mobile])
  useEffect(() => {
    document.body.classList.toggle('no-scroll', mobile)
    return () => document.body.classList.remove('no-scroll')
  }, [mobile])

  const toggle = (name: Menu) => setMenu((current) => (current === name ? null : name))
  const trigger = (name: Exclude<Menu, null>, content: ReactNode, active: boolean) =>
    <button type="button" className={`topnav-item${active || menu === name ? ' active' : ''}`} aria-expanded={menu === name} aria-controls={`menu-${name}`} onClick={() => toggle(name)}>{content}</button>

  return <header className="topbar" ref={ref}>
    <div className="wrap topbar-inner">
      <Link to="/" className="logo" aria-label="MOOD Digital, accueil"><Icon name="logo" size={78} className="logo-mark" /><Icon name="wordmark" size={219} className="logo-text" /></Link>
      <nav className="topnav" aria-label="Navigation principale">
        <span className="topnav-main">
          {trigger('services', <><Icon name="gears" size={23} />Services</>, pathname.startsWith('/services'))}
          {links.map((link) => <NavLink key={link.to} to={link.to} className="topnav-item"><Icon name={link.icon} size={23} />{link.label}</NavLink>)}
        </span>
        {trigger('lang', <>FR<Icon name="caret" size={9} className="caret" /></>, false)}
        <span className="topnav-main">{trigger('blog', <>Blog<Icon name="caret" size={9} className="caret" /></>, pathname.startsWith('/blog'))}</span>
        <Link to="/a-propos" className="topnav-info" aria-label="À propos de MOOD Digital"><Icon name="info" size={21} /></Link>
        <Link to="/contact" className="button button-primary topnav-contact">Contact<Icon name="enter" size={18} /></Link>
        <button type="button" className="burger" aria-expanded={mobile} aria-controls="menu-mobile" aria-label={mobile ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => { setMenu(null); setMobile(!mobile) }}><Icon name={mobile ? 'close' : 'menu'} size={24} /></button>
      </nav>
      {menu === 'services' && <div className="dropdown dropdown-services" id="menu-services">
        <div className="grid-3">{services.map((service) => <LinkCard key={service.slug} to={`/services/${service.slug}`} icon={service.icon} title={service.name} text={service.summary} />)}</div>
        <div className="dropdown-foot"><IconLink to="/services">Voir tous les services</IconLink><IconLink to="/services#commencer" icon="search">Je ne sais pas par où commencer</IconLink></div>
      </div>}
      {menu === 'blog' && <div className="dropdown dropdown-blog" id="menu-blog">
        {themes.map((theme) => <Link key={theme} to={`/blog?theme=${encodeURIComponent(theme)}`}>{articles.find((article) => article.theme === theme)?.category ?? theme}<Icon name="chevron" size={18} /></Link>)}
        <Link to="/blog">Tous les articles<Icon name="chevron" size={18} /></Link>
        <button type="button" onClick={() => { setMenu(null); openOverlay('search') }}>Rechercher<Icon name="search" size={18} /></button>
      </div>}
      {menu === 'lang' && <div className="dropdown dropdown-lang" id="menu-lang"><span className="current">Français<Icon name="tick" size={18} /></span><span className="soon">English<small>bientôt</small></span></div>}
    </div>
    {mobile && <div className="mobile-menu" id="menu-mobile"><nav className="wrap" aria-label="Menu">
      {mobileLinks.map((link) => <NavLink key={link.to} to={link.to}><Icon name={link.icon} size={24} />{link.label}<Icon name="chevron" size={18} /></NavLink>)}
      <div className="pills"><span className="pill pill-active">Français</span><span className="pill pill-soon">English (bientôt)</span></div>
      <div className="mobile-actions"><Button to="/devis">Demander un devis</Button><Button to={whatsappLink()} variant="outline">Écrire sur WhatsApp</Button></div>
      <div className="mobile-social"><SmartLink to={site.instagram} aria-label="Instagram"><Icon name="instagram" /></SmartLink><SmartLink to={site.facebook} aria-label="Facebook"><Icon name="facebook" /></SmartLink><SmartLink to={site.tiktok} aria-label="TikTok"><Icon name="tiktok" /></SmartLink>{site.handle}</div>
    </nav></div>}
  </header>
}
