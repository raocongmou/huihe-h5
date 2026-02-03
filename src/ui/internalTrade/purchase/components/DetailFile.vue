<template>
  <div :class="[btnCancelShow ? 'actives' : '', 'detail-file']">
    <div class="file">
      <div class="update-load" v-if="!readonly">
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
        <div class="update-tip">
          <pre style="color: red; font-family:'Microsoft YaHei';">
1.格式合同提交时控制，必须上传采购比价表，否则提交报错；提</pre>
          <pre style="color: red; font-family:'Microsoft YaHei';">交成功后附件同步OA</pre>
          <pre style="color: red; font-family:'Microsoft YaHei';">
2.非格式合同提交时控制，必须上传非格式合同和采购比价表，否</pre>
          <pre style="color: red; font-family:'Microsoft YaHei';">则提交报错；提交成功后附件同步OA</pre>
          <pre style="color: red; font-family:'Microsoft YaHei';">
3.非格式合同模版如上传文件是PDF格式，可以实现线上用印并自</pre>
          <pre style="color: red; font-family:'Microsoft YaHei';">
动回传双签合同到【附件】页，其他附格式只能先走线下用印并人</pre>
          <pre style="color: red; font-family:'Microsoft YaHei';">
工上传双签合同</pre>
        </div>
      </div>
      <template
        v-for="(item, index) in formData.fileItems"
        :key="index"
       >
        <van-form>
          <van-row>
            <van-col span="24">
              <FieldSelect 
                class="file-type"
                v-model="item.flag4"
                fieldName="flag4"
                :readonly="readonly"
                :right-icon="readonly ? '' : 'edit'"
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
                :readonly="readonly"
                :right-icon="readonly ? '' : 'edit'"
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
                :readonly="readonly"
                :right-icon="readonly ? '' : 'edit'"
                label-width="68"
                @click-right-icon="remarkRefs['remarkRef' + index].focus()"
              />
            </van-col>
            <van-cell title="操作行">
              <template #right-icon>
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
                  icon="bell" 
                  size="small"
                  text="推送下载"
                  @click="handleSendWechat(item, index)"
                  style="height: 26px; margin-left: 5px;"
                />
                <van-button
                  v-if="!readonly"
                  color="#e85452"
                  icon="delete" 
                  size="small"
                  text="删除"
                  @click="handleDeleteFile(index)"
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
      v-if="formData.fileItems.length == 0"
      image="/images/empty.png"
      image-size="80"
      description="暂无附件"
    />
  </div>
</template>

<script setup>
  import { ref, watch, onMounted, computed, reactive } from 'vue'
  import { Dialog, Notify } from 'vant'
  import { updateFile } from '@/api/erp.isinland'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'
  import { upload, sendWechatFile, downloadFile } from '@/api/newProject/erp.file'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: {},
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    btnCancelShow: {
      type: Boolean,
      default: false,
    },
    editStatus: {
      type: Boolean,
      default: false,
    },
  })
  
  const emits = defineEmits(['update:modelValue'])
  const fileViewRef = ref(null)
  const formData = ref({ ...props.modelValue })
  const flag4List = [
    { value: 0, label: '其他' },
    { value: 1, label: '已双签合同' },
    { value: 2, label: '非格式合同模板' },
    { value: 3, label: '采购比价表' },
  ]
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
              objectNo: ObjectNoTypeConstant.PM02,
              pkId: null,
              webUuid: resFileList.fileId,
              remark: '',
            }
            formData.value.fileItems.unshift(newFileItem)
            if (props.editStatus === 'view') {
              updateFileAfter('update', newFileItem)
            }
            emits('update:modelValue', formData.value)
          })
          .catch()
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
            objectNo: ObjectNoTypeConstant.PM02,
            pkId: null,
            webUuid: resFileList.fileId,
            remark: '',
          }
          formData.value.fileItems.unshift(newFileItem)
          if (props.editStatus === 'view') {
            updateFileAfter('update', newFileItem)
          }
          emits('update:modelValue', formData.value)
        })
        .catch()
    }
  }

  const updateFileAfter = (type, fileItem) => {
    let tempForm = {}
    if (type === 'update') {
      let fileList = []
      fileList[0] = fileItem
      tempForm = {
        docEntry: formData.value.docEntry,
        isNo: formData.value.poNo,
        fileItems: fileList,
        filterFileItems: [],
      }
    } else {
      let filterFileItems = []
      filterFileItems[0] = fileItem
      tempForm = {
        docEntry: formData.value.docEntry,
        isNo: formData.value.poNo,
        filterFileItems,
        fileItems: [],
      }
    }
    updateFile(tempForm)
      .then((res) => {
        if (res.code === 1) {
          Notify({
            type: 'success',
            message: type === 'update' ? '文件修改成功!' : '文件删除成功!',
          })
        } else {
          Notify({
            type: 'danger',
            message: type === 'update' ? '文件修改失败!' : '文件删除失败!',
          })
        }
      })
      .catch((err) => {
        Notify({
          type: 'danger',
          message: type === 'update' ? '文件修改失败!' : '文件删除失败!',
        })
      })
  }

  // 删除文件选项
  const handleDeleteFile = (index) => {
    Dialog.confirm({
      title: '提示',
      message: '确认删除当前附件吗?',
    })
      .then(() => {
        if (formData.value.fileItems[index].pkId || formData.value.fileItems[index].pkId == 0) {
          var len = formData.value.filterFileItems.length
          formData.value.filterFileItems[len] = formData.value.fileItems[index]
        }
        formData.value.fileItems.splice(index, 1)
        emits('update:modelValue', formData.value)
      })
      .catch((res) => {})
  }

  // 预览文件
  const handlePreviewFile = async(index) => {
    const params = {
      filePkid: formData.value.fileItems[index].pkId,
      objNo: formData.value.poNo,
      objId: formData.value.docEntry,
      objectNo: ObjectNoTypeConstant.PM02,
    }
    const { status, data, headers } = await downloadFile(params)
    if(status === 200) {
      let blob = new Blob([data], { type: headers['content-type'] })
      fileViewRef.value.show(URL.createObjectURL(blob), headers.filename)
    }
  }

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )
</script>

<style scoped lang="less">
  .mixin(@bottom: 0; @heightDiff: calc(100% - 54.39px - 51.98px - 46px)) {
    position: absolute;
    left: 0;
    right: 0;
    bottom: @bottom;
    height: @heightDiff;
    overflow: auto;
  }
  .detail-file {
    .mixin();
  }
  .actives {
    .mixin(40px, calc(100% - 54.39px - 51.98px - 46px - 40px));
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
</style>
