import { http, HttpResponse } from 'msw'
import config from '~/constants/config'
import HttpStatusCode from '~/constants/HttpStatusCode.enum'

const categoriesRes = {
  message: 'Lấy categories thành công',
  data: [
    {
      _id: '60afacca6ef5b902180aacaf',
      name: 'Đồng hồ'
    },
    {
      _id: '60aba4e24efcc70f8892e1c6',
      name: 'Áo thun'
    },
    {
      _id: '60afafe76ef5b902180aacb5',
      name: 'Điện thoại'
    }
  ]
}

const categoriesRequest = http.get(`${config.baseUrl}categories`, async () => {
  return HttpResponse.json(categoriesRes, { status: HttpStatusCode.Ok })
})

const categoriesRequests = [categoriesRequest]
export default categoriesRequests
