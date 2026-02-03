<template>
  <van-popup 
    v-model:show="showPopup" 
    closeable 
    position="left" 
    class="file-viewer"
    :style="{ height: '100%', width: '100%' }"
  >
    <TitleBar :title="decodeURIComponent(form.filename)" />
    <PDFViewer v-if="pdfType.includes(suffix)"  :url="form.url" />
    <ImageViewer v-if="imageType.includes(suffix)" :url="form.url" />
    <WordViewer v-else-if="wordType.includes(suffix)" :url="form.url" />
    <ExcelViewer v-else-if="excelType.includes(suffix)" :url="form.url" />
    <PPTViewer v-else-if="pptType.includes(suffix)" :url="form.url" />
    <TextViewer v-else-if="textType.includes(suffix)" :url="form.url" />
    <VanEmpty v-else-if="!emptyType.includes(suffix)" image="error" description="不支持当前格式预览，敬请期待!" />
  </van-popup>
</template>

<script>
  export default {
    name: 'FileViewer',
  }
</script>

<script setup>
  import PDFViewer from './components/PDFViewer.vue'
  import ImageViewer from './components/ImageViewer.vue'
  import WordViewer from './components/WordViewer.vue'
  import ExcelViewer from './components/ExcelViewer.vue'
  import PPTViewer from './components/PPTViewer.vue'
  import TextViewer from './components/TextViewer.vue'
  import { ref } from 'vue'

  const showPopup = ref(false)
  const form = ref({
    filename: '',
    url: '',
  })
  const suffix = ref()
  const pdfType = ['pdf']
  const imageType = ['png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp', 'ico']
  const wordType = ['docx', 'doc']
  const excelType = ['xlsx', 'xls']
  const pptType = ['pptx', 'ppt']
  const textType = ['txt']
  const emptyType = [...pdfType, ...imageType, ...wordType, ...excelType, ...pptType]

  const show = (url, filename) => {
    form.value.url = url
    form.value.filename = filename
    const suffixLen = form.value.filename.split('.').length
    suffix.value = form.value.filename.split('.')[suffixLen - 1].toLowerCase()
    showPopup.value = true
  }

  const close = () => {
    showPopup.value = false
  }

  defineExpose({
    show,
    close
  })

</script>


<style lang="less">
  .van-popup.van-popup--left.file-viewer {
    .van-popup__close-icon--top-right {
      top: 8px !important;
      right: 8px !important;
    }
  }
</style>