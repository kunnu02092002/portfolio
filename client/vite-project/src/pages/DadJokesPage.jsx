import { useLocation } from 'react-router-dom'
import DadJokescard from '../components/Dadjokecard'

export default function DadJokesPage() {
  const location = useLocation()

  return (
    <div>
      <DadJokescard key={location.search || 'initial'} />
    </div>
  )
}
