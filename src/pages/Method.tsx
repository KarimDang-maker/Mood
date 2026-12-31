import { Icon } from '../components/Icon'
import { Actions, Button, CallToAction, CheckList, Faq, Heading, InfoCard, PageHero, Photo, PhotoNote } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

const steps = [
  { title: 'Brief', text: 'Nous écoutons votre activité, vos objectifs et vos contraintes.', output: 'compte rendu écrit du besoin', us: 'Nous préparons les questions et reformulons votre besoin.', you: 'Vous partagez vos objectifs, vos supports et votre budget.' },
  { title: 'Diagnostic', text: 'Nous analysons votre présence, vos clients et vos concurrents.', output: 'points forts, freins et priorités', us: 'Nous passons en revue vos pages, votre site et vos messages.', you: 'Vous donnez les accès en lecture et vos chiffres clés.' },
  { title: 'Stratégie', text: 'Nous définissons les actions, les supports et les indicateurs.', output: 'proposition et planning', us: 'Nous rédigeons la proposition : contenu, délais et prix.', you: 'Vous validez les priorités et signez le devis.' },
  { title: 'Production', text: 'Nous créons, développons et testons, avec des validations à chaque étape.', output: 'contenus, site ou campagne prêts', us: 'Nous livrons par lots et vous montrons l’avancement.', you: 'Vous relisez et validez dans les délais convenus.' },
  { title: 'Suivi', text: 'Nous mesurons, expliquons et améliorons.', output: 'bilan et recommandations', us: 'Nous commentons les résultats et proposons la suite.', you: 'Vous nous dites ce que vous constatez sur le terrain.' },
]

export function Method() {
  usePageMeta('Notre méthode', 'Brief, diagnostic, stratégie, production, suivi : les cinq étapes d’un projet avec MOOD Digital.')
  return <>
    <PageHero crumbs={[['Notre méthode']]} title="Une démarche claire, du brief au" accent="suivi." lead="Objectifs définis, étapes validées, points de suivi et livrables identifiés : vous savez toujours où en est votre projet." media={<Photo name="goals" eager />}>
      <Actions><Button to="/devis">Parlons de votre projet</Button><Button to="/services" variant="outline">Découvrir nos services</Button></Actions></PageHero>
    <section className="block wrap"><Heading mark="swoosh" title="Les cinq étapes" text="Brief → diagnostic → stratégie → production → suivi." />
      <ol className="stages">{steps.map((step, index) => <li key={step.title}><span className="number number-big" aria-hidden="true">{index + 1}</span>
        <div><h3>{step.title}</h3><p>{step.text}</p><p className="output"><Icon name="packageCheck" size={20} />Livrable : {step.output}</p></div>
        <dl><dt>De notre côté</dt><dd>{step.us}</dd><dt>De votre côté</dt><dd>{step.you}</dd></dl></li>)}</ol></section>
    <section className="block wrap"><div className="center-title"><h2>Un suivi transparent</h2><p>Quatre règles que nous appliquons à chaque projet.</p></div><div className="grid-4">
      <InfoCard icon="userCheck" title="Un interlocuteur" text="Une seule personne à contacter, du début à la fin." /><InfoCard icon="listCheck" title="Des validations" text="Rien n’est produit ni publié sans votre accord." />
      <InfoCard icon="calendarClock" title="Des points réguliers" text="Un rythme fixé au départ, par appel ou WhatsApp." /><InfoCard icon="folderCheck" title="Des fichiers rangés" text="Un dossier partagé avec tous vos livrables." /></div></section>
    <section className="block wrap duo"><PhotoNote image="duo" title="Pas de cahier des charges ?" text="Ce n’est pas un problème. Nous le rédigeons avec vous pendant le brief." />
      <div><h2>Pour bien préparer votre brief</h2><p>Cinq éléments suffisent pour gagner du temps.</p><CheckList items={['Votre activité, en deux phrases', 'Ce que vous voulez obtenir, et pour quand', 'Vos clients : qui sont-ils, où sont-ils ?', 'Deux ou trois exemples que vous aimez', 'Votre budget, même approximatif']} /><Button to="/devis">Commencer mon brief</Button></div></section>
    <Faq questions={['Combien de temps dure un projet ?', 'Que se passe-t-il si mon besoin change ?', 'Puis-je arrêter en cours de route ?']} />
    <CallToAction />
  </>
}
