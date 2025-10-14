import type { AuthVerify } from '@wiyora/shared/types/auth'

export interface VerificationPayload {
  message: string
  data?: AuthVerify
}
