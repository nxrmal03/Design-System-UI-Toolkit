import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card'
import { Button } from '../Button/Button'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: 'Card title',
    description: 'Support text describing the surface.',
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  args: {
    title: "Action Card",
    description: "This is to remind an action that's it"
  },

  render: (args) => (
    <Card {...args}>
      <Button variant="secondary">Action</Button>
    </Card>
  )
}

