<template>
  <div class="detail-file" v-if="formData.fileItems && formData.fileItems.length">
    <template v-for="(item, index) in formData.fileItems" :key="index">
      <van-form>
        <van-row>
          <van-col span="24">
            <FieldSelect 
              v-model="item.flag4"
              fieldName="flag4"
              label-width="60"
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
              label-width="60"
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
                v-if="item.pkId"
                color="#18a0fb"
                icon="eye" 
                size="small"
                text="预览"
                @click="handlePreviewFile(index)"
                style="height: 26px; margin-left: 5px;"
              />
              <van-button
                v-if="item.pkId"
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
    <van-empty
      v-if="formData.fileItems.length == 0"
      image="/images/empty.png"
      image-size="80"
      description="暂无附件"
    />
    <FileViewer ref="fileViewRef" />
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { Notify } from 'vant'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'
  import { sendWechatFile, downloadFile } from '@/api/newProject/erp.file'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: {},
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const fileViewRef = ref(null)
  const formData = ref({ ...props.modelValue })
  const flag4List = [
    { value: 0, label: '其他' },
    { value: 1, label: '双签的采购合同' },
    { value: 2, label: '供应商的营业执照' },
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
      objNo: formData.value.orderNo,
      objId: formData.value.orderSId,
      objectNo: ObjectNoTypeConstant.PM09,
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
  .detail-file {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(100% - 54.39px - 51.98px - 46px);
    overflow: auto;
  }
</style>
