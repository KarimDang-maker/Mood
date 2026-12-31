import { useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Actions, Benefits, Button, CallToAction, CheckList, Faq, Heading, IconLink, InfoCard, LinkCard, PageHero, SmartLink, Steps } from '../components/ui'
import { offerQuestions } from '../data/faq'
import { findOffer, offers } from '../data/offers'
import { usePageMeta } from '../lib/usePageMeta'
import { NotFound } from './NotFound'

/** true : compris, false : non compris, texte : précision. Colonnes dans l'ordre de `offers`. */
const comparison: [string, (boolean | string)[]][] = [
  ['Logo et charte graphique', [true, false, false, false, true, false]],
  ['Site vitrine', [false, true, false, false, true, false]],
  ['Publications sur les réseaux', [false, false, true, false, true, false]],
  ['Réponses aux messages', [false, false, true, false, true, false]],
  ['Campagne Facebook et Instagram', [false, false, false, true, true, false]],
  ['WhatsApp Business', [false, false, false, false, true, false]],
  ['Conseils écrits', [false, false, 'Bilan', 'Rapport', 'Oui', 'Oui']],
  ['Durée', ['2 sem.', '3-4 sem.', '1 mois', '4 sem.', '6-8 sem.', '5 jours']],
]

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === 'string') return <>{value}</>
  return value ? <Icon name="check" size={22} label="Compris" /> : <Icon name="minus" size={16} label="Non compris" className="muted" />
}

export function Offers() {
  usePageMeta('Nos offres', 'Six offres au contenu défini et au délai annoncé : Brand, Web, Social, Ads, PME Starter et Audit Express.')
  return <>
    <PageHero center crumbs={[['Nos offres']]} title="Des offres claires pour" accent="bien démarrer." lead="Chaque offre a un contenu défini et un délai annoncé. Vous savez ce que vous recevez avant de vous engager.">
      <div className="pills">{offers.map((offer) => <SmartLink key={offer.slug} to={`/offres/${offer.slug}`} className="pill">{offer.name}</SmartLink>)}</div>
    </PageHero>
    <section className="wrap grid-3 offer-grid" aria-label="Les six offres">{offers.map((offer) => {
      const best = offer.slug === 'pme-starter'
      return <article key={offer.slug} className={`offer-card${best ? ' offer-card-best' : ''}`}>
        <div className="offer-card-top"><span className="icon-box"><Icon name={offer.icon} size={28} /></span>{best && <span className="pill pill-sm">La plus complète</span>}</div>
        <h2>{offer.name}</h2><p>{offer.summary}</p><CheckList light={best} items={offer.highlights} />
        <div className="offer-card-foot"><div><strong>Sur devis</strong><small>{offer.delay}</small></div><Button to={`/offres/${offer.slug}`} variant={best ? 'peach' : 'primary'}>Voir l’offre</Button></div>
      </article>
    })}</section>
    <section className="block wrap" id="comparer"><Heading title="Comparer les offres" text="Ce que contient chaque offre, d’un coup d’œil." />
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Tableau comparatif des offres"><table className="compare"><thead><tr><th scope="col">Contenu</th>{offers.map((offer) => <th scope="col" key={offer.slug}>{offer.name.split(' ')[0]}</th>)}</tr></thead>
        <tbody>{comparison.map(([label, cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}><Cell value={cell} /></td>)}</tr>)}</tbody></table></div></section>
    <section className="block wrap"><Benefits items={[
      { icon: 'fileCheck', title: 'Un devis écrit', text: 'Contenu, délai, prix et modalités de paiement, avant de commencer.' },
      { icon: 'wallet', title: 'Publicité à part', text: 'Le budget publicitaire est payé à la plateforme, jamais mélangé à nos honoraires.' },
      { icon: 'key', title: 'Vos accès, à vous', text: 'Domaine, pages et comptes sont créés à votre nom.' }]} /></section>
    <section className="block wrap wrap-bleed"><div className="blue-banner"><div><h2>Aucune offre ne correspond ?</h2><p>Boutique en ligne, application, campagne nationale ou accompagnement long : nous construisons une proposition sur mesure.</p></div>
      <Actions><Button to="/devis" variant="peach">Décrire mon projet</Button><Button to="/contact" variant="ghost">Poser une question</Button></Actions></div></section>
    <Faq questions={offerQuestions} />
    <CallToAction title="Vous hésitez entre deux offres ?" text="Dites-nous votre objectif. Nous vous conseillons la plus utile, même si c’est la plus petite." />
  </>
}

export function OfferDetail() {
  const offer = findOffer(useParams().slug)
  usePageMeta(offer?.name ?? 'Page introuvable', offer?.lead)
  if (!offer) return <NotFound />
  const quote = `/devis?offre=${offer.slug}`
  const delay = offer.delay.charAt(0).toLowerCase() + offer.delay.slice(1)
  return <div key={offer.slug}>
    <PageHero crumbs={[['Nos offres', '/offres'], [offer.name]]} title={offer.title} accent={offer.accent} lead={offer.lead} media={
      <aside className="offer-summary"><div className="offer-card-top"><span className="icon-box icon-box-blue"><Icon name={offer.icon} size={28} /></span><span className="pill pill-sm pill-active">{offer.badge}</span></div>
        <h2>{offer.name}</h2><dl>{[['Idéal si', offer.idealFor], ['Délai', offer.delay], ['Formule', offer.formula], ['Prix', offer.price]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <Button to={quote}>Choisir {offer.name}</Button></aside>}>
      <Actions><Button to={quote}>Demander un devis</Button><Button to="/contact" variant="outline">Poser une question</Button></Actions>
    </PageHero>
    <section className="block wrap"><Heading title="Ce que contient l’offre" text="Six éléments, tous compris dans le devis." /><div className="grid-3">{offer.items.map((item) => <InfoCard key={item.title} icon="check" {...item} />)}</div></section>
    <section className="block wrap"><Heading mark="swoosh" title="Du brief à la remise" text={`Délai indicatif : ${delay}, à partir de la réception de vos éléments.`} /><Steps items={offer.steps} /></section>
    <section className="block wrap grid-2"><div className="limits"><h2>Non compris</h2><ul>{offer.excluded.map((item) => <li key={item}><Icon name="close" size={22} />{item}</li>)}</ul></div>
      <div className="limits limits-blue"><h2>Options possibles</h2><ul>{offer.options.map((item) => <li key={item}><Icon name="plus" size={22} />{item}</li>)}</ul></div></section>
    <Faq questions={offerQuestions} />
    <section className="block wrap"><div className="heading-small"><Heading title="Voir aussi" link={<IconLink to="/offres#comparer">Comparer toutes les offres</IconLink>} /></div>
      <div className="grid-3">{offer.related.map((slug) => { const item = findOffer(slug)!; return <LinkCard key={slug} boxed to={`/offres/${slug}`} icon={item.icon} title={item.name} text={item.summary} /> })}</div></section>
    <CallToAction title={`Prêt pour ${offer.name} ?`} text="Répondez à quelques questions. Votre devis précise le contenu, le délai et le prix." quote={quote} />
  </div>
}
