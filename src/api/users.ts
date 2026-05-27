import { apiFetch } from '@/src/api/client'

export interface CurrentUser {
  id: string
  email: string
  is_active: boolean
  is_superuser: boolean
  is_verified: boolean
}

export const usersApi = {
  me() {
    return apiFetch<CurrentUser>('/users/me', {
      method: 'GET',
    })
  },
}
