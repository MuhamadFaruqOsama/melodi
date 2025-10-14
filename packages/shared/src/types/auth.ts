export interface AuthMe {
  id: number
  name: string
  email: string
  avatar: string | null
}

export interface AuthVerify {
  access_token: string
  user: AuthMe
}
