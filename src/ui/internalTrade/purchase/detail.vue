<template>
  <div>
    <NavBar />
    <Button :btns="ButtonModel.btns(instance)" />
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
      @handleAddVendor="handleAddVendor"
    />
    <DetailGoods 
      v-if="indexValue == 1" 
      v-model="formData" 
      :readonly="readonly" 
    />
    <DetailBaseInfo
      v-if="indexValue == 2"
      v-model="formData"
      :readonly="readonly"
    />
    <DetailContact
      v-if="indexValue == 3"
      v-model="formData"
      :readonly="readonly"
    />
    <DetailFile 
      v-if="indexValue == 4"
      v-model="formData" 
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
  </div>
  <CancelApply ref="cancelApplyRef" @handleConfirm="handleRefreshPage" />
</template>

<script setup>
  import { 
    onBeforeMount, 
    provide, 
    ref, 
    reactive,
    getCurrentInstance,
  } from 'vue'
  import DetailMain from './components/DetailMain.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailBaseInfo from './components/DetailBaseInfo.vue'
  import DetailContact from './components/DetailContact.vue'
  import DetailFile from './components/DetailFile.vue'
  import { getDefaultOrgCoNo, getCookie } from '@/utils/user.setting'
  import { getDetail } from '@/api/newProject/erp.purchase'
  import { getCompanyInfo } from '@/api/newProject/erp.isinland'
  import Storage from '@/utils/storage'
  import { useRoute } from 'vue-router'
  import { ButtonModel } from './model'
  import { getOrgNameAbbr } from '@/utils/user.setting'
  import { clone } from 'lodash'
  import { dateFormat } from '@/utils/format'

  const instance = getCurrentInstance()
  const tileName = ref(getOrgNameAbbr() + '采购合同详情')
  let stepList = ['主表信息', '商品', '基本信息', '联系信息', '附件']
  const active = ref(0)
  const indexValue = ref(0)
  const route = useRoute()
  const docno = ref('')
  const editStatus = ref('view')
  const btnDeleteShow = ref(false)
  const btnAddShow = ref(false)
  const btnSaveShow = ref(false)
  const btnEditShow = ref(false) 
  const btnAuditShow = ref(false)
  const btnCancelAuditShow = ref(false)
  const btnSapShow = ref(false)
  const btnCancelShow = ref(false)
  const btnPdfView = ref(false)
  const btnTerminationShow = ref(false) // 终止
  const btnCancelTerminationShow = ref(false) // 取消终止
  const btnContractCancelShow = ref(false) // 合同作废
  const btnCancelContractCancelShow = ref(false) // 取消合同作废
  const readonly = ref(false)
  // 是否显示变更
  const updateShow = ref(false)
  // 作废是否显示
  const btnIsCancel = ref(false)
  const cancelApplyRef = ref()
  let formData = ref({
    acctorNo: '',
    auditStatus: '',
    auditorNo: '',
    cfmComment: '',
    cfmPerson: '',
    cfmTitle: '',
    changeList: [],
    cmfSite: '',
    contactItems: [],
    contractNo: '',
    contractType: '',
    currencyCode: '',
    currencyCode1: '',
    currentVersion: null,
    deptId: null,
    dlvTerm: '',
    docEntry: null,
    docEntry1: null,
    docVersion: null,
    earlyShip: '',
    effectEmpNo: '',
    effectFlag: null,
    empId: null,
    empName: '',
    empNo: '',
    employeeId: null,
    employeeName: '',
    employeeNo: '',
    purpose: null,
    refApplyFlag: '',
    zqDay:null,
    exchRate: null,
    fileItems: [],
    filterFileItems: [],
    filterItems: [],
    groupId: null,
    invFlag: null,
    invFlag1: null,
    items: [],
    lglTerm: '',
    mDeptId: null,
    mEmpId: null,
    mEmpNo: '',
    mOrgNo: '',
    msd: '',
    needInspect: '',
    objectItems: [],
    objectNo: '',
    offlineAudit: null,
    onlineOk: '',
    ordTypNo: '',
    orderMode: '',
    orderNo: '',
    orderType: '',
    orgCoNo: '',
    orgName: '',
    orgNo: '',
    partialShip: '',
    payAmount: null,
    payDetail: '',
    payFlag: '',
    payFlag1: null,
    payMode: '',
    payTerm: '',
    poDate: '',
    poDocNo: '',
    poNo: '',
    poStatus: '',
    poType: '',
    prepayPortion: null,
    prepaySum: null,
    printOk: '',
    prmyScny: '',
    refNo: '',
    refNoTitle1: '',
    refNoTitle2: '',
    refNoTitle3: '',
    remark: '',
    rkAmount: null,
    rkAmount1: null,
    rkFlag: null,
    rkFlag1: null,
    rkFlag2: null,
    sapOrderNo: '',
    sapVendorNo: '', // sap供应商编码
    sapType: '',
    shipTo: '',
    shipVia: '',
    signDate: '',
    signSite: '',
    soType: null,
    titleName: '',
    totalPoValue: null,
    totalPoValueS: null,
    totalQuantity: null,
    vProposalRefNo: '',
    validTo: '',
    vendorName: '',
    vendorNo: '',
    versionDate: '',
    wareLoc: '',
    wareLocNo: '',
    effecteMemo: '', // 包装标准、包装物的供应和回收
    control1: '', // 诉讼地 A 代表【合同签订地】B 代表【原告方所在地】
    quatity: '',
    transAndFee: '',
    quatityPeriod: '',
  })
  let backupFormData = ref({
    acctorNo: '',
    auditStatus: '',
    auditorNo: '',
    cfmComment: '',
    cfmPerson: '',
    cfmTitle: '',
    changeList: [],
    cmfSite: '',
    contactItems: [],
    contractNo: '',
    contractType: '',
    currencyCode: '',
    currencyCode1: '',
    currentVersion: null,
    deptId: null,
    dlvTerm: '',
    docEntry: null,
    docEntry1: null,
    docVersion: null,
    earlyShip: '',
    effectEmpNo: '',
    effectFlag: null,
    empId: null,
    empName: '',
    empNo: '',
    employeeId: null,
    employeeName: '',
    employeeNo: '',
    purpose: null,
    refApplyFlag: '',
    zqDay:null,
    exchRate: null,
    fileItems: [],
    filterFileItems: [],
    filterItems: [],
    groupId: null,
    invFlag: null,
    invFlag1: null,
    items: [],
    lglTerm: '',
    mDeptId: null,
    mEmpId: null,
    mEmpNo: '',
    mOrgNo: '',
    msd: '',
    needInspect: '',
    objectItems: [],
    objectNo: '',
    offlineAudit: null,
    onlineOk: '',
    ordTypNo: '',
    orderMode: '',
    orderNo: '',
    orderType: '',
    orgCoNo: '',
    orgName: '',
    orgNo: '',
    partialShip: '',
    payAmount: null,
    payDetail: '',
    payFlag: '',
    payFlag1: null,
    payMode: '',
    payTerm: '',
    poDate: '',
    poDocNo: '',
    poNo: '',
    poStatus: '',
    poType: '',
    prepayPortion: null,
    prepaySum: null,
    printOk: '',
    prmyScny: '',
    refNo: '',
    refNoTitle1: '',
    refNoTitle2: '',
    refNoTitle3: '',
    remark: '',
    rkAmount: null,
    rkAmount1: null,
    rkFlag: null,
    rkFlag1: null,
    rkFlag2: null,
    sapOrderNo: '',
    sapVendorNo: '', // sap供应商编码
    sapType: '',
    shipTo: '',
    shipVia: '',
    signDate: '',
    signSite: '',
    soType: null,
    titleName: '',
    totalPoValue: null,
    totalPoValueS: null,
    totalQuantity: null,
    vProposalRefNo: '',
    validTo: '',
    vendorName: '',
    vendorNo: '',
    versionDate: '',
    wareLoc: '',
    wareLocNo: '',
    effecteMemo: '', // 包装标准、包装物的供应和回收
    control1: '', // 诉讼地 A 代表【合同签订地】B 代表【原告方所在地】
    quatity: '',
    transAndFee: '',
    quatityPeriod: '',
  })
  const backupContactForm = reactive({
    addr: '',
    addrE: '',
    bp: '',
    city: '',
    cityE: '',
    coName: '',
    coNameE: '',
    contactPerson: '',
    contInfoId: null,
    contact: '',
    contactE: '',
    controlA: '',
    controlB: '',
    country: '',
    countryE: '',
    deptName: '',
    deptNameE: '',
    docEntry: null,
    email: '',
    fax: '',
    isContactInfoId: null,
    isNo: '',
    phone: '',
    state: '',
    stateE: '',
    title: '',
    titleE: '',
    zipCode: '',
  })
  const contactForm = reactive({
    addr: '',
    addrE: '',
    bp: '',
    city: '',
    cityE: '',
    coName: '',
    coNameE: '',
    contactPerson: '',
    contInfoId: null,
    contact: '',
    contactE: '',
    controlA: '',
    controlB: '',
    country: '',
    countryE: '',
    deptName: '',
    deptNameE: '',
    docEntry: null,
    email: '',
    fax: '',
    isContactInfoId: null,
    isNo: '',
    phone: '',
    state: '',
    stateE: '',
    title: '',
    titleE: '',
    zipCode: '',
  })
  const backupClientContactForm = reactive({
    addr: '',
    addrE: '',
    bp: '', // 账号
    city: '',
    cityE: '',
    coName: '',
    coNameE: '',
    contInfoId: null,
    contactE: '',
    controlA: '',
    controlB: '',
    country: '',
    countryE: '',
    deptName: '', // 开户行
    deptNameE: '',
    docEntry: null,
    email: '',
    fax: '',
    isContactInfoId: null,
    isNo: '',
    phone: '',
    state: '',
    stateE: '',
    title: '',
    titleE: '',
    zipCode: '',
    contact: '', // 联系人
    printMan: '', // 用印人
    printPhone: '', // 用印人电话
    printId: '', // 用印人身份证号
  })
  const clientContactForm = reactive({
    addr: '',
    addrE: '',
    bp: '', // 账号
    city: '',
    cityE: '',
    coName: '',
    coNameE: '',
    contInfoId: null,
    contactE: '',
    controlA: '',
    controlB: '',
    country: '',
    countryE: '',
    deptName: '', // 开户行
    deptNameE: '',
    docEntry: null,
    email: '',
    fax: '',
    isContactInfoId: null,
    isNo: '',
    phone: '',
    state: '',
    stateE: '',
    title: '',
    titleE: '',
    zipCode: '',
    contact: '', // 联系人
    printman: '', // 用印人
    printphone: '', // 用印人电话
    printid: '', // 用印人身份证号
  })
  //撤销审批
  const undoApplyShow = ref(false)
  const changeInput = ref(false)

  // 新增一个客户档案
  const addOrder = () => {
    for(let key in backupFormData.value){
      formData.value[key] = clone(backupFormData.value[key])
    }
    for (let i = 0; i < Object.keys(backupContactForm).length; i++) {
      contactForm[Object.keys(backupContactForm)[i]] = clone(
        backupContactForm[Object.keys(backupContactForm)[i]]
      )
    }
    for (let i = 0; i < Object.keys(backupClientContactForm).length; i++) {
      clientContactForm[Object.keys(backupClientContactForm)[i]] = clone(
        backupClientContactForm[Object.keys(backupClientContactForm)[i]]
      )
    }
    console.log('付款方式', formData.value.payMode);
    
    let userinfo = getCookie('loginInfo')
    formData.value.onlineOk = '否' // 线上签署
    formData.value.printOk = '否' // 供应商盖章
    formData.value.signSite = '江西.九江.永修'
    formData.value.cmfSite = '中国'
    formData.value.poStatus = 'U'
    formData.value.orgCoNo = getDefaultOrgCoNo()
    let docDate = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
    formData.value.poDate = docDate
    formData.value.signDate = docDate
    formData.value.prmyScny = 'C'
    formData.value.auditStatus = 'D'
    formData.value.effectFlag = 1
    formData.value.docVersion = 1
    formData.value.currentVersion = 0
    formData.value.versionDate = docDate
    formData.value.currencyCode = 'CNY'
    formData.value.exchRate = 1
    formData.value.shipTo = ''
    formData.value.ordTypNo = '1'
    formData.value.orderType = '自营出口'
    formData.value.partialShip = 'N'
    formData.value.earlyShip = 'N'
    formData.value.objectNo = '成品'
    formData.value.refNoTitle1 = ''
    formData.value.refNoTitle2 = ''
    formData.value.titleName = ''
    formData.value.contractType = '格式合同'
    formData.value.empName = userinfo.username
    formData.value.empNo = userinfo.userNo
    formData.value.employeeNo = userinfo.userNo
    formData.value.employeeName = userinfo.username
    formData.value.orgNo = userinfo.orgNo
    formData.value.orgName = userinfo.orgName
    contactForm.controlA = 'B' //我方
    clientContactForm.controlA = 'V' //客户

    // 我方联系信息
    getCompanyInfo(getDefaultOrgCoNo()).then((res) => {
      if (res.data) {
        contactForm.coName = res.data.coName
        contactForm.coNameE = res.data.coNameE
        contactForm.state = res.data.state
        contactForm.stateE = res.data.stateE
        contactForm.city = res.data.city
        contactForm.cityE = res.data.cityE
        contactForm.deptName = res.data.deptName
        contactForm.deptNameE = res.data.deptNameE
        contactForm.contactPerson = res.data.contactPerson
        contactForm.zipCode = res.data.zipCode
        contactForm.phone = res.data.phone
        contactForm.fax = res.data.fax
        contactForm.email = res.data.email
        contactForm.addr = res.data.addr
        contactForm.addrE = res.data.addrE
        contactForm.title = res.data.title
        formData.value.contactItems.push(contactForm, clientContactForm)
      }
    })
    editStatus.value = 'add'
    setBtnStatus()
  }

  onBeforeMount(() => {
    if (route.query.primaryKey && route.query.primaryKey !== '') {
      loadDetail()
    } else {
      addOrder()
    }
  })
  // 加载 当前的数据
  const loadDetail = () => {
    getDetail(formData.value.docEntry ? formData.value.docEntry : route.query.primaryKey)
    .then((res) => {
      for(let key in res.data) {
        if(res.data[key] !== null) {
          formData.value[key] = res.data[key]
        }
        if (res.data.contactItems && res.data.contactItems.length) {
          for (const key in contactForm) {
            contactForm[key] = res.data.contactItems[0][key]
          }
          for (const key in clientContactForm) {
            clientContactForm[key] = res.data.contactItems[1][key]
          }
          formData.value.contactItems = []
          formData.value.contactItems[0] = res.data.contactItems[0]
          formData.value.contactItems[1] = res.data.contactItems[1]
        }
      }
      formData.value.auditname = Storage.get('enumList').auditStatus.filter(item => item.value === formData.value.auditStatus)[0].label
      setBtnStatus()
    })
    .catch((err) => {
      console.log(err)
      setBtnStatus()
    })
  }
  // 当前详情是否可以修改
  const getOrderCanEdit = () => {
    let docEntrys = formData.value.docEntry
    if (!docEntrys) {
      return 0
    }
    let auditstatus = formData.value.auditStatus
    if (!auditstatus && (auditstatus === 'Y' || auditstatus === 'S')) {
      return 0
    }
    return 1
  }
  const handleUpdate = () => {
    let canEdit = getOrderCanEdit()
    if (canEdit) {
      editStatus.value = 'edit'
      tileName.value = getOrgNameAbbr() + '采购合同编辑'
      setBtnStatus()
    }
  }

  // 设置 按钮的状态
  const setBtnStatus = () => {
    if (editStatus.value === 'add' || editStatus.value === 'edit') {
      btnSaveShow.value = true
      btnCancelShow.value = true
      btnAddShow.value = false
      btnEditShow.value = false
      btnAuditShow.value = false
      btnSapShow.value = false
      btnCancelAuditShow.value = false
      btnDeleteShow.value = false
      readonly.value = false
      updateShow.value = false
      btnIsCancel.value = false
      btnTerminationShow.value = false // 终止
      btnCancelTerminationShow.value = false // 取消终止
      btnContractCancelShow.value = false // 合同作废
      btnCancelContractCancelShow.value = false // 取消合同作废
    } else if (editStatus.value === 'view') {
      btnPdfView.value = true
      readonly.value = true
      // 新增按始终显示
      btnAddShow.value = true
      // 保存 、取消按钮 始终不显示
      btnSaveShow.value = false
      btnCancelShow.value = false
      // 提交sap按钮 默认不显示
      btnSapShow.value = false
      btnAuditShow.value = true
      btnDeleteShow.value = true
      btnEditShow.value = true
      btnContractCancelShow.value = false // 合同作废
      btnCancelContractCancelShow.value = false // 取消合同作废
      btnTerminationShow.value = false // 终止
      btnCancelTerminationShow.value = false // 取消终止
      let auditStatu = formData.value.auditStatus
      if (auditStatu === 'D') {
        // 未提交审批
        btnDeleteShow.value = true
        btnEditShow.value = true
        btnAuditShow.value = true
        btnCancelAuditShow.value = false
        updateShow.value = false
        btnIsCancel.value = false
      } else if (auditStatu === 'S') {
        // 申请审批
        btnDeleteShow.value = false // 不可删除
        btnEditShow.value = false // 不可以编辑
        btnAuditShow.value = false //  不可再次提交审批
        btnCancelAuditShow.value = true //撤销审批
        updateShow.value = false
        btnIsCancel.value = false
      } else if (auditStatu === 'Y') {
        btnDeleteShow.value = false // 不可删除
        btnEditShow.value = false //  不可编辑
        btnAuditShow.value = false // 不可提交审批
        btnCancelAuditShow.value = true // 可以撤销审批
        updateShow.value = true
        btnIsCancel.value = true
        if (formData.value.poStatus === 'F') {
          btnCancelContractCancelShow.value = true // 取消合同作废
        } else {
          btnContractCancelShow.value = true // 合同作废
        }
        if (formData.value.poStatus === 'S') {
          btnCancelTerminationShow.value = true // 取消终止
        } else {
          btnTerminationShow.value = true // 终止
        }
      } else if (auditStatu === 'N') {
        btnDeleteShow.value = true // 不可删除
        btnEditShow.value = true // 不可编辑
        btnAuditShow.value = true // 不可提交审批
        btnCancelAuditShow.value = false // 可以撤销审批
        btnSapShow.value = false // 提交sap
      } else if (auditStatu === 'SU') {
        // 申请撤销
        btnDeleteShow.value = false
        btnEditShow.value = false
        btnAuditShow.value = false
        btnCancelAuditShow.value = false
        btnSapShow.value = false
      } else if (auditStatu === 'UN') {
        // 同意撤销
        btnDeleteShow.value = true
        btnEditShow.value = true
        btnAuditShow.value = true
        btnCancelAuditShow.value = false
        btnSapShow.value = false
      }
    }
  }
  const clickStep = (e) => {
    // if (btnCancelShow.value) {
    //   if (startValue.value > e || startValue.value == e) {
    //     indexValue.value = e
    //     active.value = e
    //   }
    // } else {
    //   if (indexValue.value == e) return
    //   indexValue.value = e
    //   active.value = e
    // }
    if (indexValue.value == e) return
      indexValue.value = e
      active.value = e
  }
  // 重置页面
  const handleRefreshPage = () => {
    editStatus.value = 'view'
    loadDetail()
  }

  // 选择供应商回调
  const handleAddVendor = (row) => {
    clientContactForm.coName = row.coNameC
    clientContactForm.coNameE = row.coNameE
    clientContactForm.deptName = row.deptName
    clientContactForm.deptNameE = row.deptNameE
    clientContactForm.state = row.state
    clientContactForm.stateE = row.stateE
    clientContactForm.city = row.city
    clientContactForm.cityE = row.cityE
    clientContactForm.addr = row.coAddr
    clientContactForm.addrE = row.addrE
    clientContactForm.phone = row.phone
    clientContactForm.fax = row.fax
    clientContactForm.zipCode = row.zipCode
    clientContactForm.contact = row.contact
    clientContactForm.title = row.title
    clientContactForm.email = row.email
    clientContactForm.contact = row.lxr
    clientContactForm.deptName = row.bankName2
    clientContactForm.bp = row.accountNo2
    clientContactForm.printman = row.yyr
    clientContactForm.printphone = row.yyrdh
    clientContactForm.printid = row.yyrsfz
  }
  
  provide('title', '采购合同详情')
  defineExpose({ 
    btnCancelShow,
    btnAddShow,
    btnEditShow,
    btnDeleteShow,
    btnAuditShow,
    btnSaveShow,
    btnCancelAuditShow,
    btnSapShow,
    btnPdfView,
    updateShow,
    btnIsCancel,
    undoApplyShow,
    btnContractCancelShow,
    btnCancelContractCancelShow,
    btnTerminationShow,
    btnCancelTerminationShow,
    editStatus,
    changeInput,
    formData,
    docno,
    cancelApplyRef,
    handleUpdate,
    setBtnStatus,
    addOrder,
    loadDetail,
  })
</script>

<style scoped lang="less">
  ::v-deep {
    .van-tab--active {
      color: #2394f2;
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
    .van-cell {
      position: relative;
      display: -webkit-box;
      display: -webkit-flex;
      display: flex;
      box-sizing: border-box;
      width: 100%;
      padding: 0.14667rem 0.42667rem;
      overflow: hidden;
      color: #323233;
      font-size: 0.37333rem;
      line-height: 0.84rem;
      background-color: #fff;
      .textarea {
        border-bottom: 1px solid rgb(134, 154, 232);
      }
    }
    .wrappers-main textarea.van-field__control {
      border: none !important;
      padding-left: 9px;
    }
    .van-tabs__line {
      background-color: #2394f2;
    }
  }
  .textarea_1 {
    background-color: #fff;
    padding-left: 15px;
  }
  .class_textarea {
    border: 1px;
  }
  .delete-button {
    height: 100%;
  }
  .empty {
    background: transparent;
    height: 140px;
  }
  .percent {
    height: 100%;
    padding-top: 10px;
    font-size: 14px;
    background: #fff;
  }

  .pdt_bt {
    height: 35px;
    width: 100%;
    button {
      float: right;
      margin-right: 10px;
      margin-top: 5px;
      margin-bottom: 5px;
    }
  }
  .copy {
    width: 100%;
    display: flex;
    button {
      flex: 1;
      height: 27px;
      margin: 0 17px;
    }
  }
  .wrappers {
    background-color: #eff3f6;
    height: calc(100vh - 137.93px);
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
  .wrappers-contact {
    height: calc(100vh - 194.43px);
  }
  .wrappers-goods-detail {
    height: calc(100vh - 172.93px);
  }
  .wrappers-chenge-detail {
    height: calc(100vh - 135.93px);
  }
  .wrappers-status-detail {
    height: calc(100vh - 137.93px);
    background-color: #eff3f6;
  }
  .fileFromClass {
    margin-top: 15px;
  }
  .class_uploader {
    width: 400%;
    height: 40px;

    button {
      height: 35px;
      margin-bottom: 20px;
      margin-left: 15px;
    }
  }
  .list_bt {
    width: 100%;
    display: flex;
    background-color: white;
    margin-bottom: 10px;
    button {
      flex: 1;
      height: 30px;
      margin: 0 17px;
    }
  }

  .tools-bar {
    display: flex;
    padding: 8px;
    .tools-bar-button {
      flex: 1;
      & + .tools-bar-button {
        margin-left: 5px;
        margin-right: 5px;
      }
    }
  }
  .oa-status-item {
    background-color: #2394f2;
  }

  .detail_item {
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .update-load {
    width: 100%;
    flex: display;

    .update-btn {
      width: 30%;
    }
    .update-tip {
      margin-top: 10px;
      width: 69%;
      font-size: 12px;
      color: red;
      margin-left: 20px;
      .span {
        color: red;
      }
    }
  }
</style>

