import type { ZodError } from 'zod'
import { ERROR_MESSAGES } from '@/constants/error'

export function formatZodError(error: ZodError): Record<string, string> | null {
  if (error.issues.length === 0) {
    return null
  }

  const objError: Record<string, string> = {}

  for (const err of error.issues) {
    if (err.path.length <= 0) {
      continue
    }

    const key = err.path.join('.')
    if (!objError[key]) {
      objError[key] = err.message
    }
  }

  return objError
}

export function getFirstZodErrorMessage(error: ZodError, withKey = false): string {
  if (error.issues.length === 0) {
    return ERROR_MESSAGES.ZOD
  }

  if (withKey) {
    return `${error.issues[0].path.join('.')} => ${error.issues[0].message}`
  }

  return error.issues[0].message
}
