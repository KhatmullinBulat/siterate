<script setup lang="ts">
import { Button, Form, FormItem, Input, InputPassword, message } from 'ant-design-vue'
import { reactive } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

import { useAuthStore } from '@/src/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const tokenFromQuery = Array.isArray(route.query.token)
  ? route.query.token[0]
  : route.query.token

const formState = reactive({
  token: tokenFromQuery ?? '',
  password: '',
  confirmPassword: '',
})

const validateConfirmPassword = async (_rule: unknown, value: string) => {
  if (!value) {
    return Promise.reject(new Error('Повторите пароль'))
  }

  if (value !== formState.password) {
    return Promise.reject(new Error('Пароли не совпадают'))
  }

  return Promise.resolve()
}

const rules = {
  token: [
    {
      required: true,
      message: 'Введите токен восстановления',
    },
  ],
  password: [
    {
      required: true,
      message: 'Введите новый пароль',
    },
    {
      min: 6,
      message: 'Минимум 6 символов',
    },
  ],
  confirmPassword: [
    {
      validator: validateConfirmPassword,
    },
  ],
}

const handleSubmit = async () => {
  try {
    await authStore.resetPassword(formState)
    message.success('Пароль обновлён')
    await router.push('/login')
  } catch {
    message.error(authStore.error ?? 'Не удалось обновить пароль')
  }
}
</script>

<template>
  <section class="mx-auto flex min-h-dvh max-w-md items-center px-4 py-8">
    <div class="flex w-full flex-col gap-6 rounded-lg border border-slate-200 p-8 shadow-sm">
      <div>
        <h2 class="text-3xl font-semibold text-slate-950">
          Новый пароль
        </h2>
        <p class="mt-2 text-slate-500">
          Введите токен восстановления и новый пароль.
        </p>
      </div>

      <Form
        :model="formState"
        :rules="rules"
        layout="vertical"
        @finish="handleSubmit"
      >
        <FormItem
          label="Токен"
          name="token"
        >
          <Input
            v-model:value="formState.token"
            size="large"
            placeholder="Токен из письма"
          />
        </FormItem>

        <FormItem
          label="Новый пароль"
          name="password"
        >
          <InputPassword
            v-model:value="formState.password"
            size="large"
            placeholder="Минимум 6 символов"
          />
        </FormItem>

        <FormItem
          label="Повторите пароль"
          name="confirmPassword"
        >
          <InputPassword
            v-model:value="formState.confirmPassword"
            size="large"
            placeholder="Повторите пароль"
          />
        </FormItem>

        <Button
          type="primary"
          html-type="submit"
          size="large"
          block
          :loading="authStore.isLoading"
        >
          Сохранить пароль
        </Button>
      </Form>

      <p class="text-center text-slate-500">
        Вернуться ко входу
        <RouterLink
          to="/login"
          class="font-medium text-blue-600 hover:text-blue-700"
        >
          Войти
        </RouterLink>
      </p>
    </div>
  </section>
</template>
