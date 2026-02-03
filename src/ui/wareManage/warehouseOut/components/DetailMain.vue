<template>
  <div :class="['scroll-wrap-main-table', btnCancelShow ? 'actives' : '']">
    <van-form label-width="120">
      <van-field
        v-model="formData.wareHsNo"
        label="出库单号"
        placeholder="系统生成,无需录入"
        readonly
        v-if="!btnCancelShow"
      />
      <van-field
        readonly
        v-model="employeeNameAndOrgName"
        label="业务员"
        placeholder="系统生成 无需录入"
      />
      <van-field
        v-model="formData.wareLoc"
        label="仓库名称"
        readonly
        required
        placeholder="请选择仓库名称"
        :right-icon="readonly ? '' : 'edit'"
        @click="handleWareLoc"
      />
      <van-field
        readonly
        v-model="formData.expNoticNo"
        label="销售合同号/发票号"
        required
        placeholder="请选择销售合同号/发票号"
        :right-icon="readonly ? '' : 'edit'"
        @click="handleExpNoticNo"
      />
      <van-field
        readonly
        v-model="formData.custName"
        label="客户名称"
        placeholder="系统生成 无需录入"
      />
      <van-field
        readonly
        v-model="formData.custNo"
        label="客户编码"
        placeholder="系统生成 无需录入"
      />
      <van-field
        ref="customerIDRef"
        :readonly="readonly || sd01Readonly"
        v-model="formData.customerID"
        label="客户账期"
        required
        :right-icon="readonly || sd01Readonly ? '' : 'edit'"
        type="number"
        @click-right-icon="customerIDRef.focus()"
      />
      <van-field
        ref="lxrRef"
        :readonly="readonly"
        v-model="formData.lxr"
        label="收货人"
        :required="formData.objectNo3 === 'PM03'"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="lxrRef.focus()"
      />
      <van-field
        ref="phoneRef"
        :readonly="readonly"
        v-model="formData.phone"
        label="收货人电话"
        :required="formData.objectNo3 === 'PM03'"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="phoneRef.focus()"
      />
      <van-field
        ref="addrRef"
        :readonly="readonly"
        v-model="formData.addr"
        label="收货地址"
        :required="formData.objectNo3 === 'PM03'"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="addrRef.focus()"
      />
      <FieldSelect
        v-model="formData.groupId"
        fieldName="groupId"
        readonly
        label="是否签收"
        :columns="groupIdList"
      />
      <FieldSelect
        v-model="formData.outType"
        fieldName="outType"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label="提货方式"
        :columns="outTypeList"
      />
      <van-field
        ref="remark1Ref"
        :readonly="readonly"
        v-model="formData.remark1"
        label="收款方式"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="remark1Ref.focus()"
      />
      <van-field
        readonly
        v-model="formData.rpAmount"
        label="出库金额"
        placeholder="系统生成 无需录入"
      />
      <FieldSelect
        v-model="formData.feePayer"
        fieldName="feePayer"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label="出仓费用"
        :columns="feePayerList"
      />
      <van-field
        ref="transFeeRef"
        :readonly="readonly"
        v-model="formData.transFee"
        type="number"
        label="运费"
        :right-icon="readonly ? '' : 'edit'"
        @click-right-icon="transFeeRef.focus()"
      />
      <van-field
        readonly
        v-model="formData.oriSapVouNo"
        label="SAP销售订单号"
        placeholder="系统生成 无需录入"
      />
      <van-field
        ref="transCoRef"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        v-model="formData.transCo"
        label="运输公司"
        @click-right-icon="transCoRef.focus()"
      />
      <van-field
        ref="shipMemoRef"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        v-model="formData.shipMemo"
        label="运输说明"
        @click-right-icon="shipMemoRef.focus()"
      />
      <van-field
        ref="remarkRef"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        v-model="formData.remark"
        label="备注"
        @click-right-icon="remarkRef.focus()"
      />
      <van-row>
        <van-col span="12">
          <van-field
            readonly
            v-model="formData.currencyCode"
            label="币别"
            label-width="56"
            placeholder="系统生成 无需录入"
          />
        </van-col>
        <van-col span="12">
          <van-field
            ref="exchangRtRef"
            :readonly="readonly || sd01Readonly"
            :right-icon="readonly || sd01Readonly ? '' : 'edit'"
            type="number"
            v-model="formData.exchangRt"
            label="汇率"
            label-width="56"
            @click-right-icon="exchangRtRef.focus()"
          />
        </van-col>
      </van-row>
      <van-field v-model="formData.empName" label="制单人" readonly />
      <FieldSelect
        v-model="formData.objectNo3"
        fieldName="objectNo3"
        label="合同类型"
        :columns="objectNo3List"
      />
      <van-field v-model="formData.stateText" label="审批状态" readonly />
      <van-field
        readonly
        v-model="formData.ticketNo"
        label="客户合同号"
        placeholder="自动带出，无需录入"
        v-if="!btnCancelShow"
      />
      <van-field
        v-model="formData.wareDate"
        label="制单日期"
        readonly
        placeholder="系统生成 无需录入"
      />
      <van-field
        readonly
        v-model="formData.sapSysdate"
        label="SAP创建日期"
        placeholder="系统生成 无需录入"
        v-if="!btnCancelShow"
      />
      <van-field
        readonly
        v-model="formData.sapStatus"
        label="SAP状态"
        placeholder="系统生成 无需录入"
        v-if="!btnCancelShow"
      />
      <van-field
        readonly
        v-model="formData.sapVouNo"
        label="SAP交货单号"
        placeholder="系统生成 无需录入"
        v-if="!btnCancelShow"
      />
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
    </van-form>
    <WareLocSelect
      ref="WareLocSelectRef"
      @handleWareLocSelect="handleWareLocSelect"
    />
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { Notify } from 'vant'
  import { getCookie } from '@/utils/user.setting'
  import Storage from '@/utils/storage'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: {},
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    sd01Readonly: {
      type: Boolean,
      default: false,
    },
    btnCancelShow: {
      type: Boolean,
      default: false,
    },
    editStatus: {
      type: Boolean,
      default: false,
    },
    employeeNameAndOrgName: {
      type: String,
      default: '',
    },
  })

  const emits = defineEmits(['update:modelValue', 'handleExpNoticNo'])
  const formData = ref({ ...props.modelValue })
  const WareLocSelectRef = ref()
  const customerIDRef = ref(null) // 客户账期
  const transFeeRef = ref(null) // 运费
  const transCoRef = ref(null) // 运输公司
  const shipMemoRef = ref(null) // 运输说明
  const remarkRef = ref(null) // 备注
  const exchangRtRef = ref(null) // 汇率
  const lxrRef = ref(null) // 收货人
  const phoneRef = ref(null) // 收货人电话
  const addrRef = ref(null) // 收货地址
  const remark1Ref = ref(null) // 收货地址
  const objectNo3List = [
    {
      value: 'PM03',
      label: '销售合同',
    },
    {
      value: 'SD01',
      label: '出口发票',
    },
    {
      value: 'SM07',
      label: '转口销售',
    },
  ]
  const outTypeList = [
    {
      value: '货到付款，需方应在收到货物后30天内付清货款。',
      label: '货到付款，需方应在收到货物后30天内付清货款。',
    },
    {
      value: '收款放货',
      label: '收款放货',
    },
    {
      value: '抵押放货',
      label: '抵押放货',
    },
    {
      value: '协议放货',
      label: '协议放货',
    },
  ]
  const groupIdList = [
    {
      label: '未签收',
      value: 0,
    },
    {
      label: '签收',
      value: 1,
    },
  ]
  const rcvPrtList = [
    { value: 'O', label: '由我公司承担' },
    { value: 'C', label: '由提货单位承担' },
  ]
  const feePayerList = [
    { value: 'O', label: '由我公司承担' },
    { value: 'C', label: '由提货单位承担' },
  ]
  // 合同号
  const handleExpNoticNo = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    emits('handleExpNoticNo')
  }
  // 点击仓库
  const handleWareLoc = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    WareLocSelectRef.value.show()
  }
  //选择仓库
  const handleWareLocSelect = (row) => {
    // TODO: 仓库列表信息带入到联系信息中
    formData.value.wareLocNo = row.wareLocNo
    formData.value.wareType = row.wareType
    formData.value.wareLoc = row.wareLoc
    // 2.仓库列表信息带入到联系信息中
    formData.value.contactInfoItems[0].lxr = row.contact
    formData.value.contactInfoItems[0].phone = row.phone
    formData.value.contactInfoItems[0].fax = row.fax
    // formData.value.contactInfoItems[0].coName = getCookie('loginInfo').enterpriseName
    formData.value.contactInfoItems[0].addr = row.addr

    // 3.更新出库单商品中的仓库信息
    formData.value.m1Items.forEach((item) => {
      item.wareLocNo = row.wareLocNo
      item.wareLoc = row.wareLoc
    })
    // 4.清除出库商品清单数据
    formData.value.items.forEach((item) => {
      formData.value.filterItems.push(item)
    })
    formData.value.items = []
    WareLocSelectRef.value.hide()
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
  .scroll-wrap-main-table {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: auto;
    height: calc(100% - 54.39px - 51.98px - 46px);
    &.actives {
      height: calc(100% - 54.39px - 51.98px - 46px - 49.98px);
      margin-bottom: 49.98px;
    }
  }
</style>
