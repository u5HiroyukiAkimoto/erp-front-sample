<script setup lang="ts">
type Props = {
  label: string
  value: boolean
  icon?: string
  tooltip?: string
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  icon: '',
  tooltip: '',
  required: false,
})

const modelValue = defineModel<boolean>({
  default: false,
})
</script>

<template>
  <v-checkbox-btn
    v-model="modelValue"
    :value
    class="text-nowrap"
    color="primaryDark"
    density="compact"
  >
    <template #label>
      <v-icon v-if="props.icon" :icon color="primaryDark" size="small" />
      <span class="text-nowrap">
        {{ props.label }}
      </span>
    </template>
  </v-checkbox-btn>
</template>
