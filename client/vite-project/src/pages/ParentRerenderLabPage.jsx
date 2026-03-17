import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './ParentRerenderLabPage.css'

function DemoChildCard({ onMount, onCleanup, isPaused }) {
  const [millisecondsAlive, setMillisecondsAlive] = useState(0)

  useEffect(() => {
    if (isPaused) {
      return undefined
    }

    onMount()

    const id = setInterval(() => {
      setMillisecondsAlive((prev) => prev + 100)
    }, 100)

    return () => {
      clearInterval(id)
      onCleanup()
    }
  }, [isPaused, onCleanup, onMount])

  return (
    <article className="prl-card" aria-live="polite">
      <h3>Demo Child Card</h3>
      <p>This card is the "child component" in this story.</p>
      <p><strong>Event listener watching x for:</strong> {millisecondsAlive}ms</p>
      <p>
        Think of this like an active listener/subscription timer. It resets when remount happens,
        because old listener is cleaned up and a fresh listener starts.
      </p>
      {isPaused && <p><strong>Status:</strong> Listener timer paused.</p>}
    </article>
  )
}

export default function ParentRerenderLabPage() {
  const [frameRefreshes, setFrameRefreshes] = useState(0)
  const [lastAction, setLastAction] = useState('Not triggered yet')
  const [lastAt, setLastAt] = useState('-')
  const navTabs = ['Home', 'Projects', 'Concepts']
  const [activeNavIndex, setActiveNavIndex] = useState(0)

  const [cardKeySeed, setCardKeySeed] = useState(0)
  const [cardMounts, setCardMounts] = useState(0)
  const [cardCleanups, setCardCleanups] = useState(0)
  const [isCountPaused, setIsCountPaused] = useState(false)
  const [countPauseReason, setCountPauseReason] = useState('')
  const [pausedMounts, setPausedMounts] = useState(0)
  const [pausedCleanups, setPausedCleanups] = useState(0)

  const [framePulse, setFramePulse] = useState(false)
  const [remountPulse, setRemountPulse] = useState(false)
  const countPausedRef = useRef(false)

  useEffect(() => {
    countPausedRef.current = isCountPaused
  }, [isCountPaused])

  const markAction = (label) => {
    setLastAction(label)
    setLastAt(new Date().toLocaleTimeString())
  }

  const simulateParentRefreshOnly = () => {
    setFrameRefreshes((prev) => prev + 1)
    markAction('Parent UI refresh only')

    setFramePulse(true)
    setTimeout(() => setFramePulse(false), 420)
  }

  const simulateFrameUpdate = () => {
    setFrameRefreshes((prev) => prev + 1)
    markAction('Page frame updated (nav-style refresh)')
    setActiveNavIndex((prev) => (prev + 1) % navTabs.length)

    setFramePulse(true)
    setTimeout(() => setFramePulse(false), 420)
  }

  const simulateChildRemount = () => {
    if (isCountPaused) {
      markAction('Remount blocked: resume mount/cleanup counting first')
      return
    }

    setFrameRefreshes((prev) => prev + 1)
    setCardKeySeed((prev) => prev + 1)
    markAction('Child remount (old removed, new created)')

    setRemountPulse(true)
    setTimeout(() => setRemountPulse(false), 520)
  }

  const handleChildMount = useCallback(() => {
    setCardMounts((prev) => (countPausedRef.current ? prev : prev + 1))
  }, [])

  const handleChildCleanup = useCallback(() => {
    setCardCleanups((prev) => (countPausedRef.current ? prev : prev + 1))
  }, [])

  const toggleCountPause = () => {
    if (!isCountPaused) {
      // Make pause immediate and freeze currently visible values.
      countPausedRef.current = true
      setPausedMounts(cardMounts)
      setPausedCleanups(cardCleanups)
      setIsCountPaused(true)
      setCountPauseReason('Counter paused by user. Useful when numbers look noisy during frequent refresh testing.')
      markAction('Paused mount/cleanup counters')
      return
    }

    countPausedRef.current = false
    setIsCountPaused(false)
    setCountPauseReason('')
    markAction('Resumed mount/cleanup counters')
  }

  const visibleMounts = isCountPaused ? pausedMounts : cardMounts
  const visibleCleanups = isCountPaused ? pausedCleanups : cardCleanups

  return (
    <main className="prl-shell container py-4">
      <section className="prl-page-card">
        <p className="prl-kicker">React Learning Lab</p>
        <h1>Parent Refresh vs Child Remount</h1>
        <p className="prl-subtitle">
          Think like a website nav click: sometimes page frame updates, but child card is recreated only when key changes.
        </p>

        <div className="prl-impact-note">
          <p>
            <strong>Why we use useEffect here:</strong> In real apps, we use <code>useEffect</code> when a component needs to
            talk to the outside world, like calling an API on a mostly static page.
          </p>
          <p>
            Example: you open a card and fetch data once. Later, if a dynamic value changes (like a key/search/query),
            that card can refresh or remount and effect can run again.
          </p>
          <p>
            The buttons below are small simulations of this behavior so you can see what changes parent UI only,
            and what actually recreates the child component.
          </p>
        </div>

        <section className={`prl-frame ${framePulse ? 'pulse' : ''} ${remountPulse ? 'remounting' : ''}`}>
          <nav className="prl-nav" aria-label="Simulated navigation">
            {navTabs.map((tab, index) => (
              <span
                key={tab}
                className={`prl-nav-item${index === activeNavIndex ? ' active' : ''}`}
              >
                {tab}
              </span>
            ))}
          </nav>

          <h2>Page Frame (Parent Component)</h2>
          <p>
            This box is the parent frame, like layout/header when navigating.
          </p>

          <div className="prl-stats">
            <p><strong>Parent UI refresh count:</strong> {frameRefreshes}</p>
            <p><strong>Simulated active nav tab:</strong> {navTabs[activeNavIndex]}</p>
            <p><strong>Last action:</strong> {lastAction}</p>
            <p><strong>Last action time:</strong> {lastAt}</p>
            <p><strong>Child mounts:</strong> {visibleMounts} | <strong>Child cleanups:</strong> {visibleCleanups}</p>
          </div>

          <div className="prl-actions">
            <button
              type="button"
              onClick={simulateParentRefreshOnly}
              title="Simulates parent/frame refresh only. Child card stays same, so no remount."
            >
              1. Parent UI refreshes (child stays)
            </button>
            <button
              type="button"
              onClick={simulateFrameUpdate}
              title="Simulates nav-like frame update. Active nav tab changes, but child card is still not remounted."
            >
              2. Page frame updated (nav style)
            </button>
            <button
              type="button"
              onClick={simulateChildRemount}
              disabled={isCountPaused}
              title="Simulates remount: old child removed, new child created. useEffect mount/cleanup lifecycle runs again."
            >
              3. Remount child (old removed, new created)
            </button>
            <button
              type="button"
              onClick={toggleCountPause}
              title="Pause or resume mount/cleanup and listener timer counters to inspect behavior clearly."
            >
              {isCountPaused ? 'Resume Mount/Cleanup Counting' : 'Pause Mount/Cleanup Counting'}
            </button>
          </div>

          <div className="prl-legend">
            <p><strong>Quick button meaning (simple):</strong></p>
            <ul>
              <li><strong>Button 1:</strong> looks like a refresh, but child card stays same instance.</li>
              <li><strong>Button 2:</strong> nav/frame UI changes (active tab changes), child still stays same.</li>
              <li><strong>Button 3:</strong> true remount, old child removed and new child starts from zero.</li>
              <li><strong>Pause button:</strong> freezes counters/timer so you can observe state clearly.</li>
            </ul>
          </div>

          <div className={`prl-impact-note${isCountPaused ? ' paused' : ''}`}>
            <p>
              <strong>Why this button exists:</strong> counting mount/cleanup can look too fast during heavy clicking,
              so you can freeze the numbers to inspect behavior clearly.
            </p>
            {isCountPaused ? (
              <p><strong>Current reason:</strong> {countPauseReason}</p>
            ) : (
              <p><strong>Current reason:</strong> Counting is active to show live mount/cleanup changes.</p>
            )}
            <p>
              <strong>What it affects:</strong> mount/cleanup counting and the remount button.
              While paused, remount is intentionally blocked so cleanup/mount numbers stay stable.
            </p>
          </div>

          <div className="prl-legend">
            <p><strong>How to read:</strong></p>
            <ul>
              <li>Buttons 1 and 2 refresh parent frame only. Child timer should keep increasing.</li>
              <li>Button 3 changes child key, so old card unmounts and new card mounts.</li>
              <li>On remount, child timer resets to 0 and mount/cleanup counts increase.</li>
            </ul>
          </div>

          <div className="prl-child-wrap" key={`wrap-${cardKeySeed}`}>
            <DemoChildCard
              key={`child-${cardKeySeed}`}
              onMount={handleChildMount}
              onCleanup={handleChildCleanup}
              isPaused={isCountPaused}
            />
          </div>
        </section>

        <Link className="prl-back-link" to="/concepts/react/useeffect">
          Back to useEffect Lesson
        </Link>
      </section>
    </main>
  )
}
