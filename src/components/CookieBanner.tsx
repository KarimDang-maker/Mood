import { useEffect, useState } from 'react'
import { OPEN_COOKIES, readConsent, saveConsent } from '../lib/consent'
import { Icon } from './Icon'

/** Enregistre le choix du visiteur. Aucun outil de mesure n'est installé : lire readConsent() avant d'en ajouter un. */
export function CookieBanner() {
  const [visible, setVisible] = useState(() => !readConsent())
  const [details, setDetails] = useState(false)
  const [measure, setMeasure] = useState(() => readConsent()?.measure ?? false)
  useEffect(() => {
    const open = () => { setMeasure(readConsent()?.measure ?? false); setVisible(true) }
    window.addEventListener(OPEN_COOKIES, open)
    return () => window.removeEventListener(OPEN_COOKIES, open)
  }, [])
  if (!visible) return null
  const choose = (value: boolean) => { saveConsent({ measure: value }); setMeasure(value); setDetails(false); setVisible(false) }
  return <section className="cookies" aria-label="Choix des cookies"><Icon name="cookie" size={34} /><div>
    <h2>Vos données, votre choix</h2>
    <p>Nous utilisons des cookies pour comprendre comment le site est utilisé et l’améliorer. Vous pouvez accepter, refuser ou choisir. Le refus n’empêche pas la visite.</p>
    {details && <div className="cookie-options"><label><input type="checkbox" checked disabled />Nécessaires au site (toujours actifs)</label><label><input type="checkbox" checked={measure} onChange={(event) => setMeasure(event.target.checked)} />Mesure d’audience</label></div>}
    <div className="actions"><button type="button" className="button button-primary" onClick={() => choose(true)}>Tout accepter</button><button type="button" className="button button-outline" onClick={() => choose(false)}>Tout refuser</button>
      {details ? <button type="button" className="icon-link" onClick={() => choose(measure)}><Icon name="tick" size={20} />Enregistrer mon choix</button> : <button type="button" className="icon-link" onClick={() => setDetails(true)}><Icon name="sliders" size={20} />Choisir en détail</button>}</div>
  </div></section>
}
