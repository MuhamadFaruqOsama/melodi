export interface IAuthUser {
  id: string
  name: string
  email: string
  avatar: string | null
}

export interface IAuthContext {
  user?: IAuthUser
  isLoggedIn: boolean
}
