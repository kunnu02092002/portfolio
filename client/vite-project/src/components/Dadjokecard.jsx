import { useEffect, useState } from 'react'
import './Dadjokecard.css'

export default function DadJokescard() {
  const [joke, setJoke] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchJoke = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://icanhazdadjoke.com/', {
        headers: {
          Accept: 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error('Failed to load joke from server.')
      }

      const data = await response.json()
      setJoke(data.joke)
    } catch (err) {
      setError(err.message || 'Unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJoke()
  }, [])

  return (
    <main className="dad-joke-shell">
      <section className="dad-joke-card">
        <div className="dad-joke-glow dad-joke-glow-left" aria-hidden="true"></div>
        <div className="dad-joke-glow dad-joke-glow-right" aria-hidden="true"></div>

        <div className="dad-joke-header">
          <p className="dad-joke-kicker">Comedy Dispatch</p>
          <h1 className="dad-joke-title">Fresh Dad Joke Delivery</h1>
          <p className="dad-joke-subtitle">
            Dry humor, clean landing, one click away from the next eye-roll.
          </p>
        </div>

        <div className="dad-joke-stage">
          {loading && (
            <div className="dad-joke-loading" role="status" aria-live="polite">
              <span className="dad-joke-spinner" aria-hidden="true"></span>
              <p className="dad-joke-loading-text">Loading a premium cringe specimen...</p>
            </div>
          )}

          {!loading && error && (
            <div className="dad-joke-error" role="alert">
              <p className="dad-joke-error-label">Joke transmission failed</p>
              <p className="dad-joke-error-text">{error}</p>
            </div>
          )}

          {!loading && !error && (
            <blockquote className="dad-joke-quote">
              <span className="dad-joke-quote-mark" aria-hidden="true">&ldquo;</span>
              <p>{joke}</p>
            </blockquote>
          )}
        </div>

        <div className="dad-joke-actions">
          <button
            type="button"
            className="dad-joke-button"
            onClick={fetchJoke}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Load Another Joke'}
          </button>
        </div>
      </section>
    </main>
  )
}