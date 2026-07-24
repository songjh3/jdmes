<template>
  <a-tag :color="color">{{ text }}</a-tag>
</template>

<script setup>
import { computed } from 'vue'
import { STATUS_COLOR_MAP } from '@/utils/constants'

const props = defineProps({
  status: { type: String, default: '' },
  colorMap: { type: Object, default: () => STATUS_COLOR_MAP },
})

const color = computed(() => props.colorMap[props.status] || 'default')
const text = computed(() => props.status || '-')
</script>
