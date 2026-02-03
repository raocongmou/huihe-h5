<template>
  <div :class="[!readonly ? 'actives' : '', 'detail-main']">
    <van-form>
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
        v-show="readonly"
        v-model="formData.settlementNo"
        readonly
        label-width="85"
        label="收汇单号"
      />
      <FieldDate
        v-model="formData.settlementDate"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="结汇日期"
        value-format="yyyy-MM-dd"
      />
      <van-field
        v-show="readonly"
        v-model="formData.inputDate"
        readonly
        label-width="85"
        label="制作日期"
      />
      <van-field
        v-model="formData.cmpId"
        readonly
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="付款公司"
        @click="selectVendor"
        type="textarea"
        rows="1"
        autosize
      />
      <FieldSelect
        v-model="formData.recType"
        fieldName="recType"
        label-width="85"
        :right-icon="readonly ? '' : 'edit'"
        :readonly="readonly"
        label="收汇类型"
        :columns="Storage.get('enumList').settleType"
      />
      <van-field
        v-model="formData.settlementBank"
        :right-icon="readonly ? '' : 'edit'"
        :readonly="readonly"
        label-width="85"
        label="结汇银行"
        @click="selectSettlementBank"
        type="textarea"
        rows="1"
        autosize
      />
      <van-field
        v-model="formData.serialCode"
        v-show="readonly"
        readonly
        label-width="85"
        label="总账科目"
      />
      <FieldSelect
        v-model="formData.currencyCodeSd"
        fieldName="currencyCodeSd"
        label-width="85"
        :right-icon="readonly ? '' : 'edit'"
        :readonly="readonly"
        label="币种"
        :columns="Storage.get('enumList').currencyCode"
      />
      <van-field
        v-model="formData.settlementMoneySd"
        :right-icon="readonly ? '' : 'edit'"
        required
        label-width="85"
        label="外币入帐金额"
      />
      <van-field
        v-model="formData.exchangeRateSd"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="牌价"
      />
      <van-field
        v-model="formData.enterAccountMoneySd"
        :right-icon="readonly ? '' : 'edit'"
        label-width="100"
        label="结汇金额(CNY)"
      />
      <van-field
        v-model="formData.abroadChargeSd"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="外币扣费"
      />
      <van-field
        v-model="formData.negotiatingInterestSd"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="贴现利息"
      />
      <van-field
        v-model="formData.otherChargeSd"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="人民币扣费"
      />
      <van-field
        v-model="formData.totalMoneySd"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="应收汇金额"
      />
      <van-field
        v-show="readonly"
        v-model="formData.amount1"
        readonly
        label-width="85"
        label="领用金额"
      />
      <van-field
        v-show="readonly"
        v-model="formData.amount2"
        readonly
        label-width="85"
        label="未领用金额"
      />
      <van-field
        v-model="formData.summary"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="摘要"
      />
      <van-field
        v-show="readonly"
        v-model="formData.empName"
        readonly
        label-width="85"
        label="录入人"
      />
      <van-field
        v-model="formData.applyNo"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="申报单号"
      />
      <van-field
        v-model="formData.verifyNo"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="付款行"
      />
      <!-- <van-field
        v-show="readonly"
        v-model="recType1Model"
        readonly   
        label-width="85"
        label="确认标识"
      /> -->
      <FieldSelect
        v-model="formData.recType1"
        fieldName="recType1"
        label-width="85"
        :right-icon="readonly ? '' : 'edit'"
        :readonly="readonly"
        label="确认标识"
        :columns="recType1List"
      />
      <van-field
        v-show="readonly"
        v-model="formData.recDate"
        readonly
        label-width="85"
        label="确认日期"
        :formatter="recDateFormatter"
      />
      <van-field
        v-show="readonly"
        v-model="formData.sapType"
        readonly
        label-width="85"
        label="SAP接口状态"
      />
      <van-field
        v-show="readonly"
        v-model="formData.sapOrderNo"
        readonly
        label-width="85"
        label="SAP凭证号"
      />
      <van-field
        v-show="readonly"
        v-model="formData.sapCreateDate"
        readonly
        label-width="85"
        label="SAP创建日期"
      />
      <van-field
        v-show="readonly"
        v-model="formData.remark1"
        readonly
        label-width="100"
        label="(应收汇金额 ="
      />
    </van-form>
    <VendorSelect
      ref="vendorSelectRef"
      :objectNo="ObjectNoTypeConstant.SU01"
      @handleAdd="handleAddVendor"
    />
    <SelectSettlementBank
      ref="selectSettlementBankRef"
      @handleAdd="handleAddSettlementBank"
    />
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { Notify } from 'vant'
  import Storage from '@/utils/storage'
  import SelectSettlementBank from './SelectSettlementBank.vue'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'
  import { dateFormat } from '@/utils/format'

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
  const emits = defineEmits(['update:modelValue'])
  const formData = ref({ ...props.modelValue })
  const vendorSelectRef = ref(null)
  const selectSettlementBankRef = ref()
  const recType1List = [
    { value: 'Y', label: '是' },
    { value: 'N', label: '否' },
  ]

  // 添加往来单位
  const handleAddVendor = (row) => {
    formData.value.cmpId = row.coNameE
    formData.value.payCoNo = row.vendorNo1
    vendorSelectRef.value.hide()
  }

  // 选择付款公司
  const selectVendor = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    vendorSelectRef.value.show(formData.value.empNo, ObjectNoTypeConstant.SU01)
  }

  const recDateFormatter = (value) => {
    return dateFormat(value, 'yyyy-MM-dd')
  }

  // 选择结汇银行
  const selectSettlementBank = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    selectSettlementBankRef.value.show()
  }

  // 选择结汇银行确认
  const handleAddSettlementBank = (row) => {
    formData.value.settlementBank = row.bankNameC
    formData.value.serialCode = row.memo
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
    height: calc(100% - 54.39px - 51.98px - 46px);
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: auto;
    padding: 0 2.5vw;
    font-size: 14px !important;
    background-color: #fff;
    color: #777777;
    .contact-number,
    .company-money {
      margin-left: 20px;
    }
  }
  ::v-deep {
    .van-tab--active {
      color: #1fa2e8;
      font-weight: 900;
    }
    .van-field__label {
      -webkit-box-flex: 0;
      -webkit-flex: none;
      flex: none;
      box-sizing: border-box;
      width: 6.2em;
      margin-right: 0.12rem;
      color: #646566;
      text-align: left;
      word-wrap: break-word;
    }
    .rows .van-cell {
      margin: 8px 0px;
    }
    textarea.van-field__control {
      border: none !important;
      padding-left: 9px;
      color: rgb(0, 0, 0);
    }
  }
  .content {
    height: 100%;

    .content-form {
      padding-bottom: 60px;
    }
    .content-footer {
      position: fixed;
      bottom: 0;
      right: 0;
      left: 0;
      width: 100%;
      display: flex;
      button {
        flex: 1;
      }
    }
  }
  .way-time-pos {
    width: 100%;
    height: 100%;
    background: #1fa2e8;
    color: #fff;
    padding: 10px;
  }
  .actives {
    height: calc(100% - 192.02px);
    // height: calc(100% - 202.35px);
    margin-bottom: 40px;
    // margin-bottom: 49.98px;
    overflow: auto;
  }
</style>
