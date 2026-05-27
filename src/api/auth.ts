import { apiFetch } from '@/src/api/client'
import type { CurrentUser } from '@/src/api/users'

export interface AuthUser extends Omit<Partial<CurrentUser>, 'id'> {
  id?: CurrentUser['id'] | number
  name?: string
  username?: string
}

export interface AuthResponse {
  user?: AuthUser
  accessToken?: string
  access_token?: string
  token?: string
}

export interface LoginPayload {
  username: string
  password: string
  remember?: boolean
}

export interface RegisterPayload {
  email: string
  password: string
  confirmPassword: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface ResetPasswordPayload {
  token: string
  password: string
  confirmPassword: string
}

export const authApi = {
  login(payload: LoginPayload) {
    const formData = new FormData()

    formData.append('username', payload.username)
    formData.append('password', payload.password)

    return apiFetch<AuthResponse | null>('/auth/login', {
      method: 'POST',
      body: formData,
    })
  },

  logout() {
    return apiFetch<void>('/auth/logout', {
      method: 'POST',
    })
  },

  forgotPassword(payload: ForgotPasswordPayload) {
    return apiFetch<void>('/auth/forgot-password', {
      method: 'POST',
      body: {
        email: payload.email,
      },
    })
  },

  resetPassword(payload: ResetPasswordPayload) {
    return apiFetch<void>('/auth/reset-password', {
      method: 'POST',
      body: {
        token: payload.token,
        password: payload.password,
        password_confirmation: payload.confirmPassword,
      },
    })
  },

  register(payload: RegisterPayload) {
    return apiFetch<AuthResponse | null>('/auth/register', {
      method: 'POST',
      body: {
        email: payload.email,
        password: payload.password,
        password_confirmation: payload.confirmPassword,
      },
    })
  },
}
