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
  <v-card class="mb-6">
    <v-card-item>
      <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-10">
        <v-btn
          color="primaryDark"
          variant="outlined"
          size="large"
          text="部門マスター"
          to="/masters/departments"
        />
        <v-btn
          color="primaryDark"
          variant="outlined"
          size="large"
          text="サイトマスター"
          to="/masters/sites"
        />
        <v-btn
          color="primaryDark"
          variant="outlined"
          size="large"
          text="取引先マスター"
          to="/masters/suppliers"
        />
        <v-btn
          color="primaryDark"
          variant="outlined"
          size="large"
          text="権限グループマスター"
          to="/masters/roles"
        />
        <v-btn
          color="primaryDark"
          variant="outlined"
          size="large"
          text="ユーザー（社員）マスター"
          to="/masters/employees"
        />
        <v-btn
          color="primaryDark"
          variant="outlined"
          size="large"
          text="技術者マスター"
          to="/masters/engineers"
        />
        <v-btn
          color="primaryDark"
          variant="outlined"
          size="large"
          text="建設業種マスター"
          to="/masters/industries"
        />
      </div>
    </v-card-item>
  </v-card>
  <v-card>
    <v-card-item>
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
