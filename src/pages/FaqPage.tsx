import { useState } from 'react'
import { Accordion, CallToAction, Chips, PageHero } from '../components/ui'
import { faqThemes } from '../data/faq'
import { usePageMeta } from '../lib/usePageMeta'

export function FaqPage() {
  usePageMeta('Questions fréquentes', 'Tout ce qu’il faut savoir avant, pendant et après un projet avec MOOD Digital.')
  const [theme, setTheme] = useState(faqThemes[0].title)
  const go = (title: string) => { setTheme(title); document.getElementById(`theme-${faqThemes.findIndex((item) => item.title === title)}`)?.scrollIntoView({ behavior: 'smooth' }) }
  return <>
    <PageHero center crumbs={[['Questions fréquentes']]} title="Vos questions," accent="nos réponses." lead="Tout ce qu’il faut savoir avant, pendant et après un projet avec MOOD."><Chips label="Aller au thème" items={faqThemes.map((item) => item.title)} value={theme} onChange={go} /></PageHero>
    <div className="wrap faq-themes">{faqThemes.map((item, index) => <section key={item.title} id={`theme-${index}`}><h2>{item.title}</h2><Accordion questions={item.questions} initial={index === 0 ? 0 : null} /></section>)}</div>
    <CallToAction title="Votre question n’y est pas ?" text="Posez-la sur WhatsApp, à l’écrit ou en note vocale." />
  </>
}
