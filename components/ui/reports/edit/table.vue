<script setup lang="ts">
import { REPORTS_EDIT_TABLE_HEADERS } from '@/constants/reports/edit/table'
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'
import dayjs from 'dayjs'

type Props = {
  records: ConstructionFinancialData[]
  loading?: boolean
  remarksEditable?: boolean
}

withDefaults(defineProps<Props>(), {
  remarksEditable: false,
})

type Emits = {
  editRemarks: [id: number]
}
const emit = defineEmits<Emits>()
const editFlag = ref(false)
const editRemarks = (id: number) => {
  emit('editRemarks', id)
  editFlag.value = false
}
</script>

<template>
  <v-data-table :items="records" :loading :headers="REPORTS_EDIT_TABLE_HEADERS">
    <template #loading>
      <v-skeleton-loader type="table-row@1" />
    </template>

    <template #[`item.isDone`]="{ item }">
      <v-chip
        :color="item.isDone ? 'success' : 'warning'"
        size="small"
        class="text-capitalize"
      >
        {{ item.isDone ? '完了' : '未完了' }}
      </v-chip>
    </template>

    <template #[`item.salesAmount`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.salesAmount.toLocaleString()
      }}</span>
    </template>

    <template #[`item.outsourcingCost`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.outsourcingCost.toLocaleString()
      }}</span>
    </template>

    <template #[`item.outsourcingCumulative`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.outsourcingCumulative.toLocaleString()
      }}</span>
    </template>

    <template #[`item.outsourcingUnpaid`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.outsourcingUnpaid.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialCost`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialCost.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialCumulative`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialCumulative.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialUnpaid`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialUnpaid.toLocaleString()
      }}</span>
    </template>

    <template #[`item.profitMargin`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.profitMargin.toLocaleString()
      }}</span>
    </template>

    <template #[`item.recordingDate`]="{ item }">
      <span class="text-nowrap text-right block">{{
        dayjs(item.recordingDate).format('YYYY/MM')
      }}</span>
    </template>

    <template #[`item.remarks`]="{ item }">
      <template v-if="remarksEditable && editFlag">
        <div class="flex items-center py-2">
          <v-textarea
            v-model="item.remarks"
            color="primaryDark"
            variant="outlined"
            auto-grow
            class="flex-grow"
          />
          <font-awesome-icon
            class="ml-1 text-primary-dark"
            icon="fas fa-floppy-disk"
            @click="editRemarks(item.id)"
          />
        </div>
      </template>

      <template v-else>
        {{ item.remarks }}
        <font-awesome-icon
          v-if="remarksEditable"
          class="ml-1 text-primary-dark"
          icon="fas fa-pen-to-square"
          @click="editFlag = true"
        />
      </template>
    </template>
  </v-data-table>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
