<template>
  <div class="detail-main">
    <van-form label-width="120">
      <FieldSelect 
        v-model="formData.orgCoNo"
        fieldName="orgCoNo"
        label-width="105"
        label="平台公司"
        :customFieldName="{
          text: 'orgName',
          value: 'orgNo'
        }"
        :columns="Storage.get('orgCoList')"
      />
      <van-field
        v-model="formData.orgName1"
        input-align="left"
        label="销售公司"
        readonly
      />
      <van-field
        v-model="formData.orgName"
        input-align="left"
        label="业务部门"
        readonly
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.employeeName"
        label="业务员"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.coNameE"
        label="客户名称"
      />
      <van-field
        input-align="left"
        v-model="formData.invoiceNo"
        readonly
        label="发票号"
      />
      <van-field
        readonly
        input-align="left"
        label="贸易方式"
        v-model="formData.orderType"
      />
      <van-field
        readonly
        input-align="left"
        v-model="formData.invoiceType"
        label="发票类型"
        :formatter="invoiceTypeFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.currencyCode"
        label="币种"
        :formatter="currencyCodeFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.totalprice"
        label="发票金额人民币"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.exchangerate"
        label="原币折RMB汇率"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.negotiationflag"
        label="押汇"
        :formatter="negotiationflagFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.countryNamee"
        label="运抵国/地区"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.countryNamec"
        label="最终国/地区"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.latshipDate"
        label="截止船运期"
        :formatter="latshipDateFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.jhDate1"
        label="预计收汇日期"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.recamount"
        label="已收汇金额"
      />
      <van-field
        readonly
        input-align="left"
        label="审批状态"
        v-model="formData.auditStatusName"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.status"
        label="执行状态"
        :formatter="statusFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.empName"
        label="制单人"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.invoiceDate"
        label="制作日期"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.payterm"
        label="付款方式"
        :formatter="paytermFormatter"
      />
      <van-field
        input-align="left"
        readonly
        v-model="formData.workday"
        label="客户账期"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { dateFormat } from '@/utils/format'
  import Storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
  })
  const emits = defineEmits(['update:modelValue'])
  const formData = ref(props.modelValue)
  const invoiceTypeList = [
    { value: 1, label: '议付' },
    { value: 2, label: '报关' },
    { value: 3, label: '议付+报关' },
  ]
  const negotiationFlagList = [
    { value: 'Y', label: '是' },
    { value: 'N', label: '否' },
  ]

  const invoiceTypeFormatter = (row) => {
    if(row) {
      for(let i = 0; i < invoiceTypeList.length; i++) {
        if(row == invoiceTypeList[i].value || row == invoiceTypeList[i].label) {
          return invoiceTypeList[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const currencyCodeFormatter = (row) => {
    if(row) {
      for(let i = 0; i < Storage.get('enumList').currencyCode.length; i++) {
        if(row == Storage.get('enumList').currencyCode[i].value || row == Storage.get('enumList').currencyCode[i].label) {
          return Storage.get('enumList').currencyCode[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const negotiationflagFormatter = (row) => {
    if(row) {
      for(let i = 0; i < negotiationFlagList.length; i++) {
        if(row == negotiationFlagList[i].value || row == negotiationFlagList[i].label) {
          return negotiationFlagList[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const statusFormatter = (row) => {
    if(row) {
      for(let i = 0; i < Storage.get('enumList').orderStatus.length; i++) {
        if(row == Storage.get('enumList').orderStatus[i].value || row == Storage.get('enumList').orderStatus[i].label) {  
          return Storage.get('enumList').orderStatus[i].label
        }
      } 
      return row
    } else {
      return ''
    }
  }

  const paytermFormatter = (row) => {
    if(row) {
      for(let i = 0; i < Storage.get('enumList').payTerm.length; i++) {
        if(row == Storage.get('enumList').payTerm[i].value || row == Storage.get('enumList').payTerm[i].label) {
          return Storage.get('enumList').payTerm[i].label
        }
      }
      return row
    } else {
      return ''
    }
  }

  const latshipDateFormatter = (row) => {
    return dateFormat(row, 'yyyy-MM-dd')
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
  .detail-main {
    position: absolute;
    width: 100%;
    height: calc(100vh - 46px - 59.98px - 39.97px);
    overflow-y: scroll;
  }
</style>