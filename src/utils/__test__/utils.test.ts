/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it } from 'vitest'
import { isAxiosError, isAxiosExpiredTokenError, isAxiosUnprocessableEntityError } from '../utils'
import { AxiosError } from 'axios'
import HttpStatusCode from '~/constants/HttpStatusCode.enum'

// describe dùng để mô tả tập hợp các ngữ cảnh
// hoặc 1 đơn vị cần test: Ví dụ function, component
describe('isAxiosError', () => {
  // it dùng để ghi chú trường hợp cần test
  it('isAxiosError trả về boolean', () => {
    // expect dùng để mong đợi giá trị trả về
    expect(isAxiosError(new Error())).toBe(false)
    expect(isAxiosError(new AxiosError())).toBe(true)
  })
})

describe('isAxiosExpiredTokenError', () => {
  describe('isAxiosExpiredTokenError', () => {
    it('trả về true với lỗi AxiosExpiredToken', () => {
      const error = new AxiosError('Unauthorized', undefined, undefined, undefined, {
        status: HttpStatusCode.Unauthorized, // Thêm dòng này - QUAN TRỌNG!
        data: {
          data: {
            name: 'EXPIRED_TOKEN'
          }
        }
      } as any)
      expect(isAxiosExpiredTokenError(error)).toBe(true)
    })

    // Nên thêm test case này để đảm bảo logic hoàn chỉnh
    it('trả về false khi không phải Unauthorized error', () => {
      const error = new AxiosError('Bad Request', undefined, undefined, undefined, {
        status: HttpStatusCode.BadRequest, // Không phải 401
        data: {
          data: {
            name: 'EXPIRED_TOKEN'
          }
        }
      } as any)
      expect(isAxiosExpiredTokenError(error)).toBe(false)
    })
  })
})

describe('isAxiosUnprocessableEntityError', () => {
  it('isAxiosUnprocessableEntityError trả về boolean', () => {
    expect(isAxiosUnprocessableEntityError(new Error())).toBe(false)
    expect(
      isAxiosUnprocessableEntityError(
        new AxiosError(undefined, undefined, undefined, undefined, {
          status: HttpStatusCode.InternalServerError
        } as any)
      )
    ).toBe(false)
    expect(
      isAxiosUnprocessableEntityError(
        new AxiosError(undefined, undefined, undefined, undefined, {
          status: HttpStatusCode.UnprocessableEntity
        } as any)
      )
    ).toBe(true)
  })
})
