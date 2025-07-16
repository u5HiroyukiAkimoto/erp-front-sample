<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    {
      title: 'マスター管理',
      to: '/masters',
    },
  ],
})

// const fetching = ref(false)
</script>
<template>
  <v-card>
    <v-card-item>
      <v-card-title class="mb-4">
        <span class="border-l-4 border-primary-dark pl-2">
          部門系マスター
        </span>
      </v-card-title>

      <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-10">
        <v-btn
          color="primaryDark"
          variant="outlined"
          size="large"
          text="プロジェクトマスター"
          to="/masters/projects"
        />
      </div>
    </v-card-item>
  </v-card>
</template>
