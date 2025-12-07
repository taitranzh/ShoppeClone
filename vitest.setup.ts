import '@testing-library/jest-dom/vitest'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { setupServer } from 'msw/node'
import authRequests from './src/msw/auth.msw'
import productRequests from './src/msw/product.msw'
import userRequests from './src/msw/user.msw'
import purchasesRequests from './src/msw/purchase.msw'
import categoriesRequests from './src/msw/categories.msw'

const server = setupServer(
  ...authRequests,
  ...productRequests,
  ...userRequests,
  ...purchasesRequests,
  ...categoriesRequests
)

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterAll(() => server.close())
afterEach(() => server.resetHandlers())
