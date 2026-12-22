import { NavLink } from 'react-router-dom'
import { navigation } from './navigation'

export function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Main">
      {navigation.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className="mobile-nav__link">
          <Icon size={20} aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
