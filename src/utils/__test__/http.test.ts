/* eslint-disable @typescript-eslint/no-explicit-any */
import { beforeEach, describe, expect, it } from 'vitest'
import { Http } from '../http'
import HttpStatusCode from '~/constants/HttpStatusCode.enum'
import { saveAccessTokenToLS, saveRefreshTokenToLS } from '../auth'

// Không nên đụng đến thư mục apis
// Vì chúng ta test riêng file http thì chỉ "nên" dùng http thôi
// vì lỡ như thư mục apis có thay đổi gì đó
// thì cũng không ảnh hưởng gì đến file test này
// Nên có 1 cái account test
// và 1 server test

describe('Axios http test', () => {
  let http = new Http().instance
  beforeEach(() => {
    localStorage.clear()
    http = new Http().instance
  })

  const access_token =
    'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzk2NGFlYTcyYjRhZGQ5YWQzMzdhMCIsImVtYWlsIjoidHJhbnRhaUBnbWFpbC5jb20iLCJyb2xlcyI6WyJVc2VyIl0sImNyZWF0ZWRfYXQiOiIyMDI1LTExLTI5VDEzOjQ1OjQ5Ljk5OVoiLCJpYXQiOjE3NjQ0MjM5NTAsImV4cCI6MTc2NDQyMzk1MX0.tQT79lwyL7ZI54doALzMiinmiRjrXbtTLAcdQNnGS6A'
  const refresh_token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzk2NGFlYTcyYjRhZGQ5YWQzMzdhMCIsImVtYWlsIjoidHJhbnRhaUBnbWFpbC5jb20iLCJyb2xlcyI6WyJVc2VyIl0sImNyZWF0ZWRfYXQiOiIyMDI1LTExLTI5VDEzOjQ1OjQ5Ljk5OVoiLCJpYXQiOjE3NjQ0MjM5NTAsImV4cCI6MTc3MzA2Mzk1MH0.xNsLTpYmyzlfjy3JrGqD7EEA-2Zfa2lKTq06pYFw3wA'

  it('Gọi Api không cần Auth', async () => {
    const res = await http.get('products')
    // console.log(res)
    expect(res.status).toBe(HttpStatusCode.Ok)
  })

  it('Auth api thành công', async () => {
    await http.post('login', {
      email: 'trantai@gmail.com',
      password: '123123'
    })
    const res = await http.get('me')
    // console.log(res)
    expect(res.status).toBe(HttpStatusCode.Ok)
  })

  it('Auth api thất bại', async () => {
    try {
      await http.get('me')
    } catch (error: any) {
      expect(error.response.status).toBe(HttpStatusCode.Unauthorized)
    }
  })

  it('refresh_token', async () => {
    saveAccessTokenToLS(access_token)
    saveRefreshTokenToLS(refresh_token)
    const httpNew = new Http().instance
    const res = await httpNew.get('me')
    expect(res.status).toBe(HttpStatusCode.Ok)
  })
})
