<script setup lang="ts">
const drawer = ref(true)
const rail = ref(true)

const menuItems = ref([
  {
    title: 'トップページ',
    icon: 'mdi-home',
    to: '/',
  },
  {
    title: '入出金管理',
    icon: 'mdi-currency-jpy',
    subLinks: [
      {
        title: '入出金一覧・検索',
        to: '/',
      },
      {
        title: '入出金報告書',
        to: '/',
      },
    ],
  },
  {
    title: '報告書管理',
    icon: 'mdi-note-text',
    subLinks: [
      {
        title: '報告書出力',
        to: '/',
      },
      {
        title: '完成未成報告書',
        to: '/',
      },
      {
        title: '当月原価予測',
        to: '/',
      },
    ],
  },
  {
    title: '工事台帳管理',
    icon: 'mdi-notebook',
    to: '/transactions',
  },
  {
    title: '電報法ストレージ',
    icon: 'mdi-layers-triple',
    to: '/hogehoge',
  },
  {
    title: '在庫データ取り込み',
    icon: 'mdi-database-import',
    to: '/hogehoge',
  },
  {
    title: '管理者管理',
    icon: 'mdi-account-circle',
    to: '/hogehoge',
  },
  {
    title: 'マスター管理',
    icon: 'mdi-database-cog',
    to: '/hogehoge',
  },
])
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
      <v-list-item :class="rail ? 'flex justify-center' : ''">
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
      <template v-for="menuItem in menuItems" :key="menuItem.title">
        <v-list-item
          v-if="!menuItem.subLinks"
          class="mb-0"
          active-class="currentMenu"
          active-color="white"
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
        <v-list-group
          v-else
          :value="menuItem.title || false"
          @update:value="(val) => (menuItem.title = val)"
        >
          <template #activator="{ props }">
            <v-list-item
              class="mb-0"
              active-class="openSubMenu"
              active-color="primaryDark"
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
          <template v-for="subLink in menuItem.subLinks" :key="subLink.title">
            <v-list-item
              class="mb-0"
              active-color="primaryDark"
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
::v-deep {
  .v-list-item__overlay {
    @apply bg-primary-dark;
  }
  .currentMenu {
    @apply bg-primary-dark opacity-100;
  }
  .currentMenu .v-list-item__overlay {
    @apply bg-white opacity-0;
  }
  .currentMenu .v-icon::before {
    @apply text-white;
  }
  .v-list-group__items {
    @apply bg-primary-light;
  }
}
</style>
