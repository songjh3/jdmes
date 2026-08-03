import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { usePagination } from './usePagination'

export function useTableData(fetchFn, defaultParams = {}) {
  const tableData = ref([])
  const loading = ref(false)
  const { pagination, onPageChange, resetPage } = usePagination()
  let lastParams = {}

  async function loadData(params) {
    if (params) lastParams = params
    loading.value = true
    try {
      const queryParams = {
        page: pagination.current,
        pageSize: pagination.pageSize,
        ...defaultParams,
        ...lastParams,
      }
      const res = await fetchFn(queryParams)
      // 兼容不同后端响应格式，并保证 tableData 始终为数组
      let rows = res?.records ?? res?.data?.records ?? res?.data ?? []
      if (!Array.isArray(rows)) rows = []
      tableData.value = rows
      pagination.total = Number(res?.total ?? res?.data?.total ?? 0) || 0
    } catch (err) {
      message.error('加载数据失败')
    } finally {
      loading.value = false
    }
  }

  // 翻页/改每页条数时自动重新加载数据，并保留当前搜索条件
  function handlePageChange(pag) {
    onPageChange(pag)
    loadData()
  }

  function onSearch(params) {
    resetPage()
    loadData(params)
  }

  function onRefresh() {
    loadData()
  }

  return {
    tableData,
    loading,
    pagination,
    loadData,
    onSearch,
    onRefresh,
    onPageChange: handlePageChange,
    resetPage,
  }
}
