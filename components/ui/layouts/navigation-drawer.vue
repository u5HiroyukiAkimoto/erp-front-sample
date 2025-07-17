<script setup lang="ts">
import { MENU_ITEMS } from '@/constants/navigation'
import type { NavigationItem, SubLink } from '@/constants/navigation'

const drawer = ref(true)
const rail = ref(false)

const permissionsStore = usePermissionsStore()
const { fetchUserPermissions, hasPermission } = permissionsStore

// コンポーネントマウント時に権限情報を取得
onMounted(async () => {
  try {
    await fetchUserPermissions()
  } catch (error) {
    console.error('権限情報の取得に失敗しました:', error)
  }
})

// 権限チェック関数
const hasMenuPermission = (item: NavigationItem | SubLink): boolean => {
  if (!item.permission) return true // 権限が設定されていない場合は表示
  return hasPermission(item.permission)
}

// メニューアイテムが利用可能かチェック
const isMenuItemAccessible = (item: NavigationItem | SubLink): boolean => {
  return hasMenuPermission(item)
}

// アイコンを取得（権限がない場合は鍵マーク）
const getMenuIcon = (item: NavigationItem): string => {
  return isMenuItemAccessible(item) ? item.icon : 'mdi-lock'
}

// サブリンクが存在し、かつアクセス可能なものがあるかチェック
const hasAccessibleSubLinks = (item: NavigationItem): boolean => {
  if (!('subLinks' in item) || !item.subLinks) return false
  return item.subLinks.some((subLink) => isMenuItemAccessible(subLink))
}
</script>

<template>
  <v-navigation-drawer
    v-model="drawer"
    color="primary"
    class="position-fixed"
    :rail="rail"
    permanent
    @click.stop="rail = !rail"
  >
    <v-list>
      <v-list-item :class="{ 'flex justify-center': rail }">
        <span v-show="!rail" class="block pr-3 text-right text-sm text-nowrap"
          >メニューを閉じる</span
        >
        <template #append>
          <v-btn
            :icon="rail ? 'mdi-chevron-right' : 'mdi-chevron-left'"
            color="primaryDark"
            variant="text"
            @click.stop="rail = !rail"
          >
            <v-icon size="large" color="primaryDark" />
          </v-btn>
        </template>
      </v-list-item>
    </v-list>

    <v-divider />

    <v-list class="pa-0" open-strategy="single" density="default" nav>
      <template v-for="menuItem in MENU_ITEMS" :key="menuItem.title">
        <v-list-item
          v-if="
            (!('subLinks' in menuItem) || rail) &&
            isMenuItemAccessible(menuItem)
          "
          class="mb-0"
          active-class="currentMenu text-white"
          rounded="0"
          :title="menuItem.title"
          :prepend-icon="getMenuIcon(menuItem)"
          :to="isMenuItemAccessible(menuItem) ? menuItem.to : undefined"
          :disabled="!isMenuItemAccessible(menuItem)"
          @click.stop
        >
          <template #prepend>
            <v-icon
              :color="isMenuItemAccessible(menuItem) ? 'primaryDark' : 'grey'"
              class="ml-1 opacity-100"
            />
          </template>
        </v-list-item>

        <!-- 権限がない場合の鍵付きアイテム表示 -->
        <v-list-item
          v-else-if="
            (!('subLinks' in menuItem) || rail) &&
            !isMenuItemAccessible(menuItem)
          "
          class="mb-0"
          rounded="0"
          :title="menuItem.title"
          prepend-icon="mdi-lock"
          disabled
          @click.stop
        >
          <template #prepend>
            <v-icon color="grey" class="ml-1 opacity-100" />
          </template>
        </v-list-item>

        <v-list-group
          v-else-if="
            'subLinks' in menuItem &&
            (isMenuItemAccessible(menuItem) || hasAccessibleSubLinks(menuItem))
          "
          :value="menuItem.title"
        >
          <template #activator="{ props }">
            <v-list-item
              class="mb-0"
              active-class="openSubMenu"
              rounded="0"
              v-bind="props"
              :title="menuItem.title"
              :prepend-icon="getMenuIcon(menuItem)"
              :disabled="
                !isMenuItemAccessible(menuItem) &&
                !hasAccessibleSubLinks(menuItem)
              "
              @click.stop
            >
              <template #prepend>
                <v-icon
                  :color="
                    isMenuItemAccessible(menuItem) ||
                    hasAccessibleSubLinks(menuItem)
                      ? 'primaryDark'
                      : 'grey'
                  "
                  class="ml-1 opacity-100"
                />
              </template>
            </v-list-item>
          </template>
          <template v-for="subLink in menuItem.subLinks" :key="subLink.title">
            <v-list-item
              v-if="isMenuItemAccessible(subLink)"
              class="mb-0"
              active-class="text-primaryDark"
              rounded="0"
              :title="subLink.title"
              :to="subLink.to"
              @click.stop
            />
            <!-- 権限がないサブリンクは鍵マークで表示 -->
            <v-list-item
              v-else
              class="mb-0"
              rounded="0"
              :title="subLink.title"
              prepend-icon="mdi-lock"
              disabled
              @click.stop
            >
              <template #prepend>
                <v-icon color="grey" size="small" class="ml-6 opacity-100" />
              </template>
            </v-list-item>
          </template>
        </v-list-group>

        <!-- メインメニューに権限がなく、サブリンクもない/アクセスできない場合 -->
        <v-list-item
          v-else
          class="mb-0"
          rounded="0"
          :title="menuItem.title"
          prepend-icon="mdi-lock"
          disabled
          @click.stop
        >
          <template #prepend>
            <v-icon color="grey" class="ml-1 opacity-100" />
          </template>
        </v-list-item>
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
:deep(.v-list-item__overlay) {
  @apply bg-primary-dark;
}
:deep(.currentMenu) {
  @apply bg-primary-dark opacity-100;
}
:deep(.currentMenu .v-list-item__overlay) {
  @apply bg-white opacity-0;
}
:deep(.currentMenu .v-icon::before) {
  @apply text-white;
}
:deep(.v-list-group__items) {
  @apply bg-primary-light;
}

/* 権限がないメニューアイテムのスタイル */
:deep(.v-list-item--disabled) {
  opacity: 0.5;
}

:deep(.v-list-item--disabled .v-list-item__content) {
  color: #9e9e9e !important;
}

:deep(.v-list-item--disabled .v-icon) {
  color: #9e9e9e !important;
}
</style>
