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
      @hanleChangePoType="hanleChangePoType"
    />
    <DetailGoods 
      v-if="indexValue == 1" 
      v-model="formData" 
      :readonly="readonly" 
    />
    <DetailFile 
      v-if="indexValue == 2"
      v-model="formData" 
      :readonly="readonly"
      :editStatus="editStatus"
    />
  </div>
  <CancelApply ref="cancelApplyRef" @handleConfirm="handleRefreshPage" />
</template>

<script setup>
  import { 
    onBeforeMount, 
    provide, 
    ref, 
    watch,
    getCurrentInstance,
  } from 'vue'
  import DetailMain from './components/DetailMain.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailFile from './components/DetailFile.vue'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  import { getPurchaseApplyDetail } from '@/api/internalTrade/purchaseApply'
  import { useRoute } from 'vue-router'
  import { ButtonModel } from './model'
  import { getOrgNameAbbr } from '@/utils/user.setting'
  import { clone } from 'lodash'
  import { dateFormat } from '@/utils/format'

  const instance = getCurrentInstance()
  const tileName = ref(getOrgNameAbbr() + '采购申请详情')
  let stepList = ['主表信息', '商品', '附件']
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
  const btnCloseShow = ref(false) // 关闭
  const btnCancelCloseShow = ref(false) // 取消关闭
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
    wjxfl1: [], // 五金细分类
    aqjfFlag: null,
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
    wjxfl1: [], // 五金细分类
    aqjfFlag: null,
  })
  //撤销审批
  const undoApplyShow = ref(false)
  const changeInput = ref(false)
  const backupPoType = ref(null)

  const hanleChangePoType = () => {
    formData.value.poType = backupPoType.value
  }

  watch(() => formData.value.poType, (newVal, oldVal) => {
    backupPoType.value = oldVal
  })

  // 新增一个客户档案
  const addOrder = () => {
    for(let key in backupFormData.value){
      formData.value[key] = clone(backupFormData.value[key])
    }
    formData.value.orgCoNo = getDefaultOrgCoNo()
    formData.value.auditStatus = 'D'
    formData.value.aqjfFlag = 1
    formData.value.applyDate = dateFormat(new Date(), 'yyyy-MM-dd')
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
    getPurchaseApplyDetail(formData.value.poNo ? formData.value.poNo : route.query.primaryKey)
    .then((res) => {
      for(let key in res.data) {
        if(res.data[key] !== null) {
          formData.value[key] = res.data[key]
        }
      }
      setBtnStatus()
      computedTotal()
    })
    .catch((err) => {
      console.log(err)
      setBtnStatus()
    })
  }
  const computedTotal = () => {
    formData.value.poAmount = formData.value.items.reduce((pre, item) => pre + Number(item.amount), 0).toFixed(2) || 0
  }

  watch(() => formData.value.items, () => computedTotal(), { deep: true, immediate: true })
  // 当前详情是否可以修改
  const getOrderCanEdit = () => {
    let docEntrys = formData.value.poNo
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
      tileName.value = getOrgNameAbbr() + '采购申请详情'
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
        if (formData.value.poStatus === 'U') {
          btnCloseShow.value = true // 关闭
          btnCancelCloseShow.value = false // 取消关闭
        } else {
          btnCloseShow.value = false // 关闭
          btnCancelCloseShow.value = true // 取消关闭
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
    if (indexValue.value == e) return
      indexValue.value = e
      active.value = e
  }
  // 重置页面
  const handleRefreshPage = () => {
    editStatus.value = 'view'
    loadDetail()
  }
  
  provide('title', '采购申请详情')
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
    btnCloseShow,
    btnCancelCloseShow,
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

