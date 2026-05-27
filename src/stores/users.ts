import { defineStore } from 'pinia'

import { getApiErrorMessage } from '@/src/api/client'
import { type CurrentUser, usersApi } from '@/src/api/users'

interface UsersState {
  users: CurrentUser[]
  isLoading: boolean
  deletingUserId: string | null
  error: string | null
}

export const useUsersStore = defineStore('users', {
  state: (): UsersState => ({
    users: [],
    isLoading: false,
    deletingUserId: null,
    error: null,
  }),

  actions: {
    async fetchUsers() {
      this.isLoading = true
      this.error = null

      try {
        const users = await usersApi.list()

        this.users = users
        return users
      } catch (error) {
        this.error = getApiErrorMessage(error, 'Не удалось загрузить пользователей')
        throw error
      } finally {
        this.isLoading = false
      }
    },

    async deleteUser(id: string) {
      this.deletingUserId = id
      this.error = null

      try {
        await usersApi.delete(id)
        this.users = this.users.filter((user) => user.id !== id)
      } catch (error) {
        this.error = getApiErrorMessage(error, 'Не удалось удалить пользователя')
        throw error
      } finally {
        this.deletingUserId = null
      }
    },
  },
})
