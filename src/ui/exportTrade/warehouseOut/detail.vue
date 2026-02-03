<template>
  <div class="detail">
    <NavBar />
    <Button :btns="DetailModel.btns(instance)" />
    <van-steps
      :active="active"
      @click-step="clickStep"
      active-color="#01b3ef"
      inactive-color="#dce1e5"
    >
      <van-step v-for="item in stepList">{{ item }}</van-step>
    </van-steps>
    <!-- 步骤条  -->
    <DetailMain
      v-if="active == 0"
      ref="detailMainRef"
      v-model="formData"
      :readonly="readonly"
      :sd01Readonly="sd01Readonly"
      :btnCancelShow="btnCancelShow"
      :editStatus="editStatus"
      :employeeNameAndOrgName="employeeNameAndOrgName"
      @handleExpNoticNo="handleExpNoticNo"
    />
    <!-- 主表的信息 -->
    <DetailGoods
      v-if="active == 1"
      v-model="formData"
      :readonly="readonly"
      :sd01Readonly="sd01Readonly"
      :btnCancelShow="btnCancelShow"
      :editStatus="editStatus"
      @handleAddGoods="handleAddGoods"
    />
    <!-- 出库商品 -->
    <DetailSAP v-if="active == 2" v-model="formData" readonly />
    <!-- SAP明细 -->
    <DetailContact v-if="active == 3" v-model="formData" :readonly="readonly" />
    <!-- 联系信息 -->
    <DetailLogisticsInfo v-if="active == 4" v-model="formData" readonly />
    <!-- 物流信息 -->
    <DetailFile
      v-if="active == 5"
      v-model="formData"
      :readonly="readonly"
      :btnCancelShow="btnCancelShow"
      :editStatus="editStatus"
    />
    <!-- 附件信息 -->
    <van-action-bar style="background-color: #eff3f6" v-if="btnCancelShow">
      <van-action-bar-button
        text="上一步"
        color="#1989fa"
        @click="backStep"
        v-if="indexValue !== 0"
      />
      <van-action-bar-button
        color="#ff9c00"
        text="下一步"
        @click="nextStep"
        v-if="indexValue < 3"
      />
      <van-action-bar-button
        color="#035aa7"
        text="保存"
        @click="mainBtnClickSave"
        v-if="
          indexValue == 3 &&
          (btnSaveShow || btnEditShow) &&
          editStatus !== 'view'
        "
      />
    </van-action-bar>
    <ExpNoticNoDialog
      ref="expNoticNoDialogRef"
      @handleAdd="handleAddExpNoticNo"
    />
    <CancelApply ref="cancelApplyRef" @handleConfirm="handleRefreshPage" />
  </div>
</template>
<script setup>
  import Storage from '@/utils/storage'
  import ExpNoticNoDialog from './components/ExpNoticNoDialog.vue'
  import DetailFile from './components/DetailFile.vue'
  import DetailMain from './components/DetailMain.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailSAP from './components/DetailSAP.vue'
  import DetailContact from './components/DetailContact.vue'
  import DetailLogisticsInfo from './components/DetailLogisticsInfo.vue'
  import { useRoute } from 'vue-router'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'
  import { dateFormat, rMoneyFormat, numberFormat } from '@/utils/format'
  import {
    provide,
    ref,
    reactive,
    watch,
    onMounted,
    getCurrentInstance,
  } from 'vue'
  import { Dialog, Notify } from 'vant'
  import { DetailModel } from './model'
  import {
    getDefaultOrgCoNo,
    getCookie,
    getOrgNameAbbr,
  } from '@/utils/user.setting'
  import { save, getWareHsId } from '@/api/newProject/erp.warehouse'

  const instance = getCurrentInstance()
  const detailMainRef = ref()
  const expNoticNoDialogRef = ref() // 合同号
  const employeeNameAndOrgName = ref()
  let route = useRoute()
  let stepList = [
    '主表信息',
    '出库商品',
    'SAP明细',
    '联系信息',
    '物流信息',
    '附件',
  ]
  let active = ref(0)
  let indexValue = ref(0)
  let wareDate = ref('')
  let isShowPdfview = ref(false)
  let heightIndex = ref('20px')
  let wareHsId = ref(null)
  let formData = ref({
    auditStatus: '',
    filterFileItems: [],
    filterItems: [],
    filterM1Items: [],
    filterContactItems: [],
    stateText: '',
    items: [],
    m1Items: [],
    sapItems: [],
    contactInfoItems: [],
    fileItems: [],
    logistics: [],
    oid: null,
    objectDocNo: '',
    auditStatusName: '',
    wareHsId: null,
    wareHsId1: null,
    wareHsW: '',
    wareHsNo: null,
    wareHsType: null,
    wareType: '',
    wareHsCode: '',
    wareHsClss: '',
    wareDate: '',
    getDate: '',
    recieveDate: '',
    wareLocNo: '',
    wareLoc: '',
    wareHsNo1: null,
    rcvPrt: '',
    remark: '',
    purchaseNo: '',
    vendorNo: '',
    vendorName: '',
    contractNo: '',
    custNo: '',
    customerID: '',
    invoiceNo: '',
    currencyCode: '',
    exchangRt: null,
    transFee: null,
    enterMan: null,
    adtId: null,
    adtStatus: '',
    adtDate: '',
    custOdian: '',
    accAdtId: '',
    accAdtDate: '',
    employeeId: null,
    groupId: null,
    deptId: null,
    accontrol: '',
    amntRmb: null,
    amntRmbNT: null,
    wareLocNo1: '',
    orderId: null,
    expNoticsId: null,
    expNoticNo: '',
    rpAmount: null,
    rpDate: '',
    cFlag: null,
    ticketNo: '',
    refNo: '',
    orderNo: '',
    custName: '',
    rrAmount: null,
    rrDate: '',
    pingZz: '',
    pingZh: null,
    acctMon: '',
    control10: '',
    voucherManId: null,
    outType: '',
    pdtName: '',
    wareLoc2: '',
    custName2: '',
    feePayer: '',
    valiDate: '',
    ysFlag: null,
    chFlag: null,
    chFlag1: null,
    kpFlag: null,
    kpAmount: null,
    fhFlag: null,
    fhDate: null,
    wareHsW1: '',
    wareHsNo2: null,
    passWord: '',
    transCoNo: '',
    transCo: '',
    transFeePaidFlag: null,
    transFeePayNo: '',
    transFeePaid: null,
    transFeePaidDate: '',
    inQnttyPiece: null,
    recQnttyPiece: null,
    insuranceFlag: null,
    inDate: '',
    outDate: '',
    storeCharge: null,
    incidental: null,
    extraCharge: null,
    incidentalAmt: null,
    incidental1: null,
    extraCharge1: null,
    incidentalAmt1: null,
    soType: null,
    invoiceNo1: '',
    acctDate1: '',
    acctDate2: '',
    printFlag: null,
    orgCoNo: '',
    orgNo: '',
    mOrgNo: '',
    employeeNo: '',
    empNo: '',
    mEmpNo: '',
    auditorNo: '',
    acctorNo: '',
    docVersion: null,
    currentVersion: null,
    versionDate: '',
    shipMemo: '',
    rkFlag: null,
    currencyCode1: '',
    cost: null,
    amount: null,
    amountD: null,
    amountNtD: null,
    amountF: null,
    amountFD: null,
    pieces: null,
    quantity: null,
    quantityD: null,
    taxAmount: null,
    taxAmountD: null,
    objectNo: '',
    flag1: null,
    flag2: null,
    flag3: null,
    flag4: null,
    flag5: null,
    flag6: null,
    tzSid: null,
    tzNo: null,
    fhType: '',
    releaseType: '',
    orgNo1: '',
    employeeNo1: '',
    objectNo1: '',
    remark1: '',
    expInvNo: '',
    wareHsId2: null,
    wareHsIdMax: null,
    pdtType: '',
    consignorNo: '',
    consignorName: '',
    mldbFlag: null,
    objectNo2: '',
    objectNo3: '',
    tradeTypeNo: '',
    tradeType: '',
    baseSource: '',
    sourceObjectNo: '',
    sourceObjId: null,
    sourceObjNo: '',
    lastAuditAtatus: '',
    orgName: '',
    employeeName: '',
    empName: '',
    sapStatus: '',
    sapVouNo: '',
    sapSysdate: '',
    lxr: '',
    phone: '',
    addr: '',
    sapVendorNo: '', // sap供应商编码
    oriSapVouNo: '', // SAP销售订单号
  })
  let backupForm = ref({
    auditStatus: '',
    filterFileItems: [],
    filterItems: [],
    filterM1Items: [],
    filterContactItems: [],
    stateText: '',
    items: [],
    m1Items: [],
    sapItems: [],
    contactInfoItems: [],
    fileItems: [],
    logistics: [],
    oid: null,
    objectDocNo: '',
    auditStatusName: '',
    wareHsId: null,
    wareHsId1: null,
    wareHsW: '',
    wareHsNo: null,
    wareHsType: null,
    wareType: '',
    wareHsCode: '',
    wareHsClss: '',
    wareDate: '',
    getDate: '',
    recieveDate: '',
    wareLocNo: '',
    wareLoc: '',
    wareHsNo1: null,
    rcvPrt: '',
    remark: '',
    purchaseNo: '',
    vendorNo: '',
    vendorName: '',
    contractNo: '',
    custNo: '',
    customerID: '',
    invoiceNo: '',
    currencyCode: '',
    exchangRt: null,
    transFee: null,
    enterMan: null,
    adtId: null,
    adtStatus: '',
    adtDate: '',
    custOdian: '',
    accAdtId: '',
    accAdtDate: '',
    employeeId: null,
    groupId: null,
    deptId: null,
    accontrol: '',
    amntRmb: null,
    amntRmbNT: null,
    wareLocNo1: '',
    orderId: null,
    expNoticsId: null,
    expNoticNo: '',
    rpAmount: null,
    rpDate: '',
    cFlag: null,
    ticketNo: '',
    refNo: '',
    orderNo: '',
    custName: '',
    rrAmount: null,
    rrDate: '',
    pingZz: '',
    pingZh: null,
    acctMon: '',
    control10: '',
    voucherManId: null,
    outType: '',
    pdtName: '',
    wareLoc2: '',
    custName2: '',
    feePayer: '',
    valiDate: '',
    ysFlag: null,
    chFlag: null,
    chFlag1: null,
    kpFlag: null,
    kpAmount: null,
    fhFlag: null,
    fhDate: null,
    wareHsW1: '',
    wareHsNo2: null,
    passWord: '',
    transCoNo: '',
    transCo: '',
    transFeePaidFlag: null,
    transFeePayNo: '',
    transFeePaid: null,
    transFeePaidDate: '',
    inQnttyPiece: null,
    recQnttyPiece: null,
    insuranceFlag: null,
    inDate: '',
    outDate: '',
    storeCharge: null,
    incidental: null,
    extraCharge: null,
    incidentalAmt: null,
    incidental1: null,
    extraCharge1: null,
    incidentalAmt1: null,
    soType: null,
    invoiceNo1: '',
    acctDate1: '',
    acctDate2: '',
    printFlag: null,
    orgCoNo: '',
    orgNo: '',
    mOrgNo: '',
    employeeNo: '',
    empNo: '',
    mEmpNo: '',
    auditorNo: '',
    acctorNo: '',
    docVersion: null,
    currentVersion: null,
    versionDate: '',
    shipMemo: '',
    rkFlag: null,
    currencyCode1: '',
    cost: null,
    amount: null,
    amountD: null,
    amountNtD: null,
    amountF: null,
    amountFD: null,
    pieces: null,
    quantity: null,
    quantityD: null,
    taxAmount: null,
    taxAmountD: null,
    objectNo: '',
    flag1: null,
    flag2: null,
    flag3: null,
    flag4: null,
    flag5: null,
    flag6: null,
    tzSid: null,
    tzNo: null,
    fhType: '',
    releaseType: '',
    orgNo1: '',
    employeeNo1: '',
    objectNo1: '',
    remark1: '',
    expInvNo: '',
    wareHsId2: null,
    wareHsIdMax: null,
    pdtType: '',
    consignorNo: '',
    consignorName: '',
    mldbFlag: null,
    objectNo2: '',
    objectNo3: '',
    tradeTypeNo: '',
    tradeType: '',
    baseSource: '',
    sourceObjectNo: '',
    sourceObjId: null,
    sourceObjNo: '',
    lastAuditAtatus: '',
    orgName: '',
    employeeName: '',
    empName: '',
    sapStatus: '',
    sapVouNo: '',
    sapSysdate: '',
    lxr: '',
    phone: '',
    addr: '',
    sapVendorNo: '', // sap供应商编码
    oriSapVouNo: '', // SAP销售订单号
  })
  let fileItems = ref({
    cancelDate: '',
    empName: '',
    empNo: '',
    fileDesc: '',
    fileInfo: '',
    fileName: '',
    flag1: null,
    flag2: null,
    flag3: null,
    flag4: null,
    impDate: '',
    objId: null,
    objNo: '',
    objType: '',
    objectNo: '',
    pkId: null,
    rowId: null,
    type: '',
    webUuid: '',
  })
  const contactFormS = ref({
    // 买方联系人
    pkid: null,
    wareHsId: null,
    lxr: '',
    phone: '',
    fax: '',
    idNo: '',
    carNo: '',
    coName: '',
    addr: '',
    type: 'S',
  })
  const contactFormW = ref({
    // 仓库联系人
    lxr: '',
    phone: '',
    fax: '',
    idNo: '',
    carNo: '',
    coName: '',
    addr: '',
    type: 'W',
  })
  const contactFormB = ref({
    // 卖方联系人
    lxr: '',
    phone: '',
    fax: '',
    idNo: '',
    carNo: '',
    coName: '',
    addr: '',
    type: 'B',
  })
  let m1Item = reactive({
    // 出库商品明细
    groupNo: null,
    pdtName: '',
    pdtNo: '',
    specification: '',
    uom: '',
    amountPs: null,
    outQnttyItem1: null,
    outQnttyPiece1: null,
    hsdj: null,
    transferAmountOut: null,
    outFQnttyItem1: null,
    outFQnttyPiece1: null,
    atr: null,
    dtra: null,
    pdtVndNo: '',
    pdtNameE: '',
    isNo: '',
    isMid: '',
    sapUnit: '',
    sapPrice: null,
    sapUnitRate: null,
    sapQty: null,
    sapQty1: null,
    pdtId: null,
    custNo: '',
    lotNo: '',
    amountF: null, // 销售金额CNY
    unitCodeF: null, // 销售单价CNY
    contractNo: null, // 销售类型
  })
  const editStatus = ref('view') // 编辑状态
  const readonly = ref(true)
  const sd01Readonly = ref(true)
  const btnDeleteShow = ref(false)
  const btnAddShow = ref(false)
  const btnSaveShow = ref(false)
  const btnEditShow = ref(false)
  const btnAuditShow = ref(false)
  const btnCancelAuditShow = ref(false)
  const btnSapShow = ref(false)
  const btnCancelShow = ref(false)
  const btnCancelSapShow = ref(false)
  const startValue = ref(0)
  const cancelApplyRef = ref()
  const titleText = ref(getOrgNameAbbr() + '出库单详情')

  provide('title', titleText)
  // 重置页面
  const handleRefreshPage = () => {
    editStatus.value = 'view'
    loadDetail()
  }
  //新增
  const handleAdd = () => {
    indexValue.value = 0
    titleText.value = getOrgNameAbbr() + '新增出库单'
    active.value = 0
    for (let key in formData.value) {
      formData.value[key] = backupForm.value[key]
    }
    wareDate.value = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
    formData.value.wareDate = dateFormat(new Date(), 'yyyy-MM-dd')
    formData.value.getDate = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
    formData.value.enterMan = 0
    formData.value.empNo = getCookie('loginInfo').userNo
    formData.value.empName = getCookie('loginInfo').username
    formData.value.stateText = '未申请审批'
    // 平台公司名称获取
    formData.value.orgCoNo = getDefaultOrgCoNo()
    formData.value.orgNo = getCookie('loginInfo').orgNo
    formData.value.auditStatus = 'D'
    formData.value.currencyCode = 'CNY'
    formData.value.exchangRt = 1.0
    formData.value.wareHsType = 2
    formData.value.wareHsW = '出'
    formData.value.accontrol = '0'
    formData.value.wareHsCode = '20'
    formData.value.objectNo3 = 'PM03'
    formData.value.wareHsClss = '销售商品出库'
    formData.value.accAdtId = 0
    formData.value.soType = 0
    // 联系信息
    formData.value.contactInfoItems.push(
      contactFormW.value,
      contactFormS.value,
      contactFormB.value
    )
    //提货方式、仓库费用、运费支付
    formData.value.outType = '收款放货'
    formData.value.feePayer = 'C'
    formData.value.rcvPrt = 'C'
    //产生默认附件记录
    let obj = Object.assign({}, fileItems.value)
    obj.type = ''
    obj.fileDesc = ''
    obj.rowId = 1
    obj.fileName = '收货确认函'
    obj.impDate = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
    obj.empNo = getCookie('loginInfo').userNo
    obj.empName = getCookie('loginInfo').realName
    formData.value.objectDocNo = ObjectNoTypeConstant.PM08
    editStatus.value = 'add'
    setBtnStatus()
  }
  // 获取数据
  const loadDetail = () => {
    getWareHsId(wareHsId.value).then((res) => {
      for (let key in formData.value) {
        formData.value[key] = res.data[key]
      }
      if (formData.value.objectNo3 === 'SD01') {
        sd01Readonly.value = true
      } else {
        sd01Readonly.value = false
      }
      let { auditStatus } = Storage.get('enumList')
      let state = res.data.auditStatus
      let i = auditStatus.findIndex((item) => item.value == state)
      formData.value.stateText = i !== -1 ? auditStatus[i].label : '未知状态'
      employeeNameAndOrgName.value =
        res.data.orgName + ' ' + res.data.employeeName
      titleText.value = getOrgNameAbbr() + '出库单详情'
      setBtnStatus()
    })
  }
  //重置
  const setBtnStatus = () => {
    if (
      formData.value.oriSapVouNo !== '' &&
      formData.value.sapVouNo !== '' &&
      editStatus.value !== 'add'
    ) {
      btnCancelSapShow.value = true
    } else {
      btnCancelSapShow.value = false
    }
    if (editStatus.value === 'add') {
      btnSaveShow.value = true
      btnCancelShow.value = true
      isShowPdfview.value = false
      btnAddShow.value = false
      btnEditShow.value = false
      btnAuditShow.value = false
      btnSapShow.value = false
      btnCancelAuditShow.value = false
      btnDeleteShow.value = false
      readonly.value = false
    } else if (editStatus.value === 'view') {
      readonly.value = true
      btnAddShow.value = true
      btnSaveShow.value = false
      btnCancelShow.value = false
      isShowPdfview.value = true
      btnSapShow.value = false
      let auditStatu = formData.value.auditStatus
      if (auditStatu === 'D' || auditStatu === 'N') {
        btnDeleteShow.value = true
        btnEditShow.value = true
        btnAuditShow.value = true
        btnCancelAuditShow.value = false
      } else if (auditStatu === 'S') {
        btnDeleteShow.value = false
        btnEditShow.value = false
        btnAuditShow.value = false
        btnCancelAuditShow.value = true
      } else if (auditStatu === 'Y') {
        btnDeleteShow.value = false
        btnEditShow.value = false
        btnAuditShow.value = false
        btnCancelAuditShow.value = true
        btnSapShow.value = true
      } else if (auditStatu === 'SU') {
        btnDeleteShow.value = false
        btnEditShow.value = false
        btnAuditShow.value = false
        btnCancelAuditShow.value = false
        btnSapShow.value = false
      } else if (auditStatu === 'UN') {
        btnDeleteShow.value = true
        btnEditShow.value = true
        btnAuditShow.value = true
        btnCancelAuditShow.value = false
        btnSapShow.value = false
      }
    } else if (editStatus.value === 'edit') {
      /// 修改状态下，只有删除和保存
      btnSaveShow.value = true
      btnCancelShow.value = true
      readonly.value = false
      btnAddShow.value = false
      btnEditShow.value = false
      btnDeleteShow.value = false
      btnAuditShow.value = false
      btnCancelAuditShow.value = false
      btnSapShow.value = false
    }
  }

  //上一步
  const backStep = () => {
    if (indexValue.value == 0) return
    indexValue.value = indexValue.value - 1
    if (editStatus.value === 'add' && indexValue.value === 1) {
    }
    active.value = indexValue.value
  }
  const nextStep = () => {
    // 根据当前的不同的值进行不同的操作
    let isCorrect = handerNextStep(indexValue.value)
    if (isCorrect) {
      if (indexValue.value == 3) return
      indexValue.value = indexValue.value + 1
      active.value = indexValue.value
      startValue.value = indexValue.value
    }
  }
  // 处理下一步
  const handerNextStep = (index) => {
    let isCorrect = true
    // 根据当前的值处理
    if (index == 0) {
      isCorrect = mainTableInfo()
    }
    if (index == 1) {
      isCorrect = commodityInfo()
    }
    return isCorrect
  }
  //处理主表的信息
  const mainTableInfo = () => {
    let isCorrect = Boolean
    let { wareLoc, expNoticNo, customerID, outType, lxr, phone, addr } =
      formData.value
    // 取出主表中的信息
    let Arr = [
      { text: '请选择仓库', value: wareLoc },
      { text: '请选择合同号', value: expNoticNo },
      { text: '请选择提货方式', value: outType },
      { text: '请填写账期天数', value: customerID },
      {
        text: '请填写收货人',
        value: lxr,
        required: formData.value.objectNo3 === 'PM03',
      },
      {
        text: '请填写收货人电话',
        value: phone,
        required: formData.value.objectNo3 === 'PM03',
      },
      {
        text: '请填写收货地址',
        value: addr,
        required: formData.value.objectNo3 === 'PM03',
      },
    ]
    for (let i = 0; i < Arr.length; i++) {
      if (!Arr[i].value && Arr[i].required) {
        Notify({ type: 'warning', message: Arr[i].text })
        isCorrect = false
        break
      }
    }
    return isCorrect
  }
  // 处理商品的下一步
  const commodityInfo = () => {
    let isCorrect = Boolean
    if (formData.value.m1Items.length > 0) {
      let obj = formData.value.m1Items
      for (let i = 0; i < obj.length; i++) {
        let { outQnttyPiece1 } = obj[i]
        if (!outQnttyPiece1) {
          Notify({ type: 'danger', message: `请填写${i + 1}个商品应出数量` })
          isCorrect = false
          break
        }
      }
    } else if (formData.value.m1Items.length == 0) {
      Notify({ type: 'danger', message: '请添加商品' })
      isCorrect = false
    } else {
      isCorrect = true
    }
    return isCorrect
  }

  const handleExpNoticNo = () => {
    expNoticNoDialogRef.value.show('', '', '', true)
  }
  const handleAddGoods = () => {
    expNoticNoDialogRef.value.show(
      formData.value.objectNo3,
      formData.value.expNoticNo,
      formData.value.custName,
      false
    )
  }
  //合同号-商品添加
  const handleAddExpNoticNo = (selections, orderObjectNo) => {
    formData.value.objectNo3 = orderObjectNo
    if (orderObjectNo === 'SD01') {
      sd01Readonly.value = true
    } else {
      sd01Readonly.value = false
    }
    handleAddM1Item(selections)
    expNoticNoDialogRef.value.hide()
  }
  // 出库商品新增
  const handleAddM1Item = (selections) => {
    let formExpNoticNo = formData.value.expNoticNo
    let orderNo = selections[0].orderNo
    if (formExpNoticNo && formExpNoticNo !== orderNo) {
      Dialog.confirm({
        title: '温馨提示：',
        message: '当前操作更换了合同号,将会重置出库商品，请确认!',
      })
        .then(() => {
          doHandleAddM1Item(selections, true)
        })
        .catch(() => {})
    } else {
      doHandleAddM1Item(selections, false)
    }
  }
  const doHandleAddM1Item = (selections, isReset) => {
    if (isReset) {
      formData.value.m1Items = []
    }
    employeeNameAndOrgName.value =
      selections[0].orgName + ' ' + selections[0].employeeName
    formData.value.expNoticsId = 0
    formData.value.expNoticNo = selections[0].orderNo
    formData.value.orgNo = selections[0].orgNo
    formData.value.orgName = selections[0].orgName
    formData.value.orgName1 = selections[0].orgName1
    formData.value.empName = selections[0].empName // 新加
    formData.value.empNo = selections[0].empNo // 新加
    formData.value.employeeNo = selections[0].employeeNo
    formData.value.employeeName = selections[0].employeeName
    formData.value.currencyCode = selections[0].currencyCode
    formData.value.exchangRt = selections[0].exchRate
    formData.value.customerID = selections[0].zqDay || 0
    formData.value.custNo = selections[0].vendorNo
    formData.value.custName = selections[0].vendorName
    formData.value.sapVendorNo = selections[0].sapVendorNo // 供应商编码
    for (let i = 0; i < selections.length; i++) {
      let orderMid = selections[i].orderMid
      let filterM1List = formData.value.m1Items.filter(
        (item) => item.isMid === orderMid
      )
      if (filterM1List.length == 0) {
        let m1Items = Object.assign({}, m1Item)
        m1Items.groupNo = formData.value.m1Items.length + 1
        m1Items.isNo = selections[i].orderNo
        m1Items.isMid = selections[i].orderMid
        m1Items.pdtId = selections[i].pdtId
        m1Items.pdtName = selections[i].pdtName
        m1Items.pdtNameE = selections[i].pdtNameE
        m1Items.pdtVndNo = selections[i].pdtNo
        m1Items.outQnttyPiece1 = selections[i].canMaxQty
        m1Items.sapPrice = selections[i].sapPrice
        m1Items.sapUnit = selections[i].sapUnit
        m1Items.sapUnitRate = selections[i].sapUnitRate
        m1Items.amountPs = selections[i].amountPs
        m1Items.hsdj = selections[i].unitPrice
        m1Items.uom = selections[i].uom
        m1Items.atr = selections[i].atr
        m1Items.dtra = selections[i].dtra
        m1Items.specification = selections[i].spec
        m1Items.contractNo = selections[i].saleType // 销售类型
        m1Items.sapQty = selections[i].canMaxQty / selections[i].sapUnitRate
        formData.value.m1Items.push(m1Items)
        computeM1ItemsFormula() // 添加商品后 主动计算
      }
    }
  }
  // 计算商品的公式
  const computeM1ItemsFormula = () => {
    formData.value.m1Items.forEach((item) => {
      item.sapPrice = (item.hsdj * formData.value.exchangRt).toFixed(2)
      item.amountF = (
        item.transferAmountOut * formData.value.exchangRt
      ).toFixed(2)
      item.unitCostF = (item.hsdj * formData.value.exchangRt).toFixed(2)
    })
  }
  //当前详情是否可以更改
  const getOrderCanEdit = () => {
    let docEntry = formData.value.wareHsId
    if (!docEntry) {
      return 0
    }
    let auditstatu = formData.value.auditStatus
    if (!auditstatu && (auditstatu === 'Y' || auditstatu === 'S')) {
      return 0
    }
    return 1
  }
  // 计算出库金额
  watch(
    () => formData.value.m1Items,
    (newVal) => {
      if (newVal && newVal.length > 0) {
        formData.value.rpAmount = newVal.reduce((total, item) => {
          return total + Number(item.transferAmountOut)
        }, 0)
      } else {
        formData.value.rpAmount = 0
      }
    },
    { deep: true }
  )
  // watch(() => formData.value.exchangRt, (newVal) => {
  //   for(let i = 0; i < formData.value.m1Items.length; i++) {
  //     formData.value.m1Items[i].sapPrice = (formData.value.m1Items[i].hsdj * newVal).toFixed(2)
  //   }
  // }, { immediate: true, deep: true })
  watch(
    () => formData.value.exchangRt,
    (newVal) => {
      formData.value.m1Items.forEach((item) => {
        item.sapPrice = (item.hsdj * newVal).toFixed(2)
        item.amountF = (item.transferAmountOut * newVal).toFixed(2)
        item.unitCostF = (item.hsdj * newVal).toFixed(2)
      })
    },
    { immediate: true, deep: true }
  )
  //点击保存
  const mainBtnClickSave = () => {
    let check = beforeDoSave()
    if (!check) {
      return
    }
    summaryAmntRMB()
    const res = isEqual()
    if (!res) {
      Notify({
        type: 'warning',
        message: '出库清单【应出数量】与出库商品【应出数量】的合计要保持一致!',
      })
      return
    }
    if (formData.value.wareHsId) {
      save(formData.value)
        .then((res) => {
          doAfterSave(res)
          indexValue.value = 0
          active.value = 0
          loadDetail()
        })
        .catch((res) => {
          console.log('新增出库单错误', res)
        })
      return
    } else {
      addWareHouseApi()
    }
  }
  const summaryAmntRMB = () => {
    //含税金额
    let amntRmb = formData.value.m1Items.reduce((pre, { amntRMB }) => {
      return pre + Number(rMoneyFormat(amntRMB))
    }, 0)
    formData.value.amntRmb = amntRmb
    //无税金额
    let amntRmbNT = formData.value.m1Items.reduce((pre, { amntRMBNt }) => {
      return pre + Number(rMoneyFormat(amntRMBNt))
    }, 0)
    formData.value.amntRmbNT = amntRmbNT
    //应收金额
    let rpamount1 = formData.value.m1Items.reduce(
      (pre, { transferAmountOut }) => {
        return pre + Number(rMoneyFormat(transferAmountOut))
      },
      0
    )
    let rpamount2 = formData.value.items.reduce(
      (pre, { transferAmountOut }) => {
        return pre + Number(rMoneyFormat(transferAmountOut))
      },
      0
    )
    //如果出库商品清单有数据，以商品清单合计为准，否则已出库商品合计为准
    if (rpamount2 === null || rpamount2 === 0) {
      formData.value.rpAmount = rpamount1
    } else {
      formData.value.rpAmount = rpamount2
    }
  }

  const isEqual = () => {
    if (formData.value.items && formData.value.items.length) {
      // 出库商品【应出数量】合计
      let outQnttyPiece1M1Items = formData.value.m1Items.reduce(
        (pre, { outQnttyPiece1 }) => {
          return pre + Number(rMoneyFormat(outQnttyPiece1))
        },
        0
      )
      // 出库清单【应出数量】合计
      let outQnttyPiece1Items = formData.value.items.reduce(
        (pre, { outQnttyPiece1 }) => {
          return pre + Number(rMoneyFormat(outQnttyPiece1))
        },
        0
      )

      if (outQnttyPiece1M1Items === outQnttyPiece1Items) {
        return true
      } else {
        return false
      }
    } else {
      return true
    }
  }
  const addWareHouseApi = () => {
    save(formData.value).then((res) => {
      formData.value = res.data
      wareHsId.value = res.data.wareHsId
      editStatus.value = 'view'
      Notify({ type: 'success', message: '新增出库单成功!' })
      indexValue.value = 0
      active.value = 0
      loadDetail()
      setBtnStatus()
    })
  }

  const doAfterSave = (res) => {
    if (res) {
      formData.value = res.data
      editStatus.value = 'view'
      Notify({ type: 'success', message: '修改出库单成功!' })
      setBtnStatus()
      return
    }
  }
  //保存之前
  /////保存之前的操作
  const beforeDoSave = () => {
    let check = checkSaveFormData()
    if (!check) {
      return 0
    }
    // 去除选择出库商品时添加的新属性checked
    formData.value.m1Items.forEach((item) => {
      Object.keys(item).forEach((iten) => {
        if (iten === 'checked') {
          delete item.checked
        }
      })
    })
    return 1
  }
  //保存之前
  // 保存之前的操作 数据校验
  const checkSaveFormData = () => {
    // 合同号判断
    let temp = formData.value.expNoticNo
    if (!temp) {
      Notify({ type: 'warning', message: '合同号尚未录入!' })
      return 0
    }
    // 账期天数
    temp = formData.value.customerID
    if (!temp) {
      Notify({ type: 'warning', message: '账期天数尚未录入!' })
      return 0
    }
    // 币种
    temp = formData.value.currencyCode
    if (!temp) {
      Notify({ type: 'warning', message: '币种尚未录入!' })
      return 0
    }
    //仓库
    temp = formData.value.wareLoc
    if (!temp) {
      Notify({ type: 'warning', message: '仓库尚未录入!' })
      return 0
    }
    return 1
  }
  const autoComputeGoods = () => {
    formData.value.m1Items.forEach((item) => {
      if (item.outQnttyPiece1 && item.sapUnitRate) {
        item.sapQty = numberFormat(
          rMoneyFormat(item.outQnttyPiece1) / rMoneyFormat(item.sapUnitRate),
          2
        )
      }
    })
  }

  watch(
    () => formData.value.m1Items,
    () => {
      autoComputeGoods()
    },
    { deep: true, immediate: true }
  )

  const clickStep = (e) => {
    if (btnCancelShow.value) {
      if (startValue.value > e || startValue.value == e) {
        indexValue.value = e
        active.value = e
      }
    } else {
      if (indexValue.value == e) return
      indexValue.value = e
      active.value = e
    }
  }

  onMounted(() => {
    let wareHsIds = route.query.primaryKey
    wareHsId.value = wareHsIds
    if (wareHsId.value && wareHsId.value > 0) {
      editStatus.value = 'view'
      loadDetail()
    } else {
      handleAdd()
    }
  })

  defineExpose({
    indexValue,
    titleText,
    active,
    formData,
    backupForm,
    wareDate,
    contactFormW,
    contactFormB,
    contactFormS,
    fileItems,
    editStatus,
    btnAddShow,
    btnCancelShow,
    btnEditShow,
    btnDeleteShow,
    btnAuditShow,
    btnCancelAuditShow,
    btnSapShow,
    btnCancelSapShow,
    isShowPdfview,
    cancelApplyRef,
    editStatus,
    loadDetail,
    getOrderCanEdit,
    setBtnStatus,
  })
</script>
<style scoped lang="less">
  :deep(.van-uploader__wrapper) {
    display: unset;
  }
  .class_uploader {
    width: 100vw;
    height: 40px;
    button {
      height: 35px;
      margin-bottom: 20px;
      margin-left: 15px;
      margin-right: 15px;
    }
  }
  :deep(.van-field__right-icon) {
    color: #01b3ef;
  }
  .collapse-slot-title {
    display: flex;
    justify-content: space-between;
  }
  ::v-deep {
    .van-cell.van-field.ware-loc {
      background-color: rgb(31 162 232);
    }
    .van-tab--active {
      color: #1fa2e8;
      font-weight: 900;
    }
  }
  .empty {
    background: transparent;
    height: 1000px;
  }
  .percent {
    height: 100%;
    padding-top: 10px;
    font-size: 14px;
    background: #fff;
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
  .wrapper {
    background-color: #eeeeee;
    height: calc(100vh - 100px);
    width: 100%;
    overflow: hidden;
    .content {
      div {
        display: flex;
        flex-direction: column;
        width: 95vw;
        margin: 10px auto;
        border-radius: 5px;
        font-size: 14px !important;
        background-color: #fff;
        color: #777777;
        overflow: hidden;
        .contact-number,
        .company-money {
          margin-left: 20px;
        }
      }
    }
  }
  .wrappers-goods-detail {
    height: calc(100vh - 126.91px - v-bind(heightIndex));
  }
  .fileFromClass {
    margin-top: 15px;
    padding: 0px 10px;
    border-bottom: 3px solid #eff3f6;
  }
  .list_bt {
    width: 100%;
    display: flex;
    margin-bottom: 10px;
    .uploader-file {
      width: 400%;
      position: relative;
      height: 40px;
      flex: 1;
      .van-button {
        position: absolute;
        width: 100%;
      }
    }
    .van-button:nth-child(1),
    .van-button:nth-child(3) {
      flex: 1;
      height: 30px;
    }
  }
  .wrapper1 {
    background-color: #eeeeee;
    height: 100px;
    width: 100%;
    overflow: hidden;
    .content {
      div {
        display: flex;
        flex-direction: column;
        width: 95vw;
        margin: 10px auto;
        border-radius: 5px;
        font-size: 14px !important;
        background-color: #fff;
        color: #777777;
        overflow: hidden;
        .contact-number,
        .company-money {
          margin-left: 20px;
        }
      }
    }
  }

  .tools-bar {
    display: flex;
    width: calc(100vw - 20px);
    margin: 5px 10px;
    justify-content: space-between;
    .van-button {
      width: 100%;
      margin-right: 5px;
      &:last-child {
        margin-right: 0;
      }
    }
  }
  .wro-detail-title {
    padding: 10px;
    font-size: 18px;
    background-color: #fff;
  }
  .scroll-wrap-upload-file {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(100% - 3.7rem);
    overflow: auto;
  }
  ::v-deep {
    .btn-group-setting {
      background-color: #fff;
      padding-bottom: 10px;
      .van-button {
        width: 100%;
      }
      .uploader-file {
        width: 100%;
        .van-uploader__input-wrapper {
          width: 100%;
        }
      }
    }
  }
</style>
