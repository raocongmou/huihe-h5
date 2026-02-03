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
    <DetailMain v-if="active == 0" v-model="formData" :readonly="readonly" />
    <DetailGoods
      v-if="active == 1"
      v-model="formData"
      :readonly="readonly"
    />
    <DetailSAP v-if="active == 2" v-model="formData" readonly />
    <DetailFile
      v-if="active == 3"
      v-model="formData"
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
  </div>
  <CancelApply ref="cancelApplyRef" @handleConfirm="handleRefreshPage" />
</template>

<script setup>
  import { onBeforeMount, provide, ref, getCurrentInstance, watch } from 'vue'
  import DetailMain from './components/DetailMain.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailSAP from './components/DetailSAP.vue'
  import DetailFile from './components/DetailFile.vue'
  import { getDefaultOrgCoNo, getCookie } from '@/utils/user.setting'
  import { getImAdjustPriceInfo } from '@/api/internalTrade/purchaseAdjustPrice'
  import { useRoute } from 'vue-router'
  import { ButtonModel } from './model'
  import { getOrgNameAbbr } from '@/utils/user.setting'
  import { clone } from 'lodash'
  import { dateFormat } from '@/utils/format'

  const instance = getCurrentInstance()
  const tileName = ref(getOrgNameAbbr() + '采购调价单详情')
  let stepList = ['主表信息', '商品', 'SAP明细', '附件']
  const active = ref(0)
  const route = useRoute()
  const docno = ref('')
  const editStatus = ref('view')
  const btnDeleteShow = ref(false)
  const btnAddShow = ref(false)
  const btnSaveShow = ref(false)
  const btnAuditShow = ref(false)
  const btnEditShow = ref(false)
  const btnCancelAuditShow = ref(false)
  const btnSapShow = ref(false)
  const btnCancelShow = ref(false)
  const btnPdfView = ref(false)
  const btnTerminationShow = ref(false) // 终止
  const btnCancelTerminationShow = ref(false) // 取消终止
  const btnContractCancelShow = ref(false) // 合同作废
  const btnCancelContractCancelShow = ref(false) // 取消合同作废
  const readonly = ref(false)
  const updateShow = ref(false)
  const btnIsCancel = ref(false)
  const cancelApplyRef = ref()
  let formData = ref({
    pkid: null,
    auditStatus: '',
    documentDate: '',
    documentPreparer: '',
    purchaseReturnOrderNo: '',
    reasonsReturn: '',
    modeTrade: '',
    platformCompany: '',
    purchasingDept: '',
    purchaser: '',
    vendorName: '',
    sapVendorNo: '',
    productName: '',
    productNo: '',
    specificationModel: '',
    taxRate: null,
    purchaseUnit: '',
    oriReceivedNo: null,
    oriPurchaseUnitPrice: null,
    oriReceivedAmount: null,
    adjustPrice: null,
    adjustAmount: null,
    actualPriceAdjustment: null,
    actualAmountAdjustment: null,
    sapConversionRatio: null,
    sapMeasurementUnit: '',
    sapRequestAdjustmentNo: null,
    sapPriceAdjustmentApplication: '',
    oriTradeMode: '',
    oriPurchaseContract: '',
    oriWarehousingOrderNo: null,
    oriWarehousingOrderLineNo: '',
    oriSapPurchaseOrder: '',
    oriSapMaterialDocumentNo: null,
    currency: '',
    cnyExchangeRate: null,
    oriShippingWarehouse: '',
    returnUnitPriceCNY: null,
    requestReturnAmountCNY: null,
    actualReturnAmountCNY: null,
    rpaNo: '',
    pageNum: null,
    pageSize: null,
    rpaDate: '',
    vendorNo: '',
    warehouseNo: '',
    warehouseName: '',
    reasonsAdjustPrice: '',
    sapPurchaseOrderNo: '',
    sapMaterialDocumentNo: '',
    remark: '',
    oriSapVouNo: '',
    oriSapSysDate: '',
    sapvouno: '',
    sapsysdate: '',
    orgCoNo: '',
    orgCoName: '',
    orgNo: '',
    orgName: '',
    employeeNo: '',
    employeeName: '',
    empNo: '',
    empName: '',
    oriSaleOrderNo: '',
    orgName1: '',
    amount: null,
    amountCny: null,
    currencyCode: '',
    exchangeRate: null,
    shareEmpNo: '',
    shareEmpName: '',
    flag: null,
    fileItems: [],
    filterFileItems: [],
    items: [],
    filterItems: [],
    sapItems: [],
    // oriSapVouNo: '', // SAP采购订单(蓝字)
    hOriSapVouNo: '', // SAP采购订单(红字)
    // sapvouno: '', // SAP物料凭证号(蓝字)
    hzsapvouno: '', // SAP物料凭证号(红字)
  })
  let backupFormData = ref({
    pkid: null,
    auditStatus: '',
    documentDate: '',
    documentPreparer: '',
    purchaseReturnOrderNo: '',
    reasonsReturn: '',
    modeTrade: '',
    platformCompany: '',
    purchasingDept: '',
    purchaser: '',
    vendorName: '',
    sapVendorNo: '',
    productName: '',
    productNo: '',
    specificationModel: '',
    taxRate: null,
    purchaseUnit: '',
    oriReceivedNo: null,
    oriPurchaseUnitPrice: null,
    oriReceivedAmount: null,
    adjustPrice: null,
    adjustAmount: null,
    actualPriceAdjustment: null,
    actualAmountAdjustment: null,
    sapConversionRatio: null,
    sapMeasurementUnit: '',
    sapRequestAdjustmentNo: null,
    sapPriceAdjustmentApplication: '',
    oriTradeMode: '',
    oriPurchaseContract: '',
    oriWarehousingOrderNo: null,
    oriWarehousingOrderLineNo: '',
    oriSapPurchaseOrder: '',
    oriSapMaterialDocumentNo: null,
    currency: '',
    cnyExchangeRate: null,
    oriShippingWarehouse: '',
    returnUnitPriceCNY: null,
    requestReturnAmountCNY: null,
    actualReturnAmountCNY: null,
    rpaNo: '',
    pageNum: null,
    pageSize: null,
    rpaDate: '',
    vendorNo: '',
    warehouseNo: '',
    warehouseName: '',
    reasonsAdjustPrice: '',
    sapPurchaseOrderNo: '',
    sapMaterialDocumentNo: '',
    remark: '',
    oriSapVouNo: '',
    oriSapSysDate: '',
    sapvouno: '',
    sapsysdate: '',
    orgCoNo: '',
    orgCoName: '',
    orgNo: '',
    orgName: '',
    employeeNo: '',
    employeeName: '',
    empNo: '',
    empName: '',
    oriSaleOrderNo: '',
    orgName1: '',
    amount: null,
    amountCny: null,
    currencyCode: '',
    exchangeRate: null,
    shareEmpNo: '',
    shareEmpName: '',
    flag: null,
    fileItems: [],
    filterFileItems: [],
    items: [],
    filterItems: [],
    sapItems: [],
    // oriSapVouNo: '', // SAP采购订单(蓝字)
    hOriSapVouNo: '', // SAP采购订单(红字)
    // sapvouno: '', // SAP物料凭证号(蓝字)
    hzsapvouno: '', // SAP物料凭证号(红字)
  })
  //撤销审批
  const undoApplyShow = ref(false)
  const changeInput = ref(false)

  // 新增一个客户档案
  const addOrder = () => {
    for (let key in backupFormData.value) {
      formData.value[key] = clone(backupFormData.value[key])
    }
    let loginInfo = getCookie('loginInfo')
    formData.value.auditStatus = 'D'
    formData.value.documentDate = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
    formData.value.orgCoNo = getDefaultOrgCoNo()
    formData.value.platformCompany = getDefaultOrgCoNo()
    formData.value.documentPreparer = loginInfo.username
    formData.value.orgNo = loginInfo.orgNo
    formData.value.orgName = loginInfo.orgName
    formData.value.employeeName = loginInfo.username
    formData.value.employeeNo = loginInfo.userNo
    formData.value.empName = loginInfo.username
    formData.value.empNo = loginInfo.userNo
    formData.value.purchaser = loginInfo.username
    formData.value.purchasingDept = loginInfo.orgName
    formData.value.modeTrade = '2'
    formData.value.currency = 'CNY'
    formData.value.cnyExchangeRate = 1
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
    getImAdjustPriceInfo(
      formData.value.rpaNo ? formData.value.rpaNo : route.query.primaryKey
    )
      .then((res) => {
        for (let key in res.data) {
          if (res.data[key] !== null) {
            formData.value[key] = res.data[key]
          }
        }
        setBtnStatus()
      })
      .catch((err) => {
        console.log(err)
        setBtnStatus()
      })
  }
  // 当前详情是否可以修改
  const getOrderCanEdit = () => {
    let docEntrys = formData.value.rpaNo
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
      tileName.value = getOrgNameAbbr() + '采购调价单详情'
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
        btnSapShow.value = true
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
  const clickStep = (value) => {
    active.value = value
  }
  // 重置页面
  const handleRefreshPage = () => {
    editStatus.value = 'view'
    loadDetail()
  }

  watch(
    () => formData.value.items,
    (newVal) => {
      if (newVal && newVal.length) {
        formData.value.items.forEach((item) => {
          // 调前已入金额 = 退前已入数量 * 退前单价
          item.oriReceivedAmount =
            item.oriReceivedNo * item.oriPurchaseUnitPrice
        })
      }
    },
    { deep: true, immediate: true }
  )

  provide('title', '采购调价单详情')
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
