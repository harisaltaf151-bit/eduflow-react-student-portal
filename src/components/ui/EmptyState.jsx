// The broken line echoes the progress track used across the app.
export function EmptyState({ title, children, action }) {
  return (
    <div className="empty-state">
      <svg viewBox="0 0 200 40" aria-hidden="true">
        <path d="M14 20H76M124 20H186" />
        <circle cx="14" cy="20" r="7" className="is-filled" />
        <circle cx="76" cy="20" r="7" />
        <circle cx="124" cy="20" r="7" />
        <circle cx="186" cy="20" r="7" />
        <path d="M86 20H114" className="is-dashed" />
      </svg>
      <h2>{title}</h2>
      <p>{children}</p>
      {action}
    </div>
  )
}
