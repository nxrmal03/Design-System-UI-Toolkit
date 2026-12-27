import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { TextField } from './TextField'

const meta: Meta<typeof TextField> = {
  title: 'Components/TextField',
  component: TextField,
  args: {
    label: 'Email',
    placeholder: 'name@company.com',
  },
}

export default meta
type Story = StoryObj<typeof TextField>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'We never share your email.' } }
export const WithError: Story = { args: { error: 'Please enter a valid email.' } }

export const LabelledAndDescribed: Story = {
  args: { hint: 'Work email only.', error: 'Please enter a valid email.' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(input).toHaveAccessibleDescription('Work email only. Please enter a valid email.')
    await expect(input).toBeInvalid()
    await userEvent.click(canvas.getByText('Email'))
    await expect(input).toHaveFocus()
    await userEvent.type(input, 'a@b.co')
    await expect(input).toHaveValue('a@b.co')
  },
}
