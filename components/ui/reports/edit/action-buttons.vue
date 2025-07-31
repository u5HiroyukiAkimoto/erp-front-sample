<script setup lang="ts">
const route = useRoute()
const reportsId = route.params.id as string
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" :to="`/reports/${reportsId}/inspection`">
      <v-icon left class="mr-2">mdi-check-circle</v-icon>
      仕掛処理をする
    </v-btn>

    <v-btn color="primaryDark" :to="`/reports/${reportsId}/unpaid`">
      <v-icon left class="mr-2">mdi-check-circle</v-icon>
      未払処理をする
    </v-btn>
  </div>
</template>
