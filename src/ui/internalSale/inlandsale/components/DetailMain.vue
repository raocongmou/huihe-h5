<template>
  <div :class="[btnCancelShow ? 'actives' : '', 'detail-main']">
    <van-form>
      <FieldSelect
        v-model="formData.auditStatus"
        fieldName="auditStatus"
        label-width="85"
        label="审批状态"
        :columns="Storage.get('enumList').auditStatus || []"
      />
      <van-field
        v-model="formData.isNo"
        v-show="readonly"
        readonly
        required
        label-width="85"
        label="销售合同号"
        placeholder="系统生成，无需录入"
      />
      <van-field
        readonly
        required
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        v-model="formData.newEmployeeName"
        label="业务员"
        placeholder="请选择业务员"
        @click="selecteEmployee"
      />
      <FieldSelect
        required
        v-model="formData.orderMode"
        fieldName="orderMode"
        label-width="105"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label="合同类型"
        :columns="orderModeList"
      />
      <van-field
        required
        label-width="85"
        v-model="formData.vendorName"
        label="客户名称"
        :right-icon="readonly ? '' : 'edit'"
        readonly
        placeholder="请选择客户名称"
        @click="selectVendor"
      />
      <van-field
        ref="refNoRef"
        label-width="105"
        v-model="formData.refNo"
        label="客户合同号"
        :right-icon="
          readonly || formData.orderMode === '格式合同' ? '' : 'edit'
        "
        :readonly="readonly || formData.orderMode === '格式合同'"
        placeholder="请输入客户合同号"
        @click="refNoRef.focus()"
      />
      <FieldDate
        v-model="formData.signDate"
        :readonly="readonly"
        required
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="签约时间"
        value-format="yyyy-MM-dd"
      />
      <van-field
        type="textarea"
        label-width="85"
        label="收款方式"
        autosize
        :rows="1"
        :right-icon="readonly ? '' : 'edit'"
        v-model="formData.outType"
        readonly
        required
        placeholder="请选择收款方式"
        @click="handleReceiveWayMode('way')"
      />
      <van-field
        label-width="85"
        :right-icon="readonly ? '' : 'edit'"
        label="结算方式"
        v-model="formData.payMode"
        placeholder="请选择结算方式"
        required
        readonly
        @click="handleReceiveWayMode('mode')"
      />
      <van-field
        ref="refNoTitle2Ref"
        v-model="formData.refNoTitle2"
        required
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="客户账期"
        :readonly="readonly"
        placeholder="客户账期"
        @click="refNoTitle2Ref.focus()"
      />
      <van-field
        v-model="formData.delivery"
        required
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="交(提)货方式、时间及地点"
        autosize
        type="textarea"
        rows="1"
        :readonly="readonly"
        placeholder="交(提)货方式、时间及地点"
        @click="handleWayTimePos"
      />
      <van-cell-group inset>
        <van-field
          ref="transAndFeeRef"
          v-model="formData.transAndFee"
          rows="4"
          label-width="85"
          autosize
          :right-icon="readonly ? '' : 'edit'"
          label="运输方式及到达站(港)和费用负担:"
          type="textarea"
          :readonly="readonly"
          placeholder="请输入运输方式及到达站(港)和费用负担"
          @click="transAndFeeRef.focus()"
        />
      </van-cell-group>
      <van-field
        ref="packageDescRef"
        v-model="formData.packageDesc"
        rows="3"
        label-width="85"
        :right-icon="readonly ? '' : 'edit'"
        label="包装标准、包装物的供应和回收:"
        type="textarea"
        :readonly="readonly"
        placeholder="包装标准、包装物的供应和回收"
        @click="packageDescRef.focus()"
      />
      <van-field
        ref="signSiteRef"
        :readonly="readonly"
        v-model="formData.signSite"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="签约地点"
        placeholder="地点"
        @click="signSiteRef.focus()"
      />
      <van-field
        ref="preProportionRef"
        v-model="formData.preProportion"
        type="number"
        :readonly="readonly"
        label-width="85"
        :right-icon="readonly ? '' : 'edit'"
        label="预收款比例"
        @change="changePreProPortion()"
        @click="preProportionRef.focus()"
      />
      <FieldDate
        v-model="formData.prepayDateTime"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label-width="85"
        label="预收款日期"
        value-format="yyyy-MM-dd"
      />
      <van-field
        ref="specsRef"
        v-model="formData.specs"
        :readonly="readonly"
        label-width="85"
        label="特殊条款"
        :right-icon="readonly ? '' : 'edit'"
        placeholder="请输入特殊条款"
        @click="specsRef.focus()"
      />
      <van-field
        ref="effectMemoRef"
        v-model="formData.effectMemo"
        :readonly="readonly"
        label-width="110"
        :right-icon="readonly ? '' : 'edit'"
        label="违约责任"
        placeholder="请输入违约责任"
        @click="effectMemoRef.focus()"
      />
      <van-field
        ref="othersRef"
        v-model="formData.others"
        :readonly="readonly"
        label-width="110"
        label="其他约定事项"
        :right-icon="readonly ? '' : 'edit'"
        placeholder="请输入其他约定事项"
        @click="othersRef.focus()"
      />
      <van-field
        ref="cfmCommentRef"
        v-model="formData.cfmComment"
        :readonly="readonly"
        label-width="110"
        label="质量技术标准"
        placeholder="请输入质量技术标准"
        :right-icon="readonly ? '' : 'edit'"
        @click="cfmCommentRef.focus()"
      />
      <van-field
        ref="remarkRef"
        type="textarea"
        autosize
        rows="1"
        label-width="110"
        placeholder="请输入备注"
        :right-icon="readonly ? '' : 'edit'"
        v-model="formData.remark"
        label="备注"
        :readonly="readonly"
        @click="remarkRef.focus()"
      />
      <van-field
        required
        readonly
        label-width="85"
        v-model="formData.currencyCodeLabel"
        label="币别"
        placeholder="请选择币别"
      />
      <FieldSelect
        required
        v-model="formData.saleType"
        fieldName="saleType"
        label-width="105"
        :readonly="readonly"
        :right-icon="readonly ? '' : 'edit'"
        label="销售类型"
        :columns="Storage.get('enumList').contractType3"
      />
      <van-field
        v-show="readonly"
        required
        label-width="85"
        v-model="formData.totalIsValue"
        label="销售金额"
        placeholder="自动计算,无需输入"
        readonly
      />
      <van-field
        label-width="85"
        v-model="formData.preSum"
        v-show="readonly"
        label="预收款金额"
        readonly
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
      <!-- 下拉选择 -->
      <van-action-sheet
        ref="actionSheet"
        v-model:show="actionShow"
        :actions="actionItems"
        @select="selectItemAction"
        :description="actionDesc"
        cancel-text="取消"
      />
      <!-- 收款方式 -->
      <van-action-sheet
        style="height: 38%"
        v-model:show="showPaymentMethod"
        @closed=""
        title="选择收款方式"
      >
        <template #default>
          <div class="content">
            <div class="content-form">
              <van-form>
                <RcmSelect
                  :select-label="'text'"
                  :select-value="'value'"
                  :valueKey="'text'"
                  :options="codeValueList"
                  :label="codeName"
                  :placeholder="codeName"
                  :readonly="readonly"
                  :isRightArrow="true"
                  :field="receiveWayForm.refValue"
                  @change="
                    ({ label, value }) =>
                      changeRefValue({ label, value }, 'refValue')
                  "
                />
                <!-- <FieldSelect 
                  v-model="receiveWayForm.refValue"
                  fieldName="refValue"
                  :readonly="readonly"
                  :right-icon="readonly ? '' : 'edit'"
                  :customFieldName="{
                    text: 'text',
                    value: 'value',
                  }"
                  :valueKey="'text'"
                  :label="codeName"
                  :columns="codeValueList"
                  @change="changeRefValue"
                /> -->
                <template v-for="item in showPaymentList" :key="item.label">
                  <van-field
                    :label-width="item.width"
                    :label="item.label"
                    v-model="item.values"
                    :placeholder="`请输入${item?.label}`"
                  />
                </template>
              </van-form>
            </div>
            <div class="content-footer">
              <van-button
                @click="showPaymentMethod = false"
                color="#7232dd"
                plain
              >
                取消
              </van-button>
              <van-button @click="handlePaymentConfirm" type="primary">
                确认
              </van-button>
            </div>
          </div>
        </template>
      </van-action-sheet>
      <!-- 结算方式 -->
      <van-action-sheet
        style="height: 38%"
        v-model:show="showReceiveWayMode"
        @closed="handleClose"
        :title="`选择${codeName}`"
      >
        <template #default>
          <div class="content">
            <div class="content-form">
              <van-form>
                <RcmSelect
                  :select-label="'text'"
                  :select-value="'value'"
                  :valueKey="'text'"
                  :options="codeValueList"
                  :label="codeName"
                  :name="codeName"
                  :placeholder="codeName"
                  :readonly="readonly"
                  :isRightArrow="true"
                  :field="receiveWayForm.refValue"
                  @change="
                    ({ label, value }) =>
                      changeCollectionMode({ label, value }, 'refValue')
                  "
                />
                <!-- <FieldSelect 
                  v-model="receiveWayForm.refValue"
                  fieldName="refValue"
                  :readonly="readonly"
                  :right-icon="readonly ? '' : 'edit'"
                  :customFieldName="{
                    text: 'text',
                    value: 'value',
                  }"
                  :valueKey="'text'"
                  :label="codeName"
                  :columns="codeValueList"
                  @change="changeCollectionMode"
                /> -->
                <van-field
                  v-for="item in CollectionList"
                  :label-width="item.width"
                  :label="item.label"
                  v-model="item.values"
                  :placeholder="`请输入${item?.text}`"
                />
              </van-form>
            </div>
            <div class="content-footer">
              <van-button
                @click="showReceiveWayMode = false"
                color="#7232dd"
                plain
              >
                取消
              </van-button>
              <van-button @click="handleCollectionMode" type="primary">
                确认
              </van-button>
            </div>
          </div>
        </template>
      </van-action-sheet>
      <!-- 交(提)货方式、时间及地点 -->
      <van-action-sheet
        style="height: 55%"
        v-model:show="showWayTimePod"
        title="处理交(提)货方式、时间及地点"
      >
        <template #default>
          <div class="content">
            <div class="content-form">
              <van-form>
                <!-- <van-field
                  v-show="form.parameterName1 !== ''"
                  label-width="85"
                  v-model="form.msd"
                  label="最迟交货期"
                  placeholder="请选择最迟交货期"
                  readonly
                  is-link
                  @click="selectDate('form_msd')"
                  @change="changeTemplate"
                /> -->
                <FieldDate
                  v-model="form.msd"
                  :readonly="false"
                  :right-icon="readonly ? '' : 'edit'"
                  label-width="105"
                  label="最迟交货期"
                  value-format="yyyy-MM-dd"
                />
                <van-field
                  label-width="85"
                  v-model="form.parameterValue2"
                  label="交货地点"
                  @change="changeTemplate"
                  placeholder="请输入交货地点"
                />
                <van-field
                  label-width="125"
                  label="收货人及联系方式"
                  v-model="form.parameterValue3"
                  placeholder="请输入收货人及联系方式"
                  @change="changeTemplate"
                />
                <!-- <van-field
                  label-width="125"
                  label="交货条款"
                  v-model="form.codeValue"
                /> -->
              </van-form>
            </div>
            <div class="content-footer">
              <van-button @click="showWayTimePod = false" color="#979696">
                取消
              </van-button>
              <van-button @click="handleWayTimePosConfirm" type="primary">
                确认
              </van-button>
            </div>
          </div>
        </template>
      </van-action-sheet>
    </van-form>
    <VendorSelect
      ref="vendorSelectRef"
      :objectNo="ObjectNoTypeConstant.PM03"
      @handleAdd="handleAddVendor"
    />
    <EmployeeSelect
      ref="employeeSelectRef"
      :objectNo="ObjectNoTypeConstant.PM03"
      @handleAdd="handleAddEmployee"
    />
  </div>
</template>

<script setup>
  import { ref, reactive, watch } from 'vue'
  import { Dialog, Notify } from 'vant'
  import { similar } from '@/utils/tool.js'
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
  const emits = defineEmits(['update:modelValue'])
  let refNoTitle2Counter = 0
  let showPaymentList = reactive([])
  let CollectionList = reactive([])
  const outTypeTemplate = ref('')
  const formData = ref({ ...props.modelValue })
  const activeFormFiled = ref()
  const actionDesc = ref()
  const codeName = ref('收款模式')
  const codeValueList = ref([])
  const CollectionValue = ref()
  const PaymentText = ref()
  const employeeNoVendor = ref()
  const PaymentValue = ref()
  const actionItems = ref([])
  const CollectionText = ref()
  const orderModeList = [
    { value: '格式合同', label: '格式合同' },
    { value: '非格式合同', label: '非格式合同' },
  ]
  const actionShow = ref(false)
  const showPaymentMethod = ref(false)
  const showWayTimePod = ref(false)
  const showReceiveWayMode = ref(false)
  const vendorSelectRef = ref(null)
  const employeeSelectRef = ref(null)
  const refNoRef = ref()
  const refNoTitle2Ref = ref()
  const transAndFeeRef = ref()
  const packageDescRef = ref()
  const signSiteRef = ref()
  const preProportionRef = ref()
  const specsRef = ref()
  const effectMemoRef = ref()
  const othersRef = ref()
  const cfmCommentRef = ref()
  const remarkRef = ref()
  const form = ref({
    refValueCode: '',
    refValue:
      '供方于{{最迟交货期}}之前发出产品至需方交货地点，交货(进仓) 地点：{{交货地点}}。\n' +
      ' 收货联系人及联系方式：{{收货联系人及联系方式}}。',
    parameterName1: '最迟交货期',
    parameterValue1: '',
    parameterName2: '交货地点',
    parameterValue2: '',
    parameterName3: '收货联系人及联系方式',
    parameterValue3: '',
    msd: '',
    codeValue: '',
    deliveryTemplate: '',
  })
  const receiveWayForm = ref({
    refValueCode: '',
    refValue: '',
    parameterName1: '',
    parameterValue1: '',
    parameterName2: '',
    parameterValue2: '',
    parameterName3: '',
    parameterValue3: '',
    codeValue: '',
    memo: '',
  })

  // 选择业务员
  const selecteEmployee = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    employeeSelectRef.value.show()
  }

  // 选择往来单位
  const selectVendor = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    employeeNoVendor.value = formData.value.employeeNo
    if (
      !employeeNoVendor.value ||
      employeeNoVendor.value === '' ||
      employeeNoVendor.value === undefined
    ) {
      Notify({ type: 'danger', message: '请先选择业务员' })
      return
    }
    vendorSelectRef.value.show(formData.value.employeeNo)
  }

  // 添加往来单位
  const handleAddVendor = (row) => {
    formData.value.vendorName = row.coNameC
    formData.value.orgNo = row.orgNo
    formData.value.orgName = row.unitName4
    formData.value.vndCst = row.vndCst
    formData.value.vendorNo = row.vendorNo1
    formData.value.sapVendorNo = row.codeNc
    for (let i = 0; i < formData.value.contactItems.length; i++) {
      if (formData.value.contactItems[i].controlA === 'V') {
        formData.value.contactItems[i].coName = row.coNameC
        formData.value.contactItems[i].coNameE = row.coNameE
        formData.value.contactItems[i].deptName = ''
        formData.value.contactItems[i].deptNameE = ''
        formData.value.contactItems[i].state = row.state
        formData.value.contactItems[i].stateE = row.stateE
        formData.value.contactItems[i].city = row.city
        formData.value.contactItems[i].cityE = row.cityE
        formData.value.contactItems[i].addr = row.coAddr
        formData.value.contactItems[i].addrE = row.coAddrE
        formData.value.contactItems[i].phone = row.phone
        formData.value.contactItems[i].fax = row.fax
        formData.value.contactItems[i].zipCode = row.zipCode
        formData.value.contactItems[i].contact = row.contact
        formData.value.contactItems[i].title = row.title
        formData.value.contactItems[i].email = row.email
      }
    }
    vendorSelectRef.value.hide()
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
      formData.value.newEmployeeName = row.userName + ' ' + row.orgName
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
  // 重置业务员、往来单位、商品明细
  const resetEmployeeInfo = (row) => {
    formData.value.filterItems.push(...formData.value.items)
    formData.value.items = []
    formData.value.vendorName = ''
    formData.value.vendorNo = ''
    formData.value.employeeName = row.userName
    formData.value.employeeNo = row.userNo
    formData.value.orgNo = row.orgNo
    formData.value.orgName = row.orgName
    formData.value.orgName1 = row.orgName1
    formData.value.newEmployeeName = row.userName + ' ' + row.orgName
  }

  // 下拉选择
  const selectItemAction = (item) => {
    switch (activeFormFiled.value) {
      case 'tradType':
        formData.value.tradType = item.code
        break
      case 'saleType':
        formData.value.computedSaleType = item.name
        formData.value.saleType = item.code
        if (item.code === '4085') {
          formData.value.items.forEach((item) => {
            item.unitPrice = 0
            item.amount = 0
          })
        }
        break
      case 'orderMode':
        formData.value.orderMode = item.name
        break
      case 'payMode':
        formData.value.payMode = item.name
        break
      case 'outType':
        formData.value.outType = item.name
        break
      case 'currencyCode':
        formData.value.currencyCode = item.code
        formData.value.currencyCodeLabel = item.name
        break
    }
    emits('update:modelValue', formData.value)
    actionShow.value = false
    activeFormFiled.value = ''
  }

  // 时间选择
  const selectDate = (item) => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    activeFormFiled.value = item
    showSelectDate.value = true
  }

  // 处理收款方式、收款模式
  const handleReceiveWayMode = (type) => {
    let { isPayMode, pm03PayTerm } = Storage.get('enumList')
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    codeName.value = type == 'way' ? '收款方式' : '收款模式'
    codeValueList.value = []
    if (type == 'mode') {
      pm03PayTerm.forEach((item) => {
        codeValueList.value.push({ text: item.label, value: item.value })
      })
      // 回显
      if (props.btnEditShow) {
        echoPayTerm()
      }
      showReceiveWayMode.value = true
    } else {
      isPayMode.forEach((item) => {
        codeValueList.value.push({ text: item.label, value: item.value })
      })
      if (formData.value.refNoTitle2) {
        console.log('codeValueList.value', codeValueList.value)
        showPaymentList.forEach((item) => {
          if (item.label === '客户账期') {
            item.values = formData.value.refNoTitle2
          }
        })
      }
      // 编辑时回显
      // if (props.btnEditShow) {
      //   echoPayMode();
      // }
      showPaymentMethod.value = true
    }
  }

  const echoPayTerm = () => {
    // payMode
    let { payTerm } = Storage.get('enumList')
    let str = formData.value.payMode
    let i = -1
    payTerm.forEach((item, index, arr) => {
      if (similar(str, item.label) >= 0.5) {
        receiveWayForm.value.refValue = item.label
        i = index
      }
    })
    if (i !== -1) {
      let text = codeValueList.value[i].text
      PaymentText.value = codeValueList.value[i].text
      PaymentValue.value = codeValueList.value[i].value
      let arr = getList1(text)
      if (arr.length > 0) {
        showPaymentList.length = 0
        arr.forEach((item) => {
          showPaymentList.push({
            label: item,
            width: item.length > 7 ? '100' : '100',
          })
          showPaymentList.push({
            lable: '',
            width: 85,
            values: '',
            text: item,
          })
        })
        console.log('showPaymentList', showPaymentList)
      } else {
        showPaymentList.length = 0
      }
    }
  }

  // 处理收款方式
  const changeRefValue = ({ value }) => {
    // 根据当前的值找出当前的名称
    let i = codeValueList.value.findIndex((item) => item.value == value)
    if (i !== -1) {
      // 进行{}分割
      let text = codeValueList.value[i].text
      PaymentText.value = codeValueList.value[i].text
      PaymentValue.value = value
      let arr = getList1(text)
      if (arr.length > 0) {
        console.log('changeRefValue', value)
        showPaymentList.length = 0
        arr.forEach((item, index, arr) => {
          // showPaymentList.push({
          //   label: item,
          //   width: item.length > 7 ? '100' : '100',
          // });
          showPaymentList.push({
            label: item,
            width: '85',
            values: '',
            text: item,
          })
        })
      } else {
        showPaymentList.length = 0
      }
    }
  }

  // 处理收款方式回显
  const echoPayMode = () => {
    let { isPayMode } = Storage.get('enumList')
    let str = formData.value.outType
    let i = -1
    isPayMode.forEach((item, index, arr) => {
      if (similar(str, item.label) >= 0.5) {
        receiveWayForm.value.refValue = item.label
        i = index
      }
    })

    if (i != -1) {
      let text = codeValueList.value[i].text
      PaymentText.value = codeValueList.value[i].text
      PaymentValue.value = codeValueList.value[i].value
      let arr = getList1(text)
      // 取出字符串中的数字
      let newArr = str.match(/\d+/g)
      // 过滤掉选中的值
      let oldArr = text.match(/\d+/g)
      let setValue = []
      //去重
      if (oldArr && oldArr.length > 0) {
        setValue = newArr.filter((item) => !oldArr.includes(item))
      } else {
        setValue = newArr
      }

      if (arr.length > 0) {
        showPaymentList.length = 0
        arr.forEach((item, index, arr) => {
          showPaymentList.push({
            label: item,
            width: item.length > 7 ? '100' : '100',
          })
          showPaymentList.push({
            lable: '',
            width: 85,
            values: setValue[index],
            text: item,
          })
        })
      }
    }
  }

  //显示收款模式
  const changeCollectionMode = ({ value }) => {
    let i = codeValueList.value.findIndex((item) => item.value == value)
    if (i !== -1) {
      let text = codeValueList.value[i].text
      CollectionText.value = codeValueList.value[i].text
      CollectionValue.value = value
      let arr = getList1(text)
      if (arr.length > 0) {
        CollectionList.length = 0
        arr.forEach((item) => {
          CollectionList.push({
            label: item,
            width: item.length > 7 ? '100' : '480',
          })
          CollectionList.push({
            lable: '',
            width: 85,
            values: '',
            text: item,
          })
        })
      } else {
        CollectionList.length = 0
      }
    }
  }

  // 收款方式确定
  const handlePaymentConfirm = () => {
    if (!PaymentValue.value && !PaymentText.value) {
      return Notify({ type: 'warning', message: '请选择收款方式' })
    }
    debugger
    if (showPaymentList.length > 0) {
      let arr = showPaymentList.filter((item) => item.hasOwnProperty('values'))
      let newArr = arr.filter((item) => !item.values)
      if (newArr.length > 0) {
        return Notify({ type: 'warning', message: newArr[0].text + '不能为空' })
      } else {
        let str = PaymentText.value
        arr.forEach((item) => {
          if (item.text === '客户账期') {
            formData.value.refNoTitle2 = item.values
          }
          outTypeTemplate.value = str.replace(/客户账期/, item.values)
          str = str.replace(`{{${item.text}}}`, item.values)
          console.log('str', str)
        })
        formData.value.outType = str
        emits('update:modelValue', formData.value)
        showPaymentMethod.value = false
      }
    } else {
      formData.value.outType = PaymentText.value
      emits('update:modelValue', formData.value)
      showPaymentMethod.value = false
    }
  }

  // 交(提)货方式、时间及地点
  const handleWayTimePos = () => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可编辑!' })
      return
    }
    showWayTimePod.value = true
  }

  // 交(提)货方式、时间及地点确认
  const handleWayTimePosConfirm = () => {
    if (form.value.parameterName1 !== '') {
      if (form.value.parameterValue1 === '') {
        Notify({
          type: 'warning',
          message: form.value.parameterName1 + '不能为空',
        })
        return
      }
    }

    if (form.value.parameterName2 !== '') {
      if (form.value.parameterValue2 === '') {
        Notify({
          type: 'warning',
          message: form.value.parameterValue2 + '不能为空',
        })
        return
      }
    }
    if (form.value.parameterName3 !== '') {
      if (form.value.parameterValue3 === '') {
        Notify({
          type: 'warning',
          message: form.value.parameterValue3 + '不能为空',
        })
        return
      }
    }
    let parameterValue = form.value.refValue
    let template = form.value.refValue

    if (form.value.parameterName1 !== '') {
      parameterValue = parameterValue.replace(
        '{{' + form.value.parameterName1 + '}}',
        form.value.parameterValue1
      )
    }
    if (form.value.parameterName2 !== '') {
      parameterValue = parameterValue.replace(
        '{{' + form.value.parameterName2 + '}}',
        form.value.parameterValue2
      )
      template = template.replace(
        '{{' + form.value.parameterName2 + '}}',
        form.value.parameterValue2
      )
    }
    if (form.parameterName3 !== '') {
      parameterValue = parameterValue.replace(
        '{{' + form.value.parameterName3 + '}}',
        form.value.parameterValue3
      )
      template = template.replace(
        '{{' + form.value.parameterName3 + '}}',
        form.value.parameterValue3
      )
    }
    template =
      template +
      '|' +
      form.value.parameterValue2 +
      '|' +
      form.value.parameterValue3
    form.codeValue = parameterValue
    form.deliveryTemplate = template
    formData.value.delivery = form.value.codeValue
    formData.value.deliveryTemplate = form.value.deliveryTemplate
    formData.value.msd = form.value.msd
    emits('update:modelValue', formData.value)
    showWayTimePod.value = false
  }

  // 交(提)货方式、时间及地点-交货时间改变
  const changeTemplate = () => {
    const date = new Date(form.value.msd)
    form.value.parameterValue1 =
      date.getFullYear().toString() +
      '年' +
      (date.getMonth() + 1).toString() +
      '月' +
      date.getDate().toString() +
      '日'
    let parameterValue = form.value.refValue
    if (form.value.parameterName1 !== '' && form.value.parameterValue1 !== '') {
      parameterValue = parameterValue.replace(
        '{{' + form.value.parameterName1 + '}}',
        form.value.parameterValue1
      )
    }
    if (form.value.parameterName2 !== '' && form.parameterValue2 !== '') {
      parameterValue = parameterValue.replace(
        '{{' + form.value.parameterName2 + '}}',
        form.value.parameterValue2
      )
    }
    if (form.value.parameterName3 !== '' && form.value.parameterValue3 !== '') {
      parameterValue = parameterValue.replace(
        '{{' + form.value.parameterName3 + '}}',
        form.value.parameterValue3
      )
    }
    form.value.codeValue = parameterValue
  }

  // 收款模式确定
  const handleCollectionMode = () => {
    if (!CollectionText.value && !CollectionValue.value) {
      return Notify({ type: 'warning', message: '请选择收款模式' })
    }
    if (CollectionList.length > 0) {
      let arr = CollectionList.filter((item) => item.hasOwnProperty('values'))
      let newArr = arr.filter((item) => !item.values)
      if (newArr.length > 0) {
        return Notify({ type: 'warning', message: newArr[0].text + '不能为空' })
      } else {
        let str = CollectionText.value
        arr.forEach((item) => {
          str = str.replace(`{{${item.text}}}`, item.values)
        })
        formData.value.payMode = str
        formData.value.memo = CollectionValue.value
        showReceiveWayMode.value = false
      }
    } else {
      formData.value.payMode = CollectionText.value
      formData.value.memo = CollectionValue.value
      showReceiveWayMode.value = false
    }
    emits('update:modelValue', formData.value)
  }

  // 收款方式、收款模式弹窗关闭
  const handleClose = () => {
    for (const key in receiveWayForm.value) {
      receiveWayForm.value[key] = ''
    }
  }

  // 预收款比列 计算
  const changePreProPortion = () => {
    let totalIsValue = Number(formData.value.totalIsValue)
    let rate = Number(formData.value.preProportion)
    if (totalIsValue && rate) {
      // 修改预收款比例
      formData.value.preSum = (totalIsValue * rate) / 100
    }
    emits('update:modelValue', formData.value)
  }

  // 截取字符串中{}中的值
  const getList1 = (str) => {
    let regex1 = /\{{(.+?)\}}/g
    let item = null
    let arr1 = []
    while ((item = regex1.exec(str)) !== null) {
      arr1.push(item[1])
    }
    return arr1
  }

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )

  watch(
    () => formData.value.refNoTitle2,
    (newVal, oldVal) => {
      refNoTitle2Counter++
      if (refNoTitle2Counter === 1) {
        return
      }
      formData.value.outType = outTypeTemplate.value.replace(/{{.*?}}/g, newVal)
      emits('update:modelValue', formData.value)
    },
    { immediate: false }
  )

  defineExpose({
    changePreProPortion,
  })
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
