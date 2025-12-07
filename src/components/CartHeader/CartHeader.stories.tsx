import type { Meta, StoryObj } from '@storybook/react-vite'
import CartHeader from './CartHeader'

const meta: Meta<typeof CartHeader> = {
  title: 'Components/CartHeader',
  component: CartHeader
}

export default meta
type Story = StoryObj<typeof CartHeader>

export const Default: Story = {
  decorators: [(Story) => <Story />],
  render: () => <CartHeader />
}
