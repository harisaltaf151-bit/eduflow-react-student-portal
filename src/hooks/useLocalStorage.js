import { useEffect, useState } from 'react'

const readStoredValue = (key, createInitialValue) => {
  try {
    const stored = window.localStorage.getItem(key)
    return stored ? { ...createInitialValue(), ...JSON.parse(stored) } : createInitialValue()
  } catch {
    // Storage can be blocked or hold damaged JSON. Start fresh in both cases.
    return createInitialValue()
  }
}

// useState that keeps an object in localStorage. Merging with the initial value
// means older saved data still works after a new field is added.
export function useLocalStorage(key, createInitialValue) {
  const [value, setValue] = useState(() => readStoredValue(key, createInitialValue))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // The app keeps working for this visit even when saving is not possible.
    }
  }, [key, value])

  return [value, setValue]
}
