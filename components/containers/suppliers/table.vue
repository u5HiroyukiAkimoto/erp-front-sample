<script setup lang="ts">
import type { SuppliersTableItem } from '@/components/containers/suppliers/types/table'

const isFetching = ref(false)

const items: SuppliersTableItem[] = [
  {
    id: 1,
    code: 11111,
    name: '取引先名1',
    jdlName: 'JDL取引先名XXXX',
    bankName: '銀行名XXXX',
    bankCode: '12345',
    branchName: '支店名XXXX',
    branchCode: '12345',
    accountType: 1,
    accountNumber: '12345',
    accountHolderKana: 'ﾀﾅｶ ﾀﾛｳ',
    phoneNumber: '000-0000-0000',
    address: '所在地住所が入ります',
    qualifiedBusinessCode: '12345',
    monthlyPaymentDueDate: 1,
    isInMutualAid: 1,
    remarks: '備考が入ります',
    createdAt: '2025-06-18T12:15:25',
    updatedAt: '2025-06-18T12:15:25',
  },
  {
    id: 2,
    code: 11111,
    name: '取引先名1',
    jdlName: 'JDL取引先名XXXX',
    bankName: '銀行名XXXX',
    bankCode: '12345',
    branchName: '支店名XXXX',
    branchCode: '12345',
    accountType: 1,
    accountNumber: '12345',
    accountHolderKana: 'ﾀﾅｶ ﾀﾛｳ',
    phoneNumber: '000-0000-0000',
    address: '所在地住所が入ります',
    qualifiedBusinessCode: '12345',
    monthlyPaymentDueDate: 1,
    isInMutualAid: 1,
    remarks: '備考が入ります',
    createdAt: '2025-06-18T12:15:25',
    updatedAt: '2025-06-18T12:15:25',
  },
]
</script>

<template>
  <UiSuppliersTable :items :loading="isFetching" />
</template>
