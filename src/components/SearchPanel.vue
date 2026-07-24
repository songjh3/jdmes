<template>
  <a-card class="search-panel" :bordered="false" :body-style="{ padding: '16px 24px' }">
    <a-form layout="inline" :model="searchModel" @finish="onSearch" class="search-form">
      <slot />
      <a-form-item>
        <a-space>
          <a-button type="primary" html-type="submit">查询</a-button>
          <a-button @click="onReset">重置</a-button>
          <a-button @click="onRefresh">刷新</a-button>
        </a-space>
      </a-form-item>
      <div v-if="$slots.actions" class="search-actions">
        <slot name="actions" />
      </div>
    </a-form>
  </a-card>
</template>

<script setup>
const props = defineProps({
  searchModel: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['search', 'reset', 'refresh'])

function onSearch(values) {
  emit('search', values)
}

function onReset() {
  emit('reset')
}

function onRefresh() {
  emit('refresh')
}
</script>

<style scoped>
.search-panel {
  margin-bottom: 16px;
  border-radius: 6px;
}
.search-form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}
.search-actions {
  margin-left: auto;
  display: flex;
  gap: 8px;
}
</style>
