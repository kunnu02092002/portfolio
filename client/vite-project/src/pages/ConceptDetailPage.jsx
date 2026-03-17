import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
// findConcept is exported from src/data/conceptsData.js and used for dynamic route lookups.
import { findConcept } from '../data/conceptsData'
import './ConceptDetailPage.css'

function DadJokeMountDemoCard({ routeSearch, onEvent, onMount, onCleanup }) {
  const [joke, setJoke] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchJoke = async (reason) => {
    setLoading(true)
    setError('')
    onEvent(`${reason}: fetchJoke started`)

    try {
      const response = await fetch('https://icanhazdadjoke.com/', {
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = await response.json()
      setJoke(data.joke)
      onEvent(`${reason}: success, joke set in state`)
    } catch (err) {
      setError(err.message || 'Unexpected error occurred.')
      onEvent(`${reason}: error, request failed`)
    } finally {
      setLoading(false)
      onEvent(`${reason}: loading finished`)
    }
  }

  useEffect(() => {
    onMount()
    onEvent(`Mount: DadJokescard created for ${routeSearch}`)
    fetchJoke('Mount effect [] on card create')

    return () => {
      onCleanup()
      onEvent(`Cleanup: DadJokescard removed for ${routeSearch}`)
    }
  }, [onCleanup, onEvent, onMount, routeSearch])

  return (
    <div className="concept-demo-child">
      <p><strong>Current simulated location.search:</strong> {routeSearch}</p>
      {loading && <p><strong>Status:</strong> Loading joke...</p>}
      {!loading && error && <p><strong>Status:</strong> Error - {error}</p>}
      {!loading && !error && <p><strong>Joke:</strong> {joke}</p>}

      <button type="button" className="concept-inline-btn" onClick={() => fetchJoke('Manual button')}>
        Load Another Joke (manual)
      </button>
    </div>
  )
}

function DependencyDemoCard({ valueX, onEvent, onEffectRun }) {
  const [runs, setRuns] = useState(0)

  useEffect(() => {
    onEffectRun()
    setRuns((prev) => prev + 1)
    onEvent(`[x] effect ran because x is now ${valueX}`)
  }, [onEffectRun, onEvent, valueX])

  return (
    <div className="concept-demo-child">
      <p><strong>x value:</strong> {valueX}</p>
      <p><strong>Effect run count for [x] demo:</strong> {runs}</p>
    </div>
  )
}

function CleanupIntervalDemoCard({ onEvent, onMount, onCleanup }) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    onMount()
    onEvent('Cleanup demo mounted: started interval timer')

    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)

    return () => {
      clearInterval(intervalId)
      onCleanup()
      onEvent('Cleanup ran: interval timer cleared')
    }
  }, [onCleanup, onEvent, onMount])

  return (
    <div className="concept-demo-child">
      <p><strong>Seconds from active timer:</strong> {seconds}</p>
      <p>
        If cleanup is missing, this timer could keep running after unmount and
        cause memory leaks or warnings.
      </p>
    </div>
  )
}

function ParentRerenderVisualizer({ count, lastSource, lastAt }) {
  return (
    <div className="parent-rerender-visual">
      <p><strong>How many times parent UI refreshed:</strong> {count}</p>
      <p><strong>Last action that caused refresh:</strong> {lastSource || 'No action yet'}</p>
      <p><strong>When it happened:</strong> {lastAt || '-'}</p>
      <p className="parent-rerender-note">
        Think of this like a navbar activity monitor: parent refreshed, child may stay same if key did not change.
      </p>
    </div>
  )
}

export default function ConceptDetailPage() {
  // These come from route "/concepts/:languageSlug/:conceptSlug" in App.jsx.
  const { languageSlug, conceptSlug } = useParams()
  const result = findConcept(languageSlug, conceptSlug)

  const [routeSearch, setRouteSearch] = useState('?refresh=initial')
  const [showMountDemoCard, setShowMountDemoCard] = useState(true)
  const [valueX, setValueX] = useState(0)
  const [xCountdown, setXCountdown] = useState(10)
  const [isAutoXTimerRunning, setIsAutoXTimerRunning] = useState(true)
  const [showCleanupDemoCard, setShowCleanupDemoCard] = useState(false)
  const [parentRenders, setParentRenders] = useState(0)
  const [lastParentRenderSource, setLastParentRenderSource] = useState('')
  const [lastParentRenderAt, setLastParentRenderAt] = useState('')
  const [mountCount, setMountCount] = useState(0)
  const [cleanupCount, setCleanupCount] = useState(0)
  const [dependencyRunCount, setDependencyRunCount] = useState(0)
  const [cleanupDemoMountCount, setCleanupDemoMountCount] = useState(0)
  const [cleanupDemoCleanupCount, setCleanupDemoCleanupCount] = useState(0)

  const [mountEvents, setMountEvents] = useState(['Ready: run Lab 1 and watch mount logs'])
  const [dependencyEvents, setDependencyEvents] = useState(['Ready: run Lab 2 and watch [x] logs'])
  const [cleanupEvents, setCleanupEvents] = useState(['Ready: run Lab 3 and watch cleanup logs'])

  const addMountEvent = useCallback((message) => {
    setMountEvents((prev) => [message, ...prev].slice(0, 8))
  }, [])

  const addDependencyEvent = useCallback((message) => {
    setDependencyEvents((prev) => [message, ...prev].slice(0, 8))
  }, [])

  const addCleanupEvent = useCallback((message) => {
    setCleanupEvents((prev) => [message, ...prev].slice(0, 8))
  }, [])

  const handleMountCount = useCallback(() => {
    setMountCount((prev) => prev + 1)
  }, [])

  const handleCleanupCount = useCallback(() => {
    setCleanupCount((prev) => prev + 1)
  }, [])

  const handleDependencyRunCount = useCallback(() => {
    setDependencyRunCount((prev) => prev + 1)
  }, [])

  const handleCleanupDemoMountCount = useCallback(() => {
    setCleanupDemoMountCount((prev) => prev + 1)
  }, [])

  const handleCleanupDemoCleanupCount = useCallback(() => {
    setCleanupDemoCleanupCount((prev) => prev + 1)
  }, [])

  const triggerParentRerender = useCallback((sourceLabel) => {
    setParentRenders((prev) => prev + 1)
    setLastParentRenderSource(sourceLabel)
    setLastParentRenderAt(new Date().toLocaleTimeString())
  }, [])

  const simulateNavReclick = useCallback(() => {
    const uniqueKey = `?refresh=${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    setRouteSearch(uniqueKey)
    addMountEvent(`Simulate Nav Reclick: key changed to ${uniqueKey}`)
  }, [addMountEvent])

  useEffect(() => {
    const isUseEffectPage = languageSlug === 'react' && conceptSlug === 'useeffect'

    if (!isUseEffectPage || !isAutoXTimerRunning) {
      return undefined
    }

    const countdownInterval = setInterval(() => {
      setXCountdown((prev) => {
        if (prev === 1) {
          setValueX((current) => current + 1)
          addDependencyEvent('Auto timer: x changed after 10 seconds')
          return 10
        }

        return prev - 1
      })
    }, 1000)

    return () => {
      clearInterval(countdownInterval)
    }
  }, [addDependencyEvent, conceptSlug, isAutoXTimerRunning, languageSlug])

  if (!result) {
    return (
      <main className="concept-detail-shell container py-4">
        <section className="concept-detail-card">
          <p className="concept-detail-kicker">Concept Missing</p>
          <h1>Concept not found</h1>
          <p>The language or concept slug does not exist in your concept data file.</p>
          <Link className="concept-back-link" to="/concepts">
            Back to Learned Concepts
          </Link>
        </section>
      </main>
    )
  }

  const { group, concept } = result
  const isReactUseEffect = languageSlug === 'react' && conceptSlug === 'useeffect'

  return (
    <main className="concept-detail-shell container py-4">
      <section className="concept-detail-card">
        <p className="concept-detail-kicker">{group.language}</p>
        <h1>{concept.title}</h1>
        <p className="concept-detail-summary">{concept.summary}</p>

        <ol className="concept-detail-points">
          {concept.details.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ol>

        {isReactUseEffect && (
          <section className="concept-deep-dive" aria-label="useEffect deep explanation">
            <h2>Beginner Mode: understand useEffect step by step</h2>

            <section className="concept-steps" aria-label="When and Why useEffect">
              <h3>Step 1: When and Why Do We Even Need useEffect?</h3>
              
              <p>
                <strong>The Problem:</strong> Your component is just JavaScript. It renders UI. But sometimes you need to do things that React can't handle automatically:
              </p>
              <ul className="concept-demo-help">
                <li>✅ <strong>Fetch data from an API</strong> (like getting a joke from the internet)</li>
                <li>✅ <strong>Start a timer</strong> (countdown, animation loop)</li>
                <li>✅ <strong>Listen to events</strong> (user scrolling, window resizing)</li>
                <li>✅ <strong>Subscribe to real-time updates</strong> (chat messages, notifications)</li>
              </ul>

              <p>
                <strong>The Challenge:</strong> When should these happen? If you put fetch code directly in your component, it runs every time the component re-renders. That's bad:
              </p>
              <ul className="concept-demo-help">
                <li>❌ You want ONE joke, not 100 jokes fetched</li>
                <li>❌ Timers create duplicates and waste memory</li>
                <li>❌ Event listeners multiply and cause bugs</li>
              </ul>

              <p>
                <strong>The Solution:</strong> <code>useEffect</code> is a special hook that says: "Run this code at the RIGHT time, and clean up BEFORE running it again."
              </p>
            </section>

            <section className="concept-steps" aria-label="Step 2: Real Example">
              <h3>Step 2: Real Example from Your Project</h3>

            <p>
              Look at your DadJokecard component. It needs to fetch ONE joke when the card first appears:
            </p>

            <pre className="concept-code">
{`// From Dadjokecard.jsx
useEffect(() => {
  fetchJoke()
}, [])`}
            </pre>

            <p>
              <strong>Translation:</strong> "When this component appears (mount), run fetchJoke ONE TIME. Don't run it again on every re-render."
            </p>

            <p>
              Without useEffect, the fetch would run on every re-render and you'd have a nightmare.
            </p>

            <p>
              In your page, when key changes, React makes a fresh card.
              Fresh card = effect runs again.
            </p>

            <pre className="concept-code">
{`// From DadJokesPage.jsx
<DadJokescard key={location.search || 'initial'} />`}
            </pre>

            <section className="concept-steps" aria-label="Key line explanation">
              <h3>What this line means</h3>
              <ol>
                <li>`location.search` is URL query part (example: `?refresh=123`).</li>
                <li>React uses `key` to identify component instance.</li>
                <li>If key changes, React removes old card and creates new card.</li>
                <li>New card means mount happens again, so `useEffect(..., [])` runs again.</li>
              </ol>
            </section>
            </section>

            <section className="concept-prereq" aria-label="Prerequisites for this topic">
              <h3>Small prerequisites</h3>
              <ul>
                <li>`useState` basics: state change updates UI.</li>
                <li>`fetch` basics: API request and response.</li>
                <li>Parent and child component basics.</li>
              </ul>
            </section>

            <section className="concept-steps" aria-label="The Mental Synchronizer model">
              <h3>🧠 The Key Mental Model: useEffect as a "Synchronizer"</h3>
              <p>
                <strong>Stop thinking: "useEffect runs after render."</strong>
              </p>
              <p>
                <strong>Start thinking: "What in the outside world needs to change because my inside state changed?"</strong>
              </p>
              <p>
                useEffect is your way to keep the outside world (API, timers, listeners, DOM) in sync with your component's state.
                Ask yourself: "What side effect (fetch, subscribe, listen) must I perform?" That's the answer useEffect solves.
              </p>
            </section>

            <section className="concept-steps" aria-label="Dependency array simple explanation">
              <h3>The Three Flavors of useEffect</h3>
              <ol>
                <li>
                  <strong>🎂 `[]` (The "Birth" Effect)</strong>: "I just appeared. Go get the data I need to exist."
                  <p>Runs once when component mounts. Use this for: initial API fetch, subscribe to service once.</p>
                </li>
                <li>
                  <strong>⚡ `[x]` (The "Reaction" Effect)</strong>: "Something I care about (x) changed. I need to update the outside world to match."
                  <p>Runs when x changes. Use this for: search filtering, refetch when user input changes, re-subscribe when dependency changes.</p>
                </li>
                <li>
                  <strong>⚠️ (No array / "The Annoying" Effect)</strong>: "I run on every single blink (render). Use this almost never."
                  <p>Runs after every render. Extremely rare. Only use if you have a very specific reason (and even then, probably don't).</p>
                </li>
              </ol>
            </section>

            <section className="concept-steps" aria-label="Action Result summary table">
              <h3>Quick Reference: If you write... React does... Use case</h3>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                marginBottom: '2rem',
                border: '1px solid #ccc'
              }}>
                <thead>
                  <tr style={{ backgroundColor: '#f5f5f5' }}>
                    <th style={{ padding: '10px', border: '1px solid #ccc', textAlign: 'left' }}>If you write...</th>
                    <th style={{ padding: '10px', border: '1px solid #ccc', textAlign: 'left' }}>React does...</th>
                    <th style={{ padding: '10px', border: '1px solid #ccc', textAlign: 'left' }}>Use case</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{'useEffect(() => {})'}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>Runs after every render</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>Rare (e.g., logging every state change)</td>
                  </tr>
                  <tr style={{ backgroundColor: '#f9f9f9' }}>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{'useEffect(() => {}, [])'}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>Runs once on mount</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>Initial API fetch, one-time setup</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{'useEffect(() => {}, [x])'}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>Runs when x changes</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>Refetch on search, re-subscribe on prop change</td>
                  </tr>
                  <tr style={{ backgroundColor: '#f9f9f9' }}>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{'return () => {}'}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>Cleanup runs before next effect or unmount</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>Stop timers, remove listeners, unsubscribe</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <div className="concept-glossary" aria-label="term glossary">
              <article>
                <h3>Mount</h3>
                <p>Component appears on screen first time.</p>
              </article>
              <article>
                <h3>Re-render</h3>
                <p>Same component updates again after state/props change.</p>
              </article>
              <article>
                <h3>Unmount</h3>
                <p>Component is removed from screen.</p>
              </article>
              <article>
                <h3>Remount</h3>
                <p>Old component removed, new one created again.</p>
              </article>
              <article>
                <h3>Dependency Array Truth</h3>
                <p>Anything used inside the effect (variables, props, functions) must be listed in the dependency array. If you lie to React, it uses stale data and causes bugs. React will warn you if you miss something!</p>
              </article>
            </div>

            <section className="concept-flow" aria-label="Lifecycle flow diagram">
              <h3>What happens in your app (simple flow)</h3>
              <div className="concept-flow-track">
                <div className="concept-flow-step">
                  <span className="concept-flow-number">1</span>
                  <p>Route opens Dad Jokes page</p>
                </div>
                <span className="concept-flow-arrow" aria-hidden="true">{'->'}</span>
                <div className="concept-flow-step">
                  <span className="concept-flow-number">2</span>
                  <p>Dadjokecard mounts</p>
                </div>
                <span className="concept-flow-arrow" aria-hidden="true">{'->'}</span>
                <div className="concept-flow-step">
                  <span className="concept-flow-number">3</span>
                  <p>useEffect with [] runs once</p>
                </div>
                <span className="concept-flow-arrow" aria-hidden="true">{'->'}</span>
                <div className="concept-flow-step">
                  <span className="concept-flow-number">4</span>
                  <p>fetchJoke() calls API</p>
                </div>
                <span className="concept-flow-arrow" aria-hidden="true">{'->'}</span>
                <div className="concept-flow-step">
                  <span className="concept-flow-number">5</span>
                  <p>setJoke(...) updates state</p>
                </div>
                <span className="concept-flow-arrow" aria-hidden="true">{'->'}</span>
                <div className="concept-flow-step">
                  <span className="concept-flow-number">6</span>
                  <p>UI re-renders and shows joke</p>
                </div>
              </div>
            </section>

            <section className="concept-steps" aria-label="Parent rerender explanation">
              <h3>Parent Re-render: what it is and how this demo is made</h3>
              <p>
                <strong>Navbar way to think:</strong> imagine you click a nav link and the layout/header updates.
                Parent UI refreshes. But child card is not recreated unless its <code>key</code> changes.
              </p>
              <p>
                So parent refresh and child remount are different events.
                Parent refresh is like "page frame updated". Remount is like "old card removed, new card created".
              </p>

              <pre className="concept-code">
{`// State inside ConceptDetailPage (parent)
const [parentRenders, setParentRenders] = useState(0)
const [lastParentRenderSource, setLastParentRenderSource] = useState('')
const [lastParentRenderAt, setLastParentRenderAt] = useState('')

const triggerParentRerender = useCallback((sourceLabel) => {
  setParentRenders((prev) => prev + 1)
  setLastParentRenderSource(sourceLabel)
  setLastParentRenderAt(new Date().toLocaleTimeString())
}, [])`}
              </pre>

              <ol>
                <li>Clicking <code>Parent Re-render</code> calls <code>triggerParentRerender('Lab X')</code>.</li>
                <li>That updates parent state, so parent UI refreshes.</li>
                <li>The tracker below updates count, source, and time.</li>
                <li>Child effects run only if dependency rules match, or if child is remounted.</li>
              </ol>

              <p>
                This is why in Lab 1, parent re-render does not run the <code>[]</code> mount effect again.
                But changing key causes remount, and then mount effect runs.
              </p>

              <p className="concept-demo-meta">
                Want a focused visual demo for this exact idea?
                <Link className="concept-back-link" to="/concepts/react/parent-rerender-lab" style={{ marginLeft: '0.6rem', marginTop: '0' }}>
                  Open Parent Re-render Simulation Page
                </Link>
              </p>

              <p className="concept-demo-meta">
                Live tracker for all labs: use any <code>Parent Re-render</code> button below and watch this box change.
              </p>
              <ParentRerenderVisualizer
                count={parentRenders}
                lastSource={lastParentRenderSource}
                lastAt={lastParentRenderAt}
              />
            </section>

            <section className="concept-demo" aria-label="Interactive Lab 1">
              <h3>Lab 1: `[]` (run once on mount)</h3>
              <p>
                Goal: see that `[]` effect runs on mount, not on normal parent re-render.
              </p>

              <ul className="concept-demo-help">
                <li><strong>Try 1:</strong> click `Parent Re-render`. Log should not show a new mount.</li>
                <li><strong>Try 2:</strong> click `Simulate Nav Reclick`. Log should show cleanup + new mount.</li>
                <li><strong>Why:</strong> key changes, so React creates a new card.</li>
                <li><strong>Manual Load Another Joke:</strong> only runs `fetchJoke()` in same card, no remount.</li>
                <li><strong>Simulate Nav Reclick:</strong> changes key, remounts card, then mount effect runs.</li>
              </ul>

              <details style={{ marginTop: '0.8rem', padding: '0.6rem', backgroundColor: '#f0f8f7', borderRadius: '8px', border: '1px solid #9dd4cd' }}>
                <summary style={{ cursor: 'pointer', fontWeight: 'bold', color: '#0d5550' }}>
                  ❓ So "Manual Load Another Joke" vs "Simulate Nav Reclick" - what's the difference?
                </summary>
                <div style={{ marginTop: '0.8rem', color: '#1b4652', lineHeight: '1.6' }}>
                  <p><strong>Excellent observation!</strong> They both fetch a joke, but very differently:</p>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '0.6rem',
                    border: '1px solid #7dc1b7'
                  }}>
                    <thead>
                      <tr style={{ backgroundColor: '#ddf0ec' }}>
                        <th style={{ padding: '8px', border: '1px solid #7dc1b7', textAlign: 'left' }}>Manual Button</th>
                        <th style={{ padding: '8px', border: '1px solid #7dc1b7', textAlign: 'left' }}>Simulate Nav Reclick</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>Calls `fetchJoke()` directly</td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>Changes key → React destroys old card → creates new card → `useEffect(..., [])` runs</td>
                      </tr>
                      <tr style={{ backgroundColor: '#f9fffe' }}>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}><strong>Same card instance</strong></td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}><strong>New card instance</strong></td>
                      </tr>
                      <tr>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>No mount/cleanup happens</td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>Old cleanup runs, new mount happens</td>
                      </tr>
                      <tr style={{ backgroundColor: '#f9fffe' }}>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>State stays (same component instance)</td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>State resets (fresh component)</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>You control when (imperative)</td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>React controls it via key (declarative)</td>
                      </tr>
                    </tbody>
                  </table>
                  <p style={{ marginTop: '0.8rem' }}><strong>Key insight:</strong> The mount effect `useEffect(..., [])` only runs on mount. Manual calls don't remount. This is why your button in the same card doesn't trigger the effect again—it's the same card instance!</p>
                </div>
              </details>

              <div className="concept-demo-actions">
                <button type="button" onClick={() => triggerParentRerender('Lab 1')}>
                  Parent Re-render
                </button>
                <button type="button" onClick={simulateNavReclick}>
                  Simulate Nav Reclick (new search key)
                </button>
                <button type="button" onClick={() => setShowMountDemoCard((prev) => !prev)}>
                  {showMountDemoCard ? 'Unmount Demo Card' : 'Mount Demo Card'}
                </button>
              </div>

              <p className="concept-demo-meta">Mount count: {mountCount} | Cleanup count: {cleanupCount}</p>
              <p className="concept-demo-meta">Parent refresh tracker is shown above this lab section.</p>

              {showMountDemoCard ? (
                <DadJokeMountDemoCard
                  key={routeSearch || 'initial'}
                  routeSearch={routeSearch}
                  onEvent={addMountEvent}
                  onMount={handleMountCount}
                  onCleanup={handleCleanupCount}
                />
              ) : (
                <p className="concept-demo-meta">Demo card is unmounted right now.</p>
              )}

              <p className="concept-demo-meta">How to read logs: newest event is on top, older events are below.</p>

              <ul className="concept-event-log" aria-live="polite">
                {mountEvents.map((event, index) => (
                  <li key={`${event}-${index}`}>{event}</li>
                ))}
              </ul>
            </section>

            <section className="concept-demo" aria-label="Interactive Lab 2">
              <h3>Lab 2: `[x]` (run when x changes)</h3>
              <p>
                Goal: see that effect runs only when `x` changes.
              </p>

              <ul className="concept-demo-help">
                <li><strong>Try 1:</strong> click `Parent Re-render`. Effect should not run.</li>
                <li><strong>Try 2:</strong> click `Change x value`. Effect should run.</li>
                <li><strong>Important:</strong> yes, this button changes <code>x</code> manually, but <code>useEffect(..., [x])</code> runs automatically because React detects that dependency changed.</li>
                <li><strong>Real example from your app:</strong> if you used `[searchText]` for API fetch, new fetch runs only when `searchText` changes.</li>
              </ul>

              <details style={{ marginTop: '0.8rem', padding: '0.6rem', backgroundColor: '#f0f8f7', borderRadius: '8px', border: '1px solid #9dd4cd' }}>
                <summary style={{ cursor: 'pointer', fontWeight: 'bold', color: '#0d5550' }}>
                  ❓ Wait... isn't clicking "Load Another Joke (manual)" the same as changing x?
                </summary>
                <div style={{ marginTop: '0.8rem', color: '#1b4652', lineHeight: '1.6' }}>
                  <p><strong>Great question!</strong> NO, they are NOT the same. Here's why:</p>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '0.6rem',
                    border: '1px solid #7dc1b7'
                  }}>
                    <thead>
                      <tr style={{ backgroundColor: '#ddf0ec' }}>
                        <th style={{ padding: '8px', border: '1px solid #7dc1b7', textAlign: 'left' }}>Manual Click</th>
                        <th style={{ padding: '8px', border: '1px solid #7dc1b7', textAlign: 'left' }}>Change Dependency (x)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>You directly call the function</td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>React automatically sees x changed and runs effect</td>
                      </tr>
                      <tr style={{ backgroundColor: '#f9fffe' }}>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}><strong>Imperative:</strong> "Do this NOW"</td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}><strong>Declarative:</strong> "When x changes, then do this"</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>You have full control each time</td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>Once declared, React handles it automatically</td>
                      </tr>
                      <tr style={{ backgroundColor: '#f9fffe' }}>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>No dependency array needed</td>
                        <td style={{ padding: '8px', border: '1px solid #7dc1b7' }}>Dependency array `[x]` tells React what to watch</td>
                      </tr>
                    </tbody>
                  </table>
                  <p style={{ marginTop: '0.8rem' }}><strong>Real-world example:</strong> In Lab 1, clicking "Load Another Joke (manual)" is you taking action. In Lab 2, changing x is like setting up a rule: "Whenever search text changes, automatically refetch results." The difference is automatic vs. manual control.</p>
                </div>
              </details>

              <div className="concept-demo-actions">
                <button type="button" onClick={() => setValueX((prev) => prev + 1)}>
                  Change x value
                </button>
                <button type="button" onClick={() => triggerParentRerender('Lab 2')}>
                  Parent Re-render
                </button>
                <button type="button" onClick={() => setIsAutoXTimerRunning((prev) => !prev)}>
                  {isAutoXTimerRunning ? 'Pause Auto Timer' : 'Resume Auto Timer'}
                </button>
                <span className="concept-timer-badge" aria-live="polite">
                  {isAutoXTimerRunning ? `Auto change x in: ${xCountdown}s` : `Auto timer paused at: ${xCountdown}s`}
                </span>
              </div>

              <DependencyDemoCard
                valueX={valueX}
                onEvent={addDependencyEvent}
                onEffectRun={handleDependencyRunCount}
              />

              <p className="concept-demo-meta">[x] effect total runs: {dependencyRunCount}</p>
              <p className="concept-demo-meta">How to read logs: newest event is on top, older events are below.</p>

              <ul className="concept-event-log" aria-live="polite">
                {dependencyEvents.map((event, index) => (
                  <li key={`${event}-${index}`}>{event}</li>
                ))}
              </ul>
            </section>

            <section className="concept-demo" aria-label="Interactive Lab 3">
              <h3>Lab 3: Cleanup function (prevent leaks)</h3>
              <p>
                <strong>🏨 Hotel Room Analogy:</strong>
              </p>
              <ul className="concept-demo-help">
                <li><strong>Effect:</strong> You check into a hotel room and unpack your luggage (start a timer, open a socket).</li>
                <li><strong>Cleanup:</strong> Before the next guest checks in (or before you leave), you must pack your bags and clean up.</li>
                <li><strong>Rule:</strong> React always runs cleanup before the next effect or before unmount. If you skip cleanup, the mess stays (memory leaks, duplicate timers).</li>
              </ul>

              <p>
                <strong>What happens without cleanup:</strong> If you don't stop a timer, it keeps running even after the component is gone. This causes:
                <ul>
                  <li>Memory leaks (timers never stop)</li>
                  <li>Duplicate work (multiple timers running)</li>
                  <li>Hard-to-debug bugs (state updates on unmounted components)</li>
                </ul>
              </p>

              <p>
                <strong>Common cleanup uses:</strong> `clearInterval`, `removeEventListener`, socket unsubscribe, abort fetch.
              </p>

              <ul className="concept-demo-help">
                <li><strong>Try:</strong> mount demo, wait 2-3 seconds (watch the timer count up), then unmount.</li>
                <li><strong>Observe:</strong> log shows cleanup ran and timer stops incrementing.</li>
                <li><strong>Real impact:</strong> without cleanup, timer would keep incrementing forever (wasting memory).</li>
              </ul>

              <div className="concept-demo-actions">
                <button type="button" onClick={() => triggerParentRerender('Lab 3')}>
                  Parent Re-render
                </button>
                <button type="button" onClick={() => setShowCleanupDemoCard((prev) => !prev)}>
                  {showCleanupDemoCard ? 'Unmount Cleanup Demo' : 'Mount Cleanup Demo'}
                </button>
              </div>

              {showCleanupDemoCard ? (
                <div>
                  <CleanupIntervalDemoCard
                    onEvent={addCleanupEvent}
                    onMount={handleCleanupDemoMountCount}
                    onCleanup={handleCleanupDemoCleanupCount}
                  />
                  <div className="concept-stale-data-warning">
                    <p><strong>⚠️ Without cleanup:</strong> The timer above would keep running even after you unmount. React can't stop it automatically—you must clean up in the return function!</p>
                  </div>
                </div>
              ) : (
                <p className="concept-demo-meta">Cleanup demo is unmounted right now. Mount it to see the timer in action.</p>
              )}

              <p className="concept-demo-meta">Cleanup demo mounts: {cleanupDemoMountCount} | cleanups: {cleanupDemoCleanupCount}</p>
              <p className="concept-demo-meta">How to read logs: newest event is on top, older events are below.</p>

              <pre className="concept-code">
{`useEffect(() => {
  const id = setInterval(() => {
    // do something repeatedly
  }, 1000)

  return () => {
    clearInterval(id)
  }
}, [])`}
              </pre>

              <ul className="concept-event-log" aria-live="polite">
                {cleanupEvents.map((event, index) => (
                  <li key={`${event}-${index}`}>{event}</li>
                ))}
              </ul>
            </section>
          </section>
        )}

        <Link className="concept-back-link" to="/concepts">
          Back to Learned Concepts
        </Link>
      </section>
    </main>
  )
}
