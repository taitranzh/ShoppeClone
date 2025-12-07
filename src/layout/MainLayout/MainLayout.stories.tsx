import type { Meta, StoryObj } from '@storybook/react-vite'
import MainLayout from './MainLayout'
import path from '~/constants/path'
import { reactRouterParameters } from 'storybook-addon-remix-react-router'
import ProductDetail from '~/pages/ProductDetail'

const meta: Meta<typeof MainLayout> = {
  title: 'Layouts/MainLayout',
  component: MainLayout,
  argTypes: {
    children: {
      description: 'Body của layout',
      table: { type: { summary: 'React.ReactNode' } }
    }
  }
}

export default meta

type Story = StoryObj<typeof MainLayout>
export const Primary: Story = {
  args: {
    children: <ProductDetail />
  },
  parameters: {
    reactRouter: reactRouterParameters({
      routing: {
        path: path.productDetail
      },
      location: {
        pathParams: { nameId: 'Điện-thoại-OPPO-A12-3GB32GB--Hàng-chính-hãng-i-60afb2426ef5b902180aacb9' }
      }
    })
  }
}
