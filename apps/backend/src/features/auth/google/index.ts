import type { GoogleErrorResponse, GoogleTokenResponse, GoogleUser, Token } from './types'
import axios from 'axios'
import status from 'http-status'
import { config } from '@/libs/config'
import { ApiError } from '@/libs/error'
import { toQueryParams } from '@/utils/request'

interface GoogleOptions {
  code?: string
  token?: Token
  state?: string
  loginHint?: string
  prompt?: 'none' | 'consent' | 'select_account'
  accessType?: 'offline' | 'online'
}

class Google {
  clientId: string
  clientSecret: string
  redirectUri: string
  code?: string
  token?: Token
  refreshToken?: Token
  scope: string[]
  state?: string
  loginHint?: string
  prompt?: 'none' | 'consent' | 'select_account'
  user?: Partial<GoogleUser>
  grantedScopes?: string[]
  accessType?: 'offline' | 'online'

  constructor(options?: GoogleOptions) {
    const conf = config()

    this.clientId = conf.GOOGLE_CLIENT_ID
    this.clientSecret = conf.GOOGLE_CLIENT_SECRET
    this.redirectUri = conf.GOOGLE_CALLBACK_URL
    this.scope = ['openid', 'email', 'profile']

    this.code = options?.code
    this.token = options?.token
    this.state = options?.state
    this.loginHint = options?.loginHint
    this.prompt = options?.prompt
    this.accessType = options?.accessType
  }

  redirect() {
    const options = toQueryParams({
      response_type: 'code',
      redirect_uri: this.redirectUri,
      client_id: this.clientId,
      include_granted_scopes: true,
      scope: this.scope.join(' '),
      state: this.state,
      prompt: this.prompt,
      login_hint: this.loginHint,
      access_type: this.accessType,
    })

    return `https://accounts.google.com/o/oauth2/v2/auth?${options}`
  }

  async getTokenFromCode(): Promise<void> {
    const response = await axios.post<GoogleTokenResponse | GoogleErrorResponse>('https://oauth2.googleapis.com/token', {
      clientId: this.clientId,
      clientSecret: this.clientSecret,
      redirect_uri: this.redirectUri,
      code: this.code,
      grant_type: 'authorization_code',
    }, {
      headers: {
        'content-type': 'application/json',
        'accept': 'application/json',
      },
    }).then(res => res.data)

    if ('error' in response) {
      throw new ApiError(status.BAD_REQUEST, response.error_description)
    }

    if ('access_token' in response) {
      this.token = {
        token: response.access_token,
        expiresIn: response.expires_in,
      }

      this.grantedScopes = response.scope.split(' ')
    }

    if ('refresh_token' in response) {
      this.refreshToken = {
        token: response.refresh_token,
        expiresIn: response.refresh_token_expires_in,
      }
    }
  }

  async getUserData(): Promise<void> {
    await this.getTokenFromCode()

    const response = await axios.get<GoogleUser | GoogleErrorResponse>('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: {
        authorization: `Bearer ${this.token?.token}`,
      },
    }).then(res => res.data)

    if ('error' in response) {
      throw new ApiError(status.BAD_REQUEST, response.error_description)
    }

    if ('id' in response) {
      this.user = response
    }
  }
}

export default Google
