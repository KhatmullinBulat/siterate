<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { ConfigProvider, Layout, LayoutContent, LayoutSider, Menu, MenuItem } from 'ant-design-vue'
import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context'
import MainHeader from '@/src/components/MainHeader.vue'

const route = useRoute()

const antTheme: ThemeConfig = {
  token: {
    colorBgLayout: '#ffffff',
  },
  components: {
    Layout: {
      colorBgBody: '#ffffff',
      colorBgHeader: '#ffffff',
      colorBgTrigger: '#ffffff',
    },
  },
}

const isAuthLayout = computed(() => route.meta.layout === 'auth')

const selectedMenuKeys = computed(() => {
  if (route.path.startsWith('/users')) {
    return ['/users']
  }

  if (route.path.startsWith('/about')) {
    return ['/about']
  }

  if (route.path.startsWith('/contacts')) {
    return ['/contacts']
  }

  return ['/']
})
</script>

<template>
  <ConfigProvider :theme="antTheme">
    <RouterView v-if="isAuthLayout" />

    <Layout
      v-else
      class="h-dvh max-w-[1480px] mx-auto px-3"
    >
      <MainHeader />

      <Layout class="flex-1 flex gap-6">
        <LayoutSider
          width="248"
          breakpoint="lg"
          theme="light"
          :collapsed-width="0"
          class=" pt-4"
        >
          <Menu
            mode="inline"
            :selected-keys="selectedMenuKeys"
          >
            <MenuItem key="/">
              <RouterLink to="/">
                Главная
              </RouterLink>
            </MenuItem>
            <MenuItem key="/about">
              <RouterLink to="/about">
                О проекте
              </RouterLink>
            </MenuItem>
            <MenuItem key="/contacts">
              <RouterLink to="/contacts">
                Контакты
              </RouterLink>
            </MenuItem>
            <MenuItem key="/users">
              <RouterLink to="/users">
                Пользователи
              </RouterLink>
            </MenuItem>
          </Menu>
        </LayoutSider>

        <LayoutContent class="min-w-0 p-5 md:p-8">
          <RouterView />
        </LayoutContent>
      </Layout>
    </Layout>
  </ConfigProvider>
</template>
