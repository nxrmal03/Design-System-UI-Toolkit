import './dev.css'
import '../lib/styles/tokens.css'
import '../lib/styles/base.css'

import { Button } from '../lib/components/Button/Button'
import { Card } from '../lib/components/Card/Card'
import { Modal } from '../lib/components/Modal/Modal'
import { TextField } from '../lib/components/TextField/TextField'
import { Tooltip } from '../lib/components/Tooltip/Tooltip'
import { useState } from 'react'

export function App() {
  const [open, setOpen] = useState(false)
  return (
    <main className="ds-dev">
      <header className="ds-dev__header">
        <div>
          <p className="ds-dev__eyebrow">Design System UI Toolkit</p>
          <h1 className="ds-dev__title">Storybook-style components</h1>
          <p className="ds-dev__sub">
            Local dev playground. Storybook will be added for full docs.
          </p>
        </div>
      </header>

      <section className="ds-dev__grid">
        <Card title="Buttons" description="Accessible, tokenized variants.">
          <div className="ds-dev__row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
          <div className="ds-dev__row" style={{ marginTop: 12 }}>
            <Tooltip content="Opens an accessible modal">
              <Button variant="secondary" onClick={() => setOpen(true)}>
                Open modal
              </Button>
            </Tooltip>
          </div>
        </Card>

        <Card title="Text field" description="Label + hint + error.">
          <div className="ds-dev__stack">
            <TextField label="Email" placeholder="name@company.com" />
            <TextField
              label="Password"
              type="password"
              placeholder="••••••••"
              hint="Use 8+ characters"
            />
            <TextField
              label="Username"
              placeholder="nirmal"
              error="That username is not available."
            />
          </div>
        </Card>
      </section>

      <Modal open={open} title="Example modal" onClose={() => setOpen(false)}>
        This starter uses a lightweight modal implementation (Escape + backdrop click).
        Next we can add focus trapping and scroll lock if you want stricter a11y behavior.
      </Modal>
    </main>
  )
}

