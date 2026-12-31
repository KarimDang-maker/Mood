import { useEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Icon'

/** Fenêtre plein écran : focus piégé et touche Échap gérés par <dialog>. */
export function Dialog({ title, onClose, dark = false, children }: { title: string; onClose: () => void; dark?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    document.body.classList.add('no-scroll')
    return () => { document.body.classList.remove('no-scroll'); dialog?.close() }
  }, [])
  return <dialog ref={ref} className={`dialog${dark ? ' dialog-dark' : ''}`} aria-label={title} onCancel={(event) => { event.preventDefault(); onClose() }}>
    <div className="dialog-inner"><div className="dialog-head"><h2>{title}</h2><button type="button" onClick={onClose} aria-label="Fermer"><Icon name="close" size={28} /></button></div>{children}</div>
  </dialog>
}
