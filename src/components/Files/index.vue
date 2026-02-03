<template>
  <van-popup 
    v-model:show="showPopup" 
    position="bottom"
    style="width: 100%; height: 100%;"
  >
  
    <TitleBar leftArrow title="附件" @onClickLeft="onClickLeft" />
    <div class="detail-file">
      <div class="file">
        <div class="update-load">
          <van-uploader
            :after-read="uploadFile"
            multiple
            class="class_uploader"
            :accept="phone ? '*/*' : ''"
          >
            <van-button
              icon="plus"
              type="primary"
              color="#2394f2"
              size="small"
            >
              上传文件
            </van-button>
          </van-uploader>
        </div>
        <template
          v-for="(item, index) in fileItems"
          :key="index"
        >
          <van-form>
            <van-row>
              <van-col span="24">
                <FieldSelect 
                  class="file-type"
                  v-model="item.flag4"
                  fieldName="flag4"
                  :readonly="hasPkId(item.pkId)"
                  :right-icon="hasPkId(item.pkId) ? '' : 'edit'"
                  label-width="125"
                  :label="index + 1 + '.' + '附件类型'"
                  :columns="flag4List"
                />
              </van-col>
              <van-col span="24">
                <van-field
                  type="textarea"
                  autosize
                  :rows="1"
                  label="文件名称"
                  label-width="68"
                  readonly
                  v-model="item.fileDesc"
                />
              </van-col>
              <van-col span="24">
                <FieldSelect 
                  v-model="item.flag1"
                  fieldName="flag1"
                  :readonly="hasPkId(item.pkId)"
                  :right-icon="hasPkId(item.pkId) ? '' : 'edit'"
                  label-width="105"
                  label="作废"
                  :columns="flag1List"
                />
              </van-col>
              <van-col span="24">
                <van-field
                  label="上传人"
                  v-model="item.empName"
                  readonly
                  label-width="68"
                />
              </van-col>
              <van-col span="24">
                <van-field
                  label="上传时间"
                  v-model="item.impDate"
                  readonly
                  label-width="68"
                />
              </van-col>
              <van-col span="24">
                <van-field
                  :ref="(el) => setRemarkRefMap(el, 'remarkRef' + index)"
                  label="备注"
                  v-model="item.remark"
                  :readonly="hasPkId(item.pkId)"
                  :right-icon="hasPkId(item.pkId) ? '' : 'edit'"
                  label-width="68"
                  @click-right-icon="remarkRefs['remarkRef' + index].focus()"
                />
              </van-col>
              <van-cell title="操作行">
                <template #right-icon>

                  <van-button
                    v-if="!hasPkId(item.pkId)"
                    color="#18a0fb"
                    icon="eye" 
                    size="small"
                    text="保存"
                    @click="handleSaveFile(item)"
                    style="height: 26px; margin-left: 5px;"
                  />
                  <van-button
                    v-if="!hasPkId(item.pkId)"
                    color="#18a0fb"
                    icon="eye" 
                    size="small"
                    text="取消"
                    @click="handleCancelFile(index)"
                    style="height: 26px; margin-left: 5px;"
                  />
                  <van-button
                    v-if="hasPkId(item.pkId)"
                    color="#18a0fb"
                    icon="eye" 
                    size="small"
                    text="预览"
                    @click="handlePreviewFile(index)"
                    style="height: 26px; margin-left: 5px;"
                  />
                  <van-button
                    v-if="hasPkId(item.pkId)"
                    color="#18a0fb"
                    icon="eye" 
                    size="small"
                    text="作废"
                    @click="handleCancellation(index, item)"
                    style="height: 26px; margin-left: 5px;"
                  />
                  <van-button
                    v-if="hasPkId(item.pkId)"
                    color="#18a0fb"
                    icon="bell" 
                    size="small"
                    text="推送下载"
                    @click="handleSendWechat(item, index)"
                    style="height: 26px; margin-left: 5px;"
                  />
                  <van-button
                    v-if="hasPkId(item.pkId)"
                    color="#e85452"
                    icon="delete" 
                    size="small"
                    text="删除"
                    @click="handleDeleteFile(item)"
                    style="height: 26px; margin-left: 5px;"
                  />
                </template>
              </van-cell>
            </van-row>
          </van-form>
        </template>
      </div>
      <FileViewer ref="fileViewRef" />
      <van-empty
        v-if="fileItems.length == 0"
        image="/images/empty.png"
        image-size="80"
        description="暂无附件"
      />
    </div>
  </van-popup>
</template>

<script>
  export default {
    name: 'Files',
  }
</script>

<script setup>
  import { ref, provide, computed, onMounted, reactive } from 'vue'
  import { Dialog, Notify } from 'vant'
  import { 
    upload, 
    sendWechatFile, 
    getFilesList, 
    saveFiles, 
    downloadFile,
    deleteFile,
    cancelFile,
  } from '@/api/newProject/erp.file'

  const formData = ref({
    objectNo: '',
    objId: '',
    objNo: '',
  })
  const fileItems = ref([])
  const showPopup = ref(false) 
  const fileViewRef = ref()
  const list = [
    { value: 0, label: '其他' },
    { value: 1, label: '已双签合同' },
    { value: 2, label: '非格式合同模板' },
  ]
  const listVD05 = [
    { value: 0, label: '营业执照' },
    { value: 1, label: '身份证正面' },
    { value: 2, label: '身份证反面' },
  ]
  const listRE02 = [
    { value: 0, label: '其他' },
    { value: 1, label: '银行回单' },
  ]
  const listSD01 = [
    { value: 0, label: '其他' },
    { value: 1, label: '提单' },
  ]
  const listPM07 = [
    { value: 0, label: '其他' },
    { value: 1, label: '送货签收/过磅单' },
    { value: 5, label: '质检报告' },
  ]
  const listPM08 = [
    { value: 0, label: '其他' },
    { value: 1, label: '收货确认函' },
  ]
  const listPM09 = [
    { value: 0, label: '其他' },
    { value: 1, label: '双签的采购合同' },
    { value: 2, label: '供应商的营业执照' },
  ]
  const listPM02 = [
    { value: 0, label: '其他' },
    { value: 1, label: '已双签合同' },
    { value: 2, label: '非格式合同模板' },
    { value: 3, label: '采购比价表' },
  ]
  const listPM02A = [
    { value: 0, label: '其他' },
    { value: 1, label: '物资申购单' },
  ]
  const listPDT = [
    { value: 0, label: '其他' },
  ]
  const flag4List = ref([])
  const flag1List = [
    { label: '是', value: 1 },
    { label: '否', value: 0 },
  ]
  let remarkRefs = reactive({})
  const setRemarkRefMap = (el, item) => {
    if (el && item) {
      remarkRefs[item] = el
    }
  }
  const hasPkId = computed(() => (pkId) => {
    return pkId || pkId == 0
  })
  const phone = ref()
  const isPhone = () => {
    let ua = navigator.userAgent.toLowerCase()
    if(ua.indexOf('android') != -1) {
      phone.value = true
    } else if(ua.indexOf('iphone') != -1) {
      phone.value = false
    }
  }

  onMounted(() => {
    isPhone()
  })

  // 保存
  const handleSaveFile = async (row) => {
    console.log('保存', row);
    
    const { code } = await saveFiles({
      objectNo: formData.value.objectNo,
      objNo: formData.value.objNo,
      objId: formData.value.objId,
      webUuid: row.webUuid,
      flag4: row.flag4,
      flag1: row.flag1,
      remark: row.remark,
    })
    if (code === 0) {
      Notify({
        type: 'success',
        message: '保存成功',
      })
      getFilesListApi()
    }
  }
  
  // 取消
  const handleCancelFile = (index) => {
    fileItems.value.splice(index, 1)
  }
  
  // 作废
  const handleCancellation = async (index, row) => {
    Dialog.confirm({
      title: '温馨提示：',
      message: '确认要作废该附件?',
    })
      .then(() => {
        cancelFile(row).then((res) => {
          if (res.code === 0) {
            Notify({
              type: 'success',
              message: '作废成功',
            })
            getFilesListApi()
          }
        })
      })
      .catch((err) => {
        console.log(err)
      })
  }

  // 预览
  const handlePreviewFile = async (index) => {
    const params = {
      filePkid: fileItems.value[index].pkId,
      objNo: formData.value.objNo,
      objId: formData.value.objId,
      objectNo: formData.value.objectNo,
    }
    const { status, data, headers } = await downloadFile(params)
    if(status === 200) {
      let blob = new Blob([data], { type: headers['content-type'] })
      fileViewRef.value.show(URL.createObjectURL(blob), headers.filename)
    }
  }

  // 推送
  const handleSendWechat = async (item, index) => {
    const { code, msg } = await sendWechatFile({
      objectNo: item.objectNo,
      objNo: item.objNo,
      objId: item.objId,
      filePkid: item.pkId,
    })
    if (code === 0) {
      Notify({
        type: 'success',
        message: msg,
      })
    }
  }
  // 文件上传
  const uploadFile = (files) => {
    if (files && files.length > 1) {
      files.forEach((item) => {
        const form = new FormData()
        form.append('file', item.file)
        upload(form)
          .then((res) => {
            let resFileList = res.data
            let newFileItem = {
              empName: resFileList.userName,
              empNo: '',
              fileDesc: resFileList.fileDesc,
              flag4: 0,
              flag1: 0,
              impDate: '',
              objId: null,
              objNo: '',
              objectNo: formData.value.objectNo,
              pkId: null,
              webUuid: resFileList.fileId,
              remark: '',
            }
            fileItems.value.unshift(newFileItem)
          })
          .catch((err) => {
            console.log(err)
          })
      })
    } else {
      const form = new FormData()
      form.append('file', files.file)
      upload(form)
        .then((res) => {
          let resFileList = res.data
          let newFileItem = {
            empName: resFileList.userName,
            empNo: '',
            fileDesc: resFileList.fileDesc,
            flag4: 0,
            flag1: 0,
            impDate: '',
            objId: null,
            objNo: '',
            objectNo: formData.value.objectNo,
            pkId: null,
            webUuid: resFileList.fileId,
            remark: '',
          }
          fileItems.value.unshift(newFileItem)
        })
        .catch((err) => {
          console.log(err)
        })
    }
  }

  // 删除文件选项
  const handleDeleteFile = (row) => {
    Dialog.confirm({
      title: '提示',
      message: '确认删除当前附件吗?',
    })
      .then(() => {
        deleteFile(row).then((res) => {
          if (res.code === 0) {
            Notify({
              type: 'success',
              message: '删除成功',
            })
            getFilesListApi()
          }
        })
      })
      .catch((res) => {})
  }
  const getFilesListApi = async() => {
    let res = await getFilesList(formData.value)
    fileItems.value = res.data
  }
  const show = (file) => {
    formData.value = Object.assign({}, file)
    flag4List.value = formData.value.objectNo === 'PM02A'
    ? listPM02A 
    : formData.value.objectNo === 'PM02'
    ? listPM02
    : formData.value.objectNo === 'VD05_A'
    ? listVD05
    : formData.value.objectNo === 'VD05'
    ? listVD05
    : formData.value.objectNo === 'VD06_A'
    ? listVD05
    : formData.value.objectNo === 'VD06'
    ? listVD05
    : formData.value.objectNo === 'RE02'
    ? listRE02
    : formData.value.objectNo === 'SD01'
    ? listSD01
    : formData.value.objectNo === 'SD16'
    ? listSD01
    : formData.value.objectNo === 'PM07'
    ? listPM07
    : formData.value.objectNo === 'PM08'
    ? listPM08
    : formData.value.objectNo === 'PM09'
    ? listPM09
    : formData.value.objectNo === 'PDT11'
    ? listPDT
    : formData.value.objectNo === 'PDT12'
    ? listPDT
    : formData.value.objectNo === 'PDT13'
    ? listPDT
    : list
    getFilesListApi()
    showPopup.value = true
  }

  const onClickLeft = () => {
    hide()
  }

  const hide = () => {
    showPopup.value = false
  }
  provide('title', '附件')

  defineExpose({
    show,
    hide,
  })
</script>

<style scoped lang="less">
  .file {
    margin-top: 10px;
  }
  .detail-file {
    height: calc(100% - 30px);
    overflow: auto;
  }
  .update-load {
    width: 100%;
    .update-tip {
      margin: auto;
      margin-top: 5px;
      width: calc(100% - 0.8rem);
      font-size: 12px;
      color: red;
      .span {
        color: red;
      }
    }
  }
  .class_uploader {
    width: 100vw;
    height: 31.98px;
    display: flex;
    justify-content: center;
    .van-button {
      height: 31.98px;
      display: inline-block;
      width: 100%;
    }
  }
  :deep(.van-uploader__input-wrapper) {
    width: calc(100vw - 0.8rem);
    margin: auto;
    height: 31.98px;
    display: flex;
  }
  ::v-deep(.van-button--mini) {
    width: 46px;
  }
</style>
