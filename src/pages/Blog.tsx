import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useOverlay } from '../components/Overlays'
import { Actions, ArticleCard, Button, CallToAction, CheckList, Chips, Heading, IconLink, PageHero, Photo, Todo } from '../components/ui'
import { site } from '../config'
import { articles, findArticle, pickArticles, themes } from '../data/articles'
import { usePageMeta } from '../lib/usePageMeta'
import { NotFound } from './NotFound'

const PAGE = 6

export function Blog() {
  usePageMeta('Blog et ressources', 'Des conseils pratiques et courts pour les entrepreneurs : acquisition, contenus, réseaux sociaux, sites web et stratégie.')
  const openOverlay = useOverlay()
  const [params, setParams] = useSearchParams()
  const theme = themes.find((item) => item === params.get('theme')) ?? 'Tout'
  const [count, setCount] = useState(PAGE)
  const featured = articles[0]
  const list = theme === 'Tout' ? articles.slice(1) : articles.filter((article) => article.theme === theme)
  return <>
    <PageHero center crumbs={[['Blog et ressources']]} title="Des conseils pratiques pour" accent="avancer." lead="Des articles courts, écrits pour les entrepreneurs. Une idée claire, et quelque chose à appliquer le jour même.">
      <Chips label="Filtrer par thème" items={['Tout', ...themes]} value={theme} onChange={(value) => { setCount(PAGE); setParams(value === 'Tout' ? {} : { theme: value }, { replace: true, preventScrollReset: true }) }} /></PageHero>
    {theme === 'Tout' && <section className="wrap" aria-label="Article à la une"><Link to={`/blog/${featured.slug}`} className="featured-card"><Photo name={featured.image} eager /><span className="featured-copy"><span className="media-card-tag"><Icon name="calendarFull" size={20} />{featured.category}</span><strong>{featured.title}</strong><span>{featured.summary}</span><span className="read">Lire l’article <Icon name="arrow" size={20} /></span></span></Link></section>}
    <section className={theme === 'Tout' ? 'block wrap' : 'wrap'}><div className="heading-small"><Heading title={theme === 'Tout' ? 'Derniers articles' : theme} link={<button type="button" className="icon-link" onClick={() => openOverlay('search')}><Icon name="search" size={20} />Rechercher un sujet</button>} /></div>
      <div className="grid-3">{list.slice(0, count).map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
      {list.length > count && <div className="more"><button type="button" className="button button-outline" onClick={() => setCount(count + PAGE)}>Afficher plus d’articles</button></div>}</section>
    <section className="block wrap wrap-bleed"><div className="blue-banner"><div><h2>Une astuce par semaine</h2><p>Suivez {site.handle} sur Instagram, Facebook et TikTok pour recevoir nos conseils en vidéo.</p></div><Actions><Button to={site.instagram} variant="peach">Suivre sur Instagram</Button><Button to={site.facebook} variant="ghost">Voir la page Facebook</Button></Actions></div></section>
    <CallToAction />
  </>
}

const table = [
  ['Mise en route', 'Quelques heures', 'Quelques semaines'], ['Qui contrôle ?', 'La plateforme', 'Vous'], ['Être trouvé sur Google', 'Peu', 'Oui, si bien construit'],
  ['Discuter avec les clients', 'Très bien', 'Avec un lien WhatsApp'], ['Présenter un catalogue', 'Limité', 'Complet'], ['Budget', 'Faible au départ', 'Investissement de départ'],
]

function SiteOrFacebook() {
  return <>
    <p>« J’ai déjà une page Facebook, pourquoi payer un site ? » La question est juste. Une page se crée en une soirée et vos clients y sont déjà. Un site demande un budget et un peu de préparation. Mais ils ne servent pas à la même chose.</p>
    <h2>La page Facebook : pour être vu et discuter</h2><p>Une page est un lieu de passage. Vos abonnés découvrent une nouveauté, posent une question et partagent. C’est rapide et vivant. En revanche, une publication disparaît en quelques jours, et la plateforme décide qui la voit.</p>
    <h2>Le site web : pour être trouvé et choisi</h2><p>Un site est votre adresse permanente. Vos services, vos prix et vos preuves y restent au même endroit. Un client qui cherche sur Google peut vous trouver sans vous connaître. Et le jour où un réseau change ses règles, votre site ne bouge pas.</p>
    <h2>La comparaison en un coup d’œil</h2><div className="table-scroll"><table className="compare compare-text"><thead><tr><th scope="col">Critère</th><th scope="col">Page Facebook</th><th scope="col">Site web</th></tr></thead><tbody>{table.map(([label, page, web]) => <tr key={label}><th scope="row">{label}</th><td>{page}</td><td>{web}</td></tr>)}</tbody></table></div>
    <h2>Comment décider ?</h2><CheckList items={['Vous démarrez et vous testez une idée : commencez par une page bien tenue et WhatsApp Business.', 'Vos clients comparent avant d’acheter : un site vitrine devient nécessaire.', 'Vous vendez plusieurs produits : pensez à une boutique en ligne reliée à vos réseaux.', 'Vous faites de la publicité : envoyez les visiteurs vers une page claire, pas vers un fil d’actualité.']} />
    <aside className="takeaway"><h3>À retenir</h3><p>La page attire et fait parler. Le site rassure et fait décider. Le plus efficace : les relier l’un à l’autre.</p></aside>
  </>
}

export function ArticlePage() {
  const article = findArticle(useParams().slug)
  const [shared, setShared] = useState(false)
  usePageMeta(article?.title ?? 'Page introuvable', article?.summary)
  if (!article) return <NotFound />
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: article.title, url: location.href })
      else { await navigator.clipboard.writeText(location.href); setShared(true) }
    } catch { /* partage annulé par le visiteur */ }
  }
  const next = (article.slug === articles[0].slug ? pickArticles('publicite-meta-petit-budget', 'fideliser-whatsapp-business', 'objectif-digital-trois-questions') : articles.filter((item) => item !== article).slice(0, 3))
  return <div key={article.slug}>
    <PageHero center crumbs={[['Blog', '/blog'], [article.theme, `/blog?theme=${encodeURIComponent(article.theme)}`]]} title={article.title} lead={article.summary}>
      <p className="byline"><Icon name="calendarFull" size={20} />{article.category} <span>Lecture : {article.minutes} min · Par l’équipe MOOD</span></p></PageHero>
    <div className="wrap"><Photo name={article.image} eager className="wide-photo" /></div>
    <article className="prose">{article.written ? <SiteOrFacebook /> : <p><Todo>Texte de l’article à rédiger</Todo></p>}
      <Actions>{article.written && <Button to="/offres/web-starter">Découvrir Web Starter</Button>}<button type="button" className="icon-link" onClick={share}><Icon name={shared ? 'tick' : 'share'} size={20} />{shared ? 'Lien copié' : 'Partager cet article'}</button></Actions></article>
    <section className="block wrap"><div className="heading-small"><Heading title="À lire ensuite" link={<IconLink to="/blog">Tous les articles</IconLink>} /></div><div className="grid-3">{next.map((item) => <ArticleCard key={item.slug} article={item} />)}</div></section>
    <CallToAction />
  </div>
}
