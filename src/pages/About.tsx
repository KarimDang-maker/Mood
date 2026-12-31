import { Icon } from '../components/Icon'
import type { IconName } from '../components/icons.data'
import { Actions, Benefits, Button, CallToAction, Heading, PageHero, Photo, PhotoNote, Todo } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

const values: [IconName, string, string][] = [
  ['bulb', 'Créativité', 'Des idées simples, qui servent votre message.'], ['target', 'Résultats', 'Un objectif et un indicateur pour chaque action.'],
  ['handshake', 'Proximité', 'Des échanges directs, dans vos mots.'], ['eye', 'Transparence', 'Des prix, des délais et des chiffres expliqués.'],
]
/** Remplacer `name` par le vrai nom, et l'icône par une photo, quand l'équipe est validée. */
const team: { name?: string; role: string }[] = [{ role: 'Direction et stratégie' }, { role: 'Création et contenus' }, { role: 'Publicité et réseaux' }, { role: 'Développement web et mobile' }]

export function About() {
  usePageMeta('À propos', 'MOOD Digital réunit stratégie marketing, création et solutions digitales au service des entreprises du Cameroun.')
  return <>
    <PageHero crumbs={[['À propos']]} title="Votre partenaire de" accent="croissance." lead="MOOD Digital réunit stratégie marketing, création et solutions digitales au service des entreprises du Cameroun." media={<Photo name="atelier" eager />}>
      <Actions><Button to="/contact">Nous contacter</Button><Button to="/realisations" variant="outline">Voir nos réalisations</Button></Actions></PageHero>
    <section className="block wrap"><div className="mission"><h2>Notre mission</h2><p>Rendre votre entreprise visible, attractive et compétitive sur le digital.</p></div></section>
    <section className="block wrap"><div className="center-title"><h2>Pourquoi MOOD ?</h2><p>Acquisition, création et solutions digitales au service de votre entreprise.</p></div><Benefits items={[
      { icon: 'userPlus', title: 'Acquisition ciblée', text: 'Attirer les bonnes audiences et soutenir vos objectifs commerciaux.' }, { icon: 'window', title: 'Créativité de marque', text: 'Valoriser votre marque avec une communication cohérente.' },
      { icon: 'award', title: 'Stratégie et digital', text: 'Réunir marketing, réseaux sociaux, web et mobile.' }]} /></section>
    <section className="block wrap duo"><PhotoNote image="accord" title="Votre croissance" text="Nous réussissons quand votre activité avance, pas quand une publication est jolie." />
      <div><h2>Ce qui nous guide</h2><ul className="values">{values.map(([icon, title, text]) => <li key={title}><Icon name={icon} size={30} /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul></div></section>
    <section className="block wrap"><Heading title="L’équipe" text="Des profils complémentaires autour de votre projet." /><div className="grid-4 team">{team.map((member) => <article key={member.role}><span className="portrait"><Icon name="user" size={92} /></span><h3>{member.name ?? <Todo>Prénom Nom</Todo>}</h3><p>{member.role}</p></article>)}</div></section>
    <section className="block wrap"><Heading mark="swoosh" title="Avec qui nous travaillons" /><div className="grid-2">
      <div className="limits"><h3>Entreprises et PME</h3><p>Vous êtes en activité et vous voulez plus de visibilité, de clients et de meilleurs outils.</p><Button to="/devis">Structurer ma croissance</Button></div>
      <div className="limits limits-blue"><h3>Projets digitaux</h3><p>Vous lancez un projet ou un nouveau service : marque, page de lancement, campagne, outil web ou mobile.</p><Button to="/devis" variant="ghost">Lancer mon projet</Button></div></div></section>
    <CallToAction />
  </>
}
