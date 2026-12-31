import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { images, type ImageName } from '../assets/images'
import { whatsappLink } from '../config'
import { answers } from '../data/faq'
import type { Article } from '../data/articles'
import type { Project } from '../data/projects'
import { Icon } from './Icon'
import type { IconName } from './icons.data'
import { Illustration } from './Illustration'

type Variant = 'primary' | 'outline' | 'peach' | 'ghost'

/** Lien interne (React Router) ou externe selon l'adresse. */
export function SmartLink({ to, children, ...rest }: { to: string; children: ReactNode; className?: string; 'aria-label'?: string }) {
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    const external = to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return <a href={to} {...external} {...rest}>{children}</a>
  }
  return <Link to={to} {...rest}>{children}</Link>
}

export function Button({ to, children, variant = 'primary' }: { to: string; children: ReactNode; variant?: Variant }) {
  return <SmartLink to={to} className={`button button-${variant}`}>{children}</SmartLink>
}

export function IconLink({ to, icon = 'arrow', children }: { to: string; icon?: IconName; children: ReactNode }) {
  return <SmartLink to={to} className="icon-link"><Icon name={icon} size={20} />{children}</SmartLink>
}

export function Todo({ children }: { children: ReactNode }) {
  return <mark className="todo" title="À compléter">{children}</mark>
}

export function Breadcrumb({ items }: { items: [label: string, to?: string][] }) {
  return <nav className="breadcrumb" aria-label="Fil d’Ariane"><ol>
    <li><Link to="/">Accueil</Link></li>
    {items.map(([label, to]) => <li key={label}><Icon name="chevron" size={14} />{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}
  </ol></nav>
}

export function PageHero({ crumbs, title, accent, lead, children, media, center = false }: {
  crumbs?: [string, string?][]; title: string; accent?: string; lead?: ReactNode; children?: ReactNode; media?: ReactNode; center?: boolean
}) {
  return <section className={`page-hero wrap${center ? ' page-hero-center' : ''}`}>
    <div className="page-hero-copy">
      {crumbs && <Breadcrumb items={crumbs} />}
      <h1>{title}{accent && <> <span className="accent">{accent}</span></>}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
    {media && <div className="page-hero-media">{media}</div>}
  </section>
}

export function Actions({ children }: { children: ReactNode }) { return <div className="actions">{children}</div> }

export function Photo({ name, eager = false, className }: { name: ImageName; eager?: boolean; className?: string }) {
  return <img className={className} src={images[name].src} alt={images[name].alt} loading={eager ? 'eager' : 'lazy'} />
}

export function Heading({ title, text, mark = 'leaf', link }: { title: string; text?: ReactNode; mark?: 'leaf' | 'swoosh' | null; link?: ReactNode }) {
  return <div className="heading">
    {mark && <Icon name={mark} size={mark === 'leaf' ? 45 : 72} className="heading-mark" />}
    <div><h2>{title}</h2>{text && <p>{text}</p>}</div>
    {link && <div className="heading-side">{link}</div>}
  </div>
}

export function Facts({ items }: { items: { label: string; value: ReactNode }[] }) {
  return <section className="band" aria-label="En bref"><dl className="facts">
    {items.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
  </dl></section>
}

export function CheckList({ items, light = false }: { items: ReactNode[]; light?: boolean }) {
  return <ul className="check-list">{items.map((item, index) => <li key={index}><Icon name={light ? 'checkLight' : 'check'} size={20} /><span>{item}</span></li>)}</ul>
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return <ol className="steps">{items.map((step, index) => <li key={step.title}>
    <span className="number" aria-hidden="true">{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div>
  </li>)}</ol>
}

export function InfoCard({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return <article className="info-card"><Icon name={icon} size={icon === 'check' ? 27 : 34} /><h3>{title}</h3><p>{text}</p></article>
}

export function LinkCard({ to, icon, title, text, detail, boxed = false }: { to: string; icon: IconName; title: string; text: string; detail?: string; boxed?: boolean }) {
  return <SmartLink to={to} className={`link-card${boxed ? ' link-card-boxed' : ''}`}>
    <span className="link-card-icon"><Icon name={icon} size={boxed ? 28 : 38} /></span>
    <span className="link-card-copy"><strong>{title}</strong><span>{text}</span>{detail && <small>{detail}</small>}</span>
    <Icon name="arrowUpRight" size={22} className="link-card-arrow" />
  </SmartLink>
}

export function PhotoNote({ image, title, text }: { image: ImageName; title: string; text: string }) {
  return <div className="photo-card"><Photo name={image} /><div className="photo-card-note"><h3>{title}</h3><p>{text}</p></div></div>
}

export function Benefits({ items }: { items: { icon: IconName; title: string; text: string }[] }) {
  return <div className="perks">{items.map((item) => <article key={item.title}>
    <span className="perk-icon"><Icon name={item.icon} size={46} /></span><h3>{item.title}</h3><p>{item.text}</p>
  </article>)}</div>
}

export function Accordion({ questions, initial = 0 }: { questions: string[]; initial?: number | null }) {
  const [open, setOpen] = useState<number | null>(initial)
  return <div className="accordion">{questions.map((question, index) => {
    const active = open === index
    return <div className={`accordion-item${active ? ' is-open' : ''}`} key={question}>
      <h3><button type="button" aria-expanded={active} onClick={() => setOpen(active ? null : index)}>{question}<Icon name={active ? 'minus' : 'plus'} size={22} /></button></h3>
      {active && <p>{answers[question] ?? <Todo>Réponse à compléter</Todo>}</p>}
    </div>
  })}</div>
}

export function Faq({ questions }: { questions: string[] }) {
  return <section className="block wrap faq">
    <div><h2>Questions fréquentes</h2><p>Une autre question ? Écrivez-nous, nous répondons simplement.</p><IconLink to="/faq">Voir toutes les questions</IconLink></div>
    <Accordion questions={questions} />
  </section>
}

export function CallToAction({ title = 'Parlons de votre projet', text = 'Dites-nous où vous en êtes. Nous vous proposons une première piste, sans engagement.', quote = '/devis' }: { title?: string; text?: string; quote?: string }) {
  return <section className="block band"><div className="cta">
    <Photo name="conseillere" /><div className="cta-copy"><h2>{title}</h2><p>{text}</p></div>
    <div className="cta-actions"><Button to={quote}>Demander un devis</Button><Button to={whatsappLink()} variant="outline">Écrire sur WhatsApp</Button></div>
  </div></section>
}

export function Chips<T extends string>({ items, value, onChange, label, small = false }: { items: readonly T[]; value: T | ''; onChange: (item: T) => void; label: string; small?: boolean }) {
  return <div className={`pills${small ? ' pills-small' : ''}`} role="group" aria-label={label}>
    {items.map((item) => <button type="button" key={item} className="pill" aria-pressed={item === value} onClick={() => onChange(item)}>{item}</button>)}
  </div>
}

export function ArticleCard({ article }: { article: Article }) {
  return <Link to={`/blog/${article.slug}`} className="media-card"><Photo name={article.image} /><span className="media-card-copy">
    <span className="media-card-tag"><Icon name="calendarFull" size={20} />{article.category}</span><strong>{article.title}</strong><small>Lecture : {article.minutes} min</small>
  </span></Link>
}

export function ProjectCard({ project }: { project: Project }) {
  const content = <>
    {'image' in project.visual ? <Photo name={project.visual.image} /> : <span className={`media-card-drawing drawing-${project.visual.drawing}`}><Illustration name={project.visual.drawing} /></span>}
    <span className="media-card-copy"><span className="media-card-tag"><Icon name="folder" size={20} />{project.service}</span><strong>{project.title}</strong><span>{project.text}</span>
      <small>Client : {project.client ?? <Todo>Nom du client</Todo>}</small></span>
  </>
  return project.slug ? <Link to={`/realisations/${project.slug}`} className="media-card">{content}</Link> : <article className="media-card">{content}</article>
}
