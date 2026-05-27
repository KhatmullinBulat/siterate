<script setup lang="ts">
import {
  Avatar,
  Button,
  Descriptions,
  DescriptionsItem,
  Rate,
  Result,
  Tag,
} from 'ant-design-vue'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import { sites } from '@/src/data/sites'

const route = useRoute()

const slug = computed(() => {
  const value = route.params.slug

  return Array.isArray(value) ? value[0] : value
})

const site = computed(() => sites.find((item) => item.slug === slug.value))
</script>

<template>
  <section class="mx-auto max-w-5xl">
    <Result
      v-if="!site"
      status="404"
      title="Сайт не найден"
      sub-title="Похоже, такой страницы в каталоге пока нет."
    >
      <template #extra>
        <RouterLink to="/">
          <Button type="primary">
            На главную
          </Button>
        </RouterLink>
      </template>
    </Result>

    <div
      v-else
      class="overflow-hidden rounded-lg border border-slate-200 bg-white"
    >
      <div class="border-b border-slate-200 p-6">
        <div class="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div class="flex gap-4">
            <Avatar
              :size="64"
              shape="square"
              :style="{ backgroundColor: site.color }"
              class="text-xl font-semibold"
            >
              {{ site.icon }}
            </Avatar>

            <div>
              <div class="mb-2 flex flex-wrap items-center gap-2">
                <h2 class="text-3xl font-semibold text-slate-950">
                  {{ site.name }}
                </h2>
                <Tag color="blue">
                  {{ site.category }}
                </Tag>
              </div>
              <a
                :href="site.address"
                target="_blank"
                rel="noreferrer"
                class="text-base text-blue-600 hover:text-blue-700"
              >
                {{ site.address }}
              </a>
            </div>
          </div>

          <div class="flex flex-col items-start gap-1 md:items-end">
            <div class="flex items-center gap-3">
              <span class="text-3xl font-semibold text-slate-950">
                {{ site.rating.toFixed(1) }}
              </span>
              <Rate
                :value="site.rating"
                allow-half
                disabled
              />
            </div>
            <span class="text-sm text-slate-500">
              {{ site.reviewsCount.toLocaleString('ru-RU') }} отзывов
            </span>
          </div>
        </div>
      </div>

      <div class="grid gap-6 p-6 lg:grid-cols-[1fr_320px]">
        <div>
          <h3 class="mb-3 text-xl font-semibold text-slate-950">
            О сайте
          </h3>
          <p class="text-base leading-7 text-slate-600">
            {{ site.fullDescription }}
          </p>
        </div>

        <Descriptions
          bordered
          size="small"
          :column="1"
        >
          <DescriptionsItem label="Категория">
            {{ site.category }}
          </DescriptionsItem>
          <DescriptionsItem label="Год запуска">
            {{ site.founded }}
          </DescriptionsItem>
          <DescriptionsItem label="Рейтинг">
            {{ site.rating.toFixed(1) }}
          </DescriptionsItem>
          <DescriptionsItem label="Отзывы">
            {{ site.reviewsCount.toLocaleString('ru-RU') }}
          </DescriptionsItem>
        </Descriptions>
      </div>
    </div>
  </section>
</template>
