<script setup lang="ts">
import { Button, Form, FormItem, Input, message, Textarea } from 'ant-design-vue'
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

import { useSitesStore } from '@/src/stores/sites'

const router = useRouter()
const sitesStore = useSitesStore()

const formState = reactive({
  name: '',
  description: '',
  url: '',
})

const rules = {
  name: [
    {
      required: true,
      message: 'Введите название сайта',
    },
  ],
  description: [
    {
      required: true,
      message: 'Введите описание сайта',
    },
  ],
  url: [
    {
      required: true,
      message: 'Введите адрес сайта',
    },
    {
      type: 'url' as const,
      message: 'Введите корректный URL',
    },
  ],
}

const handleSubmit = async () => {
  try {
    await sitesStore.createSite(formState)
    message.success('Сайт создан')
    await router.push('/')
  } catch {
    message.error(sitesStore.error ?? 'Не удалось создать сайт')
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl">
    <div class="mb-6">
      <h2 class="text-3xl font-semibold text-slate-950">
        Добавить сайт
      </h2>
      <p class="mt-2 text-base text-slate-500">
        Заполните основную информацию для добавления сайта в каталог.
      </p>
    </div>

    <div class="rounded-lg border border-slate-200 p-8 shadow-sm">
      <Form
        :model="formState"
        :rules="rules"
        layout="vertical"
        @finish="handleSubmit"
      >
        <FormItem
          label="Название"
          name="name"
        >
          <Input
            v-model:value="formState.name"
            size="large"
            placeholder="Например, SiteRate"
          />
        </FormItem>

        <FormItem
          label="Адрес"
          name="url"
        >
          <Input
            v-model:value="formState.url"
            size="large"
            placeholder="https://example.com"
          />
        </FormItem>

        <FormItem
          label="Описание"
          name="description"
        >
          <Textarea
            v-model:value="formState.description"
            :rows="5"
            placeholder="Коротко опишите сайт"
          />
        </FormItem>

        <div class="flex justify-end gap-3">
          <Button
            size="large"
            @click="router.push('/')"
          >
            Отмена
          </Button>

          <Button
            type="primary"
            html-type="submit"
            size="large"
            :loading="sitesStore.isLoading"
          >
            Создать сайт
          </Button>
        </div>
      </Form>
    </div>
  </section>
</template>
