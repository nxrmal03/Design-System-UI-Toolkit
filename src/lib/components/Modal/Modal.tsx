import type { ReactNode } from 'react'
import { useId, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { cx } from '../../utils/cx'
import styles from './Modal.module.css'

export type ModalProps = {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
  className?: string
}

export function Modal({ open, ...props }: ModalProps) {
  return open ? createPortal(<ModalDialog {...props} />, document.body) : null
}

// A separate component so that it unmounts on close: its cleanup then runs while the
// <dialog> is still in the page, which lets the browser return focus to the trigger.
function ModalDialog({ title, children, onClose, className }: Omit<ModalProps, 'open'>) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const previousOverflow = document.body.style.overflow
    // showModal() traps focus, makes the page behind inert and handles Escape.
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={styles.root}
      aria-labelledby={titleId}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return
        e.preventDefault()
        onClose()
      }}
      onClose={() => {
        // Browsers may close a dialog without a cancelable "cancel" event.
        if (ref.current && !ref.current.open) onClose()
      }}
      onMouseDown={(e) => {
        if (e.target !== e.currentTarget) return
        // Keeps the click from moving focus after it has returned to the trigger.
        e.preventDefault()
        onClose()
      }}
    >
      <div className={cx(styles.dialog, className)}>
        <header className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button className={styles.close} type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className={styles.body}>{children}</div>
      </div>
    </dialog>
  )
}
