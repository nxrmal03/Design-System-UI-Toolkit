import { useId } from 'react'
import { cx } from '../../utils/cx'
import styles from './TextField.module.css'

export type TextFieldProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'id' | 'aria-describedby'
> & {
  label: string
  hint?: string
  error?: string
}

export function TextField({ label, hint, error, className, ...props }: TextFieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <label className={cx(styles.root, className)}>
      <span className={styles.label}>{label}</span>
      <input
        id={id}
        className={cx(styles.input, error && styles.input_error)}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        {...props}
      />
      {hint ? (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      ) : null}
    </label>
  )
}

