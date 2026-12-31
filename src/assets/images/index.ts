import accord from './accord.webp'
import atelier from './atelier.webp'
import camera from './camera.webp'
import carte from './carte.webp'
import cible from './cible.webp'
import conseillere from './conseillere.webp'
import duo from './duo.webp'
import ecrans from './ecrans.webp'
import goals from './goals.webp'
import laptop from './laptop.webp'
import marches from './marches.webp'
import puzzle from './puzzle.webp'
import tablette from './tablette.webp'

export const images = {
  accord: { src: accord, alt: 'Poignée de main entre deux entrepreneurs en réunion' },
  atelier: { src: atelier, alt: 'Équipe en atelier de travail numérique' },
  camera: { src: camera, alt: 'Téléphone sur trépied pendant un tournage' },
  carte: { src: carte, alt: 'Présentation des services MOOD Digital' },
  cible: { src: cible, alt: 'Fléchette au centre d’une cible marquée « Strategy »' },
  conseillere: { src: conseillere, alt: 'Conseillère MOOD Digital' },
  duo: { src: duo, alt: 'Échange professionnel entre deux entrepreneurs' },
  ecrans: { src: ecrans, alt: 'Boutique de mobilier affichée sur ordinateur, tablette et téléphone' },
  goals: { src: goals, alt: 'Planification d’objectifs autour d’une table' },
  laptop: { src: laptop, alt: 'Site MOOD Digital présenté sur ordinateur et téléphone' },
  marches: { src: marches, alt: 'Marches en bois illustrant une progression' },
  puzzle: { src: puzzle, alt: 'Puzzle formant le mot « Acquisition »' },
  tablette: { src: tablette, alt: 'Création graphique sur tablette numérique' },
}

export type ImageName = keyof typeof images
