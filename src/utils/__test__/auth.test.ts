import { beforeEach, describe, expect, it } from 'vitest'
import {
  clearLS,
  getAccessTokenFromLS,
  getProfileFromLS,
  getRefreshTokenFromLS,
  saveAccessTokenToLS,
  saveRefreshTokenToLS,
  setProfileToLS
} from '../auth'
import { access_token, refresh_token } from '~/msw/auth.msw'
type Role = 'Admin' | 'User'

const profile = {
  _id: '68c964aea72b4add9ad337a0',
  roles: ['User'] as Role[],
  email: 'trantai@gmail.com',
  createdAt: '2025-09-16T13:22:54.173Z',
  updatedAt: '2025-11-20T14:25:47.574Z',
  address: 'Việt Nam',
  date_of_birth: '1992-01-15T17:00:00.000Z',
  name: 'Trần Tài 1',
  phone: '0387820792',
  avatar: 'https://api-ecom.duthanhduoc.com/images/80cd3c20-d80f-42c1-a193-893f630058c9.jpg'
}

beforeEach(() => {
  localStorage.clear()
})

describe('access_token', () => {
  it('access_token được set vào localStorage', () => {
    saveAccessTokenToLS(access_token)
    expect(getAccessTokenFromLS()).toBe(access_token)
  })
})

describe('refresh_token', () => {
  it('refresh_token được set vào localStorage', () => {
    saveRefreshTokenToLS(refresh_token)
    expect(getRefreshTokenFromLS()).toEqual(refresh_token)
  })
})

describe('clearLS', () => {
  it('Xóa hết access_token, refresh_token, profile', () => {
    saveAccessTokenToLS(refresh_token)
    saveRefreshTokenToLS(access_token)
    setProfileToLS(profile)
    clearLS()
    expect(getAccessTokenFromLS()).toBe('')
    expect(getRefreshTokenFromLS()).toBe('')
    expect(getProfileFromLS()).toBe(null)
  })
})
