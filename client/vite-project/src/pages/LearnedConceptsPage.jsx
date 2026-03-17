import { useState } from 'react'
import { Link } from 'react-router-dom'
import { conceptGroups } from '../data/conceptsData'
import './LearnedConceptsPage.css'

export default function LearnedConceptsPage() {
  // Dropdown state for language sections.
  const [openGroup, setOpenGroup] = useState('react')

  const handleToggle = (slug) => {
    setOpenGroup((prev) => (prev === slug ? '' : slug))
  }

  return (
    <main className="concepts-shell container py-4">
      <header className="concepts-header">
        <p className="concepts-kicker">Knowledge Board</p>
        <h1>Learned Concepts</h1>
        <p>
          Open a language and click a concept to view the full detail page. For
          example, React {'->'} useEffect now contains your full project-based explanation.
        </p>
      </header>

      <section className="concept-groups" aria-label="Language concept list">
        {conceptGroups.map((group) => {
          const isOpen = openGroup === group.slug

          return (
            <article key={group.slug} className="concept-group-card">
              <button
                type="button"
                className="concept-group-trigger"
                onClick={() => handleToggle(group.slug)}
                aria-expanded={isOpen}
                aria-controls={`concept-group-${group.slug}`}
              >
                <span>{group.language}</span>
                <span className={`concept-chevron${isOpen ? ' open' : ''}`} aria-hidden="true">
                  ▾
                </span>
              </button>

              <div
                id={`concept-group-${group.slug}`}
                className={`concept-list-wrap${isOpen ? ' open' : ''}`}
              >
                <ul className="concept-list">
                  {group.concepts.map((concept) => (
                    <li key={concept.slug}>
                      <Link to={`/concepts/${group.slug}/${concept.slug}`} className="concept-link">
                        <span className="concept-link-title">{concept.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </section>
    </main>
  )
}
