import { fireEvent, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import path from '~/constants/path'
import { renderWithRouter } from '~/utils/testUtils'

describe('Login test', () => {
  let submitButton: Element
  let emailInput: HTMLInputElement
  let passwordInput: HTMLInputElement

  beforeEach(async () => {
    renderWithRouter({ route: path.login })
    await waitFor(() => {
      expect(screen.queryByPlaceholderText('Email')).toBeInTheDocument()
    })
    submitButton = document.querySelector('form button[type="submit"]') as Element
    emailInput = screen.getByPlaceholderText('Email') as HTMLInputElement
    passwordInput = screen.getByPlaceholderText('Password') as HTMLInputElement
  })
  it('Test lỗi không nhập gì', async () => {
    fireEvent.submit(submitButton)
    await waitFor(() => {
      expect(screen.queryByText('Email là bắt buộc')).toBeTruthy()
      expect(screen.queryByText('Mật khẩu là bắt buộc')).toBeTruthy()
    })
  })

  it('Test lỗi nhập sai đinh dạng', async () => {
    fireEvent.change(emailInput, {
      target: {
        value: 'test@'
      }
    })

    fireEvent.change(passwordInput, {
      target: {
        value: '123'
      }
    })

    fireEvent.submit(submitButton)
    await waitFor(() => {
      expect(screen.queryByText('Email không đúng định dạng')).toBeTruthy()
      expect(screen.queryByText('Độ dài từ 6 - 160 ký tự')).toBeTruthy()
    })
  })

  it('Test không hiển thị lỗi khi nhập đúng', async () => {
    fireEvent.change(emailInput, {
      target: {
        value: 'test@gmail.com'
      }
    })

    fireEvent.change(passwordInput, {
      target: {
        value: '123123'
      }
    })

    await waitFor(() => {
      expect(screen.queryByText('Email không đúng định dạng')).toBeFalsy()
      expect(screen.queryByText('Độ dài từ 6 - 160 ký tự')).toBeFalsy()
    })

    fireEvent.submit(submitButton)
    await waitFor(() => {
      expect(document.title).toBe('Trang chủ | Shopee Clone')
    })
  })
})
