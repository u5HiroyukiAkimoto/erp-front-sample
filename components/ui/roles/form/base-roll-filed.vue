<script setup lang="ts">
type Props = {
  label: string
  tooltip?: string
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  required: false,
})

const { required } = toRefs(props)
</script>

<template>
  <div class="text-sm items-start !border-gray grid grid-cols-6">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 h-full col-span-2 lg:col-span-1"
    >
      <div class="flex items-center bg-gray-200">
        <span>{{ label }}</span>
        <v-tooltip v-if="tooltip" location="top" :text="tooltip">
          <template #activator="{ props: tooltipProps }">
            <font-awesome-icon
              v-bind="tooltipProps"
              :icon="['fas', 'question-circle']"
              class="text-gray-400 ml-1 hover:text-gray-600"
            />
          </template>
        </v-tooltip>
      </div>

      <font-awesome-icon
        v-if="required"
        :icon="['fas', 'asterisk']"
        class="text-xs text-red-500"
      />
    </div>

    <div class="col-span-4 lg:col-span-5 p-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        <slot />
      </div>
    </div>
  </div>
</template>
