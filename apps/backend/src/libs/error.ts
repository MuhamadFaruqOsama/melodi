import type { StatusCode } from 'hono/utils/http-status'
import status from 'http-status'

export class ApiError<T = unknown> extends Error {
  statusCode: StatusCode
  isOperational: boolean
  data: T | null

  constructor(statusCode: StatusCode, message?: string, data: T | null = null, isOperational = true) {
    const msg = message ?? status[`${statusCode}_NAME` as keyof typeof status]?.toString() ?? 'Api Error'
    super(msg)
    this.statusCode = statusCode
    this.isOperational = isOperational
    this.data = data
  }
}
