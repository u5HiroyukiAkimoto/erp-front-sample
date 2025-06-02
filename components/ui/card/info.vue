<script setup lang="ts">
type Props = {
  icon?: string
  bgColor?: string
  isTile?: boolean
}

const { icon, isTile, bgColor } = defineProps<Props>()

const wrapperClass = computed(() => [
  'max-w-full',
  'py-3',
  'px-5',
  !isTile && `border-2`,
  !isTile && `border-primary-dark`,
  !isTile && `rounded-md`,
  bgColor && `bg-${bgColor}`,
])
</script>

<template>
  <div :class="wrapperClass">
    <div
      class="flex justify-start items-center text-lg font-bold text-primary-dark"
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
