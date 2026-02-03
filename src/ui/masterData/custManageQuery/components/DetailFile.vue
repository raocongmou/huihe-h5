<template>
  <div :class="[btnCancelShow ? 'actives' : '', 'detail-file']">
    <div class="file">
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
                label="备注"
                v-model="item.remark"
                readonly
                label-width="68"
              />
            </van-col>
            <van-cell title="操作行">
              <template #right-icon>
                <van-button
                  color="#18a0fb"
                  icon="eye" 
                  size="small"
                  text="预览"
                  @click="handlePreviewFile(index)"
                  style="height: 26px; margin-left: 5px;"
                />
                <van-button
                  color="#18a0fb"
                  icon="bell" 
                  size="small"
                  text="推送下载"
                  @click="handleSendWechat(item, index)"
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
  import { ref, watch } from 'vue'
  import { Notify } from 'vant'
  import { sendWechatFile, downloadFile } from '@/api/newProject/erp.file'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  
  const emits = defineEmits(['update:modelValue'])
  const fileViewRef = ref(null)
  const formData = ref({ ...props.modelValue })
  const flag4List = [
    { label: '营业执照', value: '0' },
    { label: '身份证正面', value: '1' },
    { label: '身份证反面', value: '2' },
  ]
  const flag1List = [
    { label: '是', value: 1 },
    { label: '否', value: 0 },
  ]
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

  // 预览文件
  const handlePreviewFile = async(index) => {
    const params = {
      filePkid: formData.value.fileItems[index].pkId,
      objNo: formData.value.wareHsNo,
      objId: formData.value.wareHsId,
      objectNo: ObjectNoTypeConstant.VD05,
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
    .mixin(0, calc(100% - 54.39px - 51.98px - 46px));
  }
  .update-load {
    width: 100%;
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
