<template>
  <div class="detail-base-info">
    <van-form label-width="120">
      <van-field
        v-model="formData.status1"
        input-align="left"
        label="融资状态"
        readonly
        :formatter="status1Formatter"
      />
      <van-field
        v-model="formData.shipVia"
        input-align="left"
        label="运输方式"
        readonly
        :formatter="shipViaFormatter"
      />
      <van-field
        v-model="formData.trnsMthd"
        input-align="left"
        label="海运方式"
        readonly
        :formatter="trnsMthdFormatter"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.lastShipDate"
        label="货物在"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.lastShipC"
        label="前或在"
      />
      <van-field
        input-align="left"
        v-model="formData.shortage"
        readonly
        label="之间装船，允许溢短(%)"
        label-width="160"
      />
      <van-field
        readonly
        input-align="left"
        label="转运"
        v-model="formData.transhipment"
        :formatter="transhipmentFormatter"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.partialshipment"
        label="分批"
        :formatter="partialshipmentFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.leadTime"
        label="客户确认几天内出港"
        label-width="140"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.freedays"
        label="目的港免费滞留天数"
        label-width="140"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.creditType"
        label="信用证类型"
        :formatter="creditTypeFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.issueDate"
        label="要求在"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.docPresentDate"
        label="或在装运期前"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.expDate"
        label="天开出，有效期为"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.prepayDate"
        label="预付款在"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.preProportion"
        label-width="150"
        label="之前交付，比例(%)为"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.preSum"
        label-width="140"
        label="预付款金额"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.cmmsnSign1"
        label="佣金类型1"
        :formatter="cmmsnSign1Formatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commision1"
        label="比率1(%)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commAmount1"
        label="金额1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.cmmsman1"
        label="佣金描述1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.cmmsnSign2"
        label="佣金类型2"
        :formatter="cmmsnSign1Formatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commision2"
        label="比率2(%)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.commAmount2"
        label="金额2"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.cmmsman2"
        label="佣金描述2"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.discountRate"
        label="折扣比率(%)"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.discount1"
        label="金额"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.discComm"
        label="折扣描述"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.userComment"
        label="备忘录"
        type="textarea"
        autosize
        rows="1"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.docc"
        label="合同所需单据(中文)"
        type="textarea"
        autosize
        rows="1"
        label-width="140"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.doce"
        label="合同所需单据(英文)"
        type="textarea"
        autosize
        rows="1"
        label-width="140"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const transhipmentList = [
    { value: 'Y', label: '是' },
    { value: 'N', label: '否' },
  ]
  const cmmsnSign1List = [
    { value: 'Y', label: '明佣' },
    { value: 'N', label: '暗佣' },
  ]

  const status1Formatter = (row) => {
    if(row) {
      for(let i = 0; i < storage.get('enumList').ordStatus.length; i++) {
        if(row == storage.get('enumList').ordStatus[i].value || row == storage.get('enumList').ordStatus[i].label) {
          return storage.get('enumList').ordStatus[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const shipViaFormatter = (row) => {
    if(row) {
      for(let i = 0; i < storage.get('enumList').shipVia.length; i++) {
        if(row == storage.get('enumList').shipVia[i].value || row == storage.get('enumList').shipVia[i].label) {
          return storage.get('enumList').shipVia[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const trnsMthdFormatter = (row) => {
    if(row) {
      for(let i = 0; i < storage.get('enumList').trnsMthd.length; i++) {
        if(row == storage.get('enumList').trnsMthd[i].value || row == storage.get('enumList').trnsMthd[i].label) {
          return storage.get('enumList').trnsMthd[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const creditTypeFormatter = (row) => {
    if(row) {
      for(let i = 0; i < storage.get('enumList').creditType.length; i++) {
        if(row == storage.get('enumList').creditType[i].value || row == storage.get('enumList').creditType[i].label) {
          return storage.get('enumList').creditType[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const transhipmentFormatter = (row) => {
    if(row) {
      for(let i = 0; i < transhipmentList.length; i++) {
        if(row == transhipmentList[i].value || row == transhipmentList[i].label) {
          return transhipmentList[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const partialshipmentFormatter = (row) => {
    if(row) {
      for(let i = 0; i < transhipmentList.length; i++) {
        if(row == transhipmentList[i].value || row == transhipmentList[i].label) {
          return transhipmentList[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const cmmsnSign1Formatter = (row) => {
    if(row) {
      for(let i = 0; i < cmmsnSign1List.length; i++) {
        if(row == cmmsnSign1List[i].value || row == cmmsnSign1List[i].label) {
          return cmmsnSign1List[i].label
        }
      }
      return row
    } else {
      return ''
    }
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
  .detail-base-info {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px - 39.97px);
    overflow-y: scroll;
  }
</style>