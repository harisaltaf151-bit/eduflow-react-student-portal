import { useState } from 'react'
import { useLearning } from '../../context/learning-context'
import { toDateInputValue } from '../../utils/dates'
import { validateTask } from '../../utils/validation'
import { Button } from '../ui/Button'
import { Field } from '../ui/Field'

const emptyTask = { title: '', courseId: '', due: '' }

export function TaskForm({ enrolledCourses, onClose }) {
  const [form, setForm] = useState(emptyTask)
  const [errors, setErrors] = useState({})
  const [today] = useState(() => toDateInputValue(new Date()))
  const { addTask } = useLearning()

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateTask(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    addTask(form)
    onClose()
  }

  const courseOptions = [
    { value: '', label: 'No course' },
    ...enrolledCourses.map(({ course: { id, title } }) => ({ value: id, label: title })),
  ]

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <Field label="Task" name="title" value={form.title} error={errors.title} onChange={handleChange} autoFocus />
      <div className="task-form__row">
        <Field
          label="Due date"
          name="due"
          type="date"
          min={today}
          value={form.due}
          error={errors.due}
          onChange={handleChange}
        />
        <Field label="Course" name="courseId" value={form.courseId} options={courseOptions} onChange={handleChange} />
      </div>
      <div className="form-actions">
        <Button type="submit" size="small">
          Add task
        </Button>
        <Button variant="ghost" size="small" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
