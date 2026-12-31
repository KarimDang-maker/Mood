import { site, whatsappLink } from '../config'

export type Delivery = 'sent' | 'whatsapp'
type Fields = [label: string, value: string][]

/** Neuf chiffres après l'indicatif +237. */
export function cameroonPhoneError(value: string) {
  const digits = value.replace(/\D/g, '').replace(/^(00)?237/, '')
  return digits.length === 9 ? '' : 'Le numéro doit compter 9 chiffres après +237.'
}

/**
 * Envoie la demande à VITE_FORM_ENDPOINT si l'adresse est configurée.
 * Sinon, ouvre WhatsApp avec le message prêt : le visiteur doit encore appuyer sur « Envoyer ».
 */
export async function deliver(subject: string, fields: Fields, file?: File | null): Promise<Delivery> {
  const filled = fields.filter(([, value]) => value.trim())
  if (site.formEndpoint) {
    const body = new FormData()
    body.append('sujet', subject)
    filled.forEach(([label, value]) => body.append(label, value))
    if (file) body.append('fichier', file)
    const response = await fetch(site.formEndpoint, { method: 'POST', body, headers: { Accept: 'application/json' } })
    if (!response.ok) throw new Error(`Envoi refusé (${response.status})`)
    return 'sent'
  }
  const lines = filled.map(([label, value]) => `${label} : ${value}`)
  if (file) lines.push(`Fichier à joindre : ${file.name}`)
  window.open(whatsappLink([subject, '', ...lines].join('\n')), '_blank', 'noopener')
  return 'whatsapp'
}
