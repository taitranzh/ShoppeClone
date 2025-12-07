import { http, HttpResponse } from 'msw'
import config from '~/constants/config'
import HttpStatusCode from '~/constants/HttpStatusCode.enum'
import { access_token_1s } from './auth.msw'

const meRes = {
  message: 'Lấy người dùng thành công',
  data: {
    _id: '68c964aea72b4add9ad337a0',
    roles: ['User'],
    email: 'trantai@gmail.com',
    createdAt: '2025-09-16T13:22:54.173Z',
    updatedAt: '2025-11-20T14:25:47.574Z',
    address: 'Việt Nam',
    date_of_birth: '1992-01-15T17:00:00.000Z',
    name: 'Trần Tài 1',
    phone: '0387820792',
    avatar: 'https://api-ecom.duthanhduoc.com/images/80cd3c20-d80f-42c1-a193-893f630058c9.jpg'
  }
}

const meErrorRes = {
  message: 'Lỗi',
  data: {
    message: 'Token hết hạn',
    name: 'EXPIRED_TOKEN'
  }
}

const meRequest = http.get(`${config.baseUrl}me`, async ({ request }) => {
  const accessToken = request.headers.get('Authorization')

  if (!accessToken || accessToken === `Bearer ${access_token_1s}`) {
    return HttpResponse.json(meErrorRes, {
      status: HttpStatusCode.Unauthorized
    })
  }

  return HttpResponse.json(meRes, {
    status: HttpStatusCode.Ok
  })
})

// export let shouldReturnExpiredToken = false

// export const setTokenExpired = (expired: boolean) => {
//   shouldReturnExpiredToken = expired
// }

// const meRequestWithControl = http.get(`${config.baseUrl}me`, async () => {
//   if (shouldReturnExpiredToken) {
//     return HttpResponse.json(meErrorRes, {
//       status: HttpStatusCode.Unauthorized
//     })
//   }

//   return HttpResponse.json(meRes, {
//     status: HttpStatusCode.Ok
//   })
// })

const userRequests = [meRequest]
export default userRequests
