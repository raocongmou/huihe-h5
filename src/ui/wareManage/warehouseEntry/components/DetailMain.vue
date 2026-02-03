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
        v-model="formData.purchaseNo"
        readonly
        label-width="105"
        label="采购合同号"
      />
      <FieldSelect 
        v-model="formData.cFlag"
        fieldName="cFlag"
        label-width="105"
        label="入库状态"
        :columns="cFlagList"
      />
      <FieldDate 
        v-model="formData.wareDate"
        label-width="105"
        label="制单日期"
        value-format="yyyy-MM-dd"
      />
      <van-field
        v-model="formData.empName"
        readonly
        label-width="105"
        label="制单人"
      />
      <van-field
        v-model="formData.vendorName"
        readonly
        label-width="105"
        label="供货商名称"
      />
      <van-field
        v-model="formData.wareHsNo"
        readonly
        label-width="105"
        label="入库单号"
      />
      <van-field
        v-model="formData.wareLoc"
        readonly
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="仓库"
        @click="selecteShipTo"
      />
      <van-field
        readonly
        v-model="formData.orgName"
        label-width="105"
        label="部门"
      />
      <van-field
        readonly
        v-model="formData.employeeName"
        label-width="105"
        label="业务员"
      />
      <FieldSelect 
        v-model="formData.objectNo"
        fieldName="objectNo"
        label-width="105"
        label="贸易方式"
        :columns="objectNoList"
      />
      <van-field
        v-model="formData.wareHsClss"
        readonly
        label-width="105"
        label="单据类型"
      />
      <van-field
        v-model="formData.refNo"
        readonly
        label-width="105"
        label="供应商合同"
      />
      <van-field
        v-model="formData.baseNum"
        readonly
        label-width="105"
        label="相关单据"
      />
      <van-field
        v-model="formData.vendorNo"
        readonly
        label-width="105"
        label="供货商编码"
      />
      <van-field
        v-model="formData.amntRmb"
        readonly
        label-width="105"
        label="含税金额"
      />
      <van-field
        v-model="formData.amntRmbNT"
        readonly
        label-width="105"
        label="无税金额"
      />
      <FieldSelect 
        v-model="formData.currencyCode"
        fieldName="currencyCode"
        label-width="105"
        label="币别"
        :columns="Storage.get('enumList').currencyCode"
      />
      <van-field
        v-model="formData.exchangRt"
        readonly
        label-width="105"
        label="兑CNY汇率"
      />
      <van-field
        v-model="formData.getDate"
        readonly
        label-width="105"
        label="通知到货日期"
      />
      <FieldSelect 
        v-model="formData.auditStatus"
        fieldName="auditStatus"
        label-width="105"
        label="审批状态"
        :columns="Storage.get('enumList').auditStatus || []"
      />
      <FieldSelect 
        v-model="formData.sapStatus"
        fieldName="sapStatus"
        label-width="105"
        label="SAP状态"
        :columns="sapStatusList"
      />
      <van-field
        v-model="formData.oriSapVouNo"
        readonly
        label-width="105"
        label="SAP采购订单号"
      />
      <van-field
        v-model="formData.sapVouNo"
        readonly
        label-width="105"
        label="SAP物料凭证号"
      />
      <van-field
        v-model="formData.oriSapSysDate"
        readonly
        label-width="125"
        label="SAP采购订单时间"
      />
      <van-field
        v-model="formData.sapSysdate"
        readonly
        label-width="105"
        label="SAP创建日期"
      />
      <van-field
        ref="remarkRef"
        v-model="formData.remark"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="备注"
        @click="remarkRef.focus()"
      />
    </van-form>
    <WareLocSelect
      ref="shipToSelectRef"
      @handleWareLocSelect="handleWareLocSelect"
    />
  </div>
</template>

<script setup>
  import { watch, computed, ref } from 'vue'
  import { Notify } from 'vant'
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
  })

  const emits = defineEmits(['update:modelValue', 'handleAddVendor'])
  let formData = ref(props.modelValue)
  const shipToSelectRef = ref(null)
  const remarkRef = ref(null)
  const cFlagList = [
    { value: 0, label: '未入库' },
    { value: 1, label: '部分入库' },
    { value: 2, label: '入库完成' },
    { value: 3, label: '作废' },
  ]
  const objectNoList = [
    { value: 'N', label: '内贸' },
    { value: 'G', label: '进口' },
    { value: 'T', label: '转口' },
  ]
  const sapStatusList = [
    { value: '成功', label: '成功' },
    { value: '错误', label: '错误' },
    { value: 'S', label: '成功' },
    { value: 'E', label: '错误' },
  ]
  // 选择仓库
  const selecteShipTo = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    shipToSelectRef.value.show()
  }
  // 交货地点确认
  const handleWareLocSelect = (row) => {
    formData.value.wareLocNo = row.wareLocNo
    formData.value.wareLoc = row.wareLoc
    shipToSelectRef.value.hide()
  }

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