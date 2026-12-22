import { Link } from 'react-router-dom'

// Renders a link when "to" is given and a button otherwise.
export function Button({ to, variant = 'primary', size, className = '', type = 'button', ...props }) {
  const classes = ['button', `button--${variant}`, size && `button--${size}`, className].filter(Boolean).join(' ')
  return to ? <Link to={to} className={classes} {...props} /> : <button type={type} className={classes} {...props} />
}
