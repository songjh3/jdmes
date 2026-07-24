<template>
  <a-table
    :data-source="dataSource"
    :columns="columns"
    :loading="loading"
    :pagination="pagination"
    :row-key="rowKey"
    :scroll="scroll"
    :bordered="bordered"
    size="middle"
    @change="onChange"
  >
    <template v-for="slotName in Object.keys($slots)" :key="slotName" #[slotName]="params">
      <slot :name="slotName" v-bind="params" />
    </template>
    <template #emptyText>
      <a-empty description="暂无数据" />
    </template>
  </a-table>
</template>

<script setup>
const props = defineProps({
  dataSource: { type: Array, default: () => [] },
  columns: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  pagination: { type: Object, default: null },
  rowKey: { type: String, default: 'id' },
  scroll: { type: Object, default: null },
  bordered: { type: Boolean, default: true },
})

const emit = defineEmits(['change'])

function onChange(pagination) {
  emit('change', pagination)
}
</script>

<style scoped>
:deep(.ant-table-wrapper) {
  background: #fff;
  border-radius: 6px;
}
</style>
