import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const collapsed = ref(false)
  const pageTitle = ref('MES生产管理系统')

  function toggleCollapsed() {
    collapsed.value = !collapsed.value
  }

  function setPageTitle(title) {
    pageTitle.value = title
  }

  return { collapsed, pageTitle, toggleCollapsed, setPageTitle }
})
