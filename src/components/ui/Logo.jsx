// An "E" drawn as three lines that each end at a stop.
export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M22 7H11a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h11M7 16h9" />
        <circle cx="24" cy="7" r="3.25" />
        <circle cx="18.5" cy="16" r="3.25" />
        <circle cx="24" cy="25" r="3.25" />
      </svg>
      <span className="logo__name">EduFlow</span>
    </span>
  )
}
