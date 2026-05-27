<script setup lang="ts">
import {
  Alert,
  Avatar,
  Button,
  Descriptions,
  DescriptionsItem,
  Rate,
  Result,
  Spin,
  Tag,
} from 'ant-design-vue'
import { computed, onMounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import { getSiteReviewSummary } from '@/src/data/siteReviews'
import { useSitesStore } from '@/src/stores/sites'

const route = useRoute()
const sitesStore = useSitesStore()

const slug = computed(() => {
  const value = route.params.slug

  return Array.isArray(value) ? value[0] : value
})

const site = computed(() => sitesStore.sites.find((item) => String(item.id) === slug.value))
const reviewSummary = computed(() => (site.value ? getSiteReviewSummary(site.value.id) : null))

const getSiteInitial = (name: string) => name.slice(0, 1).toUpperCase()

onMounted(() => {
  if (!sitesStore.sites.length) {
    void sitesStore.fetchSites().catch(() => undefined)
  }
})
</script>

<template>
  <section class="mx-auto max-w-5xl">
    <Alert
      v-if="sitesStore.error"
      type="error"
      show-icon
      class="mb-4"
      :message="sitesStore.error"
    />

    <Spin :spinning="sitesStore.isLoading">
      <Result
        v-if="!site && !sitesStore.isLoading"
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
        v-else-if="site && reviewSummary"
        class="overflow-hidden rounded-lg border border-slate-200 bg-white"
      >
        <div class="border-b border-slate-200 p-6">
          <div class="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div class="flex gap-4">
              <Avatar
                :size="64"
                shape="square"
                class="bg-blue-600 text-xl font-semibold"
              >
                {{ getSiteInitial(site.name) }}
              </Avatar>

              <div>
                <div class="mb-2 flex flex-wrap items-center gap-2">
                  <h2 class="text-3xl font-semibold text-slate-950">
                    {{ site.name }}
                  </h2>
                  <Tag color="blue">
                    Сайт
                  </Tag>
                </div>
                <a
                  :href="site.url"
                  target="_blank"
                  rel="noreferrer"
                  class="text-base text-blue-600 hover:text-blue-700"
                >
                  {{ site.url }}
                </a>
              </div>
            </div>

            <div class="flex flex-col items-start gap-1 md:items-end">
              <div class="flex items-center gap-3">
                <span class="text-3xl font-semibold text-slate-950">
                  {{ reviewSummary.rating.toFixed(1) }}
                </span>
                <Rate
                  :value="reviewSummary.rating"
                  allow-half
                  disabled
                />
              </div>
              <span class="text-sm text-slate-500">
                {{ reviewSummary.reviewsCount.toLocaleString('ru-RU') }} отзывов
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
              {{ site.description }}
            </p>
          </div>

          <Descriptions
            bordered
            size="small"
            :column="1"
          >
            <DescriptionsItem label="ID">
              {{ site.id }}
            </DescriptionsItem>
            <DescriptionsItem label="Адрес">
              <a
                :href="site.url"
                target="_blank"
                rel="noreferrer"
                class="text-blue-600 hover:text-blue-700"
              >
                {{ site.url }}
              </a>
            </DescriptionsItem>
            <DescriptionsItem label="Рейтинг">
              {{ reviewSummary.rating.toFixed(1) }}
            </DescriptionsItem>
            <DescriptionsItem label="Отзывы">
              {{ reviewSummary.reviewsCount.toLocaleString('ru-RU') }}
            </DescriptionsItem>
          </Descriptions>
        </div>
      </div>
    </Spin>
  </section>
</template>
