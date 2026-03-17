import AboutMe from '../components/AboutMe'
import './HomePage.css'

export default function HomePage() {
  return (
    <main className="home-shell container py-4">
      {/* This page is rendered by the "/" route in App.jsx. */}
      <section className="home-hero">
        <p className="home-kicker">Welcome</p>
        <h1 className="home-title">Personal Dev Space</h1>
        <p className="home-subtitle">
          Home points to this About section, while Projects and Learned Concepts
          are available from the navbar.
        </p>
      </section>

      <AboutMe />
    </main>
  )
}