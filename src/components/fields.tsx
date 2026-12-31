import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'

type Common = { label: string; name: string; value: string; onChange: (value: string) => void; error?: string; placeholder?: string }

function Field({ name, label, error, children }: { name: string; label: string; error?: string; children: ReactNode }) {
  return <div className={`field${error ? ' field-error' : ''}`}><label htmlFor={name}>{label}</label>{children}{error && <p id={`${name}-error`} className="error"><Icon name="alert" size={16} />{error}</p>}</div>
}
const aria = (name: string, error?: string) => ({ 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${name}-error` : undefined })

export function TextField({ label, name, value, onChange, error, placeholder, type = 'text', autoComplete }: Common & { type?: string; autoComplete?: string }) {
  return <Field name={name} label={label} error={error}><input id={name} name={name} type={type} value={value} placeholder={placeholder} autoComplete={autoComplete} onChange={(event) => onChange(event.target.value)} {...aria(name, error)} /></Field>
}
export function TextArea({ label, name, value, onChange, error, placeholder }: Common) {
  return <Field name={name} label={label} error={error}><textarea id={name} name={name} rows={5} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} {...aria(name, error)} /></Field>
}
export function SelectField({ label, name, value, onChange, error, placeholder, options }: Common & { options: readonly string[] }) {
  return <Field name={name} label={label} error={error}><span className="select"><select id={name} name={name} value={value} onChange={(event) => onChange(event.target.value)} {...aria(name, error)}><option value="">{placeholder}</option>{options.map((option) => <option key={option}>{option}</option>)}</select><Icon name="chevronDown" size={20} /></span></Field>
}
export function ConsentField({ checked, onChange, error }: { checked: boolean; onChange: (checked: boolean) => void; error?: string }) {
  return <div className="field consent"><label><input type="checkbox" name="consent" checked={checked} onChange={(event) => onChange(event.target.checked)} {...aria('consent', error)} /><span>J’accepte que MOOD Digital utilise ces informations pour répondre à ma demande. Voir la page <Link to="/confidentialite" target="_blank">Confidentialité</Link>.</span></label>{error && <p id="consent-error" className="error"><Icon name="alert" size={16} />{error}</p>}</div>
}

/** Place le curseur sur le premier champ en erreur. */
export function focusFirstError(errors: Record<string, string>) {
  const first = Object.keys(errors).find((key) => errors[key])
  if (first) requestAnimationFrame(() => document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus())
  return Boolean(first)
}
