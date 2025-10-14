import { Route } from '@/routes/_auth/login'
import { LoginVerify } from './verify'
import { LoginView } from './view'

export function Login() {
  const { token } = Route.useSearch()

  if (token) {
    return <LoginVerify token={token} />
  }

  return <LoginView />
}
