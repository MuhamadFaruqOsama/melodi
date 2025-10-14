import type { QueryClient } from '@tanstack/react-query'
import type { IAuthContext } from './auth'

export interface IRouterContext {
  auth: IAuthContext
  queryClient: QueryClient
}
