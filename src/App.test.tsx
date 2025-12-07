import { screen, waitFor } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { renderWithRouter } from './utils/testUtils'
import path from './constants/path'

/**
 * waitFor sẽ run callback 1 vài lần
 * cho đến khi hết timeout hoặc expect pass
 * số lần run phụ thuộc vào timeout và interval
 * mặc định: timeout = 1000ms và interval = 50ms
 */

describe('App', () => {
  test('App render và chuyển trang', async () => {
    const { user } = renderWithRouter()
    await waitFor(() => {
      expect(document.title).toBe('Trang chủ | Shopee Clone')
    })

    await user.click(screen.getByText('Đăng nhập'))
    await waitFor(() => {
      expect(screen.getByText('Bạn chưa có tài khoản?')).toBeInTheDocument()
      expect(document.title).toBe('Đăng nhập | Shopee Clone')
    })

    // screen.debug(document.body.parentElement as HTMLElement, 9999999)
  })

  test('landing on a bad page', async () => {
    const badRoute = '/some/bad/route'
    renderWithRouter({ route: badRoute })
    await waitFor(() => {
      expect(screen.getByText('404')).toBeInTheDocument()
    })
  })

  test('Render trang register', async () => {
    renderWithRouter({ route: path.register })
    await waitFor(() => {
      expect(screen.getByText(/Bạn đã có tài khoản?/i)).toBeInTheDocument()
    })
  })
})
