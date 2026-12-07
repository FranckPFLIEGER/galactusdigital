import { useIntersection } from '../hooks/useIntersection'
import { RESULTATS_ANNUELS, RESULTATS_TOTAL_FORMES, RESULTATS_PERIODE } from '../data/resultats'

// Source unique : toute correction d'effectif se fait dans data/resultats.ts.
const years = RESULTATS_ANNUELS.map(r => ({ year: r.annee, presentes: r.formes }))

export function Results() {
  const { ref, isVisible } = useIntersection()
  return (
    <section className="results-section" id="resultats" ref={ref}>
      <div className="section-inner">

        <span className={`section-label reveal${isVisible ? ' visible' : ''}`}
          style={{ color: 'rgba(255,255,255,0.6)' }}>
          Nos résultats
        </span>
        <div className={`g-rule${isVisible ? ' g-rule-anim visible' : ' g-rule-anim'}`} />
        <h2 className={`section-h2-light reveal${isVisible ? ' visible' : ''} delay-1`}>
          Nos résultats,<br />publiés avec leurs modalités de calcul
        </h2>

        <div className={`results-notice reveal${isVisible ? ' visible' : ''} delay-2`}>
          <p>
            {/* 02/12/2026 : la phrase annonçait « un examen de certification officielle
                éditeur », c'est-à-dire l'épreuve surveillée Pearson VUE. Or les chiffres
                publiés portent sur les examens finaux Cisco Networking Academy, passés sur
                la plateforme et sanctionnés par le certificat et le badge Credly. Deux
                populations différentes : publier l'une sous le nom de l'autre rend le
                chiffre injustifiable sur pièces (indicateur 2). Aligné sur la formulation
                du support de présentation. */}
            <strong>100&nbsp;% de réussite aux certificats Cisco Networking Academy,
            délivrés par Cisco.</strong> Tous nos candidats présentés à l'examen final de
            cours l'ont obtenu, année après année — zéro échec. L'examen de certification
            éditeur, passé chez Pearson VUE, reste une démarche distincte et facultative.
          </p>
        </div>

        <div className="results-grid">
          {years.map((y, i) => (
            <div
              key={y.year}
              className={`result-card reveal${isVisible ? ' visible' : ''} delay-${i + 3}`}
            >
              <div className="result-year">{y.year}</div>
              <div className="result-main">
                <span className="result-big" style={{ color: '#E41F26' }}>100&nbsp;%</span>
                <span className="result-unit">de réussite<br />à l'examen final Cisco Networking Academy</span>
              </div>
              <div style={{ width: '40px', height: '2px', background: '#E41F26', margin: '1rem auto' }} />
              <div className="result-details">
                <div className="result-detail-item result-detail-highlight">
                  <span className="result-detail-label" style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700 }}>
                    Candidats formés
                  </span>
                  <span className="result-detail-num" style={{ color: '#E41F26', fontSize: '1.6rem' }}>{y.presentes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`results-total reveal${isVisible ? ' visible' : ''} delay-5`}>
          <div className="results-total-inner">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '3.5rem', fontWeight: 700, color: '#E41F26', lineHeight: 1 }}>{RESULTATS_TOTAL_FORMES}</div>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '0.80rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: '0.4rem' }}>{`candidats formés, toutes formations (${RESULTATS_PERIODE})`}</div>
            </div>
            <div style={{ width: '1px', height: '60px', background: 'rgba(228,31,38,0.3)' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '3.5rem', fontWeight: 700, color: '#E41F26', lineHeight: 1 }}>100&nbsp;%</div>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '0.80rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: '0.4rem' }}>de réussite à l'examen final Cisco Networking Academy</div>
            </div>
            <div style={{ width: '1px', height: '60px', background: 'rgba(228,31,38,0.3)' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '3.5rem', fontWeight: 700, color: '#E41F26', lineHeight: 1 }}>0</div>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '0.80rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: '0.4rem' }}>échec à l'examen</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
