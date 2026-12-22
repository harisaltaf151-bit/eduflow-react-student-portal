const getInitials = (name) => {
  const words = name.trim().split(/\s+/)
  const [first = ''] = words
  const last = words.length > 1 ? words.at(-1) : ''
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
}

export function Avatar({ name, large = false }) {
  return (
    <span className={large ? 'avatar avatar--large' : 'avatar'} aria-hidden="true">
      {getInitials(name)}
    </span>
  )
}
