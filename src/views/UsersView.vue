<script setup lang="ts">
import {
  Alert,
  Avatar,
  Button,
  Empty,
  List,
  ListItem,
  ListItemMeta,
  message,
  Popconfirm,
  Spin,
  Tag,
} from 'ant-design-vue'
import { computed, onMounted } from 'vue'

import { useAuthStore } from '@/src/stores/auth'
import { useUsersStore } from '@/src/stores/users'

const authStore = useAuthStore()
const usersStore = useUsersStore()

const users = computed(() => usersStore.users)
const canDeleteUsers = computed(() => authStore.user?.is_superuser === true)

const getUserName = (email: string) => email.split('@')[0]
const getUserInitial = (email: string) => getUserName(email).slice(0, 1).toUpperCase()

const handleDeleteUser = async (id: string) => {
  try {
    await usersStore.deleteUser(id)
    message.success('Пользователь удалён')
  } catch {
    message.error(usersStore.error ?? 'Не удалось удалить пользователя')
  }
}

onMounted(() => {
  void usersStore.fetchUsers().catch(() => undefined)
})
</script>

<template>
  <section>
    <div class="mb-6 flex flex-col gap-2">
      <h2 class="text-3xl font-semibold text-slate-950">
        Пользователи
      </h2>
      <p class="max-w-3xl text-base text-slate-600">
        Список зарегистрированных пользователей и их текущие статусы.
      </p>
    </div>

    <Alert
      v-if="usersStore.error"
      type="error"
      show-icon
      class="mb-4"
      :message="usersStore.error"
    />

    <Spin :spinning="usersStore.isLoading">
      <List
        v-if="users.length"
        item-layout="horizontal"
        :data-source="users"
        class="overflow-hidden rounded-lg border border-slate-200"
      >
        <template #renderItem="{ item }">
          <ListItem class="user-list-item px-5 py-5">
            <ListItemMeta>
              <template #avatar>
                <Avatar
                  :size="48"
                  shape="square"
                  class="bg-blue-600 font-semibold"
                >
                  {{ getUserInitial(item.email) }}
                </Avatar>
              </template>

              <template #title>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-lg font-semibold text-slate-950">
                    {{ getUserName(item.email) }}
                  </span>
                  <Tag
                    v-if="item.is_superuser"
                    color="purple"
                  >
                    Админ
                  </Tag>
                </div>
              </template>

              <template #description>
                <div class="flex flex-col gap-2">
                  <span class="text-sm text-slate-600">
                    {{ item.email }}
                  </span>

                  <div class="flex flex-wrap gap-2">
                    <Tag :color="item.is_active ? 'green' : 'red'">
                      {{ item.is_active ? 'Активен' : 'Не активен' }}
                    </Tag>
                    <Tag :color="item.is_verified ? 'green' : 'default'">
                      {{ item.is_verified ? 'Подтверждён' : 'Не подтверждён' }}
                    </Tag>
                  </div>
                </div>
              </template>
            </ListItemMeta>

            <Popconfirm
              v-if="canDeleteUsers"
              title="Удалить пользователя?"
              ok-text="Удалить"
              cancel-text="Отмена"
              @confirm="handleDeleteUser(item.id)"
            >
              <Button
                danger
                :loading="usersStore.deletingUserId === item.id"
              >
                Удалить
              </Button>
            </Popconfirm>
          </ListItem>
        </template>
      </List>

      <div
        v-else-if="!usersStore.isLoading"
        class="rounded-lg border border-slate-200 p-8"
      >
        <Empty description="Пользователи не найдены" />
      </div>
    </Spin>
  </section>
</template>

<style scoped>
.user-list-item {
  align-items: center;
}

@media (max-width: 767px) {
  .user-list-item {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }

  .user-list-item :deep(.ant-list-item-meta) {
    width: 100%;
  }
}
</style>
