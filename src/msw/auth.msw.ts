import { http, HttpResponse } from 'msw'
import config from '~/constants/config'
import HttpStatusCode from '~/constants/HttpStatusCode.enum'

export const access_token =
  'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzk2NGFlYTcyYjRhZGQ5YWQzMzdhMCIsImVtYWlsIjoidHJhbnRhaUBnbWFpbC5jb20iLCJyb2xlcyI6WyJVc2VyIl0sImNyZWF0ZWRfYXQiOiIyMDI1LTEyLTA0VDExOjI5OjE0Ljc3NloiLCJpYXQiOjE3NjQ4NDc3NTQsImV4cCI6MTE3NjQ4NDc3NTR9.pIsmOyl8Z-hO90nghT0MzVNSoZ0BoB1HiZspURPDngQ'
export const refresh_token =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzk2NGFlYTcyYjRhZGQ5YWQzMzdhMCIsImVtYWlsIjoidHJhbnRhaUBnbWFpbC5jb20iLCJyb2xlcyI6WyJVc2VyIl0sImNyZWF0ZWRfYXQiOiIyMDI1LTExLTI5VDEyOjU5OjI0LjUwMloiLCJpYXQiOjE3NjQ0MjExNjQsImV4cCI6MTc3MzA2MTE2NH0.UZKeUb70JbMgI1oQdsvQmHSl3IFWOxtkcJ8CzYsETns'
export const access_token_1s =
  'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzk2NGFlYTcyYjRhZGQ5YWQzMzdhMCIsImVtYWlsIjoidHJhbnRhaUBnbWFpbC5jb20iLCJyb2xlcyI6WyJVc2VyIl0sImNyZWF0ZWRfYXQiOiIyMDI1LTEyLTAyVDEzOjMxOjUxLjYxNloiLCJpYXQiOjE3NjQ2ODIzMTEsImV4cCI6MTc2NDY4MjMxMn0.1uVxQaB8LMr1YIeidNXlY-xQBQLvA4YJezg-qJYlx1M'

const loginResponse = {
  message: 'Đăng nhập thành công',
  data: {
    access_token:
      'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzk2NGFlYTcyYjRhZGQ5YWQzMzdhMCIsImVtYWlsIjoidHJhbnRhaUBnbWFpbC5jb20iLCJyb2xlcyI6WyJVc2VyIl0sImNyZWF0ZWRfYXQiOiIyMDI1LTEyLTAyVDExOjMzOjExLjU2MFoiLCJpYXQiOjE3NjQ2NzUxOTEsImV4cCI6MTAwMDAwMDAwMTc2NDY3NTIwMH0.IXnZIel6pHcX1rwi4yC0N0_lqYO4NmDACqzn10aJMOs',
    expires: 1000000000000000000,
    refresh_token:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzk2NGFlYTcyYjRhZGQ5YWQzMzdhMCIsImVtYWlsIjoidHJhbnRhaUBnbWFpbC5jb20iLCJyb2xlcyI6WyJVc2VyIl0sImNyZWF0ZWRfYXQiOiIyMDI1LTEyLTAyVDExOjMzOjExLjU2MFoiLCJpYXQiOjE3NjQ2NzUxOTEsImV4cCI6MTc3MzMxNTE5MX0.0XjckKCvrKvJrC8de0mmPDS5z80HJypseF-e_q7U3X0',
    expires_refresh_token: 8640000,
    user: {
      _id: '68c964aea72b4add9ad337a0',
      roles: ['User'],
      email: 'trantai@gmail.com',
      createdAt: '2025-09-16T13:22:54.173Z',
      updatedAt: '2025-11-20T14:25:47.574Z',
      __v: 0,
      address: 'Việt Nam',
      date_of_birth: '1992-01-15T17:00:00.000Z',
      name: 'Trần Tài 1',
      phone: '0387820792',
      avatar: 'https://api-ecom.duthanhduoc.com/images/80cd3c20-d80f-42c1-a193-893f630058c9.jpg'
    }
  }
}

const refreshTokenRes = {
  message: 'Refresh Token thành công',
  data: {
    access_token:
      'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzk2NGFlYTcyYjRhZGQ5YWQzMzdhMCIsImVtYWlsIjoidHJhbnRhaUBnbWFpbC5jb20iLCJyb2xlcyI6WyJVc2VyIl0sImNyZWF0ZWRfYXQiOiIyMDI1LTEyLTAyVDEzOjAxOjQxLjQ3N1oiLCJpYXQiOjE3NjQ2ODA1MDEsImV4cCI6MTc2NTI4NTMwMX0.GSs8BIk6bAAloQnkynUWSAkMzCfh_I2I6gOah6qruu0'
  }
}

const loginRequest = http.post(`${config.baseUrl}login`, async () => {
  return HttpResponse.json(loginResponse, { status: HttpStatusCode.Ok })
})

const refreshToken = http.post(`${config.baseUrl}refresh-access-token`, async () => {
  return HttpResponse.json(refreshTokenRes, { status: HttpStatusCode.Ok })
})

const authRequests = [loginRequest, refreshToken]
export default authRequests
