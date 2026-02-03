<template>
  <NavBar />
  <div class="m-pdf">
    <div id="pdf"></div>
    <div style="width: 100%; height: 100%; overflow: auto; position: relative;">
        <viewer class="img-viewer" :images="[url]">
          <img :src="url" alt="" />
        </viewer>
    </div>
  </div>
</template>
<script setup>
  import { ref, onMounted } from 'vue'
  import Pdfh5 from 'pdfh5'
  import 'pdfh5/css/pdfh5.css'
  import { Notify } from 'vant'
  import { useRoute } from 'vue-router'
  import { down } from '@/api/newProject/erp.isinland'

  let route = useRoute()
  // down
  let pdfh5 = ref(null)
  const show = ref(true)
  let queryForm = ref({
    objectNo: '',
    objId: '',
    objNo: '',
    filePkid: '',
  })

  let showImg = ref(false)
  let showPdf = ref(false)

  let url = ref('')
  const init = () => {
    queryForm.value.objId = route.query.objId
    queryForm.value.filePkid = route.query.pkId
    queryForm.value.objNo = route.query.objNo
    queryForm.value.objectNo = route.query.objectNo
    down(queryForm.value)
      .then((res) => {
        if (res.code == 500)
          return Notify({ type: 'success', message: res?.msg || '查看失败' })
        let blob = new Blob([res.data], { type: res.headers['content-type'] })
        let fileUrl = URL.createObjectURL(blob)
        if (blob.type == 'image/png' || blob.type == 'image/jpeg') {
          url.value = fileUrl
          showImg.value = true
          return
        }
        showPdf.value = true
        if (blob.type == 'application/pdf') {
          pdfh5.value = new Pdfh5('#pdf', {
            pdfurl: fileUrl,
            goto: 1,
          })
        }
      })
      .catch((err) => {})
  }

  onMounted(() => {
    init()
  })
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
      height: 100vh;
      object-fit: fill;
    }
  }
  :deep(.pinch-zoom-container) {
    height: 100vh !important;
  }
  .m-pdf {
    width: 100vw;
    height: 100vh;
    position: relative;
    .img-viewer {
      > img {
        // width: 0;
      }
    }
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
