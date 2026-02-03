<template>
  <NavBar />
  <div
    class="m-pdf"
    @touchstart="longClickStart(item, i)"
    @touchend="longClickEnd"
  >
    <div id="pdf"></div>
  </div>
</template>
<script setup>
  import { ref, onBeforeMount, provide } from 'vue'
  import Pdfh5 from 'pdfh5'
  import 'pdfh5/css/pdfh5.css'
  import { Notify } from 'vant'
  import { useRoute } from 'vue-router'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  import { report } from '@/api/newProject/erp.isinland.js'

  let $route = useRoute()
  let pdfh5 = ref(null)
  let queryForm = ref({
    objectNo: '',
    orgCoNo: '',
    userNo: '',
    objId: '',
    objNo: '',
  })
  let title = ref('')

  onBeforeMount(() => {
    init()
  })

  const init = () => {
    queryForm.value.objId = $route.query.objId
    queryForm.value.objNo = $route.query.objNo
    queryForm.value.orgCoNo = getDefaultOrgCoNo()
    queryForm.value.text = $route.query.text
    queryForm.value.objectNo = $route.query.objectNo
    console.log('title', $route.query.title);
    
    title.value = $route.query.title || '合同预览'
    
    report(queryForm.value)
      .then((res) => {
        if (res.code == 500)
          return Notify({ type: 'success', message: res?.msg || '查看失败' })
        let blob = new Blob([res.data], { type: 'UTF-8' })
        let fileUrl = URL.createObjectURL(blob)
        pdfh5.value = new Pdfh5('#pdf', {
          pdfurl: fileUrl,
          goto: 1,
        })
      })
      .catch((err) => {
        console.log('err', err)
      })
  }
  provide('title', title)
</script>

<style lang="less" scoped>
  :deep(.pdfjs .pdfViewer) {
    padding: 0 !important;
  }
  :deep(.pdfjs .pdfViewer .pageContainer) {
    margin: 0;
    max-width: 100vw !important;
    max-height: 100vh !important;
    min-height: 100vh !important;
    img {
      width: 100vw;
      height: 100%;
      object-fit: contain;
    }
  }
  :deep(.pinch-zoom-container) {
    height: 100vh !important;
  }
  .m-pdf {
    width: 100vw;
    height: 100%;
    position: relative;
    .van-icon {
      position: absolute;
      top: 0;
      left: 10px;
      z-index: 100;
    }
  }
  ::v-deep {
    .van-icon-arrow-left {
      &::before {
        color: #000 !important;
      }
    }
  }
</style>
