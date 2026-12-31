import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ConsentField, focusFirstError, SelectField, TextArea, TextField } from '../components/fields'
import { Illustration } from '../components/Illustration'
import { Facts, Faq, LinkCard, PageHero, Todo } from '../components/ui'
import { site, whatsappLink } from '../config'
import { cameroonPhoneError, deliver } from '../lib/forms'
import { usePageMeta } from '../lib/usePageMeta'

const subjects = ['Une question sur un service', 'Une question sur une offre', 'Un nouveau projet', 'Un projet en cours', 'Autre']

function ContactForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', subject: '', message: '' })
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')
  const set = (key: keyof typeof form) => (value: string) => { setForm({ ...form, [key]: value }); setErrors({ ...errors, [key]: '' }) }
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const next = { name: form.name.trim() ? '' : 'Indiquez votre nom.', phone: cameroonPhoneError(form.phone), subject: form.subject ? '' : 'Choisissez un sujet.', message: form.message.trim() ? '' : 'Écrivez votre message.', consent: consent ? '' : 'Votre accord est nécessaire pour vous répondre.' }
    setErrors(next)
    if (focusFirstError(next)) return
    setStatus('sending')
    try {
      const delivery = await deliver('Message depuis le site', [['Nom', form.name], ['Téléphone', form.phone], ['Sujet', form.subject], ['Message', form.message]])
      navigate('/contact/merci', { state: { delivery } })
    } catch { setStatus('failed') }
  }
  return <form className="contact-form" onSubmit={submit} noValidate><h2>Envoyer un message</h2>
    <TextField label="Votre nom" name="name" placeholder="Prénom et nom" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
    <TextField label="Téléphone ou WhatsApp" name="phone" type="tel" placeholder="+237 6 00 00 00 00" autoComplete="tel" value={form.phone} onChange={set('phone')} error={errors.phone} />
    <SelectField label="Sujet" name="subject" placeholder="Choisir un sujet" options={subjects} value={form.subject} onChange={set('subject')} error={errors.subject} />
    <TextArea label="Votre message" name="message" placeholder="Décrivez votre besoin en quelques lignes" value={form.message} onChange={set('message')} error={errors.message} />
    <ConsentField checked={consent} onChange={(value) => { setConsent(value); setErrors({ ...errors, consent: '' }) }} error={errors.consent} />
    {status === 'failed' && <p className="error" role="alert">L’envoi n’a pas abouti. Réessayez, ou écrivez-nous sur WhatsApp au {site.phoneDisplay}.</p>}
    <button className="button button-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}</button>
  </form>
}

export function Contact() {
  usePageMeta('Contact', 'WhatsApp, e-mail, réseaux sociaux ou formulaire : contactez MOOD Digital.')
  return <>
    <PageHero crumbs={[['Contact']]} title="Écrivez-nous, on vous" accent="répond." lead="Une question, un projet, un doute ? Choisissez le canal qui vous arrange." media={<ContactForm />}>
      <div className="channels"><LinkCard boxed to={whatsappLink()} icon="whatsapp" title="WhatsApp" text={site.phoneDisplay} /><LinkCard boxed to="/devis" icon="filePen" title="Demander un devis" text="Quatre étapes, environ trois minutes" /><LinkCard boxed to={`mailto:${site.email}`} icon="mail" title="E-mail" text={site.email} /><LinkCard boxed to={site.instagram} icon="at" title={site.handle} text="Instagram, Facebook et TikTok" /></div></PageHero>
    <Facts items={[{ label: 'Où ?', value: <Todo>Ville, quartier, repère</Todo> }, { label: 'Quand ?', value: <Todo>Jours et horaires</Todo> }, { label: 'Délai', value: <Todo>Réponse sous 24 h ouvrées</Todo> }, { label: 'Langues', value: <>Français · <Todo>Anglais</Todo></> }]} />
    <section className="block wrap" aria-label="Plan d’accès"><Illustration name="plan" className="plan" /></section>
    <Faq questions={['Le premier échange est-il payant ?', 'Puis-je envoyer une note vocale ?', 'Peut-on se rencontrer ?']} />
  </>
}
