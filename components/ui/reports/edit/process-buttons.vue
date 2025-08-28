<script setup lang="ts">
const props = defineProps<{
  inspectionTo: string
  unpaidTo: string
  disabledInspection: boolean
  disabledUnpaid: boolean
  showTooltipUnpaid: boolean
  tooltipTextUnpaid?: string
}>()

// キーボード/クリックでの誤操作抑止
const blockClickWhenDisabled = (e: MouseEvent) => {
  if (props.disabledUnpaid) {
    e.preventDefault()
    e.stopPropagation()
  }
}
const blockKeyWhenDisabled = (e: KeyboardEvent) => {
  if (!props.disabledUnpaid) return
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
      :disabled="props.disabledInspection"
    >
      仕掛処理をする
    </v-btn>

    <v-tooltip
      :text="props.tooltipTextUnpaid"
      :disabled="!props.showTooltipUnpaid"
      :open-on-focus="false"
      location="top"
    >
      <template #activator="{ props: tooltipProps }">
        <!-- disabled の v-btn はマウスイベントを受けないため、span をアクティベータにする -->
        <span
          v-bind="tooltipProps"
          :tabindex="props.disabledUnpaid ? -1 : tooltipProps.tabindex"
          :role="props.disabledUnpaid ? 'presentation' : tooltipProps.role"
          :aria-disabled="props.disabledUnpaid ? 'true' : undefined"
          @keydown="blockKeyWhenDisabled"
          @click="blockClickWhenDisabled"
        >
          <v-btn
            color="primaryDark"
            variant="elevated"
            prepend-icon="mdi-credit-card-outline"
            :to="props.unpaidTo"
            :disabled="props.disabledUnpaid"
          >
            未払処理をする
          </v-btn>
        </span>
      </template>
    </v-tooltip>
  </div>
</template>
