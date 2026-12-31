import { useState } from 'react'
import { Icon } from '../components/Icon'
import { CallToAction, CheckList, Chips, Facts, Heading, IconLink, PageHero, Photo, ProjectCard, Steps, Todo } from '../components/ui'
import { projects } from '../data/projects'
import { services } from '../data/services'
import { usePageMeta } from '../lib/usePageMeta'

const PAGE = 9

export function Projects() {
  usePageMeta('Réalisations', 'Sites, campagnes, vidéos, identités : les projets de MOOD Digital par expertise.')
  const [filter, setFilter] = useState('Tous')
  const [count, setCount] = useState(PAGE)
  const found = projects.filter((project) => filter === 'Tous' || project.service === filter)
  return <>
    <PageHero center crumbs={[['Réalisations']]} title="Des projets utiles, pensés pour" accent="des résultats." lead="Sites, campagnes, vidéos, identités : parcourez nos projets par expertise et voyez comment nous travaillons.">
      <Chips label="Filtrer par expertise" items={['Tous', ...services.map((service) => service.name)]} value={filter} onChange={(value) => { setFilter(value); setCount(PAGE) }} />
    </PageHero>
    <section className="wrap" aria-label="Projets"><div className="grid-3">{found.slice(0, count).map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      {found.length > count && <div className="more"><button type="button" className="button button-outline" onClick={() => setCount(count + PAGE)}>Afficher plus de projets</button></div>}</section>
    <section className="block wrap"><figure className="testimonial"><Icon name="quote" size={50} /><blockquote><Todo>Placez ici l’avis d’un client, avec son accord écrit : son besoin, ce qui a changé, ce qu’il a apprécié.</Todo></blockquote><figcaption><strong><Todo>Prénom et nom</Todo></strong><Todo>Fonction, entreprise</Todo></figcaption></figure></section>
    <CallToAction title="Le prochain projet, c’est le vôtre ?" text="Montrez-nous un exemple que vous aimez. Nous vous disons comment nous le ferions pour vous." />
  </>
}

export function CaseStudy() {
  usePageMeta('Boutique en ligne de mobilier', 'Étude de cas : une boutique en ligne pour voir les meubles, comparer et commander depuis son téléphone.')
  const similar = ['Site et réservation pour un restaurant', 'Lancement d’une gamme de produits', 'Prise de rendez-vous et paiement'].map((title) => projects.find((project) => project.title === title)!)
  return <>
    <PageHero center crumbs={[['Réalisations', '/realisations'], ['Boutique en ligne de mobilier']]} title="Une boutique en ligne" accent="de mobilier." lead="Permettre aux clients de voir les meubles, de comparer et de commander depuis leur téléphone.">
      <div className="pills">{['Sites web', 'Contenus', 'Acquisition'].map((tag) => <span className="pill" key={tag}>{tag}</span>)}</div>
    </PageHero>
    <div className="wrap"><Photo name="ecrans" eager className="wide-photo" /></div>
    <Facts items={[{ label: 'Client', value: <Todo>Nom du client</Todo> }, { label: 'Secteur', value: 'Mobilier et décoration' }, { label: 'Durée', value: <Todo>00 semaines</Todo> }, { label: 'Services', value: 'Site, contenus, campagne' }]} />
    <section className="block wrap grid-2 context"><div><h2>Le contexte</h2><p>Le magasin présentait ses meubles sur ses réseaux sociaux. Les clients demandaient les prix, les dimensions et les couleurs un par un. Les réponses prenaient du temps et des ventes se perdaient.</p></div>
      <div><h2>L’objectif</h2><p>Réunir le catalogue au même endroit et faciliter la commande.</p><CheckList items={['Montrer chaque produit avec son prix et ses dimensions', 'Commander ou poser une question en deux clics', 'Faire connaître la boutique dans la ville']} /></div></section>
    <section className="block wrap"><Heading mark="swoosh" title="Ce que nous avons fait" text="Quatre chantiers menés avec l’équipe du magasin." /><Steps items={[
      { title: 'Structurer', text: 'Catégories, fiches produits et parcours de commande.' }, { title: 'Photographier', text: 'Une lumière et un cadrage identiques pour tous les meubles.' },
      { title: 'Développer', text: 'Boutique mobile reliée à WhatsApp.' }, { title: 'Lancer', text: 'Campagne locale vers les nouveautés.' }]} /></section>
    <section className="block wrap grid-2 gallery"><Photo name="camera" /><Photo name="tablette" /></section>
    <section className="block wrap"><div className="results"><h2>Les résultats</h2><dl>{[['00 %', 'Demandes reçues en plus'], ['00 s', 'Temps d’affichage sur mobile'], ['000', 'Commandes le premier trimestre']].map(([value, label]) => <div key={label}><dd><Todo>{value}</Todo></dd><dt>{label}</dt></div>)}</dl></div></section>
    <section className="block wrap"><div className="heading-small"><Heading title="Projets similaires" link={<IconLink to="/realisations">Voir toutes les réalisations</IconLink>} /></div><div className="grid-3">{similar.map((project) => <ProjectCard key={project.title} project={project} />)}</div></section>
    <CallToAction title="Un projet du même type ?" text="Décrivez-le en quatre étapes. Nous revenons vers vous avec une proposition." />
  </>
}
