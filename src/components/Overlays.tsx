import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { images } from '../assets/images'
import { site } from '../config'
import { articles } from '../data/articles'
import { offers } from '../data/offers'
import { services } from '../data/services'
import { Dialog } from './Dialog'
import { Icon } from './Icon'
import { Actions, ArticleCard, Button, LinkCard } from './ui'

type Overlay = 'search' | 'video' | null
const OverlayContext = createContext<(overlay: Overlay) => void>(() => {})
export const useOverlay = () => useContext(OverlayContext)

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(null)
  const { key } = useLocation()
  useEffect(() => setOverlay(null), [key])
  return <OverlayContext.Provider value={setOverlay}>
    {children}
    {overlay === 'search' && <SearchDialog onClose={() => setOverlay(null)} />}
    {overlay === 'video' && <VideoDialog onClose={() => setOverlay(null)} />}
  </OverlayContext.Provider>
}

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    // Chaque mot doit être présent ; le « s » final est ignoré pour accepter les pluriels.
    const words = normalize(query).split(/\s+/).filter(Boolean).map((word) => (word.length > 3 ? word.replace(/s$/, '') : word))
    if (!words.length) return { pages: [], posts: [] }
    const match = (...texts: string[]) => { const text = normalize(texts.join(' ')); return words.every((word) => text.includes(word)) }
    return {
      pages: [
        ...services.filter((s) => match(s.name, s.summary, ...s.highlights, ...s.cards.map((card) => `${card.title} ${card.text}`))).map((s) => ({ ...s, to: `/services/${s.slug}`, boxed: false })),
        ...offers.filter((o) => match(o.name, o.summary, ...o.highlights, ...o.items.map((item) => `${item.title} ${item.text}`))).map((o) => ({ ...o, to: `/offres/${o.slug}`, boxed: true })),
      ],
      posts: articles.filter((a) => match(a.title, a.category, a.summary ?? '')),
    }
  }, [query])
  const empty = query.trim() && !results.pages.length && !results.posts.length
  return <Dialog title="Que cherchez-vous ?" onClose={onClose}>
    <label className="search-field"><span className="sr-only">Rechercher</span><input type="search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Site web, publicité, logo…" /><Icon name="search" size={24} /></label>
    <div className="pills pills-small">{['Publicité', 'Logo', 'WhatsApp', 'Audit', 'Application'].map((word) => <button type="button" className="pill" key={word} onClick={() => setQuery(word)}>{word}</button>)}</div>
    <div aria-live="polite">
      {results.pages.length > 0 && <><h3>Services et offres</h3><div className="grid-3">{results.pages.map((page) => <LinkCard key={page.to} to={page.to} icon={page.icon} title={page.name} text={page.summary} boxed={page.boxed} />)}</div></>}
      {results.posts.length > 0 && <><h3>Articles</h3><div className="grid-3">{results.posts.map((article) => <ArticleCard key={article.slug} article={article} />)}</div></>}
      {empty && <p className="search-empty">Aucun résultat pour « {query} ». Essayez un autre mot ou écrivez-nous.</p>}
    </div>
  </Dialog>
}

function VideoDialog({ onClose }: { onClose: () => void }) {
  return <Dialog title="Découvrir MOOD Digital" onClose={onClose} dark>
    {site.videoUrl
      ? <video className="video-frame" src={site.videoUrl} poster={images.laptop.src} controls autoPlay playsInline />
      : <div className="video-frame video-soon"><img src={images.laptop.src} alt="" /><p>Vidéo bientôt disponible</p></div>}
    <Actions><Button to="/devis">Parlons de votre projet</Button><Button to="/services" variant="ghost">Découvrir nos services</Button></Actions>
  </Dialog>
}
