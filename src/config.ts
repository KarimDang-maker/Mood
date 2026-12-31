/** Coordonnées et réglages du site : tout se modifie ici. */
export const site = {
  phoneDisplay: '+237 694 180 504',
  whatsapp: '237694180504',
  email: 'contact@mooddigitalservice.com',
  handle: '@mood.digital.service',
  instagram: 'https://www.instagram.com/mood.digital.service/',
  facebook: 'https://www.facebook.com/mooddigital',
  tiktok: 'https://www.tiktok.com/@mooddigital',
  /** Vidéo de présentation (ex. '/videos/mood.mp4'). Vide : la fenêtre affiche « Vidéo bientôt disponible ». */
  videoUrl: '',
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT ?? '',
}

export const whatsappLink = (message = 'Bonjour MOOD Digital, je souhaite parler de mon projet.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
