import { useState } from 'react'

// Falls back to a printed-style title when there is no cover or it fails to load.
export function BookCover({ title, coverUrl }) {
  const [hasFailed, setHasFailed] = useState(false)

  if (!coverUrl || hasFailed) {
    return (
      <div className="book__cover book__cover--missing" aria-hidden="true">
        <span>{title}</span>
      </div>
    )
  }

  return (
    <div className="book__cover">
      <img src={coverUrl} alt="" loading="lazy" onError={() => setHasFailed(true)} />
    </div>
  )
}
