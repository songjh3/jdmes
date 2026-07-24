<template>
  <a-modal
    :open="visible"
    :title="title"
    :confirm-loading="submitting"
    :width="width"
    :destroy-on-close="true"
    @ok="onOk"
    @cancel="onCancel"
  >
    <a-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      :label-col="{ span: 6 }"
      :wrapper-col="{ span: 18 }"
    >
      <slot />
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  title: { type: String, default: '' },
  submitting: { type: Boolean, default: false },
  width: { type: Number, default: 600 },
  rules: { type: Object, default: () => ({}) },
  formData: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['ok', 'cancel'])

const formRef = ref()

function onOk() {
  formRef.value?.validate().then(() => {
    emit('ok')
  })
}

function onCancel() {
  emit('cancel')
}
</script>
