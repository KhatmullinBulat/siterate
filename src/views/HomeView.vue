<script setup lang="ts">
import { Alert, Avatar, Button, Empty, List, ListItem, ListItemMeta, Rate, Spin } from 'ant-design-vue'
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

import { getSiteReviewSummary } from '@/src/data/siteReviews'
import { useSitesStore } from '@/src/stores/sites'

const sitesStore = useSitesStore()

const sites = computed(() => sitesStore.sites)

const getSiteInitial = (name: string) => name.slice(0, 1).toUpperCase()

onMounted(() => {
  void sitesStore.fetchSites().catch(() => undefined)
})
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

    <Alert
      v-if="sitesStore.error"
      type="error"
      show-icon
      class="mb-4"
      :message="sitesStore.error"
    />

    <Spin :spinning="sitesStore.isLoading">
      <List
        v-if="sites.length"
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
                  class="bg-blue-600 font-semibold"
                >
                  {{ getSiteInitial(item.name) }}
                </Avatar>
              </template>

              <template #title>
                <RouterLink
                  :to="{ name: 'site-detail', params: { slug: item.id } }"
                  class="text-lg font-semibold text-slate-950 hover:text-blue-600"
                >
                  {{ item.name }}
                </RouterLink>
              </template>

              <template #description>
                <div class="flex flex-col gap-1">
                  <a
                    :href="item.url"
                    target="_blank"
                    rel="noreferrer"
                    class="text-sm text-blue-600 hover:text-blue-700"
                  >
                    {{ item.url }}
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
                  {{ getSiteReviewSummary(item.id).rating.toFixed(1) }}
                </span>
                <Rate
                  :value="getSiteReviewSummary(item.id).rating"
                  allow-half
                  disabled
                  class="text-sm"
                />
              </div>

              <span class="text-sm text-slate-500">
                {{ getSiteReviewSummary(item.id).reviewsCount.toLocaleString('ru-RU') }} отзывов
              </span>

              <RouterLink :to="{ name: 'site-detail', params: { slug: item.id } }">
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

      <div
        v-else-if="!sitesStore.isLoading"
        class="rounded-lg border border-slate-200 p-8"
      >
        <Empty description="Сайты пока не добавлены" />
      </div>
    </Spin>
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
