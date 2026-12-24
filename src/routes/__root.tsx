import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { PageIntrouvable } from '../components/PageIntrouvable'
import { PageErreur } from '../components/PageErreur'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'GALACTUS Digital — Formation Cisco & Juniper en Martinique, Guadeloupe, Guyane et Réunion' },
      {
        name: 'description',
        content: 'Organisme certifié Qualiopi. Formations et certifications IT officielles Cisco (CCNA, CCNP) et Juniper (JNCIA-Junos) en Martinique, Guadeloupe, Guyane, Saint-Martin et La Réunion. 100 % de réussite à l\'examen final des cours Cisco Networking Academy. E-learning tutoré, FOAD et présentiel. NDA : 11 75 59933 75.',
      },
      { property: 'og:type',        content: 'website' },
      { property: 'og:url',         content: 'https://galactusdigital.com/' },
      { property: 'og:title',       content: 'GALACTUS Digital — Formation certifiante IT des territoires ultramarins' },
      {
        property: 'og:description',
        content: 'Organisme de formation certifié Qualiopi. Certifications Cisco Networking Academy et Juniper Networks. 100 % de réussite à l\'examen final des cours Cisco Networking Academy. 6 territoires ultramarins.',
      },
      { property: 'og:image',       content: 'https://galactusdigital.com/og-image.png' },
      { property: 'og:image:width',  content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type',   content: 'image/png' },
      { property: 'og:image:alt',    content: 'GALACTUS Digital — Formation certifiante IT des territoires ultramarins. Partenaire Cisco et Juniper Networks.' },
      { property: 'og:locale',      content: 'fr_FR' },
      { property: 'og:site_name',   content: 'GALACTUS Digital' },
      { name: 'twitter:card',        content: 'summary_large_image' },
      { name: 'twitter:title',       content: 'GALACTUS Digital — Formation certifiante IT des territoires ultramarins' },
      {
        name: 'twitter:description',
        content: 'Formations IT officielles aux Caraïbes et Océan Indien. Certifié Qualiopi. Cisco Networking Academy, Juniper Networks.',
      },
      { name: 'twitter:image',       content: 'https://galactusdigital.com/og-image-twitter.png' },
      { name: 'twitter:image:alt',   content: 'GALACTUS Digital — Formation certifiante IT des territoires ultramarins.' },
      { name: 'robots',              content: 'index, follow' },
      { name: 'theme-color',         content: '#1D1D1B' },
      { name: 'author',              content: 'GALACTUS Digital' },
      { name: 'geo.region',          content: 'GP' },
      { name: 'geo.placename',       content: 'Guadeloupe, Martinique, Caraïbes, Océan Indien, France' },
      {
        name: 'keywords',
        content: 'formation IT territoires ultramarins, certification Cisco CCNA, Juniper Junos, JNCIA, Guadeloupe, Martinique, Guyane, Réunion, Qualiopi, organisme de formation certifié, NDA 11 75 59933 75',
      },
    ],
    links: [
      { rel: 'icon', type: 'image/png', href: '/galactus-icon.png' },
      // Polices auto-hébergées (paquets @fontsource importés dans styles.css) :
      // aucune requête vers fonts.googleapis.com ni fonts.gstatic.com, donc
      // aucune transmission d'adresse IP à Google au chargement des pages.
    ],
  }),
  shellComponent: RootDocument,
  // Page affichée pour toute adresse inconnue. Posée le 17/11/2026 : le site
  // n'en avait aucune, et une adresse morte renvoyait une erreur brute, sans
  // en-tête ni navigation. Dix-huit fiches ont été retirées en novembre et
  // Google les a encore en mémoire : les visiteurs qui arrivent par un vieux
  // résultat de recherche doivent trouver une porte, pas un mur.
  notFoundComponent: PageIntrouvable,
  // Page affichée si une route échoue à se construire. Posée le 19/11/2026 :
  // Google référençait la page d'accueil sous le titre « Something went wrong!
  // Show Error », le message par défaut du routeur. Le site allait bien au
  // moment du constat, mais un incident d'une minute avait suffi à salir la
  // fiche de résultat. La page de remplacement porte la marque, donne une
  // issue, et se déclare noindex pour qu'un moteur de passage pendant un
  // incident n'enregistre plus jamais ce titre-là.
  errorComponent: ({ error }: { error: Error }) => <PageErreur error={error} />,
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'GALACTUS Digital',
  url: 'https://galactusdigital.com',
  logo: 'https://galactusdigital.com/galactus-icon.png',
  description: "Organisme de formation certifié Qualiopi spécialisé dans les certifications IT des territoires ultramarins.",
  telephone: '+33781074746',
  email: 'president@galactusdigital.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '66 avenue des Champs-Élysées',
    postalCode: '75008',
    addressLocality: 'Paris',
    addressCountry: 'FR',
  },
  identifier: [
    { '@type': 'PropertyValue', name: 'NDA',   value: '11755993375' },
    { '@type': 'PropertyValue', name: 'SIRET', value: '88043041800017' },
  ],
  areaServed: ['Guadeloupe', 'Martinique', 'Guyane', 'Saint-Martin', 'Saint-Barthélemy', 'Réunion', 'France Hexagonale'],
  knowsAbout: ['Cisco CCNA', 'Cisco CCNP', 'Cisco Networking Academy', 'Cybersécurité', 'Python', 'Linux', 'IoT', 'Réseaux informatiques', 'Automatisation réseau', 'Juniper Junos', 'JNCIA-Junos'],
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'Certification Qualiopi',
    credentialCategory: 'Actions de formation',
    recognizedBy: { '@type': 'Organization', name: 'Certifopac — certificat Qualiopi n° 951711-1, accréditation Cofrac n° 5-0620' },
  },
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/*
          Lien d'évitement — critère 12.7 du RGAA. Invisible tant qu'il n'a pas
          le focus, il apparaît au premier Tab et permet à une personne qui
          navigue au clavier ou au lecteur d'écran de sauter le menu, répété à
          l'identique sur les 59 pages. Posé le 13/11/2026.
          La cible #contenu est posée par Header, sur l'élément <main>.
        */}
        <a href="#contenu" className="lien-evitement">Aller au contenu principal</a>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
