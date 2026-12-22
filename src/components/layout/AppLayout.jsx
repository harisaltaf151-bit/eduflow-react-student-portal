import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { projectTeam } from '../../data/profile'
import { Logo } from '../ui/Logo'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'

const joinNames = (names) => `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`

export function AppLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Sidebar />
      <header className="mobile-header">
        <Link to="/" aria-label="EduFlow dashboard">
          <Logo />
        </Link>
      </header>
      <div className="content">
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <footer className="footer">
          <p>
            EduFlow was built by {joinNames(projectTeam)} for Web Application Development at CUST. Courses and
            instructors are sample content. Book data comes from{' '}
            <a href="https://openlibrary.org">Open Library</a>.
          </p>
        </footer>
      </div>
      <MobileNav />
    </div>
  )
}
