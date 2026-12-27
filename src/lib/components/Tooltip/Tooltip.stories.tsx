import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../Button/Button'
import { Tooltip } from './Tooltip'

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Saves your changes',
    children: <Button variant="secondary">Save</Button>,
  },
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {}

export const LongContent: Story = {
  args: { content: 'Saves your changes and shares them with everyone who can open this file.' },
}

export const ShowsAndHides: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'Save' })
    await expect(button).toHaveAccessibleDescription('Saves your changes')
    await expect(canvas.queryByRole('tooltip')).toBeNull()

    await userEvent.tab()
    await expect(button).toHaveFocus()
    await expect(canvas.getByRole('tooltip')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.queryByRole('tooltip')).toBeNull())

    await userEvent.hover(button)
    await userEvent.hover(canvas.getByRole('tooltip'))
    await expect(canvas.getByRole('tooltip')).toBeVisible()
    await userEvent.unhover(canvas.getByRole('tooltip'))
    await waitFor(() => expect(canvas.queryByRole('tooltip')).toBeNull())
  },
}
