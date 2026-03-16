import type { Meta, StoryObj } from '@storybook/react'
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

