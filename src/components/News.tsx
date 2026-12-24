import { useIntersection } from '../hooks/useIntersection'
import { Link } from '@tanstack/react-router'
import { ARTICLES } from '../data/actualites'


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
          {ARTICLES.map((a, i) => (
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
              <p className="news-desc">{a.slug ? a.resume : a.desc}</p>
              {a.slug && (
                <Link className="news-doc-link" to="/actualites/$slug" params={{ slug: a.slug }}>
                  Lire l'article &rarr;
                </Link>
              )}
              {!a.slug && a.pdf && (
                <a
                  className="news-doc-link"
                  href={a.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consulter le document (PDF) &rarr;
                </a>
              )}
              {!a.slug && a.link && (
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
