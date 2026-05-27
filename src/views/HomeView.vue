<script setup lang="ts">
import { Avatar, Button, List, ListItem, ListItemMeta, Rate, Tag } from 'ant-design-vue'
import { RouterLink } from 'vue-router'

import { sites } from '@/src/data/sites'
</script>

<template>
  <section>
    <div class="mb-6 flex flex-col gap-2">
      <h2 class="text-3xl font-semibold text-slate-950">
        Каталог сайтов
      </h2>
      <p class="max-w-3xl text-base text-slate-600">
        Подборка популярных сервисов с рейтингами, отзывами и кратким описанием.
      </p>
    </div>

    <List
      item-layout="horizontal"
      :data-source="sites"
      class="overflow-hidden rounded-lg border border-slate-200"
    >
      <template #renderItem="{ item }">
        <ListItem class="site-list-item px-5 py-5">
          <ListItemMeta>
            <template #avatar>
              <Avatar
                :size="52"
                shape="square"
                :style="{ backgroundColor: item.color }"
                class="font-semibold"
              >
                {{ item.icon }}
              </Avatar>
            </template>

            <template #title>
              <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                <RouterLink
                  :to="{ name: 'site-detail', params: { slug: item.slug } }"
                  class="text-lg font-semibold text-slate-950 hover:text-blue-600"
                >
                  {{ item.name }}
                </RouterLink>
                <Tag color="blue">
                  {{ item.category }}
                </Tag>
              </div>
            </template>

            <template #description>
              <div class="flex flex-col gap-1">
                <a
                  :href="item.address"
                  target="_blank"
                  rel="noreferrer"
                  class="text-sm text-blue-600 hover:text-blue-700"
                >
                  {{ item.address }}
                </a>
                <span class="max-w-3xl text-slate-600">
                  {{ item.description }}
                </span>
              </div>
            </template>
          </ListItemMeta>

          <div class="ml-4 flex min-w-[220px] flex-col items-end gap-2">
            <div class="flex items-center gap-3">
              <span class="text-2xl font-semibold text-slate-950">
                {{ item.rating.toFixed(1) }}
              </span>
              <Rate
                :value="item.rating"
                allow-half
                disabled
                class="text-sm"
              />
            </div>
            <span class="text-sm text-slate-500">
              {{ item.reviewsCount.toLocaleString('ru-RU') }} отзывов
            </span>
            <RouterLink :to="{ name: 'site-detail', params: { slug: item.slug } }">
              <Button
                type="link"
                class="px-0"
              >
                Подробнее
              </Button>
            </RouterLink>
          </div>
        </ListItem>
      </template>
    </List>
  </section>
</template>

<style scoped>
.site-list-item {
  align-items: center;
}

@media (max-width: 767px) {
  .site-list-item {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }

  .site-list-item :deep(.ant-list-item-meta) {
    width: 100%;
  }
}
</style>
