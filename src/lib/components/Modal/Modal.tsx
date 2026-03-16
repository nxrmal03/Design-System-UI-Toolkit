import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { cx } from '../../utils/cx'
import styles from './Modal.module.css'

export type ModalProps = {
  open: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
  className?: string
}

export function Modal({ open, title, children, onClose, className }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className={styles.backdrop} onMouseDown={onClose} role="presentation">
      <div
        className={cx(styles.dialog, className)}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button className={styles.close} type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className={styles.body}>{children}</div>
      </div>
    </div>,
    document.body,
  )
}

