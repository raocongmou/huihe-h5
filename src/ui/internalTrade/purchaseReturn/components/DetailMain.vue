<template>
  <div class="detail-main">
    <van-form ref="formRef">
      <van-field
        ref="purchaserRef"
        :readonly="readonly"
        v-model="formData.purchaser"
        label-width="105"
        required
        :rules="ValidateModel.mainRules.purchaser"
        label="采购员"
        @click="selecteEmployeeName"
      >
        <template #right-icon v-if="!readonly">
          <van-icon name="edit" @click.stop="purchaserRef.focus()" />
        </template>
      </van-field>
      <van-field
        readonly
        v-model="formData.vendorName"
        label-width="105"
        required
        :rules="ValidateModel.mainRules.vendorName"
        label="供应商名称"
        :right-icon="readonly ? '' : 'edit'"
        @click="selecteVendorName"
      />
      <van-field
        ref="warehouseNameRef"
        :readonly="readonly"
        v-model="formData.warehouseName"
        label-width="105"
        required
        :rules="ValidateModel.mainRules.warehouseName"
        label="仓库名称"
        @click="selecteWarehouseName"
      >
        <template #right-icon v-if="!readonly">
          <van-icon name="edit" @click.stop="warehouseNameRef.focus()" />
        </template>
      </van-field>
      <van-field
        readonly
        v-model="formData.rpaNo"
        label-width="105"
        label="采购退货单号"
      />
      <!-- v-model="formData.purchaseReturnOrderNo" -->
      <van-field
        ref="reasonsReturnRef"
        v-model="formData.reasonsReturn"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        required
        :rules="ValidateModel.mainRules.reasonsReturn"
        label-width="105"
        label="退货原因"
        @click="reasonsReturnRef.focus()"
      />
      <!-- <van-field
        ref="productNoRef"
        v-model="formData.productNo"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="商品编码"
        @click="productNoRef.focus()"
      /> -->
      <FieldSelect
        v-model="formData.currency"
        fieldName="currency"
        label-width="105"
        label="币种"
        :right-icon="readonly ? '' : 'edit'"
        :readonly="readonly"
        :columns="Storage.get('enumList').currencyCode || []"
        @change="handleChangeCurrencyCode(formData)"
      />
      <van-field
        ref="cnyExchangeRateRef"
        v-model="formData.cnyExchangeRate"
        label-width="105"
        label="折人民币汇率"
        type="number"
        :right-icon="readonly ? '' : 'edit'"
        :readonly="readonly"
        @click="cnyExchangeRateRef.focus()"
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
      <FieldSelect
        v-model="formData.platformCompany"
        fieldName="platformCompany"
        label-width="105"
        label="平台公司"
        :customFieldName="{
          text: 'orgName',
          value: 'orgNo',
        }"
        :columns="Storage.get('orgCoList')"
      />
      <van-field
        v-model="formData.purchasingDept"
        readonly
        label-width="105"
        label="采购部门"
      />
      <van-field
        readonly
        v-model="formData.documentPreparer"
        label-width="105"
        label="制单人"
      />
      <van-field
        readonly
        v-model="formData.documentDate"
        label-width="105"
        label="制单日期"
      />
      <FieldSelect
        v-model="formData.modeTrade"
        fieldName="modeTrade"
        readonly
        label-width="105"
        label="贸易方式"
        :columns="modeTradeList"
      />
      <FieldSelect
        v-model="formData.auditStatus"
        fieldName="auditStatus"
        label-width="105"
        label="审批状态"
        :columns="Storage.get('enumList').auditStatus || []"
      />
      <van-field
        readonly
        v-model="formData.sapVendorNo"
        label-width="105"
        label="SAP供应商编码"
      />
      <van-field
        v-model="formData.oriSapVouNo"
        readonly
        label-width="105"
        label="sap采购订单"
      />
      <!-- <van-field
        v-model="formData.sapvouno"
        readonly
        label-width="105"
        label="sap物料凭证号"
      /> -->
    </van-form>
    <EmployeeSelect
      ref="employeeSelectRef"
      :objectNo="ObjectNoTypeConstant.PM07R"
      @handleAdd="handleAddEmployee"
    />
    <VendorSelect
      ref="vendorSelectRef"
      :objectNo="ObjectNoTypeConstant.PM07R"
      @handleAdd="handleAddVendor"
    />
    <WareLocSelect
      ref="wareLocSelectRef"
      @handleWareLocSelect="handleWareLocSelect"
    />
  </div>
</template>

<script setup>
  import { watch, ref, onMounted } from 'vue'
  import { Notify, Dialog } from 'vant'
  import { ValidateModel } from '../model'
  import { dateFormat } from '@/utils/format'
  import { getExchangeRate } from '@/api/common'
  import Storage from '@/utils/storage'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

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
  const employeeSelectRef = ref(null)
  const wareLocSelectRef = ref(null)
  const vendorSelectRef = ref(null)
  const purchaserRef = ref(null)
  const warehouseNameRef = ref(null)
  const remarkRef = ref(null)
  const cnyExchangeRateRef = ref(null)
  const reasonsReturnRef = ref(null)
  const formRef = ref()
  const modeTradeList = [
    { value: '2', label: '内贸' },
    { value: '1', label: '出口' },
    { value: '9', label: '转口' },
  ]
  const handleChangeCurrencyCode = (form) => {
    if (form.currency) {
      getExchRate(form)
    }
  }
  const getExchRate = async (form) => {
    const res = await getExchangeRate({
      currency1: form.currency,
      currency2: 'CNY',
      currency3: 'CNY',
      applyDate: dateFormat(form.documentDate, 'yyyy/MM/dd'),
      fangx: 0,
      precision: 8,
    })

    if (res.data) {
      formData.value.cnyExchangeRate = Number(
        res.data[0].applyExchrate
      ).toFixed(4)
    }
  }
  // 选择业务员
  const selecteEmployeeName = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    employeeSelectRef.value.show()
  }
  const selecteWarehouseName = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    wareLocSelectRef.value.show()
  }
  // 添加业务员
  const handleAddEmployee = (row) => {
    if (
      !formData.value.employeeNo ||
      formData.value.employeeNo === row.userNo ||
      formData.value.items.length === 0
    ) {
      // formData.value.purchaser = row.userName
      // formData.value.employeeName = row.userName
      // formData.value.employeeNo = row.userNo
      // formData.value.orgNo = row.orgNo
      // formData.value.orgName = row.orgName
      // formData.value.orgName1 = row.orgName1

      formData.value.purchaser = row.userName
      formData.value.employeeName = row.userName
      formData.value.employeeNo = row.userNo
      formData.value.orgNo = row.orgNo
      formData.value.orgName = row.orgName
      formData.value.purchasingDept = row.orgName
      // formData.value.newEmployeeName = row.userName + ' ' + row.orgName
    }
    // else if (!formData.value.vendorNo && formData.value.items.length == 0) {
    //   resetEmployeeInfo(row)
    // }
    else {
      Dialog.confirm({
        title: '温馨提示:',
        message: '该操作将会重置你所选择的往来单位以及商品明细,是否继续?',
      }).then(() => {
        resetEmployeeInfo(row)
      })
    }
    employeeSelectRef.value.hide()
  }
  // 重置业务员、往来单位、商品明细
  const resetEmployeeInfo = (row) => {
    formData.value.items.forEach((item) => {
      if (item.pkid) {
        formData.value.filterItems.push(item)
      }
    })
    formData.value.items = []
    // formData.value.purchaser = row.userName
    // formData.value.employeeName = row.userName
    // formData.value.employeeNo = row.userNo
    // formData.value.orgNo = row.orgNo
    // formData.value.orgName = row.orgName

    formData.value.purchaser = row.userName
    formData.value.employeeName = row.userName
    formData.value.employeeNo = row.userNo
    formData.value.orgNo = row.orgNo
    formData.value.orgName = row.orgName
    formData.value.purchasingDept = row.orgName
  }
  // 选择客户名称
  const selecteVendorName = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    vendorSelectRef.value.show(formData.value.employeeNo)
  }
  // 添加往来单位
  const handleAddVendor = (row) => {
    if (
      formData.value.vendorNo === row.vendorNo1 ||
      formData.value.items.length == 0
    ) {
      formData.value.vendorName = row.coNameC
      formData.value.vendorNo = row.vendorNo1
      formData.value.sapVendorNo = row.codeNc
    } else {
      Dialog.confirm({
        title: '温馨提示:',
        message: '该操作将会重置你所选择的客户名称以及商品明细,是否继续?',
      }).then(() => {
        formData.value.items.forEach((item) => {
          if (item.pkid) {
            formData.value.filterItems.push(item)
          }
        })
        formData.value.items = []
        formData.value.vendorName = row.coNameC
        formData.value.vendorNo = row.vendorNo1
        formData.value.sapVendorNo = row.codeNc
      })
    }
    vendorSelectRef.value.hide()
  }
  // 选择仓库
  const handleWareLocSelect = (row) => {
    formData.value.warehouseNo = row.wareLocNo
    formData.value.warehouseName = row.wareLoc
    wareLocSelectRef.value.hide()
  }

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )

  defineExpose({
    formRef,
  })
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
