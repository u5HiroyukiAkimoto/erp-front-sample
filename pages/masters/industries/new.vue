<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters/admin',
    },
    {
      title: '建設業種マスター',
      to: '/masters/industries',
    },
    {
      title: '建設業種マスターの新規登録',
      to: '/masters/industries/new',
    },
  ],
})

const router = useRouter()
const safeBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

const fetching = ref(false)
</script>
<template>
  <UiLoading :is-fetching="fetching" />

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          建設業種マスター新規登録
        </span>
        <span class="text-red-500 mr-1 text-sm">
          <font-awesome-icon
            :icon="['fas', 'asterisk']"
            class="text-xs mr-1"
          />は必須項目です
        </span>
      </v-card-title>

      <ContainersIndustriesEditForm />
    </v-card-item>
  </v-card>

  <v-btn color="primaryDark" class="mt-4" @click="safeBack()">
    <v-icon left class="mr-2">mdi-arrow-left</v-icon>
    戻る
  </v-btn>
</template>
