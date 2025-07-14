<script setup lang="ts">
type Props = {
  label: string
  icon?: string
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  icon: '',
  required: false,
})

const modelValue = defineModel<boolean>({
  default: false,
})
</script>

<template>
  <v-checkbox
    v-model="modelValue"
    color="primaryDark"
    density="compact"
    :prepend-icon="props.icon"
    :label="props.label"
    :class="{
      'text-primary-dark': modelValue,
    }"
  />
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}

:deep(.v-checkbox.text-primary-dark .v-input__prepend .v-icon) {
  color: rgb(var(--v-theme-primary-dark)) !important;
}
</style>
