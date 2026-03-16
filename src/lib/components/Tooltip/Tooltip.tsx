import type { FocusEvent, MouseEvent } from 'react'
import { cloneElement, useId, useState } from 'react'
import styles from './Tooltip.module.css'

type TooltipTriggerProps = {
  'aria-describedby'?: string
  onMouseEnter?: (e: MouseEvent) => void
  onMouseLeave?: (e: MouseEvent) => void
  onFocus?: (e: FocusEvent) => void
  onBlur?: (e: FocusEvent) => void
}

export type TooltipProps = {
  content: string
  children: React.ReactElement<TooltipTriggerProps>
}

export function Tooltip({ content, children }: TooltipProps) {
  const id = useId()
  const [open, setOpen] = useState(false)

  const trigger = cloneElement(children, {
    'aria-describedby': id,
    onMouseEnter: (e: MouseEvent) => {
      children.props.onMouseEnter?.(e)
      setOpen(true)
    },
    onMouseLeave: (e: MouseEvent) => {
      children.props.onMouseLeave?.(e)
      setOpen(false)
    },
    onFocus: (e: FocusEvent) => {
      children.props.onFocus?.(e)
      setOpen(true)
    },
    onBlur: (e: FocusEvent) => {
      children.props.onBlur?.(e)
      setOpen(false)
    },
  })

  return (
    <span className={styles.wrap}>
      {/*
        We keep this simple for a UI toolkit starter:
        - hover + focus shows tooltip
        - aria-describedby links trigger to tooltip content
      */}
      {trigger}
      <span
        id={id}
        role="tooltip"
        className={open ? styles.tip : styles.tipHidden}
      >
        {content}
      </span>
    </span>
  )
}

