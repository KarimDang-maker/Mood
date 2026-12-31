import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ConsentField, focusFirstError, SelectField, TextArea, TextField } from '../components/fields'
import { Icon } from '../components/Icon'
import type { IconName } from '../components/icons.data'
import { Chips } from '../components/ui'
import { site } from '../config'
import { findOffer } from '../data/offers'
import { findService, services } from '../data/services'
import { cameroonPhoneError, deliver } from '../lib/forms'
import { usePageMeta } from '../lib/usePageMeta'

const steps = ['Besoin', 'Projet', 'Coordonnées', 'Récapitulatif']
const STARTER = 'Une offre Starter'
const choices: { icon: IconName; title: string; text: string }[] = [
  ...services.map((service) => ({ icon: service.icon, title: service.name, text: service.summary })),
  { icon: 'help', title: 'Je ne sais pas encore', text: 'Nous vous orientons après un échange.' },
  { icon: 'package', title: STARTER, text: 'Brand, Web, Social, Ads ou PME.' },
  { icon: 'scan', title: 'Audit Express', text: 'Dix actions prioritaires.' },
]
const sectors = ['Commerce et vente', 'Restauration et hôtellerie', 'Beauté et bien-être', 'Santé', 'Éducation et formation', 'Services aux entreprises', 'Immobilier et construction', 'Transport et logistique', 'Agriculture et agroalimentaire', 'Association ou institution', 'Autre']
const budgets = ['Moins de 100 000 FCFA', '100 000 à 300 000 FCFA', '300 000 à 1 000 000 FCFA', 'Plus de 1 000 000 FCFA', 'À définir ensemble'] as const
const delays = ['Dès que possible', 'Dans le mois', 'Dans les 3 mois', 'Pas de date précise'] as const
const cities = ['Yaoundé', 'Douala', 'Bafoussam', 'Bamenda', 'Garoua', 'Maroua', 'Ngaoundéré', 'Bertoua', 'Ebolowa', 'Buea', 'Limbé', 'Kribi', 'Autre ville']
const contacts = ['WhatsApp', 'Appel', 'E-mail'] as const
const MAX_FILE = 10 * 1024 * 1024
const DRAFT = 'mood-devis'

const blank = { needs: [] as string[], offer: '', company: '', sector: '', goal: '', description: '', budget: '', delay: '', name: '', role: '', phone: '', email: '', city: '', contact: 'WhatsApp' }
type Draft = typeof blank

function initialDraft(params: URLSearchParams): Draft {
  let draft = blank
  try { draft = { ...blank, ...JSON.parse(sessionStorage.getItem(DRAFT) ?? '{}') } } catch { /* brouillon illisible : on repart de zéro */ }
  const service = findService(params.get('service') ?? '')
  const offer = findOffer(params.get('offre') ?? '')
  const add = offer ? (offer.slug === 'audit-express' ? offer.name : STARTER) : service?.name
  if (!add) return draft
  return { ...draft, needs: [...new Set([...draft.needs, add])], offer: offer && add === STARTER ? offer.name : draft.offer }
}

export function Quote() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [form, setForm] = useState<Draft>(() => initialDraft(params))
  const [file, setFile] = useState<File | null>(null)
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')
  const title = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  const validate = (step: number): Record<string, string> => {
    if (step === 1) return { needs: form.needs.length ? '' : 'Choisissez au moins un besoin.' }
    if (step === 2) return { company: form.company.trim() ? '' : 'Indiquez un nom d’entreprise ou de projet.', goal: form.goal.trim() ? '' : 'Indiquez votre objectif principal.' }
    if (step === 3) return {
      name: form.name.trim() ? '' : 'Indiquez votre nom.', phone: cameroonPhoneError(form.phone),
      email: form.email.trim() ? (/^\S+@\S+\.\S+$/.test(form.email.trim()) ? '' : 'Cette adresse e-mail semble incomplète.') : form.contact === 'E-mail' ? 'Indiquez votre e-mail pour être contacté par e-mail.' : '',
      consent: consent ? '' : 'Votre accord est nécessaire pour vous répondre.',
    }
    return {}
  }
  const complete = (step: number) => Object.values(validate(step)).every((error) => !error)
  // Une étape n'est accessible que si les précédentes sont remplies.
  const asked = Math.min(4, Math.max(1, Number(params.get('etape')) || 1))
  const step = [1, 2, 3].find((item) => item < asked && !complete(item)) ?? asked
  usePageMeta(`Demander un devis (${step}/4)`, 'Décrivez votre projet en quatre étapes, environ trois minutes.')

  useEffect(() => { try { sessionStorage.setItem(DRAFT, JSON.stringify(form)) } catch { /* brouillon non conservé */ } }, [form])
  useEffect(() => {
    if (!moved.current) { moved.current = true; return }
    window.scrollTo({ top: 0, behavior: 'instant' })
    title.current?.focus({ preventScroll: true })
  }, [step])

  const go = (target: number) => { setErrors({}); setParams({ etape: String(target) }) }
  const set = <K extends keyof Draft>(key: K) => (value: Draft[K]) => { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: '' })) }
  const toggleNeed = (need: string) => set('needs')(form.needs.includes(need) ? form.needs.filter((item) => item !== need) : [...form.needs, need])
  const needsText = form.needs.map((need) => (need === STARTER && form.offer ? form.offer : need)).join(', ')
  const pickFile = (picked: File | null) => {
    const wrong = picked && (picked.size > MAX_FILE ? 'Le fichier dépasse 10 Mo.' : !/^(image\/|application\/pdf)/.test(picked.type) ? 'Choisissez un PDF ou une image.' : '')
    setErrors({ ...errors, file: wrong || '' }); setFile(wrong ? null : picked)
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (step < 4) { const next = validate(step); setErrors(next); if (!focusFirstError(next)) go(step + 1); return }
    setStatus('sending')
    try {
      const delivery = await deliver('Demande de devis', [['Besoin', needsText], ['Entreprise', form.company], ['Secteur', form.sector], ['Objectif', form.goal], ['Projet', form.description], ['Budget', form.budget], ['Délai', form.delay], ['Nom', form.name], ['Fonction', form.role], ['Téléphone', form.phone], ['E-mail', form.email], ['Ville', form.city], ['Contact préféré', form.contact]], file)
      try { sessionStorage.removeItem(DRAFT) } catch { /* rien à effacer */ }
      navigate('/devis/merci', { state: { delivery } })
    } catch { setStatus('failed') }
  }

  return <form className="quote" onSubmit={submit} noValidate>
    <ol className="progress" aria-label="Progression">{steps.map((label, index) => <li key={label} className={index < step ? 'reached' : ''} aria-current={index + 1 === step ? 'step' : undefined}>{index + 1}. <span>{label}</span></li>)}</ol>

    {step === 1 && <><h1 ref={title} tabIndex={-1}>De quoi avez-vous besoin ?</h1><p>Choisissez un ou plusieurs services. Vous pourrez préciser ensuite.</p>
      <div className="grid-3 choices">{choices.map((choice) => <label key={choice.title} className="choice"><input type="checkbox" name="needs" checked={form.needs.includes(choice.title)} onChange={() => toggleNeed(choice.title)} /><span className="choice-box"><Icon name="tick" size={15} /></span><Icon name={choice.icon} size={34} className="choice-icon" /><strong>{choice.title}</strong><span>{choice.title === STARTER && form.offer && form.needs.includes(STARTER) ? `Votre choix : ${form.offer}` : choice.text}</span></label>)}</div>
      {errors.needs && <p className="error" role="alert"><Icon name="alert" size={16} />{errors.needs}</p>}</>}

    {step === 2 && <><h1 ref={title} tabIndex={-1}>Parlez-nous de votre projet</h1><p>Quelques lignes suffisent. Nous préciserons ensemble.</p>
      <div className="grid-2 fields"><TextField label="Nom de l’entreprise ou du projet" name="company" placeholder="Exemple : Boutique Élégance" autoComplete="organization" value={form.company} onChange={set('company')} error={errors.company} /><SelectField label="Secteur d’activité" name="sector" placeholder="Choisir un secteur" options={sectors} value={form.sector} onChange={set('sector')} /></div>
      <TextField label="Votre objectif principal" name="goal" placeholder="Exemple : recevoir plus de commandes en ligne" value={form.goal} onChange={set('goal')} error={errors.goal} />
      <TextArea label="Décrivez votre projet" name="description" placeholder="Votre activité, vos clients, ce qui existe déjà, ce que vous attendez…" value={form.description} onChange={set('description')} />
      <div className="field"><span className="label">Budget envisagé</span><Chips small label="Budget envisagé" items={budgets} value={form.budget as (typeof budgets)[number]} onChange={set('budget')} /></div>
      <div className="field"><span className="label">Délai souhaité</span><Chips small label="Délai souhaité" items={delays} value={form.delay as (typeof delays)[number]} onChange={set('delay')} /></div>
      <div className="field"><span className="label">Joindre un fichier (facultatif)</span><label className="upload"><input type="file" name="file" accept="application/pdf,image/*" onChange={(event) => pickFile(event.target.files?.[0] ?? null)} /><Icon name="upload" size={22} />{file ? file.name : 'Logo, cahier des charges, exemple : PDF ou image, 10 Mo'}</label>
        {errors.file && <p className="error" role="alert"><Icon name="alert" size={16} />{errors.file}</p>}{file && !site.formEndpoint && <p className="hint">Vous joindrez ce fichier vous-même dans la conversation WhatsApp.</p>}</div></>}

    {step === 3 && <><h1 ref={title} tabIndex={-1}>Comment vous joindre ?</h1><p>Nous utilisons ces informations uniquement pour répondre à votre demande.</p>
      <div className="grid-2 fields"><TextField label="Prénom et nom" name="name" placeholder="Votre nom complet" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} /><TextField label="Fonction (facultatif)" name="role" placeholder="Exemple : gérante" autoComplete="organization-title" value={form.role} onChange={set('role')} />
        <TextField label="Téléphone ou WhatsApp" name="phone" type="tel" placeholder="+237 6 00 00 00 00" autoComplete="tel" value={form.phone} onChange={set('phone')} error={errors.phone} /><TextField label="E-mail (facultatif)" name="email" type="email" placeholder="nom@exemple.com" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} /></div>
      <SelectField label="Ville" name="city" placeholder="Choisir une ville" options={cities} value={form.city} onChange={set('city')} />
      <div className="field"><span className="label">Vous préférez être contacté par</span><Chips small label="Moyen de contact préféré" items={contacts} value={form.contact as (typeof contacts)[number]} onChange={set('contact')} /></div>
      <ConsentField checked={consent} onChange={(value) => { setConsent(value); setErrors({ ...errors, consent: '' }) }} error={errors.consent} /></>}

    {step === 4 && <><h1 ref={title} tabIndex={-1}>Tout est correct ?</h1><p>Relisez votre demande. Vous pouvez encore modifier chaque partie.</p>
      <Recap title="Votre besoin" onEdit={() => go(1)} rows={[['Services', needsText]]} />
      <Recap title="Votre projet" onEdit={() => go(2)} rows={[['Entreprise', form.company], ['Secteur', form.sector], ['Objectif', form.goal], ['Description', form.description], ['Budget', form.budget], ['Délai', form.delay], ['Fichier', file?.name ?? '']]} />
      <Recap title="Vos coordonnées" onEdit={() => go(3)} rows={[['Nom', form.name], ['Fonction', form.role], ['Téléphone', form.phone], ['E-mail', form.email], ['Ville', form.city], ['Contact préféré', form.contact]]} />
      {status === 'failed' && <p className="error" role="alert">L’envoi n’a pas abouti. Réessayez, ou écrivez-nous sur WhatsApp au {site.phoneDisplay}.</p>}</>}

    <div className="quote-foot"><button type="button" className="icon-link" onClick={() => (step === 1 ? navigate('/offres') : go(step - 1))}><Icon name="back" size={20} />Retour</button><button className="button button-primary" disabled={status === 'sending'}>{step < 4 ? 'Continuer' : status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}</button></div>
  </form>
}

function Recap({ title, rows, onEdit }: { title: string; rows: [string, string][]; onEdit: () => void }) {
  return <section className="recap"><div><h2>{title}</h2><button type="button" className="icon-link" onClick={onEdit} aria-label={`Modifier : ${title}`}><Icon name="pencil" size={20} />Modifier</button></div>
    <dl>{rows.filter(([, value]) => value.trim()).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
}
