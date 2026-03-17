import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function RouteTitleManager() {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname

    if (path === '/') {
      document.title = 'Kunal · Home'
      return
    }

    if (path.startsWith('/projects/dad-jokes')) {
      document.title = 'Kunal · Projects · Dad Jokes'
      return
    }

    if (path.startsWith('/projects')) {
      document.title = 'Kunal · Projects'
      return
    }

    if (path.startsWith('/concepts/react/parent-rerender-lab')) {
      document.title = 'Kunal · Parent Re-render Lab'
      return
    }

    if (path.startsWith('/concepts/')) {
      document.title = 'Kunal · Concept'
      return
    }

    if (path.startsWith('/concepts')) {
      document.title = 'Kunal · Learned Concepts'
      return
    }

    document.title = 'Kunal'
  }, [location.pathname])

  // This component has no UI. It only syncs browser tab title with route.
  return null
}
