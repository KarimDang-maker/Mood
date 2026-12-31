import { useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Illustration } from '../components/Illustration'
import { Actions, Button, CallToAction, CheckList, Facts, Faq, Heading, IconLink, InfoCard, LinkCard, PageHero, Photo, PhotoNote, SmartLink, Steps } from '../components/ui'
import { findOffer } from '../data/offers'
import { findService, services } from '../data/services'
import { usePageMeta } from '../lib/usePageMeta'
import { NotFound } from './NotFound'

const needs = [
  { need: 'Je veux plus de clients', service: 'acquisition', offer: 'ads-starter' },
  { need: 'Mon image n’est pas à la hauteur', service: 'contenus', offer: 'brand-starter' },
  { need: 'Je n’ai pas le temps de publier', service: 'reseaux-sociaux', offer: 'social-starter' },
  { need: 'Je n’ai pas de site', service: 'sites-web', offer: 'web-starter' },
  { need: 'Je ne sais pas par où commencer', service: 'strategie', offer: 'audit-express' },
  { need: 'Je lance mon entreprise', service: '', offer: 'pme-starter' },
]

export function Services() {
  usePageMeta('Services', 'Acquisition, contenus, réseaux sociaux, stratégie, sites web et applications : les six expertises de MOOD Digital.')
  return <>
    <PageHero crumbs={[['Services']]} title="Six expertises pour votre" accent="croissance." lead="Stratégie, création et solutions digitales : chaque service répond à un objectif précis. Choisissez celui qui vous aide maintenant, les autres suivront." media={<Photo name="laptop" eager />}>
      <Actions><Button to="/devis">Parlons de votre projet</Button><Button to="/offres" variant="outline">Voir nos offres</Button></Actions>
    </PageHero>
    <Facts items={[{ label: 'Attirer', value: 'Acquisition ciblée' }, { label: 'Créer', value: 'Contenus professionnels' }, { label: 'Animer', value: 'Communauté active' }, { label: 'Équiper', value: 'Solutions digitales' }]} />
    <section className="block wrap"><Heading title="Nos services" text="Chaque page détaille les prestations, les étapes et les livrables." />
      <div className="service-list">{services.map((service) => <LinkCard key={service.slug} boxed to={`/services/${service.slug}`} icon={service.icon} title={service.name} text={service.summary} detail={service.highlights.join(' · ')} />)}</div></section>
    <section className="block wrap" id="commencer"><Heading mark="swoosh" title="Par où commencer ?" text="Partez de votre situation, nous vous orientons vers le service et l’offre adaptés." />
      <div className="grid-3">{needs.map(({ need, service, offer }) => <article className="need-card" key={need}><h3>« {need} »</h3>
        <SmartLink to={service ? `/services/${service}` : '/services'} className="need-link"><Icon name="arrow" size={18} />{findService(service)?.name ?? 'Tous les services'}</SmartLink>
        <SmartLink to={`/offres/${offer}`} className="pill pill-sm">{findOffer(offer)?.name}</SmartLink></article>)}</div></section>
    <section className="block wrap duo"><PhotoNote image="atelier" title="Un seul interlocuteur" text="La même personne suit votre projet, du brief au bilan." />
      <div><h2>Des services qui se complètent</h2><p>Une campagne marche mieux avec de bons visuels. Un site sert davantage quand il est relié à vos réseaux. Nous pensons l’ensemble.</p>
        <CheckList items={['Une même ligne visuelle sur tous vos supports', 'Des outils reliés entre eux : site, réseaux, WhatsApp', 'Des indicateurs lus au même endroit']} /><IconLink to="/methode" icon="info">Découvrir notre méthode</IconLink></div></section>
    <Faq questions={['Puis-je choisir un seul service ?', 'Travaillez-vous avec les petites entreprises ?', 'Travaillez-vous à distance ?']} />
    <CallToAction />
  </>
}

export function ServiceDetail() {
  const service = findService(useParams().slug)
  usePageMeta(service?.name ?? 'Page introuvable', service?.lead)
  if (!service) return <NotFound />
  const offer = findOffer(service.offer.slug)
  const quote = `/devis?service=${service.slug}`
  return <div key={service.slug}>
    <PageHero crumbs={[['Services', '/services'], [service.name]]} title={service.title} accent={service.accent} lead={service.lead} media={<Illustration name={service.slug} />}>
      <Actions><Button to={quote}>Demander un devis</Button>{offer ? <Button to={`/offres/${offer.slug}`} variant="outline">Voir l’offre {offer.name}</Button> : <Button to="/realisations" variant="outline">Voir nos réalisations</Button>}</Actions>
    </PageHero>
    <Facts items={service.brief} />
    <section className="block wrap"><Heading title="Ce que nous faisons" text="Des prestations à la carte ou réunies dans une offre." /><div className="grid-3">{service.cards.map((card) => <InfoCard key={card.title} {...card} />)}</div></section>
    <section className="block wrap duo"><PhotoNote image={service.image} title="Notre réponse" text={service.answer} />
      <div><h2>Vous vous reconnaissez ?</h2><ul className="situations">{service.situations.map((text) => <li key={text}><Icon name="check" size={20} />{text}</li>)}</ul></div></section>
    <section className="block wrap"><Heading mark="swoosh" title="Comment ça se passe" text="Quatre étapes, une validation à chaque fois." link={<IconLink to="/methode" icon="search">Voir la méthode complète</IconLink>} /><Steps items={service.steps} /></section>
    <section className="block wrap wrap-bleed"><div className="blue-panel"><div><h2>Ce que vous recevez</h2><CheckList light items={service.deliverables} /></div>
      <div className="indicators"><h3>Ce que nous suivons</h3><dl>{service.indicators.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl></div></div></section>
    <section className="block wrap related"><div className="offer-panel"><p className="offer-label"><Icon name={offer ? 'tag' : 'filePen'} size={20} />{offer ? 'Offre liée' : 'Sur devis'}</p><h2>{service.offer.name}</h2><p>{service.offer.text}</p>
      <Actions>{offer ? <><Button to={`/offres/${offer.slug}`}>Voir l’offre</Button><IconLink to="/offres#comparer">Comparer les offres</IconLink></> : <><Button to={quote}>Demander un devis</Button><IconLink to="/realisations">Voir nos réalisations</IconLink></>}</Actions></div>
      <div><h2>À associer</h2>{service.related.map((slug) => { const item = findService(slug)!; return <LinkCard key={slug} to={`/services/${slug}`} icon={item.icon} title={item.name} text={item.summary} /> })}</div></section>
    <Faq questions={service.questions} />
    <CallToAction quote={quote} />
  </div>
}
