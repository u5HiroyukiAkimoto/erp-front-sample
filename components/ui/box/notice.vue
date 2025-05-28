<script setup lang="ts">
type Props = {
  icon?: string
  bgColor?: string
}

const { icon, bgColor } = defineProps<Props>()
</script>

<template>
  <div
    :class="
      !bgColor
        ? 'border-2 border-primary-dark py-3 px-5 rounded-md'
        : 'border-2 border-primary-dark py-3 px-5 rounded-md ' + 'bg-' + bgColor
    "
  >
    <div
      class="flex justify-start align-center text-lg font-bold text-primary-dark"
    >
      <template v-if="icon">
        <div class="mr-2">
          <v-icon>{{ icon }}</v-icon>
        </div>
      </template>
      <slot name="header" />
    </div>
    <div class="py-3">
      <slot />
    </div>
  </div>
</template>

<style scoped></style>
