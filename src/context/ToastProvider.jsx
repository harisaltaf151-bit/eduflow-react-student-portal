import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { ToastContext } from './toast-context'

const VISIBLE_MS = 6000

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [toast])

  // An optional undo function adds an Undo button to the message.
  const showToast = (message, undo) => setToast({ message, undo })

  const handleUndo = () => {
    toast.undo()
    setToast(null)
  }

  return (
    <ToastContext value={showToast}>
      {children}
      <div className="toast-region" role="status">
        {toast && (
          <div className="toast">
            <span>{toast.message}</span>
            {toast.undo && (
              <button type="button" className="toast__undo" onClick={handleUndo}>
                Undo
              </button>
            )}
            <button type="button" className="toast__close" onClick={() => setToast(null)} aria-label="Dismiss">
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </ToastContext>
  )
}
