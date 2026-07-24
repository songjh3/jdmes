import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { usePagination } from './usePagination'

export function useTableData(fetchFn, defaultParams = {}) {
  const tableData = ref([])
  const loading = ref(false)
  const { pagination, onPageChange, resetPage } = usePagination()

  async function loadData(params) {
    loading.value = true
    try {
      const queryParams = {
        page: pagination.current,
        pageSize: pagination.pageSize,
        ...defaultParams,
        ...params,
      }
      const res = await fetchFn(queryParams)
      // 兼容不同后端响应格式
      tableData.value = res.records || res.data?.records || res.data || []
      pagination.total = res.total || res.data?.total || 0
    } catch (err) {
      message.error('加载数据失败')
    } finally {
      loading.value = false
    }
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
    onPageChange,
    resetPage,
  }
}
