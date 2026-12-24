import { useIntersection } from '../hooks/useIntersection'

const reasons: { num: string; title: string; desc: string; lien?: { label: string; href: string } }[] = [
  {
    num: '01',
    title: 'Expertise certifiée par les éditeurs',
    desc: "Nos formations respectent les exigences des éditeurs : programmes officiels, plateformes officielles, examens officiels. Le formateur qui anime est lui-même certifié au plus haut niveau par l'éditeur du domaine.",
  },
  {
    num: '02',
    title: 'Une couverture ultramarine',
    desc: "Nous intervenons sur six territoires ultramarins — Martinique, Guadeloupe, Guyane, Saint-Martin, Saint-Barthélemy, La Réunion — et en France hexagonale, en présentiel comme à distance.",
  },
  {
    num: '03',
    title: 'Réussite aux examens de cours',
    desc: "Notre ingénierie pédagogique est conçue pour maximiser la réussite. Sur la période 2023-2025, 100 % des candidats présentés à l'examen final des cours Cisco Networking Academy l'ont réussi — modalités de calcul et pièces justificatives publiées sur la page ",
    lien: { label: 'Démarche qualité', href: '/demarche-qualite' },
  },
  {
    num: '04',
    title: 'Accompagnement de bout en bout',
    // La phrase enchaînait les trois modalités et le référent sans qu'on voie le
    // lien entre les deux. Elle dit maintenant l'essentiel : l'accompagnement est
    // le même quelle que soit la modalité, et deux référents sont nommés — dont
    // le référent handicap, que le visiteur cherchait ici. Réécrite le 29/10/2026.
    desc: "Du positionnement écrit à la présentation de l'examen, nous accompagnons chaque apprenant et chaque entreprise à chaque étape. Quelle que soit la modalité — présentiel, FOAD ou e-learning tutoré — deux référents sont désignés et joignables : un référent pédagogique pour le parcours, un référent handicap pour les aménagements.",
  },
]

const territories = [
  'Guadeloupe', 'Martinique', 'Guyane', 'Saint-Martin',
  'Saint-Barthélemy', 'Réunion', 'France Hexagonale',
]

export function WhyUs() {
  const { ref, isVisible } = useIntersection()
  return (
    // ✓ Fond blanc → cohérence avec section Certifications
    <section id="pourquoi" className="whyus-section" ref={ref}>
      <div className="section-inner">
        <div className="whyus-grid">

          {/* Gauche : raisons */}
          <div>
            <span className={`section-label reveal${isVisible ? ' visible' : ''}`}>
              Pourquoi Nous Choisir
            </span>
            <div className={`g-rule${isVisible ? ' g-rule-anim visible' : ' g-rule-anim'}`} />
            <h2 className={`section-h2 reveal${isVisible ? ' visible' : ''} delay-1`}>
              Un partenaire de confiance<br />pour vos projets de formation
            </h2>
            <div className="whyus-items">
              {reasons.map((r, i) => (
                <div
                  key={r.num}
                  className={`whyus-item reveal${isVisible ? ' visible' : ''} delay-${i + 2}`}
                >
                  {/* ✓ Numéros taille réduite */}
                  <div className="whyus-num">{r.num}</div>
                  <div>
                    <p className="whyus-item-title">{r.title}</p>
                    <p className="whyus-item-desc">
                      {r.desc}
                      {r.lien && (
                        <a href={r.lien.href} style={{ color: 'var(--g-red)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                          {r.lien.label}
                        </a>
                      )}
                      {r.lien && '.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Droite : citation + territoires */}
          <div className={`whyus-visual reveal-scale${isVisible ? ' visible' : ''} delay-3`}>
            <div className="whyus-visual-pattern" />
            <blockquote className="whyus-quote">
              Nous ne formons pas pour former.
              Nous formons pour certifier, et certifier pour transformer.
            </blockquote>
            <p className="whyus-map-label">Présence dans les territoires ultramarins et en France hexagonale.</p>
            {/* ✓ Tags avec bordure rouge visible */}
            <div className="territories">
              {territories.map(t => (
                <span key={t} className="territory-tag">{t}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
