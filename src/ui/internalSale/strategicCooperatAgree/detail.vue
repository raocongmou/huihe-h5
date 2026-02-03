<template>
  <div class="detail">
    <NavBar v-on="{ setChangeNewOrgCo: setChangeNewOrgCo }" :key="navKey" />
    <Button :btns="DetailModel.btns(instance)" />
    <van-steps
      :active="active"
      @click-step="clickStep"
      active-color="#01b3ef"
      inactive-color="#dce1e5"
    >
      <van-step v-for="item in stepList">{{ item }}</van-step>
    </van-steps>
    <DetailMain
      v-if="indexValue == 0"
      v-model="formData" 
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
    <DetailGoods
      v-if="indexValue == 1"
      ref="detailGoodsRef"
      v-model="formData"
      :readonly="readonly"
      :btnCancelShow="btnCancelShow"
    />
    <DetailContact
      v-if="indexValue == 2"
      v-model="formData"
      :readonly="readonly"
      :btnCancelShow="btnCancelShow"
    />
    <DetailConstAnalysis
      v-if="indexValue == 3"
      v-model="formData"
      :readonly="readonly"
      :btnCancelShow="btnCancelShow"
    />
    <DetailFile
      v-if="indexValue == 4"
      v-model="formData"
      :readonly="readonly"
      :btnCancelShow="btnCancelShow"
      :editStatus="editStatus"
    />
    <van-action-bar v-if="btnCancelShow">
      <van-action-bar-button
        text="上一步"
        color="#1989fa"
        @click="backStep"
        v-if="indexValue !== 0"
      />
      <van-action-bar-button
        text="下一步"
        color="#ff9c00"
        @click="nextStep"
        v-if="indexValue < 4"
      />
      <van-action-bar-button
        text="保存"
        color="#035aa7"
        @click="handleSave"
        v-if="
          indexValue == 4 &&
          (btnSaveShow || btnEditShow) &&
          editStatus !== 'view'
        "
      />
    </van-action-bar>
    <CancelApply ref="cancelApplyRef" @handleConfirm="handleRefreshPage" />
  </div>
</template>

<script setup>
  import { provide, ref, onMounted, getCurrentInstance, computed } from 'vue'
  import { Dialog, Notify } from 'vant'
  import { dateFormat, rMoneyFormat } from '@/utils/format'
  import {
    getDefaultOrgCoNo,
    getDefaultOrgCoName,
    getCookie,
  } from '@/utils/user.setting'
  import { useRouter, useRoute } from 'vue-router'
  import {
    getSaleAgreementInfo,
    save,
  } from '@/api/internalSale/strategicCooperatAgree'
  import {
    getCompanyInfo,
  } from '@/api/newProject/erp.isinland'
  import { getOrgNameAbbr } from '@/utils/user.setting'
  import { DetailModel } from './model'
  import Storage from '@/utils/storage'
  import DetailMain from './components/DetailMain.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailContact from './components/DetailContact.vue'
  import DetailConstAnalysis from './components/DetailConstAnalysis.vue'
  import DetailFile from './components/DetailFile.vue'

  const instance = getCurrentInstance()
  const tileName = ref(getOrgNameAbbr() + '战略合作协议详情')
  const docentry = ref(null)
  const formData = ref({
    filterFileItems: [],
    filterItems: [],
    items: [],
    objectItems: [],
    changeList: [],
    contactItems: [],
    fileItems: [],
    msd: '',
    preRecAmount: null,
    RcvComfirmdatetime: '',
    acctorNo: '',
    auditStatus: '',
    auditStatusName: '',
    auditdatetime: '',
    auditorNo: '',
    autoCkBj: null,
    cdFlag1: null,
    cfmComment: '',
    cfmPerson: '',
    cfmTitle: '',
    ckAmount: null,
    ckAmount1: null,
    ckBj: null,
    cmfSite: '',
    contractNo: '',
    contractType: '',
    contrla: '',
    contrlb: null,
    currencyCode: '',
    currencyCode1: '',
    currentVersion: null,
    delivery: '',
    deliveryTemplate: '',
    deptId: null,
    dlvPort: '',
    dlvTerm: '',
    docEntry: '',
    docEntry1: null,
    docVersion: null,
    earlyShip: '',
    effectDate: '',
    effectEmpNo: '',
    effectFlag: null,
    effectMemo: '',
    empName: '',
    empNo: '',
    empid: null,
    employeeId: null,
    employeeName: '',
    employeeNo: '',
    exchRate: null,
    exchRate1: null,
    fefNoTitle1: '',
    groupID: null,
    iSDocNo: '',
    impOrderSId: null,
    isCdAmount: null,
    docDate: '',
    docNum: '',
    isStatus: '',
    jdFlag1: null,
    jhType: '',
    jsType: '',
    kpBj: null,
    kpFlag: null,
    kpFlag1: null,
    lType: '',
    lastAuditStatus: '',
    lcDate: '',
    lcFlag: null,
    lcFlag1: null,
    lglTerm: '',
    mDeptId: null,
    mEmpId: null,
    mEmpNo: '',
    mOrgNo: '',
    managerNO: null,
    mconfirmdatetime: '',
    needInsepect: '',
    notifyDay: null,
    objectNo: '',
    offlineAudit: null,
    oid: '',
    orderMode: '',
    orderNo: '',
    orderNos: '',
    orderType: '',
    orderTypeNo: null,
    orgCoNo: '',
    orgName1: '',
    orgName: '',
    orgNo: '',
    otherFee: null,
    others: '',
    outType: '',
    packageDesc: '',
    partialship: '',
    payDays: '',
    payDetail: '',
    payMode: '',
    payTerm: '',
    pkId: null,
    poAmount: null,
    poCdAmount: null,
    poPeriod: null,
    poPreAmount: null,
    prePecAmount: null,
    preProportion: null,
    preSum: null,
    prepayDateTime: '',
    prmyScny: '',
    profit: null,
    profitRate: null,
    quantity: null,
    quantity1: null,
    quantity2: null,
    quantity3: null,
    rcvComfirmdatetime: '',
    recAmount: null,
    recAmount1: null,
    recFlag: null,
    recFlag1: null,
    refNo: '',
    refNoTitle1: '',
    refNoTitle2: null, // 帐期天数
    refNoTitle3: '',
    remark: '',
    saleType: '',
    sapCreateDate: '',
    sapOrderNo: '',
    sapVendorNo: '',
    sapType: '',
    shipTo: '',
    shipVia: '',
    signDate: '',
    signSite: '',
    sjShDate: '',
    soType: null,
    specs: '',
    standardTerm: '',
    taxAmount: null,
    titleName: '',
    totalIsValue: null,
    totalIsValueS: null,
    tradType: '',
    transAndFee: '',
    transFee: null,
    txFlag1: null,
    vProposalRefNo: '',
    validTo: '',
    vcomfirmdatetime: '',
    vendorName: '',
    vendorNo: '',
    versionDate: '',
    vndCst: '',
    wareFee: null,
    wareLoc: '',
    wareLocNo: '',
  })
  const backupFormData = ref({
    filterFileItems: [],
    filterItems: [],
    items: [],
    objectItems: [],
    changeList: [],
    contactItems: [],
    fileItems: [],
    msd: '',
    preRecAmount: null,
    RcvComfirmdatetime: '',
    acctorNo: '',
    auditStatus: '',
    auditStatusName: '',
    auditdatetime: '',
    auditorNo: '',
    autoCkBj: null,
    cdFlag1: null,
    cfmComment: '',
    cfmPerson: '',
    cfmTitle: '',
    ckAmount: null,
    ckAmount1: null,
    ckBj: null,
    cmfSite: '',
    contractNo: '',
    contractType: '',
    contrla: '',
    contrlb: null,
    currencyCode: '',
    currencyCode1: '',
    currentVersion: null,
    delivery: '',
    deliveryTemplate: '',
    deptId: null,
    dlvPort: '',
    dlvTerm: '',
    docEntry: '',
    docEntry1: null,
    docVersion: null,
    earlyShip: '',
    effectDate: '',
    effectEmpNo: '',
    effectFlag: null,
    effectMemo: '',
    empName: '',
    empNo: '',
    empid: null,
    employeeId: null,
    employeeName: '',
    employeeNo: '',
    exchRate: null,
    exchRate1: null,
    fefNoTitle1: '',
    groupID: null,
    iSDocNo: '',
    impOrderSId: null,
    isCdAmount: null,
    docDate: '',
    docNum: '',
    isStatus: '',
    jdFlag1: null,
    jhType: '',
    jsType: '',
    kpBj: null,
    kpFlag: null,
    kpFlag1: null,
    lType: '',
    lastAuditStatus: '',
    lcDate: '',
    lcFlag: null,
    lcFlag1: null,
    lglTerm: '',
    mDeptId: null,
    mEmpId: null,
    mEmpNo: '',
    mOrgNo: '',
    managerNO: null,
    mconfirmdatetime: '',
    needInsepect: '',
    notifyDay: null,
    objectNo: '',
    offlineAudit: null,
    oid: '',
    orderMode: '',
    orderNo: '',
    orderNos: '',
    orderType: '',
    orderTypeNo: null,
    orgCoNo: '',
    orgName1: '',
    orgName: '',
    orgNo: '',
    otherFee: null,
    others: '',
    outType: '',
    packageDesc: '',
    partialship: '',
    payDays: '',
    payDetail: '',
    payMode: '',
    payTerm: '',
    pkId: null,
    poAmount: null,
    poCdAmount: null,
    poPeriod: null,
    poPreAmount: null,
    prePecAmount: null,
    preProportion: null,
    preSum: null,
    prepayDateTime: '',
    prmyScny: '',
    profit: null,
    profitRate: null,
    quantity: null,
    quantity1: null,
    quantity2: null,
    quantity3: null,
    rcvComfirmdatetime: '',
    recAmount: null,
    recAmount1: null,
    recFlag: null,
    recFlag1: null,
    refNo: '',
    refNoTitle1: '',
    refNoTitle2: null, // 帐期天数
    refNoTitle3: '',
    remark: '',
    saleType: '',
    sapCreateDate: '',
    sapOrderNo: '',
    sapVendorNo: '',
    sapType: '',
    shipTo: '',
    shipVia: '',
    signDate: '',
    signSite: '',
    sjShDate: '',
    soType: null,
    specs: '',
    standardTerm: '',
    taxAmount: null,
    titleName: '',
    totalIsValue: null,
    totalIsValueS: null,
    tradType: '',
    transAndFee: '',
    transFee: null,
    txFlag1: null,
    vProposalRefNo: '',
    validTo: '',
    vcomfirmdatetime: '',
    vendorName: '',
    vendorNo: '',
    versionDate: '',
    vndCst: '',
    wareFee: null,
    wareLoc: '',
    wareLocNo: '',
  })
  const editStatus = ref('view')
  const readonly = ref(true)
  const tabActive = ref(0)
  const detailGoodsRef = ref()
  const btnDeleteShow = ref(false)
  const btnAddShow = ref(false)
  const btnSaveShow = ref(false)
  const btnEditShow = ref(false)
  const btnAuditShow = ref(false)
  const btnCancelAuditShow = ref(false)
  const btnSapShow = ref(false)
  const btnCancelShow = ref(false)
  const btnPdfView = ref(false)
  const terminationShow = ref(false)
  const cancelTerminationShow = ref(false)
  const cancelApplyRef = ref()
  //显示合同作废
  const btnContractCancelShow = ref(false)
  const btnCancelContractCancelShow = ref(false)
  const startValue = ref(0)
  const navKey = ref(false)
  const indexValue = ref(0)
  const fileItems = ref([])
  let router = useRouter()
  let route = useRoute()
  let stepList = ['主表信息', '商品', '联系信息', '成本分析', '附件']
  const active = ref(0)

  // 设置按钮的状态
  const setBtnStatus = () => {
    if (editStatus.value === 'add') {
      btnSaveShow.value = true
      btnCancelShow.value = true
      btnAddShow.value = false
      btnEditShow.value = false
      btnAuditShow.value = false
      btnSapShow.value = false
      btnCancelAuditShow.value = false
      btnDeleteShow.value = false
      btnCancelContractCancelShow.value = false
      btnContractCancelShow.value = false
      terminationShow.value = false // 终止
      cancelTerminationShow.value = false // 取消终止
      readonly.value = false
    } else if (editStatus.value === 'view') {
      btnPdfView.value = true
      readonly.value = true
      btnAddShow.value = true
      btnSaveShow.value = false
      btnCancelShow.value = false
      btnSapShow.value = false
      btnCancelContractCancelShow.value = false
      btnContractCancelShow.value = false
      terminationShow.value = false // 终止
      cancelTerminationShow.value = false // 取消终止
      let auditStatus = formData.value.auditStatus

      if (auditStatus === 'D') {
        btnDeleteShow.value = true
        btnEditShow.value = true
        btnAuditShow.value = true
        btnCancelAuditShow.value = false
      } else if (auditStatus === 'S') {
        btnDeleteShow.value = false
        btnEditShow.value = false
        btnAuditShow.value = false
        btnCancelAuditShow.value = true
      } else if (auditStatus === 'Y') {
        if (formData.value.isStatus == 'F') {
          btnCancelContractCancelShow.value = true
        } else {
          btnContractCancelShow.value = true
        }
        if (formData.value.isStatus === 'S') {
          cancelTerminationShow.value = true // 取消终止
        } else {
          terminationShow.value = true // 终止
        }
        btnDeleteShow.value = false
        btnEditShow.value = false
        btnAuditShow.value = false
        btnCancelAuditShow.value = true
        btnSapShow.value = true
      } else if (auditStatus === 'SU') {
        btnDeleteShow.value = false
        btnEditShow.value = false
        btnAuditShow.value = false
        btnCancelAuditShow.value = false
        btnSapShow.value = false
      } else if (auditStatus === 'UN' || auditStatus === 'N') {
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
      btnCancelContractCancelShow.value = false
      btnContractCancelShow.value = false
      terminationShow.value = false // 终止
      cancelTerminationShow.value = false // 取消终止
      // startValue.value = 0
    }
  } 

  provide('title', tileName)
  onMounted(() => {
    docentry.value = route.query.primaryKey
    if (docentry.value) {
      loadDetail()
    } else {
      addOrder()
    }
  })
  // 重置页面
  const handleRefreshPage = () => {
    editStatus.value = 'view'
    loadDetail()
  }
  // 点击上一步
  const backStep = () => {
    if (indexValue.value == 0) return
    indexValue.value = indexValue.value - 1
    active.value = indexValue.value
  }
  // 点击下一步
  const nextStep = () => {
    // 根据当前的不同的值进行不同的操作
    let isCorrect = handerNextStep(indexValue.value)
    if (isCorrect) {
      if (indexValue.value == 4) return
      indexValue.value = indexValue.value + 1
      active.value = indexValue.value
      startValue.value = indexValue.value
    }
  }
  // 判断当前数据是否录入完整是否能进行下一步
  const handerNextStep = (index) => {
    let isCorrect = true
    // 根据当前的值处理
    if (index == 0) {
      isCorrect = mainTableInfo()
    }
    // 处理商品是否已完成
    if (index == 1) {
      isCorrect = detailGoodsRef.value.commodityInfo()
    }
    if (index == 2) {
      isCorrect = handlerContactInfo()
    }
    //
    if (index == 3) {
      isCorrect = handlerCosting()
    }
    return isCorrect
  }
  // 处理主表的信息
  const mainTableInfo = () => {
    let isCorrect = Boolean
    let {
      employeeName,
      saleType,
      orderMode,
      vendorName,
      signDate,
      currencyCode,
      outType,
      delivery,
    } = formData.value
    // 取出主表中的信息
    let Arr = [
      { text: '请选择业务员', value: employeeName },
      { text: '请选择销售类型', value: saleType },
      { text: '请选择合同格式', value: orderMode },
      { text: '请选择客户', value: vendorName },
      { text: '请选择签约时间', value: signDate },
      { text: '请选择币别', value: currencyCode },
      { text: '请选择收款方式', value: outType },
      { text: '请选择交提货方式', value: delivery },
    ]
    for (let i = 0; i < Arr.length; i++) {
      if (!Arr[i].value) {
        Notify({ type: 'warning', message: Arr[i].text })
        isCorrect = false
        break
      }
    }
    return isCorrect
  }

  // 处理联系人信息等
  const handlerContactInfo = () => {
    let isCorrect = true
    // 判断当前里面的数据是否录入完整
    for (let i = 0; i < formData.value.contactItems; i++) {
      //判断里面的信息是否输入完整
      let {
        coName,
        addr,
        deptName,
        contact,
        phone,
        title,
        state,
        city,
        zipCode,
        email,
        fax,
        controlA,
      } = formData.value.contactItems[i]
      let label = controlA == 'B' ? '卖方' : '买方'
      let Arr = [
        {
          text: `请输入${label}名称`,
          value: coName,
        },
        {
          text: `请输入${label}地址`,
          value: addr,
        },
        {
          text: `请输入${label}部门`,
          value: deptName,
        },
        {
          text: `请输入${label}联系人`,
          value: contact,
        },
        {
          text: `请输入${label}电话`,
          value: phone,
        },
        {
          text: `请输入${label}职务`,
          value: title,
        },
        {
          text: `请输入${label}省份`,
          value: state,
        },
        {
          text: `请输入${label}城市`,
          value: city,
        },
        {
          text: `请输入${label}邮政编码`,
          value: zipCode,
        },
        {
          text: `请输入${label}联系邮箱`,
          value: email,
        },
        {
          text: `请输入${label}传真`,
          value: fax,
        },
      ]
      for (let i = 0; i < Arr.length; i++) {
        if (Arr[i].value) {
          Notify({ type: 'warning', message: Arr[i].text })
          isCorrect = false
          break
        }
      }
    }
    return isCorrect
  }

  // 处理成本分析
  const handlerCosting = () => {
    let isCorrect = true
    return isCorrect
  }

  //处理当前的状态信息
  const handlerState = (value) => {
    let { auditStatus } = Storage.get('enumList')
    let index = auditStatus.findIndex((item) => item.value == value)
    return index == -1 ? '未知状态' : auditStatus[index].label
  }

  //当前页面切换了平台公司
  const setChangeNewOrgCo = () => {
    router.go(-1)
  }

  // 当前详情是否可以修改
  const getOrderCanEdit = () => {
    let docEntrys = formData.value.docEntry
    if (!docEntrys) {
      return 0
    }
    let auditStatus = formData.value.auditStatus
    if (!auditStatus && (auditStatus === 'Y' || auditStatus === 'S')) {
      return 0
    }
    return 1
  }

  // 主表新增一个新的单据
  const addOrder = () => {
    for(let key in backupFormData.value) {
      formData.value[key] = backupFormData.value[key]
    }
    let userinfo = getCookie('loginInfo')
    console.log('userinfo', userinfo);
    
    startValue.value = 0
    active.value = 0
    tabActive.value = 0
    indexValue.value = 0
    tileName.value = getOrgNameAbbr() + '战略合作协议新增'
    formData.value.fileItems = []
    fileItems.value.splice(0, 0)
    formData.value.signDate = dateFormat(new Date())
    formData.value.saptype = '未提交'
    formData.value.delivery = ''
    formData.value.specs = ''
    formData.value.others = ''
    formData.value.cfmComment = ''
    formData.value.contactItems = []
    formData.value.computedSaleType = 'ZBYR 正邦原材料销售订单'
    formData.value.contactItems.push({ controlA: 'B' }, { controlA: 'V' })
    formData.value.items = []
    initAmountFeeList()
    formData.value.transAndFee =
      '运输方式及费用由供方负责，供方负责将货物按时运抵需方指定收货地点，其后货物毁损灭失等风险由需方承担。'
    formData.value.packageDesc = '包装物不回收。'
    formData.value.cfmComment = '符合国家标准或企业标准。'
    formData.value.signSite = '江西.九江.永修'
    formData.value.orgCoNo = getDefaultOrgCoName()

    formData.value.isCdAmount = 0
    formData.value.poAmount = 0
    formData.value.poPreAmount = 0
    formData.value.poCdAmount = 0
    formData.value.taxAmount = 0
    formData.value.profit = 0
    formData.value.profitRate = 0
    formData.value.preRecAmount = 0
    formData.value.saleType = '4004'
    formData.value.tradType = 'N'
    formData.value.orgNo = userinfo.orgNo
    formData.value.orgName = userinfo.orgName
    formData.value.employeeName = userinfo.username
    formData.value.docVersion = 1
    formData.value.empName = userinfo.username
    formData.value.docDate = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
    formData.value.orderMode = '格式合同'
    formData.value.isStatus = 'U'
    formData.value.currencyCode = 'CNY'
    formData.value.currencyCodeLabel = '人民币'
    formData.value.auditStatus = 'D'
    formData.value.auditStatusName = '未申请审批'

    formData.value.recFlag = 0
    formData.value.prmyScny = 'C'
    formData.value.effectFlag = 0
    formData.value.standardTerm = 'Y'
    formData.value.partialship = 'N'
    formData.value.payTerm = '一般付款'
    formData.value.payMode = '电汇'
    formData.value.earlyShip = 'N'
    formData.value.needInsepect = 'Y'
    formData.value.lType = 'N'
    formData.value.contrla = 'A'
    formData.value.contrlb = 0
    formData.value.exchRate = 1.0
    formData.value.orderTypeNo = 2
    formData.value.orderType = '国内贸易'
    formData.value.currencyCode1 = 'CNY'
    formData.value.currentVersion = 0
    formData.value.versionDate = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
    formData.value.employeeNo = userinfo.userNo
    formData.value.empNo = userinfo.userNo

    formData.value.preProportion = 0.0
    formData.value.preSum = 0.0
    editStatus.value = 'add'
    navKey.value = !navKey.value
    formData.value.newEmployeeName = userinfo.username + ' ' + userinfo.orgName
    formData.value.refNoTitle2 = 0
    formData.value.poPeriod = 0
    initConstAnalysisForm()
    // 获取当前平台下公司的联系信息及地址
    getCompanyInfo(getDefaultOrgCoNo())
    .then((res) => {
      let { data } = res
      formData.value.contactItems[0].addr = data.addr
      formData.value.contactItems[0].coName = data.coName
      formData.value.contactItems[0].phone = data.phone
      formData.value.contactItems[0].state = data.stateName
      formData.value.contactItems[0].zipCode = data.zipCode
      formData.value.contactItems[0].city = data.cityName
    })
    .catch((err) => {
      console.log(err)
    })
    setBtnStatus()
  }
  const initConstAnalysisForm = () => {
    formData.value.objectItems = []
    formData.value.objectItems.push(
      {
        docEntry: '',
        isNo: '',
        objChar: null,
        objChar1: null,
        objField: 'otherfee',
        objId: null,
        objName: '运费',
        objValue: 0,
        objValue1: null,
      },
      {
        docEntry: '',
        isNo: '',
        objChar: null,
        objChar1: null,
        objField: 'otherfee',
        objId: null,
        objName: '保险费',
        objValue: 0,
        objValue1: null,
      },
      {
        docEntry: '',
        isNo: '',
        objChar: null,
        objChar1: null,
        objField: 'otherfee',
        objId: null,
        objName: '佣金',
        objValue: 0,
        objValue1: null,
      },
      {
        docEntry: '',
        isNo: '',
        objChar: null,
        objChar1: null,
        objField: 'otherfee',
        objId: null,
        objName: '折扣',
        objValue: 0,
        objValue1: null,
      },
      {
        docEntry: '',
        isNo: '',
        objChar: null,
        objChar1: null,
        objField: 'otherfee',
        objId: null,
        objName: '其他',
        objValue: 0,
        objValue1: null,
      },
      {
        docEntry: '',
        isNo: '',
        objChar: null,
        objChar1: null,
        objField: 'finf',
        objId: null,
        objName: '预付银行利息',
        objValue: 0,
        objValue1: null,
      },
      {
        docEntry: '',
        isNo: '',
        objChar: null,
        objChar1: null,
        objField: 'finf',
        objId: null,
        objName: '应收银行利息',
        objValue: 0,
        objValue1: null,
      },
      {
        docEntry: '',
        isNo: '',
        objChar: null,
        objChar1: null,
        objField: 'finf',
        objId: null,
        objName: '承兑贴息',
        objValue: 0,
        objValue1: null,
      }
    )
  }
  ///重新加载所有的数据
  const loadDetail = () => {
    getSaleAgreementInfo(docentry.value)
      .then((res) => {
        for (let key in res.data) {
          formData.value[key] = res.data[key]
        }
        formData.value.newEmployeeName =
          formData.value.employeeName + '  ' + formData.value.orgName
        setBtnStatus()
      })
      .catch((err) => {
        console.log('err', err)
        setBtnStatus()
      })
  }
  // 成本分析数据的初始化
  const initAmountFeeList = () => {
    formData.value.objectItems = []
    formData.value.objectItems.push({
      objName: '运费',
      objField: 'otherfee',
      objValue: 0.0,
    })
    formData.value.objectItems.push({
      objName: '保险费',
      objField: 'otherfee',
      objValue: 0.0,
    })
    formData.value.objectItems.push({
      objName: '佣金',
      objField: 'otherfee',
      objValue: 0.0,
    })
    formData.value.objectItems.push({
      objName: '折扣',
      objField: 'otherfee',
      objValue: 0.0,
    })
    formData.value.objectItems.push({
      objName: '其他',
      objField: 'otherfee',
      objValue: 0.0,
    })

    formData.value.objectItems.push({
      objName: '预付银行利息',
      objField: 'finf',
      objValue: 0.0,
    })
    formData.value.objectItems.push({
      objName: '应收银行利息',
      objField: 'finf',
      objValue: 0.0,
    })
    formData.value.objectItems.push({
      objName: '承兑贴息',
      objField: 'finf',
      objValue: 0.0,
    })
  }
  const handleUpdate = () => {
    let canEdit = getOrderCanEdit()
    if (canEdit) {
      editStatus.value = 'edit'
      tileName.value = getOrgNameAbbr() + '战略合作协议编辑'
      setBtnStatus()
    }
  }

  //
  const checkSaveFormData = () => {
    let temp = formData.value.employeeNo
    if (!temp) {
      Notify({ type: 'warning', message: '业务员尚未录入!' })
      return 0
    }
    /// 往来单位
    temp = formData.value.vendorNo
    if (!temp) {
      Notify({ type: 'warning', message: '往来单位尚未录入!' })
      return 0
    }
    /// 币种
    temp = formData.value.currencyCode
    if (!temp) {
      Notify({ type: 'warning', message: '币种尚未录入!' })
      return 0
    }
    //贸易方式
    temp = formData.value.tradType
    if (!temp) {
      Notify({ type: 'warning', message: '贸易方式尚未录入!' })
      return 0
    }
    //合同类型
    temp = formData.value.orderMode
    if (!temp) {
      Notify({ type: 'warning', message: '合同类型尚未选择!' })
      return 0
    }
    ////销售类型
    temp = formData.value.saleType
    if (!temp) {
      Notify({ type: 'warning', message: '销售类型尚未选择!' })
      return 0
    }
    temp = formData.value.outType
    if (!temp) {
      Notify({ type: 'warning', message: '收款方式尚未选择!' })
      return 0
    }
    temp = formData.value.delivery
    if (!temp) {
      Notify({ type: 'warning', message: '尚未录入交(提)货方式、时间及地点!' })
      return 0
    }
    // temp = formData.value.msd
    // if (!temp) {
    //   Notify({ type: 'warning', message: '最迟交货期尚未选择!' })
    //   return 0
    // }
    ///明细必须有
    if (!formData.value.items || formData.value.items.length == 0) {
      Notify({ type: 'warning', message: '尚未录入商品明细!' })
      return 0
    }
    // 对明细进行验证
    for (let index = 0; index < formData.value.items.length; index++) {
      const itemPdt = formData.value.items[index]
      if (!itemPdt.pdtNo1) {
        Notify({
          type: 'warning',
          message: `第${index + 1}行明细尚未选择销售商品!`,
        })
        return 0
      }
      if (!itemPdt.quantity || Number(itemPdt.quantity) <= 0) {
        Notify({
          type: 'warning',
          message: `第${index + 1}行明细尚未录入数量!`,
        })
        return 0
      }
      if (!itemPdt.unitPrice || itemPdt.unitPrice < 0) {
        Notify({
          type: 'warning',
          message: `第${index + 1}行明细尚未录入单价!`,
        })
        return 0
      }
      if (!itemPdt.sapUnitRate || itemPdt.sapUnitRate <= 0) {
        Notify({
          type: 'warning',
          message: `第${index + 1}行明细的sap转换比为空!`,
        })
        return 0
      }
      formData.value.items[index].groupNo = (index + 1) * 10
    }
    return 1
  }

  // 保存之前的操作
  const beforeDoSave = () => {
    let check = checkSaveFormData()
    if (!check) {
      return 0
    }
    return 1
  }

  const handleSave = () => {
    if (formData.value.saleType === '4085') {
      formData.value.items.forEach((item) => {
        item.unitPrice = 0
        item.amount = 0
      })
    }
    formData.value.totalIsValue = rMoneyFormat(formData.value.totalIsValue)
    formData.value.preSum = rMoneyFormat(formData.value.preSum)
    formData.value.items.forEach((item) => {
      item.unitPrice = rMoneyFormat(item.unitPrice)
      item.amount = rMoneyFormat(item.amount)
      item.unitStdCost = rMoneyFormat(item.unitStdCost)
      item.sapPrice = rMoneyFormat(item.sapPrice)
    })
    let check = beforeDoSave()
    if (!check) return
    save(formData.value)
      .then((res) => {
        doAfterSave(res)
        Notify({ type: 'success', message: '操作单据成功!' })
      })
      .catch((res) => {
        Notify({ type: 'danger', message: '操作单据失败!' + res.msg })
      })
  }

  // 保存之后的操作
  const doAfterSave = (res) => {
    if (res) {
      for (let key in formData.value) {
        formData.value[key] = res.data[key]
      }
      docentry.value = formData.value.docEntry
      formData.value.contactItems = res.data.contactItems
      formData.value.items = res.data.items
      editStatus.value = 'view'
      let { contractType3, currencyCode } = Storage.get('enumList')
      formData.value.computedSaleType = contractType3.filter(
        (item) => item.value == formData.value.saleType
      )[0].label
      formData.value.currencyCodeLabel = currencyCode.filter(
        (item) => item.value == formData.value.currencyCode
      )[0].label
      formData.value.auditStatusName = handlerState(res.data.auditStatus)
      formData.value.newEmployeeName =
        formData.value.employeeName + '  ' + formData.value.orgName
      loadDetail()
      Dialog.confirm({
        title: '保存成功!',
        message: '是否需要查阅销售合同?',
        confirmButtonText: '是',
        cancelButtonText: '否',
      })
        .then(() => {
          indexValue.value = 0
          active.value = 0
          startValue.value = 0
        })
        .catch(() => {
          router.go(-1)
        })
      return
    } else {
      Notify({ type: 'error', message: '保存战略合作协议出错' })
    }
  }

  //实际的取消操作
  const doCancelOrder = () => {
    if (formData.value.docEntry) {
      readonly.value = true
      editStatus.value = 'view'
      tileName.value = getOrgNameAbbr() + '战略合作协议详情'
      setBtnStatus()
      loadDetail()
    } else {
      router.go(-1)
    }
  }
  // 点击步骤条
  /**
   * 如果当前是新增或编辑模式下，有一个值，记录当前下一步的值，
   * 如果返回的小标比当前小或者等于，则可以返回，反之则不可
   */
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

  defineExpose({
    btnCancelShow,
    btnAddShow,
    btnEditShow,
    btnDeleteShow,
    btnAuditShow,
    btnCancelAuditShow,
    btnContractCancelShow,
    btnCancelContractCancelShow,
    terminationShow,
    cancelTerminationShow,
    btnPdfView,
    formData,
    indexValue,
    active,
    editStatus,
    cancelApplyRef,
    doCancelOrder,
    addOrder,
    handleUpdate,
    loadDetail,
  })
</script>

<style scoped lang="less">
  .detail {
    height: 100vh;
  }
  .tools-bar {
    display: flex;
    padding: 8px;
    background-color: #eff3f6;
    .tools-bar-button {
      flex: 1;
      & + .tools-bar-button {
        margin-left: 5px;
        margin-right: 5px;
      }
    }
  }
  .cacel-apply-textarea {
    :deep(textarea.van-field__control) {
      border: 1px solid #dfe6ec !important;
    }
  }
</style>
