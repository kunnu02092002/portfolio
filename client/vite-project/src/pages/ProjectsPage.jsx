import { Link } from 'react-router-dom'
// projects is exported from src/data/projectsData.js and consumed here.
import { projects } from '../data/projectsData'
import './ProjectsPage.css'

export default function ProjectsPage() {
  return (
    <main className="projects-shell container py-4">
      <header className="projects-header">
        <p className="projects-kicker">Work Showcase</p>
        <h1>Projects</h1>
        <p>
          A quick list of things you have already built. Click a card to open
          the project route inside this app.
        </p>
      </header>

      <section className="projects-grid" aria-label="Project list">
        {projects.map((project) => (
          <article key={project.slug} className="project-card">
            <div className="project-card-top">
              <span className="project-badge">{project.badge}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>

            <ul className="project-stack" aria-label={`${project.title} tech stack`}>
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <Link className="project-link" to={project.route}>
              Open Project
            </Link>
          </article>
        ))}
      </section>
    </main>
  )
}
