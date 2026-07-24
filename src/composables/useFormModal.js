import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'

export function useFormModal(options) {
  const visible = ref(false)
  const submitting = ref(false)
  const formData = reactive({})
  const editId = ref(null)

  function open(data) {
    if (data) {
      Object.assign(formData, data)
      editId.value = data.id
    } else {
      resetForm()
      editId.value = null
    }
    visible.value = true
  }

  function close() {
    visible.value = false
    resetForm()
  }

  function resetForm() {
    Object.keys(formData).forEach((k) => delete formData[k])
    editId.value = null
  }

  async function handleSubmit() {
    submitting.value = true
    try {
      await options.onSubmit(formData)
      message.success(editId.value ? '更新成功' : '创建成功')
      close()
      options.onSuccess?.()
    } catch (err) {
      message.error(err?.message || '操作失败，请重试')
    } finally {
      submitting.value = false
    }
  }

  return {
    visible,
    submitting,
    formData,
    editId,
    open,
    close,
    handleSubmit,
  }
}
