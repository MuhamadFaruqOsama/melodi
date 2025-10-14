export interface IAuthUser {
  id: string
  name: string
  email: string
  avatar: string | null
}

export interface IAuthContext {
  user?: IAuthUser
  isLoggedIn: boolean
  login: (user: IAuthUser, token?: string) => void
  logout: () => Promise<void>
}

export interface IAuthVerify {
  access_token: string
  user: IAuthUser
}
