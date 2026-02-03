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
        v-model="formData.orgName"
        readonly
        label-width="105"
        label="部门"
      />
      <van-field
        v-model="formData.employeeName"
        readonly
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="采购员"
        @click="selecteEmployee"
      />
      <van-field
        v-model="formData.empName"
        readonly
        label-width="105"
        label="制单人"
      />
      <van-field
        v-model="formData.poNo"
        readonly
        label-width="105"
        label="采购合同号"
      />
      <van-field
        v-model="formData.vendorName"
        readonly
        required
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="供货商"
        @click="selecteVendor"
      />
      <van-field
        v-model="formData.sapVendorNo"
        readonly
        label-width="105"
        label="供应商SAP编码"
      />
      <van-field
        ref="refNoRef"
        v-model="formData.refNo"
        :readonly="readonly || formData.contractType == '格式合同' ? true : false"
        :right-icon="readonly || formData.contractType == '格式合同' ? '' : 'edit'"
        label-width="105"
        label="供货商合同号"
        @click="refNoRef.focus()"
      />
      <FieldSelect 
        v-model="formData.contractType"
        fieldName="contractType"
        required
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="合同类型"
        :columns="contractTypeList"
        @change="hanleChangeContractType"
      />
      <FieldSelect 
        v-model="formData.refApplyFlag"
        fieldName="refApplyFlag"
        required
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="是否电商采购"
        :columns="refApplyFlagList"
      />
      <FieldSelect 
        v-model="formData.purpose"
        fieldName="purpose"
        label-width="105"
        label="采购用途"
        :columns="purposeList"
      />
      <van-field
        v-model="formData.shipTo"
        readonly
        required
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="交货仓库"
        @click="selecteShipTo"
      />
      <FieldDate 
        v-model="formData.msd"
        :readonly="readonly"
        required
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="交货日期"
        value-format="yyyy-MM-dd"
      />
      <FieldSelect 
        v-model="formData.payMode"
        fieldName="payMode"
        required
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="付款方式"
        :columns="Storage.get('enumList').payMode"
        @change="handleChangePayMode"
      />
      <van-field
        v-model="formData.zqDay"
        readonly
        label-width="105"
        label="账期"
      />
      <van-field
        v-model="formData.prepayPortion"
        readonly
        label-width="105"
        label="预付比例(%)"
      />
      <van-field
        v-model="formData.prepaySum"
        readonly
        label-width="105"
        label="预付金额"
      />
      <van-field
        v-model="formData.cfmTitle"
        readonly
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="结算方式"
        @click="selectCfmTitle"
      />
      <FieldSelect 
        v-model="formData.currencyCode"
        fieldName="currencyCode"
        label-width="105"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label="币种"
        :columns="Storage.get('enumList').currencyCode || []"
        @change="handleCurrencyCodeChange"
      />
      <van-field
        ref="exchRateRef"
        v-model="formData.exchRate"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="汇率"
        @click-right-icon="exchRateRef.focus()"
      />
      <van-field
        v-model="formData.totalPoValue"
        readonly
        label-width="105"
        label="合同金额"
        type="number"
      />
      <van-field
        v-model="formData.poDate"
        readonly
        label-width="105"
        label="制单日期"
      />
      <FieldDate 
        v-model="formData.signDate"
        :readonly="readonly"
        required
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="签约日期"
        value-format="yyyy-MM-dd"
      />
      <FieldSelect 
        v-model="formData.auditStatus"
        fieldName="auditStatus"
        label-width="105"
        label="审批状态"
        :columns="Storage.get('enumList').auditStatus || []"
      />
      <FieldSelect 
        v-model="formData.poStatus"
        fieldName="poStatus"
        label-width="105"
        label="执行状态"
        :columns="Storage.get('enumList').orderStatus || []"
      />
    </van-form>
    <EmployeeSelect
      ref="employeeSelectRef"
      :objectNo="ObjectNoTypeConstant.PM02"
      title="员工"
      @handleAdd="handleAddEmployee"
    />
    <VendorSelect
      ref="vendorSelectRef"
      :objectNo="ObjectNoTypeConstant.PM02" 
      @handleAdd="handleAddVendor"
    />
    <WareLocSelect
      ref="shipToSelectRef"
      @handleWareLocSelect="handleWareLocSelect"
    />
    <CfmTitleSelect
      ref="cfmTitleSelectRef"
      @confirm="handleConfirm"
    />
  </div>
</template>

<script setup>
  import { watch, ref } from 'vue'
  import { Notify, Dialog } from 'vant'
  import { getExchangeRate } from '@/api/common'
  import { dateFormat } from '@/utils/format'
  import CfmTitleSelect from './CfmTitleSelect.vue'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'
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
  const employeeSelectRef = ref(null)
  const vendorSelectRef = ref(null)
  const shipToSelectRef = ref(null)
  const cfmTitleSelectRef = ref(null)
  const exchRateRef = ref(null)
  const refNoRef = ref(null)
  const contractTypeList = [
    { label: '格式合同', value: '格式合同' },
    { label: '非格式合同', value: '非格式合同' },
    { label: '无合同', value: '无合同', disabled: true },
  ]
  const purposeList = [
    { value: 1, label: '工厂采购' },
    { value: 2, label: 'OEM采购' },
    { value: 3, label: '工厂 + OEM采购' },
  ]
  const refApplyFlagList = [
    {
      label: '是',
      value: '1',
    },
    {
      label: '否',
      value: '0',
    },
  ]
  const handleCurrencyCodeChange = (value) => {
    if(formData.value.currencyCode) {
      getExchRate()
    }
  }
  const getExchRate = async () => {
    const res = await getExchangeRate({
      currency1: formData.value.currencyCode,
      currency2: 'CNY',
      currency3: 'CNY',
      applyDate: dateFormat(formData.value.poDate, 'yyyy/MM/dd'),
      fangx: 0,
      precision: 8,
    })

    if (res.data) {
      formData.value.exchRate = Number(res.data[0].applyExchrate).toFixed(4)
    }
  }
  // 选择业务员
  const selecteEmployee = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    employeeSelectRef.value.show()
  }
  // 业务员确认
  const handleAddEmployee = (row) => {
    if ((!formData.value.employeeNo || formData.value.employeeNo === row.userNo) || formData.value.items.length === 0) {
      formData.value.employeeName = row.userName
      formData.value.employeeNo = row.userNo
      formData.value.orgNo = row.orgNo
      formData.value.orgName = row.orgName
    }
    else {
      Dialog.confirm({
        title: '温馨提示:',
        message: '该操作将会重置你所选择的往来单位以及商品明细,是否继续?',
      }).then(() => {
        formData.value.filterItems.push(...formData.value.items)
        formData.value.items = []
        formData.value.employeeName = row.userName
        formData.value.employeeNo = row.userNo
        formData.value.orgNo = row.orgNo
        formData.value.orgName = row.orgName
      })
    }
    employeeSelectRef.value.hide()
  }
  const handleChangePayMode = (value) => {
    const remarkValues = Storage.get('enumList').payMode.filter(item => item.label === value)[0].remarkValues
        formData.value.zqDay = remarkValues[0]
        formData.value.prepayPortion = remarkValues[1]
  }
  const hanleChangeContractType = (value) => {
    formData.value.refNo = ''
  }
  // 选择供应商
  const selecteVendor = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    vendorSelectRef.value.show()
  }
  // 供应商确认
  const handleAddVendor = (row) => {
    formData.value.vendorName = row.coNameC
    formData.value.refNoTitle2 = row.strAuditFlag
    formData.value.vendorNo = row.vendorNo1
    formData.value.sapVendorNo = row.codeNc
    emits('handleAddVendor', row)
    vendorSelectRef.value.hide()
  }
  // 选择交货地点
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
    formData.value.shipTo = row.wareLoc
    shipToSelectRef.value.hide()
  }
  // 选择结算方式
  const selectCfmTitle = () => {
    cfmTitleSelectRef.value.show()
  }
  // 结算方式确认
  const handleConfirm = (cfmTitle) => {
    formData.value.cfmTitle = cfmTitle.value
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