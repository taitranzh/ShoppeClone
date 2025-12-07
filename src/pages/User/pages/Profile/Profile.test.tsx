import { waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import path from '~/constants/path'
import { access_token } from '~/msw/auth.msw'
import { saveAccessTokenToLS } from '~/utils/auth'
import { renderWithRouter } from '~/utils/testUtils'

describe('Login test', () => {
  it('Test trang profile', async () => {
    saveAccessTokenToLS(access_token)
    const { container } = renderWithRouter({ route: path.profile })
    await waitFor(() => {
      expect((container.querySelector('form input[placeholder="Tên"]') as HTMLInputElement).value).toBe('Trần Tài 1')
    })
  })
})
