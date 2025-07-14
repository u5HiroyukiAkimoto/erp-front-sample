<script setup lang="ts">
import { ROLES_OPTIONS } from '~/constants/roles/form'
import type { RoleFormData } from '@/stores/roles/types'

const formData = defineModel<RoleFormData>({
  default: {
    name: '',
    creditDebitAccess: false,
    reportAccess: false,
    inventoryAccess: false,
    editOrderAccess: false,
    transferOrderAccess: false,
    corporateMasterAccess: false,
    departmentMasterAccess: false,
    budgetAccess: false,
    constructionAccess: false,
    storageAccess: false,
    systemAdminAccess: false,
  },
})

const emit = defineEmits(['submit', 'cancel'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'administrators-roles-new')

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.name"
        :required="true"
        readonly
        label="グループ名称"
        tooltip="グループ名称を入力"
        placeholder="例: 権限グループ1"
        class="lg:border-l lg:border-r border-t"
      />

      <UiRolesFormBaseRollFiled
        :required="true"
        label="権限付与"
        tooltip="権限付与を選択"
        class="lg:col-span-2 border-b lg:border-r lg:border-l border-t"
      >
      <!-- 
      MEMO: 
      - チェックボックスを表示させる
      - 項目はstores/roles/types.tsのRoleFormDataに定義されている
      - defineModelで定義する
      -->

        <template v-for="option in ROLES_OPTIONS" :key="option.value">
          <UiRolesFormIconCheckbox
            v-model="formData[option.value]"
            :label="option.label"
            :icon="option.icon"
            :tooltip="option.tooltip"
            class="mb-2 mr-2"
          />
        </template>
      </UiRolesFormBaseRollFiled>

      <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
        <v-btn color="gray" @click="emit('cancel')">キャンセル</v-btn>
        <v-btn color="primaryDark" type="submit">
          {{ isNewPage ? '登録' : '更新' }}
        </v-btn>
      </div>
    </div>
  </form>
</template>
