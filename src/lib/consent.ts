export type Consent = { measure: boolean }
const KEY = 'mood-cookies'
export const OPEN_COOKIES = 'mood:cookies'

export function readConsent(): Consent | null {
  try { return JSON.parse(localStorage.getItem(KEY) ?? 'null') } catch { return null }
}
export function saveConsent(consent: Consent) {
  try { localStorage.setItem(KEY, JSON.stringify(consent)) } catch { /* stockage indisponible : le bandeau reviendra */ }
}
