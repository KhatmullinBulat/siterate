<script setup lang="ts">
import { Button, Checkbox, Form, FormItem, Input, InputPassword, message } from 'ant-design-vue'
import { reactive } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

import { useAuthStore } from '@/src/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const formState = reactive({
  username: '',
  password: '',
  remember: true,
})

const rules = {
  username: [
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
  ],
}

const handleSubmit = async () => {
  try {
    await authStore.login(formState)
    message.success('Вход выполнен')
    await router.push('/')
  } catch {
    message.error(authStore.error ?? 'Не удалось войти')
  }
}
</script>

<template>
  <section class="mx-auto flex min-h-dvh max-w-md items-center px-4 py-8">
    <div class="w-full flex flex-col gap-6 rounded-lg border border-slate-200 p-8 shadow-sm">
      <div>
        <h2 class="text-3xl font-semibold text-slate-950">
          Авторизация
        </h2>
        <p class="mt-2 text-slate-500">
          Войдите в аккаунт SiteRate.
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
            v-model:value="formState.username"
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
            placeholder="Введите пароль"
          />
        </FormItem>

        <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Checkbox v-model:checked="formState.remember">
            Запомнить меня
          </Checkbox>

          <RouterLink
            to="/forgot-password"
            class="text-blue-600 hover:text-blue-700"
          >
            Забыли пароль?
          </RouterLink>
        </div>

        <Button
          type="primary"
          html-type="submit"
          size="large"
          block
          :loading="authStore.isLoading"
        >
          Войти
        </Button>
      </Form>

      <p class="text-center text-slate-500">
        Нет аккаунта?
        <RouterLink
          to="/register"
          class="font-medium text-blue-600 hover:text-blue-700"
        >
          Зарегистрироваться
        </RouterLink>
      </p>
    </div>
  </section>
</template>
