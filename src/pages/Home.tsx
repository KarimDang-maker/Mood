import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import type { IconName } from '../components/icons.data'
import { useOverlay } from '../components/Overlays'
import { Button, Photo } from '../components/ui'
import { images, type ImageName } from '../assets/images'
import { offers } from '../data/offers'
import { services } from '../data/services'
import { usePageMeta } from '../lib/usePageMeta'

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: 'userPlus', title: 'Acquisition ciblée', text: 'Attirer les bonnes audiences et soutenir vos objectifs commerciaux grâce à une approche orientée acquisition.' },
  { icon: 'window', title: 'Créativité de marque', text: 'Valoriser votre marque avec des contenus professionnels et une communication cohérente.' },
  { icon: 'award', title: 'Stratégie et digital', text: 'Réunir stratégie marketing, réseaux sociaux et solutions web et mobiles pour accompagner votre croissance.' },
]
const commitments: [IconName, string, string][] = [
  ['target', 'Ciblage réfléchi', 'Identifier les bonnes audiences et choisir les leviers adaptés à votre activité et à vos objectifs commerciaux.'],
  ['images', 'Contenus cohérents', 'Créer des contenus professionnels qui valorisent votre marque et renforcent la cohérence de votre communication.'],
  ['chart', 'Suivi et optimisation', 'Déployer vos actions, suivre leur progression et optimiser les campagnes et les parcours numériques.'],
]
const method: { title: string; text: string; img: ImageName; cta?: string }[] = [
  { title: 'Comprendre votre activité et vos objectifs', text: 'Nous partons de votre activité, de vos audiences et de vos objectifs. Le brief et le diagnostic permettent de définir les priorités et de construire un accompagnement adapté.', img: 'goals', cta: 'Parlons de votre projet' },
  { title: 'Construire la stratégie et les supports', text: 'Nous définissons la stratégie et les supports : création de contenus, réseaux sociaux, campagnes publicitaires, site web ou application, selon les besoins identifiés.', img: 'carte' },
  { title: 'Déployer, mesurer et optimiser', text: 'Nous déployons les actions, suivons les indicateurs et optimisons les campagnes. Des points de suivi permettent de valider les étapes et de faire évoluer les actions.', img: 'marches', cta: 'Demander un devis' },
]
const resources: { img: ImageName; title: string; theme: string }[] = [
  { img: 'puzzle', title: 'Acquisition & publicité', theme: 'Acquisition' }, { img: 'camera', title: 'Création de contenus', theme: 'Contenus' },
  { img: 'ecrans', title: 'Sites web & applications', theme: 'Sites web' }, { img: 'cible', title: 'Stratégie marketing', theme: 'Stratégie' },
]
const stages = ['Brief', 'Diagnostic', 'Proposition', 'Production', 'Suivi']

function Title({ title, text, mark = 'leaf' }: { title: string; text?: string; mark?: 'leaf' | 'swoosh' }) {
  return <div className="section-title"><Icon name={mark} size={mark === 'leaf' ? 45 : 72} className="heading-mark" /><div><h2>{title}</h2>{text && <p>{text}</p>}</div></div>
}

export function Home() {
  usePageMeta('MOOD Digital — Faites du digital un moteur de croissance', 'MOOD Digital accompagne les entreprises dans leur acquisition, leur communication et leur développement numérique.')
  const openOverlay = useOverlay()
  return <>
    <section className="hero container"><div className="hero-copy"><h1>Faites du digital un<br className="desktop-only" /> véritable <span className="script">Moteur de<br className="desktop-only" /> Croissance</span> Économique.</h1>
      <p>Nous aidons les entreprises à attirer des clients, renforcer leur visibilité et développer leur performance grâce à des stratégies marketing et des solutions digitales.</p>
      <button type="button" className="text-link" onClick={() => openOverlay('video')}><Icon name="play" size={20} /> Découvrir MOOD Digital</button>
      <div className="hero-actions"><Button to="/devis">Parlons de votre projet</Button><Button to="/services" variant="outline">Découvrir nos services</Button></div></div>
      <img className="hero-image" src={images.laptop.src} alt={images.laptop.alt} fetchPriority="high" /></section>
    <div className="pillars"><div><strong>Attirer</strong><span>Acquisition ciblée</span></div><div><strong>Créer</strong><span>Contenus professionnels</span></div><div><strong>Animer ★</strong><span>Communauté active</span></div><div><strong>Équiper</strong><span>Solutions digitales</span></div></div>

    <section className="section container expertise"><div className="section-heading"><Title title="Nos expertises" text="Des expertises pour attirer des clients et développer votre visibilité." /><Link className="text-link heading-link" to="/services"><Icon name="search" size={20} /> Découvrir nos services</Link></div>
      <div className="service-grid">{services.map((service, index) => <Link key={service.slug} to={`/services/${service.slug}`} className={`service-card${index === 0 ? ' featured' : ''}`}><Icon name={service.icon} size={42} className="service-icon" /><div><h3>{service.name}</h3><p>{service.summary}</p></div><Icon name="arrowUpRight" size={22} className="service-arrow" /></Link>)}</div>
      <Link className="more-link" to="/services">En savoir plus <Icon name="arrow" size={20} /></Link></section>

    <section className="section container why"><div className="center-heading"><h2>Pourquoi MOOD ?</h2><p>Acquisition, création et solutions digitales au service de votre entreprise.</p></div>
      <div className="benefits">{benefits.map((item) => <article key={item.title} className="benefit"><span className="benefit-icon"><Icon name={item.icon} size={46} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>

    <section className="section container engagements"><div className="engagement-photo"><Photo name="duo" /><div className="photo-note"><h3>Votre croissance ↑</h3><p>MOOD accompagne les entreprises au Cameroun dans leur visibilité, l’acquisition de clients et le développement de leurs outils digitaux.</p></div></div>
      <div className="engagement-copy"><h2>Nos engagements</h2>{commitments.map(([icon, title, text]) => <article className="commitment" key={title}><Icon name={icon} size={26} /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>

    <section className="section container method"><div className="section-heading"><Title title="Notre méthode" text="Brief → diagnostic → stratégie → production → suivi." mark="swoosh" /><Link className="text-link heading-link" to="/methode"><Icon name="search" size={20} /> Découvrir notre méthode</Link></div>
      <div className="method-list">{method.map((step, index) => <article className="method-step" key={step.title}><div className="step-visual"><Photo name={step.img} /><span className="step-number">{index + 1}</span></div><div className="step-copy"><h3>{step.title}</h3><p>{step.text}</p>{step.cta && <Button to="/devis">{step.cta}</Button>}</div></article>)}</div>
      <div className="transparent-card"><span><Icon name="award" size={40} /></span><h3>Un suivi transparent</h3><p>Une démarche claire, un suivi transparent : objectifs définis, étapes validées, points de suivi et livrables identifiés.</p></div></section>

    <section className="section container audience"><div><h2>Entreprises et PME</h2><p>MOOD accompagne votre entreprise dans sa visibilité, l’acquisition de clients, sa communication et le développement de son site web et de ses outils digitaux.</p>
      <ul><li><Icon name="check" size={20} /><span><b>Visibilité.</b> Valoriser votre marque avec des contenus professionnels et une communication cohérente.</span></li><li><Icon name="check" size={20} /><span><b>Acquisition.</b> Attirer les bonnes audiences grâce à une stratégie marketing et des campagnes ciblées.</span></li><li><Icon name="check" size={20} /><span><b>Solutions digitales.</b> Améliorer vos parcours numériques avec un site web et des outils adaptés.</span></li></ul>
      <Button to="/devis">Structurer ma croissance</Button><Link className="text-link audience-link" to="/methode"><Icon name="info" size={20} /> Découvrir notre méthode</Link></div><Photo name="atelier" /></section>

    <section className="project-band container"><Photo name="tablette" /><div><h2>Projets digitaux</h2><p>Vous lancez un projet ou un nouveau service ? MOOD vous accompagne avec le branding, une landing page, une campagne de lancement et des outils web et mobiles adaptés.</p>
      <ul><li><Icon name="checkLight" size={20} /> Branding. Construire une identité cohérente et des contenus qui valorisent votre projet.</li><li><Icon name="checkLight" size={20} /> Lancement. Préparer votre landing page et votre campagne d’acquisition.</li><li><Icon name="checkLight" size={20} /> Web et mobile. Développer les outils digitaux adaptés à votre projet.</li></ul><Button to="/devis" variant="ghost">Lancer mon projet</Button></div></section>

    <section className="section container resources-offers"><div className="offers"><Title title="Nos offres V0" /><h3>Nos offres V0</h3><div className="chips">{offers.map((offer) => <Link key={offer.slug} className="chip" to={`/offres/${offer.slug}`}>{offer.name}</Link>)}<Link className="chip" to="/devis">Demander un devis</Link></div>
      <h3 className="project-subhead">Votre projet</h3><div className="chips stages">{stages.map((stage) => <Link key={stage} to="/methode" className="chip">{stage}</Link>)}</div></div>
      <div className="resources"><Title title="Ressources" /><div className="resource-grid">{resources.map((item) => <Link className="resource-card" to={`/blog?theme=${encodeURIComponent(item.theme)}`} key={item.title}><Photo name={item.img} /><div className="resource-meta"><span><Icon name="calendarFull" size={18} /> Expertise MOOD</span><h3>{item.title}</h3></div></Link>)}</div></div></section>
  </>
}
