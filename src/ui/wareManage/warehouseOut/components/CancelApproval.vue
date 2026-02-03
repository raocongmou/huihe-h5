<template>
  <van-dialog
    v-model:show="showPopup"
    position="center"
    title="撤销原因"
    @confirm="handleConfirm"
    show-cancel-button
  >
    <van-field
      type="textarea"
      v-model="cancelReason"
      class="border-bottom: 1px solid rgb(134, 154, 232);"
    />
  </van-dialog>
</template>

<script setup>
  import { ref, reactive } from 'vue'
  import { Notify } from 'vant'
  import { cancelOa } from '@/api/newProject/erp.orders'

  const showPopup = ref(false)
  const cancelReason = ref('')
  let form = reactive({})
  const emits = defineEmits(['handleCancelOa'])
  const show = (params) => {
    form = params
    showPopup.value = true
  }
  const close = () => {
    showPopup.value = false
  }
  const handleConfirm = () => {
    let params = {
      text: cancelReason.value,
      objectNo: form.objectNo,
      objId: form.objId,
      objNo: form.objNo,
    }
    cancelOa(params).then((res) => {
      Notify({ type: 'success', message: res.msg })
      close()
      emits('handleCancelOa')
    })
  }

  defineExpose({ show, close })
</script>
