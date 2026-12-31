import type { ImageName } from '../assets/images'

export type Project = {
  title: string; service: string; text: string
  /** Absent : la mention « Nom du client » reste à compléter. */
  client?: string
  /** Présent quand une étude de cas existe. */
  slug?: string
  visual: { image: ImageName } | { drawing: string }
}

export const projects: Project[] = [
  { title: 'Le site de MOOD Digital', service: 'Sites web', text: 'Design et parcours de notre propre site, sur ordinateur, tablette et mobile.', client: 'MOOD Digital', visual: { image: 'laptop' } },
  { title: 'Boutique en ligne de mobilier', service: 'Sites web', text: 'Catalogue, fiches produits et commande depuis un téléphone.', slug: 'boutique-mobilier', visual: { image: 'ecrans' } },
  { title: 'Lancement d’une gamme de produits', service: 'Acquisition', text: 'Campagne Facebook et Instagram avec suivi des demandes sur WhatsApp.', visual: { drawing: 'acquisition' } },
  { title: 'Série de vidéos courtes', service: 'Contenus', text: 'Script, tournage et montage en portrait et en paysage.', visual: { image: 'camera' } },
  { title: 'Prise de rendez-vous et paiement', service: 'Applications', text: 'Parcours mobile, du choix du créneau à la confirmation.', visual: { drawing: 'applications' } },
  { title: 'Identité visuelle complète', service: 'Contenus', text: 'Logo, couleurs, modèles et règles d’utilisation.', visual: { image: 'tablette' } },
  { title: 'Animation d’une page sur trois mois', service: 'Réseaux sociaux', text: 'Calendrier, publications et réponses à la communauté.', visual: { drawing: 'reseaux-sociaux' } },
  { title: 'Feuille de route à 90 jours', service: 'Stratégie', text: 'Audit, priorités et plan d’action pour une PME.', visual: { drawing: 'strategie' } },
  { title: 'Site et réservation pour un restaurant', service: 'Sites web', text: 'Carte, réservation et commande WhatsApp.', visual: { drawing: 'sites-web' } },
]
