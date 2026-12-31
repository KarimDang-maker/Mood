import { Illustration } from '../components/Illustration'
import { Actions, Button, LinkCard, PageHero } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export function NotFound() {
  usePageMeta('Page introuvable')
  return <><Illustration name="404" className="lost" />
    <PageHero center title="Cette page n’est pas" accent="d’humeur." lead="Elle a été déplacée ou n’existe plus. Voici de quoi repartir du bon pied."><Actions><Button to="/">Retour à l’accueil</Button><Button to="/services" variant="outline">Voir nos services</Button></Actions></PageHero>
    <section className="wrap grid-3" aria-label="Liens utiles"><LinkCard to="/offres" icon="package" title="Nos offres" text="Comparer les six offres." /><LinkCard to="/realisations" icon="folder" title="Réalisations" text="Voir nos projets." /><LinkCard to="/contact" icon="message" title="Contact" text="Nous écrire." /></section></>
}
