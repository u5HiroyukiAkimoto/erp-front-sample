<script setup lang="ts">
type Props = {
  label: string
  tooltip?: string
  chips: Array<{ id: number; name: string }>
  emptyText?: string
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  emptyText: '未設定',
})

const { chips, label, tooltip, emptyText } = toRefs(props)
</script>

<template>
  <div class="text-sm grid grid-cols-3 items-center !border-gray">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 h-full"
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
    </div>
    <div class="col-span-2 p-2 text-gray-700">
      <div v-if="chips.length > 0" class="flex flex-wrap gap-2">
        <v-chip
          v-for="chip in chips"
          :key="chip.id"
          color="primaryDark"
          variant="outlined"
          size="small"
        >
          {{ chip.name }}
        </v-chip>
      </div>
      <span v-else class="text-gray-500">
        {{ emptyText }}
      </span>
    </div>
  </div>
</template>
