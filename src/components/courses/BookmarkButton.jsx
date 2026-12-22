import { Bookmark } from 'lucide-react'
import { useLearning } from '../../context/learning-context'
import { useToast } from '../../context/toast-context'

export function BookmarkButton({ course, showLabel = false }) {
  const { isSaved, toggleSaved } = useLearning()
  const showToast = useToast()
  const saved = isSaved(course.id)

  const handleClick = () => {
    toggleSaved(course.id)
    showToast(
      saved ? `Removed ${course.title} from saved courses` : `Saved ${course.title}`,
      () => toggleSaved(course.id),
    )
  }

  return (
    <button
      type="button"
      className={showLabel ? 'button button--secondary' : 'icon-button'}
      aria-pressed={saved}
      aria-label={showLabel ? undefined : `${saved ? 'Remove from saved' : 'Save'}: ${course.title}`}
      onClick={handleClick}
    >
      <Bookmark size={18} aria-hidden="true" className={saved ? 'is-filled' : undefined} />
      {showLabel && (saved ? 'Saved' : 'Save course')}
    </button>
  )
}
