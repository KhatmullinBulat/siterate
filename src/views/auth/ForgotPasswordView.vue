<script setup lang="ts">
import { Button, Form, FormItem, Input, message } from 'ant-design-vue'
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'

import { useAuthStore } from '@/src/stores/auth'

const authStore = useAuthStore()

const formState = reactive({
  email: '',
})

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
}

const handleSubmit = async () => {
  try {
    await authStore.forgotPassword(formState)
    message.success('Ссылка для восстановления отправлена')
  } catch {
    message.error(authStore.error ?? 'Не удалось отправить ссылку')
  }
}
</script>

<template>
  <section class="mx-auto flex min-h-dvh max-w-md items-center px-4 py-8">
    <div class="w-full flex flex-col gap-6 rounded-lg border border-slate-200 p-8 shadow-sm">
      <div>
        <h2 class="text-3xl font-semibold text-slate-950">
          Восстановление пароля
        </h2>
        <p class="mt-2 text-slate-500">
          Укажите email, привязанный к аккаунту.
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

        <Button
          type="primary"
          html-type="submit"
          size="large"
          block
          :loading="authStore.isLoading"
        >
          Отправить ссылку
        </Button>
      </Form>

      <p class="mt-6 text-center text-slate-500">
        Вспомнили пароль?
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
