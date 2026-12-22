import { useId } from 'react'

// Label, control and message in one place. Renders a select when options are
// passed, otherwise an input.
export function Field({ label, hint, error, options, ...controlProps }) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error || hint
  const sharedProps = {
    id,
    'aria-invalid': Boolean(error),
    'aria-describedby': message ? messageId : undefined,
    ...controlProps,
  }

  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...sharedProps}>
          {options.map(({ value, label: optionLabel }) => (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          ))}
        </select>
      ) : (
        <input {...sharedProps} />
      )}
      {message && (
        <p id={messageId} className="field__message">
          {message}
        </p>
      )}
    </div>
  )
}
