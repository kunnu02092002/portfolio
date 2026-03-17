// Exported concept tree.
// LearnedConceptsPage.jsx and ConceptDetailPage.jsx both import this file.
export const conceptGroups = [
  {
    language: 'React',
    slug: 'react',
    concepts: [
      {
        title: 'useEffect',
        slug: 'useeffect',
        summary: 'Runs side effects after render and handles cleanup.',
        details: [
          'useEffect is used for API calls, subscriptions, timers, and syncing with external systems.',
          'The dependency array controls when the effect runs: [] for once, [x] when x changes.',
          'Return a cleanup function to remove listeners or clear timers to prevent leaks.',
        ],
      },
      {
        title: 'useState',
        slug: 'usestate',
        summary: 'Stores local component state and triggers re-renders.',
        details: [
          'useState returns [value, setValue].',
          'Calling setValue queues a re-render with the new state.',
          'Use functional updates for derived updates: setCount((prev) => prev + 1).',
        ],
      },
      {
        title: 'Routing with React Router',
        slug: 'react-router',
        summary: 'Maps URLs to components using Routes and Route.',
        details: [
          'Routes chooses the best match for the current URL.',
          'Route maps path to element and can be nested for layout routes.',
          'NavLink and Link perform client-side navigation without full page reload.',
        ],
      },
    ],
  },
  {
    language: 'JavaScript',
    slug: 'javascript',
    concepts: [
      {
        title: 'Promises and Async/Await',
        slug: 'promises-async-await',
        summary: 'Handle asynchronous operations in a readable way.',
        details: [
          'A Promise represents pending, fulfilled, or rejected states.',
          'async/await syntax is built on Promises and makes async flows easier to read.',
          'Use try/catch with await for clear error handling.',
        ],
      },
      {
        title: 'Array Methods',
        slug: 'array-methods',
        summary: 'Transform and filter data using map, filter, and reduce.',
        details: [
          'map creates a new array by transforming each item.',
          'filter keeps items that match a condition.',
          'reduce accumulates values into one result (sum, object map, grouped data).',
        ],
      },
    ],
  },
  {
    language: 'Python',
    slug: 'python',
    concepts: [
      {
        title: 'List Comprehension',
        slug: 'list-comprehension',
        summary: 'Build lists concisely with loops and conditions.',
        details: [
          'List comprehension syntax: [expression for item in iterable if condition].',
          'It is concise and often faster than explicit loops for simple transforms.',
          'Keep expressions readable; use normal loops if logic becomes complex.',
        ],
      },
      {
        title: 'Virtual Environments',
        slug: 'virtual-environments',
        summary: 'Isolate dependencies per project to avoid conflicts.',
        details: [
          'Create with python -m venv .venv and activate before installs.',
          'Pin dependencies in requirements.txt for reproducible setups.',
          'Project isolation helps avoid version clashes across projects.',
        ],
      },
    ],
  },
]

export function findConcept(languageSlug, conceptSlug) {
  const group = conceptGroups.find((item) => item.slug === languageSlug)

  if (!group) {
    return null
  }

  const concept = group.concepts.find((item) => item.slug === conceptSlug)

  if (!concept) {
    return null
  }

  return { group, concept }
}
