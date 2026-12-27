import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../Button/Button'
import { Modal } from './Modal'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj<typeof Modal>

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <div style={{ padding: 24 }}>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open modal
        </Button>
        <Modal open={open} title="Example modal" onClose={() => setOpen(false)}>
          Modal content goes here.
        </Modal>
      </div>
    )
  },
}

export const OpensAndCloses: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Open modal' })
    const body = within(document.body)

    await userEvent.click(trigger)
    const dialog = body.getByRole('dialog', { name: 'Example modal' })
    await expect(dialog.matches(':modal')).toBe(true)
    await expect(dialog).toContainElement(document.activeElement as HTMLElement)
    await expect(document.body.style.overflow).toBe('hidden')

    await userEvent.click(body.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    await expect(trigger).toHaveFocus()
    await expect(document.body.style.overflow).toBe('')

    await userEvent.click(trigger)
    await userEvent.pointer({ keys: '[MouseLeft]', target: body.getByRole('dialog') })
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    await expect(trigger).toHaveFocus()
  },
}

export const Open: Story = {
  args: { open: true, title: 'Example modal', children: 'Modal content goes here.', onClose: () => {} },
}
