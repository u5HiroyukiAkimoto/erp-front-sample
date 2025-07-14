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
  />
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
