<template>
  <van-popup v-model:show="showPopup" position="center" :style="{ height: '50%', width: '100%' }">
    <van-picker
      title="预览模板选择"
      :columns="columns"
      @confirm="onConfirm"
      @cancel="hide"
      :columns-field-names="{ text: 'templateName', value: 'templateFile' }"
      value-key="templateName"
    />
  </van-popup>
</template>

<script>
  export default {
    name: 'ReportTemplate',
  }
</script>

<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'

  const columns = ref([])
  const showPopup = ref(false)
  const router = useRouter()
  const params = ref({})

  const onConfirm = (item) => {
    router.push({path: '/pdforder', query: { ...params.value, text: item.templateFile } })
    showPopup.value = false
  }

  const show = (data, {objNo, objId, objectNo}) => {
    columns.value = data
    params.value = {objNo, objId, objectNo}
    showPopup.value = true
  }

  const hide = () => {
    showPopup.value = false
  }

  defineExpose({
    show,
    hide,
  })
</script>