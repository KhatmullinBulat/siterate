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
      return response
    },

    async register(payload: RegisterPayload) {
      const response = await this.runAuthRequest(() => authApi.register(payload))

      if (response?.user || extractToken(response)) {
        this.setAuthResponse(response)
      }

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
  },
})
