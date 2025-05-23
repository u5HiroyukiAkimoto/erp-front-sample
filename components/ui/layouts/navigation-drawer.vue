<script setup lang="ts">
const drawer = ref(true)
const rail = ref(true)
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

    <v-list open-strategy="single" density="default" nav class="pa-0">
      <v-list-item
        class="mb-0"
        prepend-icon="mdi-home-city"
        active-class="currentMenu"
        title="下階層なしリンク1"
        rounded="0"
        active-color="white"
        to="/"
        @click.stop
      >
        <template #prepend>
          <v-icon color="primaryDark" class="ml-1 opacity-100" />
        </template>
      </v-list-item>
      <v-list-item
        class="mb-0"
        prepend-icon="mdi-home-city"
        active-class="currentMenu"
        title="下階層なしリンク2"
        rounded="0"
        active-color="white"
        to="/transactions"
        @click.stop
      >
        <template #prepend>
          <v-icon color="primaryDark" class="ml-1 opacity-100" />
        </template>
      </v-list-item>
      <v-list-group value="グループ1">
        <template #activator="{ props }">
          <v-list-item
            class="mb-0"
            prepend-icon="mdi-home-city"
            title="下階層なしリンク1"
            rounded="0"
            v-bind="props"
            @click.stop
          >
            <template #prepend>
              <v-icon color="primaryDark" class="ml-1 opacity-100" />
            </template>
          </v-list-item>
        </template>
        <v-list-item
          class="mb-0 pl-50"
          active-color="primaryDark"
          to="/"
          title="Home"
          @click.stop
        />
        <v-list-item
          class="mb-0 pl-50"
          active-color="primaryDark"
          to="/transactions"
          title="Component"
          @click.stop
        />
      </v-list-group>

      <v-list-group value="グループ2">
        <template #activator="{ props }">
          <v-list-item v-bind="props" title="グループ2" />
        </template>
        <v-list-item link title="Test" />
      </v-list-group>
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
