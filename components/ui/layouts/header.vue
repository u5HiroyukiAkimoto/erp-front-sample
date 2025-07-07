<script setup lang="ts">
import type { UserInfo } from '~/stores/auth/types'

// プロパティ定義
interface Props {
  userData: UserInfo | null
  displayName: string
  department: string
  position: string
  isLoggedIn: boolean
}

// イベント定義
interface Emits {
  logout: []
}

const { userData, displayName, department, position, isLoggedIn } =
  defineProps<Props>()
const emit = defineEmits<Emits>()

const title = '社内管理システム'

// ログアウトボタンクリック時の処理
const handleLogout = () => {
  emit('logout')
}
</script>

<template>
  <v-app-bar height="50" class="position-fixed pl-2 pr-2" color="white">
    <template #prepend>
      <NuxtLink to="/" class="flex items-center">
        <div class="w-15 mr-3">
          <v-img
            :width="80"
            aspect-ratio="16/9"
            cover
            src="/assets/images/logo.svg"
          />
        </div>
        <v-app-bar-title class="text-subtitle-1">{{ title }}</v-app-bar-title>
      </NuxtLink>
    </template>

    <template #append>
      <v-btn icon="mdi-cog" color="primaryDark" class="mr-3" />

      <!-- ログイン時のユーザー情報表示 -->
      <div v-if="isLoggedIn && userData" class="text-xs mr-7">
        <span class="mr-4">{{ department }}&nbsp;{{ position }}</span>
        <span>{{ displayName }}</span>
      </div>

      <!-- 未ログイン時の表示 -->
      <div v-else class="text-xs mr-7">
        <span>ゲスト</span>
      </div>

      <!-- ログイン時はログアウトボタン、未ログイン時はログインボタン -->
      <v-btn
        v-if="isLoggedIn"
        color="primaryDark"
        variant="outlined"
        size="small"
        @click="handleLogout"
      >
        ログアウト
      </v-btn>
      <v-btn
        v-else
        color="primaryDark"
        variant="outlined"
        size="small"
        to="/login"
      >
        ログイン
      </v-btn>
    </template>
  </v-app-bar>
</template>
