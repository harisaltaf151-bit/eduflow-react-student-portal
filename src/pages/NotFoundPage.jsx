import { useLocation } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'

export function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <div className="not-found">
      <title>Page not found | EduFlow</title>
      <p className="not-found__code">404</p>
      <EmptyState title="This line ends here" action={<Button to="/">Back to dashboard</Button>}>
        There is no page at <b>{pathname}</b>. Check the address, or start again from your dashboard.
      </EmptyState>
    </div>
  )
}
