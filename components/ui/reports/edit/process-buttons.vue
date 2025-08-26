<script setup lang="ts">
const props = defineProps<{
  inspectionTo: string
  unpaidTo: string
  hasSourceRecords: boolean
  hasCompletedSourceRecords: boolean
  tooltipTextUnpaid?: string
}>()

// UIロジック（表示可否/ツールチップ文言）
const disabledInspection = computed(() => !props.hasSourceRecords)
const disabledUnpaid = computed(
  () => !props.hasSourceRecords || !props.hasCompletedSourceRecords
)
const showTooltipUnpaid = computed(
  () => props.hasSourceRecords && !props.hasCompletedSourceRecords
)
const tooltipTextUnpaid = computed(
  () =>
    props.tooltipTextUnpaid ??
    '検収（仕掛処理）が完了していないため、未払処理はできません。先に「仕掛処理をする」を完了してください。'
)

// キーボード/クリックでの誤操作抑止
const blockClickWhenDisabled = (e: MouseEvent) => {
  if (disabledUnpaid.value) {
    e.preventDefault()
    e.stopPropagation()
  }
}
const blockKeyWhenDisabled = (e: KeyboardEvent) => {
  if (!disabledUnpaid.value) return
  const key = e.key
  if (key === 'Enter' || key === ' ') {
    e.preventDefault()
    e.stopPropagation()
  }
}
</script>

<template>
  <div class="d-flex justify-end align-center gap-3">
    <v-btn
      color="primaryDark"
      variant="elevated"
      prepend-icon="mdi-hammer-wrench"
      :to="props.inspectionTo"
      :disabled="disabledInspection"
    >
      仕掛処理をする
    </v-btn>

    <v-tooltip
      :text="tooltipTextUnpaid"
      :disabled="!showTooltipUnpaid"
      :open-on-focus="false"
      location="top"
    >
      <template #activator="{ props: tooltipProps }">
        <!-- disabled の v-btn はマウスイベントを受けないため、span をアクティベータにする -->
        <span
          v-bind="tooltipProps"
          :tabindex="disabledUnpaid ? -1 : tooltipProps.tabindex"
          :role="disabledUnpaid ? 'presentation' : tooltipProps.role"
          :aria-disabled="disabledUnpaid ? 'true' : undefined"
          @keydown="blockKeyWhenDisabled"
          @click="blockClickWhenDisabled"
        >
          <v-btn
            color="primaryDark"
            variant="elevated"
            prepend-icon="mdi-credit-card-outline"
            :to="props.unpaidTo"
            :disabled="disabledUnpaid"
          >
            未払処理をする
          </v-btn>
        </span>
      </template>
    </v-tooltip>
  </div>
</template>
