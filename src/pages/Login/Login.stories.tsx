import type { Meta, StoryObj } from '@storybook/react-vite'
import Login from './Login'
import path from '~/constants/path'
import { reactRouterParameters } from 'storybook-addon-remix-react-router'
import RegisterLayout from '~/layout/RegisterLayout'

const meta: Meta<typeof Login> = {
  title: 'Pages/Login',
  component: Login
}

export default meta

type Story = StoryObj<typeof Login>
export const Primary: Story = {
  decorators: [
    (Story) => (
      <RegisterLayout>
        <Story />
      </RegisterLayout>
    )
  ],
  parameters: {
    reactRouter: reactRouterParameters({
      routing: { path: path.login }
    })
  }
}
