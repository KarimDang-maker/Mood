import acquisition from '../assets/illustrations/acquisition.svg?raw'
import applications from '../assets/illustrations/applications.svg?raw'
import contenus from '../assets/illustrations/contenus.svg?raw'
import notFound from '../assets/illustrations/404.svg?raw'
import plan from '../assets/illustrations/plan.svg?raw'
import reseaux from '../assets/illustrations/reseaux-sociaux.svg?raw'
import sites from '../assets/illustrations/sites-web.svg?raw'
import strategie from '../assets/illustrations/strategie.svg?raw'

const drawings: Record<string, string> = {
  acquisition, applications, contenus, strategie, plan, 'reseaux-sociaux': reseaux, 'sites-web': sites, '404': notFound,
}

/** SVG intégré à la page pour que ses textes utilisent les polices du site. */
export function Illustration({ name, className = '' }: { name: string; className?: string }) {
  return <div className={`illustration ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawings[name] ?? '' }} />
}
