<script setup lang="ts">
const drawer = ref(true)
const rail = ref(true)
</script>

<template>
  <v-navigation-drawer
    v-model="drawer"
    color="primaryLight"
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

    <v-list density="compact" nav class="pa-0">
      <v-list-item
        class="mb-0"
        prepend-icon="mdi-home-city"
        title="トップページ"
        value="toppage"
        to="/"
        variant="text"
        @click.stop
      >
        <template #prepend>
          <v-icon :color="rail ? 'white' : 'primaryDark'" class="opacity-100" />
        </template>
      </v-list-item>
      <v-list-item
        class="mb-0"
        prepend-icon="mdi-home-city"
        title="テーブルサンプル"
        value="transactions"
        variant="text"
        to="/transactions"
        @click.stop
      >
        <template #prepend>
          <v-icon :color="rail ? 'white' : 'primaryDark'" class="opacity-100" />
        </template>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>
