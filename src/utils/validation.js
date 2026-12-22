import { toDateInputValue } from './dates'

const REGISTRATION_PATTERN = /^[A-Z]{2,4}\d{6}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Each validator returns an object of messages keyed by field name. An empty
// object means the form is valid.
export const validateProfile = ({ fullName, preferredName, registrationNumber, university, email }) => {
  const errors = {}
  if (fullName.trim().length < 3) errors.fullName = 'Enter your full name.'
  if (!preferredName.trim()) errors.preferredName = 'Enter the name you want to be greeted with.'
  if (!REGISTRATION_PATTERN.test(registrationNumber.trim())) {
    errors.registrationNumber = 'Use letters followed by six digits, for example BCS241025.'
  }
  if (!university.trim()) errors.university = 'Enter your university.'
  if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a complete email address, for example name@example.com.'
  }
  return errors
}

export const validateTask = ({ title, due }) => {
  const errors = {}
  if (title.trim().length < 3) errors.title = 'Describe the task in at least 3 characters.'
  if (!due) errors.due = 'Choose a due date.'
  else if (due < toDateInputValue(new Date())) errors.due = 'Choose today or a later date.'
  return errors
}
