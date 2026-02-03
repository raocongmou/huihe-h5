<template>
  <div class="detail-main">
    <van-form>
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
        v-model="formData.invoiceType"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="发票类型"
      />
      <FieldDate 
        v-model="formData.invoiceDate"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="发票日期"
        value-format="yyyy-MM-dd"
      />
      <van-field
        v-model="formData.flag2"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="贸易方式"
      />
      <van-field
        v-model="formData.poInvoiceNo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="编号"
      />
      <van-field
        v-model="formData.poInvoiceCode"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="发票代码"
      />
      <van-field
        v-model="formData.poInvoiceNo1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="发票号码"
      />
      <van-field
        v-model="formData.contrlC"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="红字发票"
      />
      <van-field
        v-model="formData.coNameE"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="供货商"
      />
      <van-field
        v-model="formData.vendorName1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="开票单位"
      />
      <van-field
        v-model="formData.taxNo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="税号"
      />
      <van-field
        v-model="formData.address"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="地址"
      />
      <van-field
        v-model="formData.accountNo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="账号"
      />
      <van-field
        v-model="formData.quantity"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="数量"
      />
      <van-field
        v-model="formData.totalPrice"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="价税合计"
      />
      <van-field
        v-model="formData.totalPriceNt"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="无税金额"
      />
      <van-field
        v-model="formData.taxAmount"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="税额"
      />
      <van-field
        v-model="formData.quantity1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="数量(核销)"
      />
      <van-field
        v-model="formData.amount1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="价税合计(核销)"
      />
      <van-field
        v-model="formData.amountNt1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="无税金额(核销)"
      />
      <van-field
        v-model="formData.taxAmount1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="税额(核销)"
      />
      <van-field
        v-model="formData.referenceNo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="电话"
      />
      <van-field
        v-model="formData.flag1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="核销"
      />
      <van-field
        v-model="formData.status"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="状态"
      />
      <van-field
        v-model="formData.auditorName"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="复核人"
      />
      <van-field
        v-model="formData.empName"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="制单人"
      />
      <FieldDate 
        v-model="formData.issueDate"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="制单日期"
        value-format="yyyy-MM-dd"
      />
      <van-field
        v-model="formData.orgName"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="部门"
      />
      <van-field
        v-model="formData.employeeName"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="业务员"
      />
      <van-field
        v-model="formData.contrlD"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="业务类型"
      />
      <van-field
        v-model="formData.remark"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="备注"
      />
      <van-field
        v-model="formData.sapType"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="SAP接口状态"
      />
      <van-field
        v-model="formData.sapOrderNo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="SAP销售订单号"
      />
      <van-field
        v-model="formData.sapCreateDate"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="SAP创建日期"
      />
    </van-form>
  </div>
</template>

<script setup>
  import { watch, ref } from 'vue'
  import Storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    btnEditShow: {
      type: Boolean,
      default: false,
    },
    btnCancelShow: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue', 'handleAddVendor'])
  let formData = ref(props.modelValue)
  

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-main {
    height: calc(100vh - 54.39px - 51.98px - 46px);
    overflow: auto;
  }
  ::v-deep(.van-field__control--custom) {
    justify-content: end;
    .van-radio--horizontal:nth-child(2) {
      margin-right: 0;
    }
  }
</style>