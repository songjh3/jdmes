import { ref, reactive } from 'vue'

export function usePagination(defaultPageSize = 20) {
  const pagination = reactive({
    current: 1,
    pageSize: defaultPageSize,
    total: 0,
    showSizeChanger: true,
    showQuickJumper: true,
    pageSizeOptions: ['10', '20', '30', '50', '100'],
    showTotal: (total) => `共 ${total} 条`,
  })

  function onPageChange(pag) {
    pagination.current = pag.current ?? pagination.current
    pagination.pageSize = pag.pageSize ?? pagination.pageSize
  }

  function resetPage() {
    pagination.current = 1
  }

  return { pagination, onPageChange, resetPage }
}
