<template>
  <div class="detail-print-documents">
    <van-collapse
      v-model="pdtItemsActiveIndex"
      accordion
      >
      <van-collapse-item
        v-for="(item, index) in formData.attachItems"
        :key="index"
        :name="index"
        :title="item.objNameC"
      >
        <van-form label-width="120">
          <van-field
            v-model="item.docDate"
            input-align="left"
            name="制单日期"
            label="制单日期"
            :formatter="formatter"
            readonly
          />
          <van-field
            readonly
            input-align="left"
            v-model="item.refdocNo"
            name="份数"
            label="份数"
          />
          <van-field
            input-align="left"
            readonly
            v-model="item.titleName"
            name="题头"
            label="题头"
          />
          <van-cell title="操作行">
              <template #right-icon>
                <van-button
                  color="#18a0fb"
                  icon="eye" 
                  size="small"
                  text="预览"
                  @click="handlePreviewFile(item)"
                  style="height: 26px; margin-left: 5px;"
                />
              </template>
            </van-cell>
        </van-form>
      </van-collapse-item>
    </van-collapse>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { useRouter } from 'vue-router'
  import { annexText } from '@/api/newProject/erp.isinland'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const router = useRouter()
  const formData = ref(props.modelValue)
  const pdtItemsActiveIndex = ref(1)

  // 预览功能
  const handlePreviewFile = (item) => {    
    annexText(item.objectNo).then(({ data }) => {
      let templateFile = data.data[0].templateFile
      let objId = item.docEntry
      let objNo = formData.value.invoiceNo
      let objectNo = item.objectNo
      router.push({
        path: '/pdforder',
        query: {
          title: '单证预览',
          objNo,
          objId,
          text: templateFile,
          objectNo,
        },
      })
    })
  }

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-print-documents {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px);
    overflow-y: scroll;
  }
</style>