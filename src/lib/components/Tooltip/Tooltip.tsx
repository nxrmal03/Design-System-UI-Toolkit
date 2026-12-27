import type { ReactElement } from 'react'
import { cloneElement, useEffect, useId, useState } from 'react'
import { cx } from '../../utils/cx'
import styles from './Tooltip.module.css'

export type TooltipProps = {
  content: string
  children: ReactElement<{ 'aria-describedby'?: string }>
}

export function Tooltip({ content, children }: TooltipProps) {
  const id = useId()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    // The handlers sit on the wrapper so the tooltip stays open while the pointer is over it.
    <span
      className={styles.wrap}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {cloneElement(children, {
        'aria-describedby': cx(children.props['aria-describedby'], id),
      })}
      <span id={id} role="tooltip" className={open ? styles.tip : styles.tipHidden}>
        {content}
      </span>
    </span>
  )
}
