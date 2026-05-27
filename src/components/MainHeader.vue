<script lang="ts" setup>
import { Avatar, Button, InputSearch, message } from 'ant-design-vue'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

import logo from '@/src/assets/logo.png'
import { useAuthStore } from '@/src/stores/auth'

const searchValue = ref('')
const authStore = useAuthStore()

const displayName = computed(() => authStore.userDisplayName)
const userInitial = computed(() => displayName.value.slice(0, 1).toUpperCase())

const handleLogout = async () => {
  try {
    await authStore.logout()
    message.success('Вы вышли из аккаунта')
  } catch {
    message.error(authStore.error ?? 'Не удалось выйти')
  }
}
</script>

<template>
  <header class="flex justify-between items-center py-5">
    <div class="flex items-center gap-3">
      <img
        :src="logo"
        class="size-10"
      >
      <h1 class="text-4xl">
        SiteRate
      </h1>
    </div>

    <div class="flex items-center gap-6 max-w-[600px] w-full">
      <InputSearch
        v-model:value="searchValue"
        placeholder="Поиск сайтов..."
        enter-button
        size="large"
      />

      <RouterLink to="/sites/create">
        <Button
          type="primary"
          size="large"
        >
          <div class="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21px"
              height="21px"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M5 11C4.44772 11 4 10.5523 4 10C4 9.44772 4.44772 9 5 9H15C15.5523 9 16 9.44772 16 10C16 10.5523 15.5523 11 15 11H5Z"
                fill="#fff"
              />
              <path
                d="M9 5C9 4.44772 9.44772 4 10 4C10.5523 4 11 4.44772 11 5V15C11 15.5523 10.5523 16 10 16C9.44772 16 9 15.5523 9 15V5Z"
                fill="#fff"
              />
            </svg>
            Добавить сайт
          </div>
        </Button>
      </RouterLink>
    </div>

    <div
      v-if="authStore.isAuthenticated"
      class="flex items-center gap-3"
    >
      <Avatar
        shape="square"
        size="large"
      >
        {{ userInitial }}
      </Avatar>

      <p class="max-w-36 truncate text-lg">
        {{ displayName }}
      </p>

      <Button
        size="large"
        :loading="authStore.isLoading"
        @click="handleLogout"
      >
        Выйти
      </Button>
    </div>

    <div
      v-else
      class="flex items-center gap-3"
    >
      <RouterLink to="/login">
        <Button size="large">
          Войти
        </Button>
      </RouterLink>

      <RouterLink to="/register">
        <Button
          type="primary"
          size="large"
        >
          Регистрация
        </Button>
      </RouterLink>
    </div>
  </header>
</template>
