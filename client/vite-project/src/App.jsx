import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import RouteTitleManager from './components/RouteTitleManager'
import HomePage from './pages/HomePage'
import DadJokesPage from './pages/DadJokesPage'
import ProjectsPage from './pages/ProjectsPage'
import LearnedConceptsPage from './pages/LearnedConceptsPage'
import ConceptDetailPage from './pages/ConceptDetailPage'
import ParentRerenderLabPage from './pages/ParentRerenderLabPage'


import './App.css'

function App() {
  return (
    <>
      {/* Handles dynamic document.title based on current route. */}
      <RouteTitleManager />

      {/* Navbar is shared layout and is shown for every route below. */}
      <Navbar />

      {/*
        App.jsx is the route hub:
        - Each imported page component is mapped to a URL path.
        - React Router renders the matching element when that path is visited.
      */}
      <Routes>
        {/* Home tab -> About page content via HomePage component. */}
        <Route path="/" element={<HomePage />} />

        {/* Projects tab -> list of projects (includes Dad Jokes). */}
        <Route path="/projects" element={<ProjectsPage />} />

        {/* Project detail route for Dad Jokes project card. */}
        <Route path="/projects/dad-jokes" element={<DadJokesPage />} />

        {/* Learned Concepts tab and concept detail sub-route. */}
        <Route path="/concepts" element={<LearnedConceptsPage />} />
        <Route path="/concepts/:languageSlug/:conceptSlug" element={<ConceptDetailPage />} />
        <Route path="/concepts/react/parent-rerender-lab" element={<ParentRerenderLabPage />} />

        {/* Legacy aliases kept so old links still work. */}
        <Route path="/dadjokes" element={<DadJokesPage />} />
        <Route path="/dadjokesinternal" element={<DadJokesPage />} />
      </Routes>
    </>
  )
}

export default App
