<script setup lang="ts">
import { Button, Checkbox, Form, FormItem, Input, InputPassword, message } from 'ant-design-vue'
import { reactive } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

import { useAuthStore } from '@/src/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const formState = reactive({
  email: '',
  password: '',
  confirmPassword: '',
  agreement: false,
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
  email: [
    {
      required: true,
      message: 'Введите email',
    },
    {
      type: 'email' as const,
      message: 'Введите корректный email',
    },
  ],
  password: [
    {
      required: true,
      message: 'Введите пароль',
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
  agreement: [
    {
      validator: async (_rule: unknown, value: boolean) => {
        if (!value) {
          return Promise.reject(new Error('Подтвердите согласие'))
        }

        return Promise.resolve()
      },
    },
  ],
}

const handleSubmit = async () => {
  try {
    await authStore.register(formState)
    message.success('Аккаунт создан')
    await router.push(authStore.isAuthenticated ? '/' : '/login')
  } catch {
    message.error(authStore.error ?? 'Не удалось зарегистрироваться')
  }
}
</script>

<template>
  <section class="mx-auto flex min-h-dvh max-w-md items-center px-4 py-8">
    <div class="w-full flex flex-col gap-6 rounded-lg border border-slate-200 p-8 shadow-sm">
      <div>
        <h2 class="text-3xl font-semibold text-slate-950">
          Регистрация
        </h2>
        <p class="mt-2 text-slate-500">
          Создайте аккаунт SiteRate.
        </p>
      </div>

      <Form
        :model="formState"
        :rules="rules"
        layout="vertical"
        @finish="handleSubmit"
      >
        <FormItem
          label="Email"
          name="email"
        >
          <Input
            v-model:value="formState.email"
            size="large"
            placeholder="name@example.com"
          />
        </FormItem>

        <FormItem
          label="Пароль"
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

        <FormItem name="agreement">
          <Checkbox v-model:checked="formState.agreement">
            Я согласен с условиями сервиса
          </Checkbox>
        </FormItem>

        <Button
          type="primary"
          html-type="submit"
          size="large"
          block
          :loading="authStore.isLoading"
        >
          Зарегистрироваться
        </Button>
      </Form>

      <p class="text-center text-slate-500">
        Уже есть аккаунт?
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
