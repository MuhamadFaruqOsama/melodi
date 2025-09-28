import type { Context } from 'hono'
import type { StatusCode } from 'hono/utils/http-status'
import httpStatus from 'http-status'

interface ResponseProps<T = unknown> {
  c: Context
  data?: T | null
  message?: string
  status?: StatusCode
  other?: Record<string, unknown>
}

export function response<T = unknown>({ c, data = null, message, status = httpStatus.OK, other = {} }: ResponseProps<T>): Response {
  const httpMessage = httpStatus[`${status}_NAME` as keyof typeof httpStatus] as string | undefined

  c.status(status)

  return c.json({
    data,
    message: message ?? httpMessage ?? httpStatus['200_NAME'],
    ...other,
  })
}
