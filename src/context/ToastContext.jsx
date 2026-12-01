import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import './Toast.css'

const ToastContext = createContext(null)

let toastSequence = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Map())

  const dismissToast = useCallback((id) => {
    const timer = timers.current.get(id)
    if (timer) {
      window.clearTimeout(timer)
      timers.current.delete(id)
    }
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message, options = {}) => {
      const id = ++toastSequence
      const toast = {
        id,
        message,
        tone: options.tone ?? 'success',
      }

      setToasts((current) => [...current.slice(-2), toast])

      const timer = window.setTimeout(() => {
        timers.current.delete(id)
        setToasts((current) => current.filter((item) => item.id !== id))
      }, options.duration ?? 2800)

      timers.current.set(id, timer)
      return id
    },
    [],
  )

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
      timers.current.clear()
    },
    [],
  )

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div className="toast-viewport" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast--${toast.tone}`}>
            <span className="toast__dot" aria-hidden="true" />
            <span className="toast__message">{toast.message}</span>
            <button
              type="button"
              className="toast__close"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside a ToastProvider')
  return context
}
