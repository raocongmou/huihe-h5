<template>
  <van-dialog
    class="cacel-apply-textarea"
    v-model:show="showDialog"
    title="撤销原因"
    @confirm="handleConfirm"
    show-cancel-button
  >
    <van-field type="textarea" v-model="form.text" border />
  </van-dialog>
</template>

<script>
  export default {
    name: 'CancelApply',
  }
</script>

<script setup>
  import { ref, reactive } from 'vue'
  import { cancelOa } from '@/api/newProject/erp.warehouse'
  import { Notify } from 'vant'

  const showDialog = ref(false)
  const form = reactive({
    text: '',
    objectNo: '',
    objId: '',
    objNo: '',
  })

  const emits = defineEmits(['handleConfirm'])
  const show = (params) => {
    form.objectNo = params.objectNo
    form.objNo = params.contractNumber
    form.objId = params.primaryKey
    showDialog.value = true
  }
  const hide = () => {
    showDialog.value = false
  }
  const handleConfirm = () => {
    if(!form.text) {
      Notify({ type: 'warning', message: '请输入撤销原因' })
      return
    }
    cancelOa(form)
      .then(({ code, msg }) => {
        if (code === 0) {
          Notify({ type: 'success', message: msg })
          emits('handleConfirm')
        }
      })
      .catch((err) => {
        console.log('err', err)
      })
  }

  defineExpose({
    show,
    hide,
  })
</script>

<style lang="less">
  .cacel-apply-textarea textarea.van-field__control {
    border: 1px solid #dfe6ec !important;
  }
</style>
