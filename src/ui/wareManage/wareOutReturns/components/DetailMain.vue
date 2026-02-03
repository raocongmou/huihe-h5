<template>
  <div class="detail-main">
    <van-form ref="formRef">
      <FieldSelect
        v-model="formData.orgCoNo"
        fieldName="orgCoNo"
        label-width="105"
        label="平台公司"
        :customFieldName="{
          text: 'orgName',
          value: 'orgNo',
        }"
        :columns="Storage.get('orgCoList')"
      />
      <van-field
        ref="orgName1Ref"
        v-model="formData.orgName1"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="销售公司"
        @click="orgName1Ref.focus()"
      />
      <van-field
        ref="orgNameRef"
        v-model="formData.orgName"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="业务部门"
        @click="orgNameRef.focus()"
      />
      <van-field
        readonly
        v-model="formData.employeeName"
        label-width="105"
        required
        :rules="ValidateModel.mainRules.employeeName"
        label="业务员"
        :right-icon="readonly ? '' : 'edit'"
        @click="selecteEmployeeName"
      />
      <van-field
        readonly
        v-model="formData.vendorName"
        label-width="105"
        required
        :rules="ValidateModel.mainRules.vendorName"
        label="客户名称"
        :right-icon="readonly ? '' : 'edit'"
        @click="selecteVendorName"
      />
      <van-field
        readonly
        v-model="formData.sapVendorNo"
        label-width="105"
        label="SAP客户编码"
      />
      <van-field
        readonly
        v-model="formData.empName"
        label-width="105"
        label="制单人"
      />
      <van-field
        readonly
        v-model="formData.rpaDate"
        label-width="105"
        label="制单日期"
      />
      <van-field
        readonly
        v-model="formData.rpaNo"
        label-width="105"
        label="销售退/调单号"
      />
      <FieldSelect
        v-model="formData.rpaType"
        fieldName="rpaType"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        required
        label-width="105"
        label="调/退类型"
        :columns="Storage.get('enumList').contractType4 || []"
      />
      <van-field
        ref="rpaRemarkRef"
        v-model="formData.rpaRemark"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        required
        :rules="ValidateModel.mainRules.rpaRemark"
        label-width="105"
        label="调/退原因"
        @click="rpaRemarkRef.focus()"
      />
      <FieldSelect
        v-model="formData.tradeType"
        fieldName="tradeType"
        required
        :rules="ValidateModel.mainRules.tradeType"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="105"
        label="贸易方式"
        :columns="tradeTypeList"
        @change="changeTradeType"
      />
      <van-field
        readonly
        v-model="formData.amount"
        label-width="105"
        label="申请调/退金额"
      />
      <van-field
        readonly
        v-model="formData.amount1"
        label-width="105"
        label="实际调/退金额"
      />
      <van-field
        readonly
        v-model="formData.wareLocName"
        label-width="105"
        required
        :rules="ValidateModel.mainRules.wareLocName"
        label="退调单仓库"
        :right-icon="readonly ? '' : 'edit'"
        @click="selecteWareLocName"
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
      <van-field
        readonly
        v-model="formData.oriSapVouNo"
        label-width="105"
        label="SAP销售订单"
      />
      <van-field
        readonly
        v-model="formData.sapvouno"
        label-width="105"
        label="SAP交货单"
      />
      <FieldSelect
        v-model="formData.auditStatus"
        fieldName="auditStatus"
        label-width="105"
        label="审批状态"
        :columns="Storage.get('enumList').auditStatus || []"
      />
      <FieldSelect
        v-model="formData.currencyCode"
        fieldName="currencyCode"
        :readonly="readonly || formData.tradeType === '2'"
        :right-icon="readonly || formData.tradeType === '2' ? '' : 'edit'"
        label-width="105"
        label="币种"
        :columns="Storage.get('enumList').currencyCode || []"
        @change="changeCurrencyCode"
      />
      <van-field
        ref="exchangeRateRef"
        :right-icon="readonly || formData.tradeType === '2' ? '' : 'edit'"
        v-model="formData.exchangeRate"
        :readonly="readonly || formData.tradeType === '2'"
        label-width="105"
        label="汇率"
        @click="exchangeRateRef.focus()"
        @change="changeExchangeRate"
      />
      <van-field
        v-if="formData.rpaType == 'ZHTC'"
        readonly
        :required="formData.rpaType == 'ZHTC'"
        v-model="formData.shareEmpName"
        label-width="105"
        label="调入业务员"
        :right-icon="readonly ? '' : 'edit'"
        @click="selecteShareEmpName"
      />
    </van-form>
    <EmployeeSelect
      ref="employeeSelectRef"
      :objectNo="ObjectNoTypeConstant.PM08R"
      @handleAdd="handleAddEmployee"
    />
    <EmployeeSelect
      ref="shareEmpNameSelectRef"
      :objectNo="ObjectNoTypeConstant.PM08R"
      @handleAdd="handleAddShareEmpName"
    />
    <VendorSelect
      ref="vendorSelectRef"
      :objectNo="ObjectNoTypeConstant.PM08R"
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
  import { getExchangeRate } from '@/api/common'
  import { ValidateModel } from '../model'
  import { dateFormat } from '@/utils/format'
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
  const shareEmpNameSelectRef = ref(null)
  const wareLocSelectRef = ref(null)
  const vendorSelectRef = ref(null)
  const orgName1Ref = ref(null)
  const orgNameRef = ref(null)
  const rpaRemarkRef = ref(null)
  const remarkRef = ref(null)
  const exchangeRateRef = ref(null)
  const formRef = ref()
  const tradeTypeList = [
    { value: '2', label: '内贸' },
    { value: '1', label: '出口' },
    { value: '9', label: '转口' },
  ]
  // 选择业务员
  const selecteEmployeeName = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    employeeSelectRef.value.show()
  }
  const selecteShareEmpName = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    shareEmpNameSelectRef.value.show()
  }
  // 添加业务员
  const handleAddEmployee = (row) => {
    if (
      !formData.value.employeeNo ||
      formData.value.employeeNo === row.userNo
    ) {
      formData.value.employeeName = row.userName
      formData.value.employeeNo = row.userNo
      formData.value.orgNo = row.orgNo
      formData.value.orgName = row.orgName
      formData.value.orgName1 = row.orgName1
      // formData.value.newEmployeeName = row.userName + ' ' + row.orgName
    } else if (!formData.value.vendorNo && formData.value.items.length == 0) {
      resetEmployeeInfo(row)
    } else {
      Dialog.confirm({
        title: '温馨提示:',
        message: '该操作将会重置你所选择的往来单位以及商品明细,是否继续?',
      }).then(() => {
        resetEmployeeInfo(row)
      })
    }
    employeeSelectRef.value.hide()
  }
  // 添加调入业务员
  const handleAddShareEmpName = (row) => {
    if (
      !formData.value.shareEmpNo
    ) {
      formData.value.shareEmpName = row.userName
      formData.value.shareEmpNo = row.userNo
    }
    shareEmpNameSelectRef.value.hide()
  }
  // 重置业务员、往来单位、商品明细
  const resetEmployeeInfo = (row) => {
    formData.value.items.forEach((item) => {
      if (item.pkid) {
        formData.value.filterItems.push(item)
      }
    })
    formData.value.items = []
    formData.value.vendorName = ''
    formData.value.vendorNo = ''
    formData.value.employeeName = row.userName
    formData.value.employeeNo = row.userNo
    formData.value.orgNo = row.orgNo
    formData.value.orgName = row.orgName
    formData.value.orgName1 = row.orgName1
    // formData.value.newEmployeeName = row.userName + ' ' + row.orgName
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
  // 选择退调单仓库
  const selecteWareLocName = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    wareLocSelectRef.value.show()
  }
  // 选择仓库
  const handleWareLocSelect = (row) => {
    formData.value.wareLocNo = row.wareLocNo
    formData.value.wareLocName = row.wareLoc
    wareLocSelectRef.value.hide()
  }
  const changeTradeType = (value) => {
    if (value === '2') {
      formData.value.currencyCode = 'CNY'
      formData.value.exchangeRate = '1'
    }
  }
  // 更改币种
  const changeCurrencyCode = async (value) => {
    if (value) {
      const res = await getExchangeRate({
        currency1: formData.value.currencyCode,
        currency2: 'CNY',
        currency3: 'CNY',
        applyDate: dateFormat(formData.value.rpaDate, 'yyyy/MM/dd'),
        fangx: 0,
        precision: 8,
      })

      if (res.data) {
        formData.value.exchangeRate = Number(res.data[0].applyExchrate).toFixed(
          4
        )
      }
      changeExchangeRate(_)
    }
  }
  // 更改汇率
  const changeExchangeRate = (_) => {
    if (formData.value.exchangeRate === 0 || !formData.value.exchangeRate) {
      return
    }
    for (let i = 0; i < formData.value.items.length; i++) {
      // 退/调单价(CNY) = 退/调单价 * 折人民币汇率
      formData.value.items[i].priceCny = (
        formData.value.items[i].price * formData.value.exchangeRate
      ).toFixed(2)
      // 申请调/退金额(CNY) = 申请调/退金额 * 折人民币汇率
      formData.value.items[i].amountCny = (
        formData.value.items[i].amount * formData.value.exchangeRate
      ).toFixed(2)
    }
  }

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )

  onMounted(() => {
    console.log('readonly', props.readonly)
  })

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
