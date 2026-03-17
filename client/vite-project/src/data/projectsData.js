// Exported project list.
// This file is imported by ProjectsPage.jsx to render cards.
export const projects = [
  {
    slug: 'dad-jokes',
    title: 'Dad Jokes',
    description:
      'A playful React screen that fetches and displays a fresh joke with loading, error, and refresh states.',
    stack: ['React', 'Fetch API', 'CSS'],
    route: '/projects/dad-jokes',
    badge: 'Live Route',
  },
  {
    slug: 'about-profile',
    title: 'About Profile Page',
    description:
      'A modern profile-style layout with sections for summary, skills, experience, education, and language.',
    stack: ['React', 'Component CSS'],
    route: '/',
    badge: 'Integrated',
  },
  {
    slug: 'concept-library',
    title: 'Concept Library',
    description:
      'Structured language and library notes with concept detail pages for quick revision.',
    stack: ['React Router', 'Dynamic Routes'],
    route: '/concepts',
    badge: 'New',
  },
]
