import { defineStore } from 'pinia'

import {
  authApi,
  type AuthResponse,
  type AuthUser,
  type ForgotPasswordPayload,
  type LoginPayload,
  type RegisterPayload,
  type ResetPasswordPayload,
} from '@/src/api/auth'
import { getApiErrorMessage, getStoredAuthToken, setStoredAuthToken } from '@/src/api/client'
import { emailApi } from '@/src/api/email'
import { usersApi } from '@/src/api/users'

interface FetchCurrentUserOptions {
  silent?: boolean
}

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  isSessionActive: boolean
  isLoading: boolean
  error: string | null
}

const extractToken = (response: AuthResponse | null) => {
  if (!response) {
    return null
  }

  return response.accessToken ?? response.access_token ?? response.token ?? null
}

const sendRegistrationEmail = async (emailTo: string) => {
  await emailApi.sendTestEmail({
    email_to: emailTo,
    subject: 'Создан новый пользователь',
    body: 'Добро пожаловать в SiteRate! Ваш аккаунт успешно создан, теперь можно добавлять сайты и пользоваться каталогом.',
  })
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => {
    const storedToken = getStoredAuthToken()

    return {
      user: null,
      accessToken: storedToken,
      isSessionActive: Boolean(storedToken),
      isLoading: false,
      error: null,
    }
  },

  getters: {
    isAuthenticated: (state) => state.isSessionActive || Boolean(state.user || state.accessToken),
    userDisplayName: (state) => {
      if (state.user?.email) {
        return state.user.email.split('@')[0]
      }

      return state.user?.username ?? state.user?.name ?? 'User'
    },
  },

  actions: {
    setAuthResponse(response: AuthResponse | null) {
      const token = extractToken(response)

      this.user = response?.user ?? null
      this.accessToken = token
      this.isSessionActive = true
      setStoredAuthToken(token)
    },

    async runAuthRequest<T>(request: () => Promise<T>) {
      this.isLoading = true
      this.error = null

      try {
        return await request()
      } catch (error) {
        this.error = getApiErrorMessage(error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    async login(payload: LoginPayload) {
      const response = await this.runAuthRequest(() => authApi.login(payload))

      this.setAuthResponse(response)
      await this.fetchCurrentUser()

      return response
    },

    async register(payload: RegisterPayload) {
      const response = await this.runAuthRequest(() => authApi.register(payload))

      if (response?.user || extractToken(response)) {
        this.setAuthResponse(response)
        await this.fetchCurrentUser()
      }

      const emailTo = this.user?.email ?? response?.user?.email ?? payload.email

      void sendRegistrationEmail(emailTo).catch(() => undefined)

      return response
    },

    async logout() {
      try {
        await this.runAuthRequest(() => authApi.logout())
      } finally {
        this.user = null
        this.accessToken = null
        this.isSessionActive = false
        setStoredAuthToken(null)
      }
    },

    async forgotPassword(payload: ForgotPasswordPayload) {
      return this.runAuthRequest(() => authApi.forgotPassword(payload))
    },

    async resetPassword(payload: ResetPasswordPayload) {
      return this.runAuthRequest(() => authApi.resetPassword(payload))
    },

    async fetchCurrentUser(options: FetchCurrentUserOptions = {}) {
      if (!options.silent) {
        this.isLoading = true
        this.error = null
      }

      try {
        const user = await usersApi.me()

        this.user = user
        this.isSessionActive = true

        return user
      } catch (error) {
        this.user = null
        this.isSessionActive = false
        this.accessToken = null
        setStoredAuthToken(null)

        if (!options.silent) {
          this.error = getApiErrorMessage(error)
          throw error
        }

        return null
      } finally {
        if (!options.silent) {
          this.isLoading = false
        }
      }
    },
  },
})
