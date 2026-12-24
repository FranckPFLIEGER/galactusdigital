import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { getArticle } from '../data/actualites'

// ─────────────────────────────────────────────────────────────────────────────
// /actualites/<slug> — texte complet d'un article long (créé le 24/12/2026).
// La carte de /actualites n'en affiche que le résumé. Un slug inconnu répond
// 404 (notFound), jamais une page vide en 200.
// Le « _ » du nom de fichier sort cette page de la mise en page de /actualites :
// elle a son propre en-tête, son propre <h1> et son propre pied de page.
// ─────────────────────────────────────────────────────────────────────────────

export const Route = createFileRoute('/actualites_/$slug')({
  loader: ({ params }) => {
    const article = getArticle(params.slug)
    if (!article) throw notFound()
    return article
  },
  head: ({ loaderData, params }) => {
    const url = `https://galactusdigital.com/actualites/${params.slug}`
    if (!loaderData) return { meta: [{ title: 'Actualités — GALACTUS Digital' }] }
    return {
      meta: [
        { title: `${loaderData.title} — GALACTUS Digital` },
        { name: 'description', content: loaderData.resume ?? '' },
        { property: 'og:title', content: loaderData.title },
        { property: 'og:description', content: loaderData.resume ?? '' },
        { property: 'og:url', content: url },
      ],
      links: [{ rel: 'canonical', href: url }],
    }
  },
  component: ArticlePage,
})

function ArticlePage() {
  const a = Route.useLoaderData()
  return (
    <>
      <Header />
      <main className="page-below-header" style={{ background: 'var(--g-offwhite)', paddingLeft: '2rem', paddingRight: '2rem', paddingBottom: '4rem' }}>
        <article style={{ maxWidth: '780px', margin: '2rem auto 0', background: 'var(--g-white)', border: '1px solid rgba(187,187,187,0.4)', borderTop: '3px solid var(--g-red)', padding: '2.5rem' }}>

          <Link to="/actualites" style={{ fontSize: '0.85rem', color: 'var(--g-red)', textDecoration: 'none', fontWeight: 600 }}>
            &larr; Toutes les actualités
          </Link>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', margin: '1.5rem 0 0.75rem' }}>
            <span className="news-tag" style={{ margin: 0 }}>{a.tag}</span>
            <span className="news-date" style={{ margin: 0 }}>{a.date}</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-title)', fontSize: 'clamp(1.6rem,3.5vw,2.2rem)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em', lineHeight: 1.2, color: 'var(--g-black)', margin: '0 0 1.5rem' }}>
            {a.title}
          </h1>

          {a.image && (
            <img
              src={a.image}
              alt={a.imageAlt || a.title}
              style={{ display: 'block', width: '100%', maxWidth: '520px', height: 'auto', margin: '0 auto 2rem', border: '1px solid rgba(187,187,187,0.4)' }}
            />
          )}

          <p style={{ fontSize: '1rem', lineHeight: 1.85, color: '#3a3a38', margin: '0 0 2rem' }}>
            {a.desc}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {a.pdf && (
              <a className="news-doc-link" href={a.pdf} target="_blank" rel="noopener noreferrer">
                Consulter le document (PDF) &rarr;
              </a>
            )}
            {a.link && (
              <a className="news-doc-link" href={a.link} target={a.link.startsWith('http') || a.link.includes('.') ? '_blank' : undefined} rel="noopener noreferrer">
                {a.linkLabel || 'En savoir plus'} &rarr;
              </a>
            )}
          </div>

        </article>
      </main>
      <Footer />
    </>
  )
}
