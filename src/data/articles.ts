import type { ImageName } from '../assets/images'

export const themes = ['Acquisition', 'Contenus', 'Réseaux sociaux', 'Sites web', 'Stratégie'] as const
export type Theme = (typeof themes)[number]
export type Article = { slug: string; title: string; category: string; theme: Theme; minutes: number; image: ImageName; summary?: string; written?: boolean }

/** `written: true` quand le texte existe ; sinon la page annonce un article à venir. */
export const articles: Article[] = [
  { slug: 'site-web-ou-page-facebook', title: 'Site web ou page Facebook : lequel choisir ?', category: 'Sites web & applications', theme: 'Sites web', minutes: 5, image: 'ecrans', summary: 'Les deux n’ont pas le même rôle. Voici comment décider selon votre activité, votre budget et vos clients.', written: true },
  { slug: 'publicite-meta-petit-budget', title: 'Publicité Meta : bien démarrer avec un petit budget', category: 'Acquisition & publicité', theme: 'Acquisition', minutes: 6, image: 'puzzle' },
  { slug: 'photographier-produits-telephone', title: 'Photographier ses produits avec un téléphone', category: 'Création de contenus', theme: 'Contenus', minutes: 4, image: 'camera' },
  { slug: 'objectif-digital-trois-questions', title: 'Fixer un objectif digital en trois questions', category: 'Stratégie marketing', theme: 'Stratégie', minutes: 4, image: 'cible' },
  { slug: 'fideliser-whatsapp-business', title: 'Fidéliser ses clients avec WhatsApp Business', category: 'Réseaux sociaux', theme: 'Réseaux sociaux', minutes: 5, image: 'duo' },
  { slug: 'logo-ne-suffit-pas', title: 'Pourquoi votre logo ne suffit pas', category: 'Création de contenus', theme: 'Contenus', minutes: 4, image: 'tablette' },
  { slug: 'lancer-activite-en-ligne', title: 'Lancer son activité en ligne en cinq étapes', category: 'Stratégie marketing', theme: 'Stratégie', minutes: 7, image: 'marches' },
]

export const findArticle = (slug?: string) => articles.find((article) => article.slug === slug)
export const pickArticles = (...slugs: string[]) => slugs.map((slug) => findArticle(slug)!)
