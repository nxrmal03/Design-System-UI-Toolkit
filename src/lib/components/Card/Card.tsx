import type { ReactNode } from 'react'
import styles from './Card.module.css'

export type CardProps = {
  title: string
  description?: string
  children: ReactNode
}

export function Card({ title, description, children }: CardProps) {
  return (
    <section className={styles.root} aria-label={title}>
      <header className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {description ? <p className={styles.desc}>{description}</p> : null}
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  )
}

