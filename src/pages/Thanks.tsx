import { useLocation } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Actions, ArticleCard, Button, Heading, PageHero, Steps } from '../components/ui'
import { whatsappLink } from '../config'
import { pickArticles } from '../data/articles'
import type { Delivery } from '../lib/forms'
import { usePageMeta } from '../lib/usePageMeta'

/** Vrai si le message a été préparé dans WhatsApp : le visiteur doit encore l'envoyer lui-même. */
const useWhatsappDelivery = () => (useLocation().state as { delivery?: Delivery } | null)?.delivery === 'whatsapp'

function Done() { return <div className="done"><Icon name="tick" size={46} /></div> }

export function ContactThanks() {
  usePageMeta('Message envoyé')
  const pending = useWhatsappDelivery()
  return <><Done /><PageHero center title="Votre message est" accent={pending ? 'prêt.' : 'bien envoyé.'} lead={pending ? 'WhatsApp s’est ouvert avec votre message. Appuyez sur « Envoyer » pour nous le transmettre.' : 'Merci. Nous vous répondons sur le numéro indiqué. Si c’est urgent, écrivez-nous directement sur WhatsApp.'}>
    <Actions><Button to={whatsappLink()}>Ouvrir WhatsApp</Button><Button to="/" variant="outline">Retour à l’accueil</Button></Actions></PageHero>
    <section className="wrap"><div className="heading-small"><Heading title="En attendant notre réponse" /></div><div className="grid-3">{pickArticles('publicite-meta-petit-budget', 'site-web-ou-page-facebook', 'objectif-digital-trois-questions').map((article) => <ArticleCard key={article.slug} article={article} />)}</div></section></>
}

export function QuoteThanks() {
  usePageMeta('Demande envoyée')
  const pending = useWhatsappDelivery()
  return <><Done /><PageHero center title="Votre demande est" accent={pending ? 'prête.' : 'bien partie.'} lead={pending ? 'WhatsApp s’est ouvert avec votre demande. Appuyez sur « Envoyer » pour nous la transmettre.' : 'Merci pour votre confiance. Nous relisons votre projet et revenons vers vous sur WhatsApp.'}>
    <Actions><Button to={whatsappLink()}>Continuer sur WhatsApp</Button><Button to="/realisations" variant="outline">Voir nos réalisations</Button></Actions></PageHero>
    <section className="wrap"><div className="heading-small"><Heading mark="swoosh" title="Et maintenant ?" text="Voici ce qui se passe après l’envoi." /></div><Steps items={[
      { title: 'Lecture', text: 'Nous étudions votre demande.' }, { title: 'Échange', text: 'Un appel ou un message pour préciser le besoin.' }, { title: 'Proposition', text: 'Vous recevez le contenu, le délai et le prix.' }, { title: 'Démarrage', text: 'Après votre accord, nous lançons la production.' }]} /></section></>
}
