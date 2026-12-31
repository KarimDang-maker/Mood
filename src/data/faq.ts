/**
 * Réponses aux questions du site.
 * Une question sans entrée ici s'affiche avec la mention « Réponse à compléter ».
 */
export const answers: Record<string, string> = {
  'Puis-je choisir un seul service ?': 'Oui. Chaque service peut être commandé seul. Nous vous dirons franchement s’il manque un élément important pour réussir.',
  'Travaillez-vous avec les petites entreprises ?': 'Oui. Nous travaillons avec des PME, des commerces, des institutions et des porteurs de projet. Ce qui compte, c’est un objectif clair, pas la taille.',
  'Quel budget publicitaire faut-il prévoir ?': 'Il dépend de votre secteur, de votre zone et de votre objectif. Nous commençons par un budget test, puis nous augmentons seulement ce qui fonctionne.',
  'Le budget publicitaire est-il inclus dans vos honoraires ?': 'Non. Le budget publicitaire est payé à la plateforme, jamais mélangé à nos honoraires.',
  'Le budget publicitaire est-il compris ?': 'Non. Le budget publicitaire est payé à la plateforme, jamais mélangé à nos honoraires.',
  'Où se déroulent les prises de vue ?': 'Dans vos locaux, en extérieur ou dans un lieu choisi ensemble. Le lieu et le matériel sont précisés dans le devis.',
  'Sur quels réseaux faut-il être présent ?': 'Sur ceux que vos clients utilisent. Mieux vaut deux réseaux bien tenus que cinq pages à l’abandon.',
  'Dois-je valider chaque publication ?': 'Vous validez le calendrier du mois en une seule fois, avant la mise en ligne.',
  'Faut-il une stratégie quand on est une petite entreprise ?': 'Oui, surtout avec un petit budget. Une page de priorités suffit souvent pour éviter les dépenses inutiles.',
  'Pourrai-je modifier le site moi-même ?': 'Oui. Nous vous formons aux modifications courantes : textes, photos, prix, actualités.',
  'Le nom de domaine m’appartient-il ?': 'Oui. Domaine, pages et comptes sont créés à votre nom.',
  'À qui appartiennent le site et les pages ?': 'À vous. Domaine, pages et comptes sont créés à votre nom.',
  'Combien coûte une application ?': 'Cela dépend du nombre de fonctions et d’utilisateurs. Après le brief, nous proposons une première version chiffrée, puis des options.',
  'Le prix dépend-il de mon activité ?': 'Le contenu de l’offre est fixe. Le devis tient compte des options et des besoins particuliers, avant tout engagement.',
  'Comment est calculé le prix ?': 'Le contenu de chaque offre est fixe. Le devis tient compte des options et des besoins particuliers, avant tout engagement.',
  'Combien de temps dure un projet ?': 'De quelques jours pour un audit à plusieurs semaines pour un site ou une offre complète. Le planning est joint à la proposition.',
  'Le premier échange est-il payant ?': 'Non. Il sert à comprendre votre besoin et à vérifier que nous pouvons vous aider.',
  'Puis-je envoyer une note vocale ?': 'Oui. Écrivez-nous sur WhatsApp, à l’écrit ou en note vocale.',
  'Avec quels types d’entreprises travaillez-vous ?': 'Des PME, des commerces, des institutions et des porteurs de projet. Ce qui compte, c’est un objectif clair, pas la taille.',
  'Qui sera mon interlocuteur ?': 'Une seule personne à contacter, du début à la fin.',
  'Que dois-je fournir ?': 'Votre activité en deux phrases, votre objectif, vos clients, deux ou trois exemples que vous aimez et votre budget, même approximatif.',
}

export const faqThemes = [
  { title: 'Avant de commencer', questions: ['Avec quels types d’entreprises travaillez-vous ?', 'Faut-il déjà avoir un logo ou un site ?', 'Le premier échange est-il payant ?'] },
  { title: 'Prix et paiement', questions: ['Comment est calculé le prix ?', 'Quels moyens de paiement acceptez-vous ?', 'Le budget publicitaire est-il compris ?'] },
  { title: 'Pendant le projet', questions: ['Combien de modifications sont possibles ?', 'Qui sera mon interlocuteur ?', 'Que dois-je fournir ?'] },
  { title: 'Après la livraison', questions: ['À qui appartiennent le site et les pages ?', 'Assurez-vous la maintenance ?', 'Puis-je continuer seul ?'] },
]

export const offerQuestions = ['Le prix dépend-il de mon activité ?', 'Comment se passe le paiement ?', 'Puis-je passer à une offre plus complète ?']
