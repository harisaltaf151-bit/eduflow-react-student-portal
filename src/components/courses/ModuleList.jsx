import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { formatDuration } from '../../utils/courses'

function ModuleItem({ module, number, status, isEnrolled, isOpen, onToggleOpen, onToggleDone }) {
  const { id, title, minutes, topics } = module
  const isDone = status === 'done'

  return (
    <li className={`module is-${status}`}>
      <button
        type="button"
        className="module__stop"
        role="checkbox"
        aria-checked={isDone}
        aria-label={`Mark module ${number}, ${title}, as complete`}
        disabled={!isEnrolled}
        onClick={onToggleDone}
      >
        {isDone ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : number}
      </button>
      <div className="module__body">
        <button type="button" className="module__header" aria-expanded={isOpen} aria-controls={`${id}-topics`} onClick={onToggleOpen}>
          <span className="module__title">
            {title}
            {status === 'next' && isEnrolled && <span className="tag tag--accent">Up next</span>}
          </span>
          <span className="module__time">{formatDuration(minutes)}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </button>
        {isOpen && (
          <div id={`${id}-topics`} className="module__topics">
            <ul>
              {topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            {isEnrolled && (
              <button type="button" className="button button--small button--secondary" onClick={onToggleDone}>
                {isDone ? 'Mark as not done' : 'Mark as complete'}
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  )
}

export function ModuleList({ modules, progress, isEnrolled, onToggleModule }) {
  const { completedIds, nextModule } = progress
  const [openId, setOpenId] = useState(nextModule?.id)

  // Finishing a module opens the next unfinished one.
  const handleToggleDone = (module) => {
    if (!completedIds.has(module.id)) {
      setOpenId(modules.find(({ id }) => id !== module.id && !completedIds.has(id))?.id)
    }
    onToggleModule(module)
  }

  return (
    <ol className="module-list">
      {modules.map((module, index) => {
        const { id } = module
        const status = completedIds.has(id) ? 'done' : id === nextModule?.id ? 'next' : 'todo'
        return (
          <ModuleItem
            key={id}
            module={module}
            number={index + 1}
            status={status}
            isEnrolled={isEnrolled}
            isOpen={openId === id}
            onToggleOpen={() => setOpenId(openId === id ? null : id)}
            onToggleDone={() => handleToggleDone(module)}
          />
        )
      })}
    </ol>
  )
}
