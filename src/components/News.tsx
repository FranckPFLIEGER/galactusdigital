import { useIntersection } from '../hooks/useIntersection'

const articles = [
  // Intervention du 8 décembre 2026 à Tech @n Nou. Pièce de veille au titre du
  // critère 6 du RNQ V2 : indicateur 24 (veille sur les compétences, les métiers
  // et les emplois) et indicateur 25 (veille sur les innovations pédagogiques et
  // technologiques). Les deux indicateurs exigent que les enseignements de la
  // veille soient EXPLOITÉS : le support est la sortie de veille, la trace de
  // l'exploitation est portée au registre 0-04 du kit qualité. Placé en tête
  // le 24/12/2026 à la demande de Franck Pflieger, avant la fin de la période
  // transitoire du guide V10.
  {
    date: 'Décembre 2026',
    title: "Tech @n Nou 2026 : nous sommes intervenus sur la formation IT à l'ère de l'IA",
    desc: "L'Agence du numérique dans le secteur public de Guadeloupe (ADNSP) a tenu la troisième édition de Tech @n Nou le mardi 8 décembre 2026 au Casino du Gosier, sur le thème « Résilience & Souveraineté ». GALACTUS Digital y est intervenu à 14 h sur la formation IT à l'ère de l'IA, aux côtés de l'ANCT, du Centre de gestion de la fonction publique territoriale de Guadeloupe, de l'ACCYB, de Bitdefender, d'Arpège, de Canal+ Business Telecom, de Karu Data, de SGH Antilles, d'Infinity Technology et de WIMI. Notre intervention expose ce que l'IA change à la formation IT, sur la base de sources publiques datées et citées une à une : 39 % des compétences clés des salariés vont changer d'ici 2030 selon le Forum économique mondial ; en France, 54 % des salariés utilisent déjà l'IA générative au travail mais 25 % seulement s'y sont formés, selon le baromètre Cegos 2026 ; encadrée, l'IA double les progrès des apprenants, alors que sans garde-fous les notes d'examen sont 17 % plus basses qu'en son absence, d'après les essais contrôlés publiés dans Scientific Reports et dans PNAS en 2025 ; 92 % des employeurs interrogés par Pearson en 2026 exigent ou privilégient la certification. Le volet ultramarin est traité à part : 20 % des habitants des DOM sont en difficulté avec le numérique contre 15 % dans l'Hexagone, et près d'un recrutement sur deux est jugé difficile en Guadeloupe comme en Martinique. Ce que nous en retenons pour notre offre : le réseau et la sécurité représentent 90 % de l'examen CCNA 2.0 applicable au 3 février 2027, l'IA s'ajoute au programme sans s'y substituer, et la compétence continue de se prouver par une certification. Le support complet, sources et méthode comprises, est publié ci-dessous. Il a été mis à jour le 24 décembre 2026 sur un seul point : la durée du cours AI Technical Practitioner, alignée sur notre catalogue (40 heures). Affiche et programme : ADNSP Guadeloupe.",
    tag: 'Intervention',
    // Affiche et programme : visuels officiels de l'ADNSP, repris de la page de
    // l'événement (adnsp.fr/tech-an-nou-2026), crédités dans le texte. Le
    // programme est la preuve de participation : il porte le créneau de 14 h.
    image: '/actu/tech-an-nou-2026-affiche.webp',
    imageAlt: "Affiche de Tech @n Nou 2026, 3e édition, organisée par l'ADNSP Guadeloupe : mardi 8 décembre 2026, de 9 h à 18 h 30, au Casino du Gosier. Partenaires : CDG 971, ANCT, Bitdefender, ACCYB, Canal+, Arpège, GALACTUS Digital, Wimi et Infinity Technology.",
    pdf: '/docs/tech-an-nou-2026-formation-it-ia.pdf',
    link: '/actu/tech-an-nou-2026-programme.webp',
    linkLabel: 'Voir le programme officiel (ADNSP)',
  },
  // Veille du 30 octobre 2026 — parution du guide de lecture V10. Il était en tête
  // pendant la période transitoire ; passé en 2e position le 24/12/2026.
  {
    date: 'Octobre 2026',
    title: "Guide de lecture Qualiopi V10 : ce qu'il change pour nous, et ce qu'il ne change pas",
    desc: "Le guide de lecture du Référentiel National Qualité paraît dans sa version datée de novembre 2026, mise en ligne le 30 octobre : il remplace le V9 du 8 janvier 2024 et précise la conduite de l'audit ainsi que les attendus de chacun des 33 indicateurs issus du décret n° 2026-728. La réécriture est profonde : vingt-six indicateurs sur trente-deux sont reformulés, seuls les indicateurs 4, 5, 6, 22, 24 et 31 restent inchangés. L'arrêté du 28 octobre 2026 (NOR TRSD2609878A, JO du 1er novembre) complète le dispositif et fixe à huit intervenants par formation le seuil au-delà duquel la coordination doit être formalisée — nous comptons un intervenant unique et ne sommes donc pas concernés. Trois changements pèsent sur la conduite de l'audit : l'absence d'une preuve le jour de l'audit vaut désormais non-conformité, une pièce produite après coup ne rattrapant rien ; cinq non-conformités mineures valent une non-conformité majeure ; et l'audit de surveillance se tient à distance par défaut, entre le quatorzième et le vingt-deuxième mois du cycle. L'échantillon d'actions n'est en outre plus communiqué avant la réunion d'ouverture : chaque dossier de session doit pouvoir être présenté tel quel. Une période transitoire est ouverte : jusqu'au 31 décembre 2026, un organisme déjà certifié peut être audité selon les conditions applicables au 31 octobre 2026 ; à compter du 1er janvier 2027, tous les audits sont conduits au nouveau référentiel. Notre lecture, indicateur par indicateur : l'indicateur 2 impose de publier le mode de calcul des résultats, ce que nos fiches font déjà pour chaque chiffre, la méthode complète étant formalisée dans la pièce FQ-0-07 du kit qualité ; l'indicateur 19 impose de vérifier l'effectivité du suivi des modules à distance, établie chez nous par le relevé de progression, l'historique des sessions de tutorat et le compte rendu écrit de chaque point d'étape (article 13 bis des CGV) ; l'indicateur 32 ajoute une analyse des risques qualité, tenue sous forme de cartographie datée et revue annuellement ; l'indicateur 23 ajoute la vérification du dépôt effectif des comptes annuels, que nous effectuons chaque année au greffe avec déclaration de confidentialité ; l'indicateur 27 renforce la traçabilité des exigences qualité chez le sous-traitant, sans objet pour un organisme qui n'en a aucun. L'indicateur 33, nouveau, ne concerne que les actions de formation par apprentissage : nous n'avons pas d'apprentis.",
    tag: 'Qualité',
    link: '/demarche-qualite',
    linkLabel: 'Voir notre démarche qualité',
  },
  {
    date: 'Octobre 2026',
    title: "Référentiel National Qualité V2 : applicable au 1er novembre 2026, notre site est à jour",
    desc: "Le nouveau Référentiel National Qualité entre en vigueur le 1er novembre 2026 (décret n° 2026-728 du 1er août 2026, JO du 4 août) : 7 critères inchangés, 33 indicateurs. Trois exigences touchent directement l'information diffusée au public, et notre site a été repris en conséquence. Indicateur 2 : les modalités de calcul de chacun de nos indicateurs de résultats sont désormais publiées en clair, avec la pièce qui les justifie en audit — nombre de formés, taux de réussite parmi les candidats présentés, taux d'abandon, notes de satisfaction. Indicateur 3 : chaque fiche formation publie l'intitulé exact et le code de la certification visée, son statut d'enregistrement, le taux d'obtention, les possibilités de validation par blocs de compétences, les équivalences et passerelles, les suites de parcours et les débouchés. Indicateur 1 : aucune communication susceptible d'induire le public en erreur — nous écrivons explicitement quand une donnée n'est pas consolidée plutôt que de reporter un taux global, et nous ne publions aucun taux d'insertion faute de données vérifiables. L'indicateur 33, nouveau, ne vise que les CFA : GALACTUS Digital n'est pas concerné et met néanmoins en œuvre l'évaluation des enseignements (FQ-10b).",
    tag: 'Qualité',
    link: '/demarche-qualite',
    linkLabel: 'Voir notre démarche qualité',
  },
  {
    date: 'Octobre 2026',
    title: "Certification professionnelle : un dossier en instruction au Répertoire spécifique",
    desc: "GALACTUS Digital a déposé une demande d'enregistrement au Répertoire spécifique de France Compétences, en vue d'être reconnu certificateur. Le dossier n° 53224 — « Mettre en œuvre, sécuriser et superviser une infrastructure réseau » — a été déposé sur CertifPro le 30 juillet 2026 et est en cours d'instruction. Cette certification n'est pas présentée comme enregistrée : son statut réel est publié sur sa page dédiée et mis à jour à chaque étape. Elles sont par ailleurs distinctes du catalogue de formation, qui prépare des certifications d'éditeurs non éligibles au CPF. Le jury repose sur un vivier de cinq membres externes, dont trois sont tirés au sort par session, le président de l'organisme en étant statutairement exclu.",
    tag: 'Certification',
    link: '/certifications-rs',
    linkLabel: 'État du dossier',
  },
  {
    date: 'Août 2026',
    title: "CCNA v2.0 : la plus grande refonte depuis 2020 — nos parcours sont à jour",
    desc: "Cisco fait évoluer l'examen CCNA 200-301 vers le blueprint v2.0 : la v1.1 reste disponible jusqu'au 2 février 2027, la v2.0 s'impose à partir du 3 février 2027. Ce qui change vraiment : une nouvelle section dédiée à l'IA dans les opérations réseau, le retour du troubleshooting — absent depuis 2020 et qui pèse désormais près de 30 % de l'examen — une automatisation modernisée autour d'Ansible et Terraform (Puppet et Chef sont retirés), et un allègement de la théorie au profit de la pratique. Nos fiches CCNA (ITN · SRWE · ENSA) et notre parcours complet CCNA v2.0 sont déjà alignés sur le programme officiel v7.02 et ses modules complémentaires v1.1, avec chaque nouveauté identifiée.",
    tag: 'Veille',
    link: '/formations/ccna-cisco',
    linkLabel: 'Voir le parcours CCNA v2.0',
  },
  {
    date: 'Août 2026',
    title: "Décret 2026-728 : publication au Journal officiel du nouveau référentiel qualité",
    desc: "Le décret n° 2026-728 du 1er août 2026, publié au Journal officiel du 4 août 2026 (NOR TRSD2619632D), actualise le Référentiel National Qualité : 33 indicateurs, 7 critères inchangés, entrée en vigueur le 1er novembre 2026. Les critères les plus touchés sont les critères 1, 2 et 6. GALACTUS Digital avait anticipé ces exigences dès juillet 2026 — procédure violences, harcèlement et discriminations (FQ-0-12), procédure de prévention et de traitement des ruptures de parcours (FQ-0-11), évaluation des enseignements (FQ-10b) — et a figé ces documents en kit qualité V2026.3 après la parution. Les CGV ont été complétées d'un article 12 bis consacré à la transparence de l'information et aux modalités de financement.",
    tag: 'Qualité',
    link: '/demarche-qualite',
    linkLabel: 'Voir notre démarche qualité',
  },
  {
    date: 'Juin 2019',
    title: "ARCEP — L'état d'internet en France",
    desc: "Rapport d'activité de l'ARCEP (Tome 3) sur l'état d'internet en France, incluant la transition vers l'IPv6 — une veille de référence sur les enjeux d'infrastructure réseau.",
    tag: 'Veille',
    image: '/actu/arcep-internet-2019.png',
    pdf: '/docs/arcep-internet-2019.pdf',
  },
  {
    date: '2019',
    title: "Rapport IPv6 Council Martinique",
    desc: "Rapport d'activité du IPv6 Council Martinique — atelier réunissant les opérateurs télécoms de la Caraïbe française pour accélérer le déploiement de l'IPv6. GALACTUS Digital en est membre actif via l'association ASPIK.",
    tag: 'Rapport',
    image: '/actu/ipv6-council-report-2019.png',
    pdf: '/docs/ipv6-council-report-2019.pdf',
  },
  {
    date: 'Presses des Mines · 2018',
    title: "Big Data et visibilité en ligne",
    desc: "Ouvrage collectif publié en 2018 aux Presses des Mines (dir. C. Alcantara, F. Charest, S. Agostinelli), issu du colloque international tenu en 2017 à l'Université des Antilles en Martinique. Franck PFLIEGER y apporte un éclairage professionnel sur les technologies du Big Data. Un enjeu pluridisciplinaire de l'économie numérique — informatique, juridique, communication et gestion.",
    tag: 'Publication',
    image: '/actu/bigdata-visibilite.png',
    link: 'https://www.pressesdesmines.com/produit/big-data-et-visibilite-en-ligne/',
    linkLabel: "Découvrir l'ouvrage (éditeur)",
  },
    {
    date: '2017',
    title: "Métiers du numérique dans les territoires ultramarins",
    desc: "Étude de l'Observatoire Régional de l'Emploi et de la Formation sur les métiers du numérique — un contexte dans lequel GALACTUS Digital accompagne la montée en compétences.",
    tag: 'Étude',
    image: '/actu/metiers-numerique.png',
    pdf: '/docs/metiers-numerique.pdf',
  },
  {
    date: 'Juillet 2016',
    title: "Création du IPv6 Council Martinique",
    desc: "Communiqué officiel du IPv6 Forum annonçant la fondation du IPv6 Council Martinique, sous la présidence de notre fondateur, en collaboration avec l'écosystème télécom de la Caraïbe française.",
    tag: 'Communiqué',
    image: '/actu/ipv6-council-2016.png',
    pdf: '/docs/ipv6-council-2016.pdf',
  },
]

export function News() {
  const { ref, isVisible } = useIntersection()
  return (
    <section className="news-section" id="actualites" ref={ref}>
      <div className="section-inner">
        <span className={`section-label reveal${isVisible ? ' visible' : ''}`}>
          Actualités &amp; Veille IT
        </span>
        <div className={`g-rule${isVisible ? ' g-rule-anim visible' : ' g-rule-anim'}`} />
        {/*
          Titre de premier niveau : ce composant n'est rendu que par sa page
          dédiée, dont il porte le contenu principal. Avec un <h2> la page
          n'avait aucun <h1> — hiérarchie non conforme au critère 9.1 du
          RGAA. Corrigé le 13/11/2026. La classe de style est conservée :
          seule la sémantique change, pas l'apparence.
        */}
        <h1 className={`section-h2 reveal${isVisible ? ' visible' : ''} delay-1`}>
          Veille réglementaire<br />&amp; technologique
        </h1>
        <p className={`section-body reveal${isVisible ? ' visible' : ''} delay-2`}
          style={{ marginBottom: '3rem' }}>
          Deux fronts : le cadre réglementaire de la formation professionnelle, dont le Référentiel
          National Qualité entré dans sa version 2 au 1<sup>er</sup> novembre 2026, et les référentiels
          des éditeurs dont nous préparons les certifications. S'y ajoutent nos publications et nos
          travaux menés avec l'association ASPIK dans les territoires ultramarins.
        </p>
        <div className="news-grid">
          {articles.map((a, i) => (
            <div
              key={a.title}
              className={`news-card reveal${isVisible ? ' visible' : ''}`}
              style={{ animationDelay: `${0.08 * i + 0.2}s` }}
            >
              <div className="news-tag">{a.tag}</div>
              {a.image && (
                <div className="news-image">
                  <img src={a.image} alt={a.imageAlt || a.title} loading="lazy" />
                </div>
              )}
              <div className="news-date">{a.date}</div>
              <h3 className="news-title">{a.title}</h3>
              <p className="news-desc">{a.desc}</p>
              {a.pdf && (
                <a
                  className="news-doc-link"
                  href={a.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consulter le document (PDF) &rarr;
                </a>
              )}
              {a.link && (
                <a
                  className="news-doc-link"
                  href={a.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {a.linkLabel || 'En savoir plus'} &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
