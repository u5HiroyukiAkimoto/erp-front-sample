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

// アクセス可能なメニューアイテムのみをフィルタリング
const accessibleMenuItems = computed(() => {
  return MENU_ITEMS.filter((menuItem) => {
    // サブリンクがない場合は、自身の権限をチェック
    if (!('subLinks' in menuItem) || !menuItem.subLinks) {
      return hasMenuPermission(menuItem)
    }

    // サブリンクがある場合は、少なくとも1つのアクセス可能なサブリンクがあるかチェック
    const accessibleSubLinks = menuItem.subLinks.filter((subLink) =>
      hasMenuPermission(subLink)
    )
    return accessibleSubLinks.length > 0
  })
})
</script>

<template>
  <v-navigation-drawer
    v-model="drawer"
    color="primary"
    class="position-fixed"
    :rail="rail"
    permanent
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
            <v-icon color="primaryDark" />
          </v-btn>
        </template>
      </v-list-item>
    </v-list>

    <v-divider />

    <v-list class="pa-0" open-strategy="single" density="default" nav>
      <template v-for="menuItem in accessibleMenuItems" :key="menuItem.title">
        <!-- サブリンクがないメニューアイテム -->
        <v-list-item
          v-if="!('subLinks' in menuItem) || rail"
          class="mb-0"
          active-class="currentMenu text-white"
          rounded="0"
          :title="menuItem.title"
          :prepend-icon="menuItem.icon"
          :to="menuItem.to"
          @click.stop
        >
          <template #prepend>
            <v-icon color="primaryDark" class="ml-1 opacity-100" />
          </template>
        </v-list-item>

        <!-- サブリンクがあるメニューアイテム -->
        <v-list-group
          v-else-if="'subLinks' in menuItem && menuItem.subLinks"
          :value="menuItem.title"
        >
          <template #activator="{ props }">
            <v-list-item
              class="mb-0"
              active-class="openSubMenu"
              rounded="0"
              v-bind="props"
              :title="menuItem.title"
              :prepend-icon="menuItem.icon"
              @click.stop
            >
              <template #prepend>
                <v-icon color="primaryDark" class="ml-1 opacity-100" />
              </template>
            </v-list-item>
          </template>
          <!-- アクセス可能なサブリンクのみ表示 -->
          <template v-for="subLink in menuItem.subLinks" :key="subLink.title">
            <!-- サブサブリンクがある場合 -->
            <v-list-group
              v-if="subLink.subLinks && subLink.subLinks.length"
              :value="subLink.title"
              class="mb-0"
            >
              <template #activator="{ props: subProps }">
                <v-list-item
                  v-bind="subProps"
                  :title="subLink.title"
                  active-class="text-primaryDark"
                />
              </template>

              <template v-for="child in subLink.subLinks" :key="child.title">
                <v-list-item
                  :title="child.title"
                  :to="child.to"
                  class="mb-0"
                  active-class="text-primaryDark"
                />
              </template>
            </v-list-group>
            <v-list-item
              v-else-if="hasMenuPermission(subLink)"
              class="mb-0"
              active-class="text-primaryDark"
              rounded="0"
              :title="subLink.title"
              :to="subLink.to"
              @click.stop
            />
          </template>
        </v-list-group>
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

:deep(.v-list-group .v-list-group .v-list-item) {
  justify-content: flex-start !important; /* 左寄せ */
  text-align: left !important;
  padding-left: 65px !important; /* ほどよい左余白 */
}
</style>
