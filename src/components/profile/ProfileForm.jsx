import { useState } from 'react'
import { validateProfile } from '../../utils/validation'
import { Button } from '../ui/Button'
import { Field } from '../ui/Field'

const semesterOptions = [
  { value: '', label: 'Select a semester' },
  ...Array.from({ length: 8 }, (_, index) => ({ value: String(index + 1), label: `Semester ${index + 1}` })),
]

export function ProfileForm({ profile, onSave, onCancel }) {
  const [form, setForm] = useState(profile)
  const [errors, setErrors] = useState({})

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }))
    // Clear a message as soon as the student starts fixing that field.
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateProfile(form)
    setErrors(nextErrors)

    const [firstInvalid] = Object.keys(nextErrors)
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus()
      return
    }
    const trimmed = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value.trim()]))
    onSave(trimmed)
  }

  const getFieldProps = (name) => ({ name, value: form[name], error: errors[name], onChange: handleChange })

  return (
    <form className="form-grid" onSubmit={handleSubmit} noValidate>
      <Field label="Full name" autoComplete="name" {...getFieldProps('fullName')} />
      <Field label="Preferred name" hint="Used in your dashboard greeting." {...getFieldProps('preferredName')} />
      <Field label="Registration number" {...getFieldProps('registrationNumber')} />
      <Field label="Email (optional)" type="email" autoComplete="email" {...getFieldProps('email')} />
      <div className="form-grid__wide">
        <Field label="University" {...getFieldProps('university')} />
      </div>
      <Field label="Department (optional)" placeholder="For example, Computer Science" {...getFieldProps('department')} />
      <Field label="Semester (optional)" options={semesterOptions} {...getFieldProps('semester')} />
      <div className="form-grid__wide form-actions">
        <Button type="submit">Save changes</Button>
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
