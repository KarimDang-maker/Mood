import type { ReactNode } from 'react'
import { PageHero, Todo } from '../components/ui'
import { site } from '../config'
import { usePageMeta } from '../lib/usePageMeta'

function LegalPage({ title, sections }: { title: string; sections: [title: string, content: ReactNode][] }) {
  usePageMeta(title)
  return <><PageHero center crumbs={[[title]]} title={title} lead={<>Dernière mise à jour : <Todo>JJ/MM/AAAA</Todo></>} />
    <div className="wrap legal"><nav aria-label="Sommaire"><h2>Sommaire</h2><ol>{sections.map(([name], index) => <li key={name}><a href={`#section-${index + 1}`}>{name}</a></li>)}</ol></nav>
      <div>{sections.map(([name, content], index) => <section key={name} id={`section-${index + 1}`}><h2>{index + 1}. {name}</h2>{content}</section>)}</div></div></>
}

export function LegalNotice() {
  return <LegalPage title="Mentions légales" sections={[
    ['Éditeur du site', <><p>Le site est édité par MOOD Digital, <Todo>forme juridique, capital social</Todo>, dont le siège est situé à <Todo>adresse, ville</Todo>, Cameroun.</p><p>RCCM : <Todo>numéro</Todo> · NIU : <Todo>numéro</Todo> · Téléphone : {site.phoneDisplay} · E-mail : {site.email}</p></>],
    ['Responsable de la publication', <p><Todo>Prénom, nom et fonction</Todo></p>],
    ['Hébergeur', <p>Le site est hébergé par <Todo>nom de l’hébergeur</Todo>, <Todo>adresse et téléphone</Todo>.</p>],
    ['Propriété intellectuelle', <><p>Les textes, visuels, logos et vidéos de ce site appartiennent à MOOD Digital ou à leurs auteurs. Toute reproduction demande un accord écrit.</p><p>Les projets de nos clients sont présentés avec leur autorisation.</p></>],
    ['Liens externes', <p>Ce site peut renvoyer vers d’autres sites, comme les réseaux sociaux ou WhatsApp. MOOD Digital n’est pas responsable de leur contenu.</p>],
    ['Responsabilité', <p>Nous veillons à l’exactitude des informations publiées. Les offres et délais affichés sont indicatifs : seul le devis signé engage les parties.</p>],
    ['Droit applicable', <p>Ce site est soumis au droit camerounais. En cas de désaccord, une solution amiable est recherchée avant toute action en justice.</p>],
  ]} />
}

export function Privacy() {
  return <LegalPage title="Confidentialité" sections={[
    ['Qui est responsable de vos données ?', <><p>MOOD Digital est responsable des données collectées sur ce site, conformément à la loi n° 2024/017 du 23 décembre 2024 relative à la protection des données à caractère personnel au Cameroun.</p><p>Contact : <Todo>adresse e-mail dédiée</Todo> ou WhatsApp {site.phoneDisplay}.</p></>],
    ['Quelles données collectons-nous ?', <><p>Celles que vous nous donnez dans les formulaires : nom, téléphone, e-mail, ville, entreprise et description du projet.</p><p>Avec votre accord, des données de navigation : pages vues, type d’appareil, provenance.</p></>],
    ['Pourquoi les utilisons-nous ?', <p>Pour répondre à vos demandes, préparer un devis, suivre un projet et améliorer le site. Nous ne vendons pas vos données.</p>],
    ['Combien de temps les gardons-nous ?', <p>Demandes sans suite : <Todo>12 mois</Todo>. Clients : pendant la relation, puis selon les durées légales.</p>],
    ['Qui y a accès ?', <p>L’équipe MOOD et ses prestataires techniques, comme l’hébergeur, dans la limite de leur mission. Certains outils peuvent traiter des données hors du Cameroun : <Todo>liste des outils et pays</Todo>.</p>],
    ['Vos droits', <><p>Vous pouvez demander l’accès, la rectification ou la suppression de vos données, et retirer votre accord à tout moment. Écrivez-nous : nous répondons sous <Todo>30 jours</Todo>.</p><p>Vous pouvez aussi vous adresser à l’autorité camerounaise chargée de la protection des données à caractère personnel.</p></>],
    ['Cookies', <p>Les cookies de mesure ne sont déposés qu’après votre accord. Vous pouvez changer d’avis à tout moment depuis le pied de page.</p>],
  ]} />
}
