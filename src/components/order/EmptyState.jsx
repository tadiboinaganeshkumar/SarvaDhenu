import { Package } from 'lucide-react'
import './EmptyState.css'

function EmptyState({ icon: Icon = Package, title, message, actionLabel, onAction, secondaryLabel, onSecondary, children }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon" aria-hidden="true">
        <Icon size={30} strokeWidth={1.5} />
      </span>
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {children}
      {(actionLabel || secondaryLabel) && (
        <div className="empty-state__actions">
          {actionLabel && (
            <button type="button" className="empty-state__primary" onClick={onAction}>
              {actionLabel}
            </button>
          )}
          {secondaryLabel && (
            <button type="button" className="empty-state__secondary" onClick={onSecondary}>
              {secondaryLabel}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default EmptyState
