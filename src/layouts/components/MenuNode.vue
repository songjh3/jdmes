<template>
  <a-sub-menu v-if="item.children && item.children.length" :key="item.key">
    <template #title>
      <component :is="item.icon" v-if="item.icon" />
      <span><template v-for="(part, i) in labelParts" :key="i"><span v-if="part.hl" class="menu-match">{{ part.text }}</span><template v-else>{{ part }}</template></template></span>
    </template>
    <template v-for="child in item.children" :key="child.key">
      <MenuNode :item="child" :keyword="keyword" />
    </template>
  </a-sub-menu>
  <a-menu-item v-else :key="item.key">
    <component :is="item.icon" v-if="item.icon" />
    <span><template v-for="(part, i) in labelParts" :key="i"><span v-if="part.hl" class="menu-match">{{ part.text }}</span><template v-else>{{ part }}</template></template></span>
  </a-menu-item>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: { type: Object, required: true },
  keyword: { type: String, default: '' },
})

// 拆分为高亮片段，命中文字用 .menu-match 标色
const labelParts = computed(() => {
  const kw = props.keyword.trim()
  const label = props.item.label || ''
  if (!kw) return [label]
  const idx = String(label).toLowerCase().indexOf(kw.toLowerCase())
  if (idx === -1) return [label]
  return [
    label.slice(0, idx),
    { text: label.slice(idx, idx + kw.length), hl: true },
    label.slice(idx + kw.length),
  ]
})
</script>

<style scoped lang="less">
.menu-match {
  color: #ffd666;
}
</style>
