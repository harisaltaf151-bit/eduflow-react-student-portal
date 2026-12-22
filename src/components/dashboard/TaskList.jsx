import { Plus, Trash2 } from 'lucide-react'
import { useLearning } from '../../context/learning-context'
import { useToast } from '../../context/toast-context'
import { findCourse } from '../../utils/courses'
import { describeDueDate } from '../../utils/dates'
import { TaskForm } from './TaskForm'

const sortTasks = (tasks) => [...tasks].sort((a, b) => a.isDone - b.isDone || a.due.localeCompare(b.due))

function TaskItem({ task }) {
  const { toggleTask, removeTask, restoreTask } = useLearning()
  const showToast = useToast()
  const { id, title, courseId, due, isDone, isSample } = task
  const { label, isLate } = describeDueDate(due)

  const handleRemove = () => {
    removeTask(id)
    showToast(`Deleted “${title}”`, () => restoreTask(task))
  }

  return (
    <li className={isDone ? 'task is-done' : 'task'}>
      <label>
        <input type="checkbox" checked={isDone} onChange={() => toggleTask(id)} />
        <span>
          <b>{title}</b>
          <small>
            <span className={isLate && !isDone ? 'is-late' : undefined}>{isDone ? 'Done' : label}</span>
            {courseId && <span>{findCourse(courseId).title}</span>}
          </small>
        </span>
      </label>
      {isSample && <span className="tag">Sample</span>}
      <button type="button" className="icon-button icon-button--plain" onClick={handleRemove} aria-label={`Delete task: ${title}`}>
        <Trash2 size={16} aria-hidden="true" />
      </button>
    </li>
  )
}

export function TaskList({ enrolledCourses, isAdding, onAddingChange }) {
  const { tasks } = useLearning()

  return (
    <section className="section" id="tasks" aria-labelledby="tasks-title">
      <div className="section__header">
        <h2 id="tasks-title">Tasks</h2>
        {!isAdding && (
          <button type="button" className="text-link" onClick={() => onAddingChange(true)}>
            <Plus size={16} aria-hidden="true" />
            Add task
          </button>
        )}
      </div>
      {isAdding && <TaskForm enrolledCourses={enrolledCourses} onClose={() => onAddingChange(false)} />}
      {tasks.length === 0 ? (
        !isAdding && <p className="quiet">Nothing due. Add a task to keep track of an assignment or quiz.</p>
      ) : (
        <ul className="task-list">
          {sortTasks(tasks).map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  )
}
