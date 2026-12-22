import { useState } from 'react'
import { Search } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useLearning } from '../../context/learning-context'
import { useProfile } from '../../context/profile-context'
import { getEnrolledCourses } from '../../utils/progress'
import { Avatar } from '../profile/Avatar'
import { Logo } from '../ui/Logo'
import { navigation } from './navigation'

function QuickSearch() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!query.trim()) return
    navigate(`/courses?q=${encodeURIComponent(query.trim())}`)
    setQuery('')
  }

  return (
    <form className="search-field search-field--compact sidebar__search" role="search" onSubmit={handleSubmit}>
      <Search size={16} aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={({ target }) => setQuery(target.value)}
        placeholder="Find a course"
        aria-label="Find a course"
      />
    </form>
  )
}

export function Sidebar() {
  const { enrollments, savedIds } = useLearning()
  const { profile } = useProfile()
  const enrolledCourses = getEnrolledCourses(enrollments)

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar__brand" aria-label="EduFlow dashboard">
        <Logo />
      </Link>
      <QuickSearch />
      <nav className="sidebar__nav" aria-label="Main">
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className="nav-link" title={label}>
            <Icon size={18} aria-hidden="true" />
            <span className="nav-link__label">{label}</span>
            {to === '/saved' && savedIds.length > 0 && <span className="nav-link__count">{savedIds.length}</span>}
          </NavLink>
        ))}
      </nav>
      {enrolledCourses.length > 0 && (
        <nav className="sidebar__courses" aria-labelledby="sidebar-courses">
          <h2 id="sidebar-courses">Your courses</h2>
          {enrolledCourses.map(({ course, progress }) => (
            <NavLink key={course.id} to={`/courses/${course.id}`} className="course-link">
              <span className="course-link__title">{course.title}</span>
              <span className="course-link__percent">{progress.percent}%</span>
            </NavLink>
          ))}
        </nav>
      )}
      <Link to="/profile" className="sidebar__student">
        <Avatar name={profile.fullName} />
        <span>
          <b>{profile.fullName}</b>
          <small>{profile.registrationNumber}</small>
        </span>
      </Link>
    </aside>
  )
}
