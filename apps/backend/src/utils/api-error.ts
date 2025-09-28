import type { StatusCode } from 'hono/utils/http-status'

export class ApiError<T = unknown> extends Error {
  statusCode: StatusCode
  isOperational: boolean
  data: T | null

  constructor(statusCode: StatusCode, message: string, data: T | null = null, isOperational = true) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = isOperational
    this.data = data
  }
}
