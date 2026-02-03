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
      ref="detailMainRef"
      v-if="indexValue == 0"
      v-model="formData"
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
    <!-- <DetailRegionConfig 
      v-if="indexValue == 1" 
      v-model="formData" 
      :readonly="readonly" 
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
    <DetailBankAccount 
      v-if="indexValue == 2"
      v-model="formData"
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    /> -->
    <DetailChangeRecord
      v-show="indexValue == 1"
      v-model="formData"
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
    <DetailFile
      v-if="indexValue == 2"
      v-model="formData"
      :readonly="readonly"
      :btnEditShow="btnEditShow"
      :btnCancelShow="btnCancelShow"
    />
  </div>
  <CancelApply ref="cancelApplyRef" @handleConfirm="handleRefreshPage" />
</template>

<script setup>
  import { onBeforeMount, provide, ref, getCurrentInstance } from 'vue'
  import DetailMain from './components/DetailMain.vue'
  import DetailRegionConfig from './components/DetailRegionConfig.vue'
  import DetailBankAccount from './components/DetailBankAccount.vue'
  import DetailChangeRecord from './components/DetailChangeRecord.vue'
  import DetailFile from './components/DetailFile.vue'
  import { getDefaultOrgCoNo, getCookie } from '@/utils/user.setting'
  import { vendorApplyInfo, getVendorInfo } from '@/api/newProject/erp.vendor'
  import { useRoute } from 'vue-router'
  import { ButtonModel } from './model'
  import { getOrgNameAbbr } from '@/utils/user.setting'
  import { clone } from 'lodash'

  const instance = getCurrentInstance()
  const tileName = ref(getOrgNameAbbr() + '供应商档案申请详情')
  let stepList = ['主表信息', '变更记录', '附件']
  // let stepList = ['主表信息', '区域配置', '银行账号', '变更记录', '附件']
  const active = ref(0)
  const indexValue = ref(0)
  const route = useRoute()
  const docno = ref('')
  const editStatus = ref('view')
  const tabActive = ref(0)
  const btnDeleteShow = ref(false)
  const btnAddShow = ref(false)
  const btnSaveShow = ref(false)
  const btnEditShow = ref(false)
  const btnAuditShow = ref(false)
  const btnCancelAuditShow = ref(false)
  const btnSapShow = ref(false)
  const btnCancelShow = ref(false)
  const btnPdfView = ref(false)
  const readonly = ref(false)
  const detailMainRef = ref()
  // 是否显示变更
  const updateShow = ref(false)
  // 作废是否显示
  const btnIsCancel = ref(false)
  const cancelApplyRef = ref()
  let formData = ref({
    userItems: [],
    bankItems: [],
    fileItems: [],
    versionItems: [],
    filterFileItems: [],
    filterBankItems: [],
    filterItems: [],
    filterUserItems: [],
    items: [],
    docno: null,
    applytype: null,
    vendorNo: null,
    conamee: null,
    conamec: null,
    abbreviation: null,
    countrye: null,
    statee: null,
    citye: null,
    coaddre: null,
    zipcode: null,
    phone: null,
    fax: null,
    email: null,
    grade: null,
    monthsofcontact: null,
    status: null,
    minorderquan: null,
    firactdate: null,
    lastactdate: null,
    accountmg: null,
    qastatus: null,
    lastauditdate: null,
    cotype: null,
    salevolume: null,
    description: null,
    facility: null,
    authority: null,
    competionsituation: null,
    specialremarks: null,
    vendorid: null,
    accno: null,
    taxno: null,
    accountno: null,
    bankname: null,
    creditquota: null,
    legalman: null,
    vendorc1: null,
    vendorc2: null,
    vendorc3: null,
    fenlmc: null,
    spplyno: null,
    vndcst: null,
    sharesign: null,
    iPName: null,
    contrlb: null,
    contact: null,
    title: null,
    shipdesc: null,
    employeeId: null,
    groupID: null,
    deptId: null,
    contactDate: null,
    appraisement: null,
    empid: null,
    mngid: null,
    mngDate: null,
    mngFlag: null,
    salesLicence: null,
    registeredCap: null,
    workingArea: null,
    type1: 'N',
    type2: null,
    type3: null,
    type4: null,
    type5: null,
    type1A: null,
    type2A: null,
    type3A: null,
    type4A: null,
    type5A: null,
    type7A: null,
    type8A: null,
    type9A: null,
    jhwlflag: null,
    xyfhed: null,
    xyfhdays: null,
    zcdz: null,
    type6: null,
    type7: null,
    zjm: null,
    type8: null,
    type9: null,
    rate_bzj: null,
    rate_dlf: null,
    logo: null,
    insurLimit: null,
    accountno2: null,
    bankname2: null,
    addr2: null,
    phone2: null,
    boundno: null,
    actStatus: null,
    type10: null,
    type11: null,
    type12: null,
    type13: null,
    type14: null,
    type15: null,
    type16: null,
    type17: null,
    type18: null,
    type19: null,
    type20: null,
    type10A: null,
    type11A: null,
    type12A: null,
    type13A: null,
    type14A: null,
    passwd: null,
    strAuditFlag: null,
    strInfoPower: null,
    strLoginLanguage: null,
    insurNum: null,
    userno: null,
    mnguserno: null,
    auditStatus: 'D',
    auditorno: null,
    auditdate: null,
    cogroup: null,
    coproperty: null,
    background: null,
    orggroup: null,
    vendorno1: null,
    flag: null,
    pkid: null,
    code_nc: null,
    name_nc: null,
    sequence: null,
    conamee1: null,
    basesource: null,
    conamee2: null,
    snapsno: null,
    banktypeno: null,
    conamec_1: null,
    conamee_1: null,
    taxno_1: null,
    accno_1: null,
    orgname: null,
    empname: null,
    employeename: null,
    auditorname: null,
    orgcono: null,
    sapcode: '',
  })
  let backupFormData = ref({
    userItems: [],
    bankItems: [],
    fileItems: [],
    versionItems: [],
    filterFileItems: [],
    filterBankItems: [],
    filterItems: [],
    filterUserItems: [],
    items: [],
    docno: null,
    applytype: null,
    vendorNo: null,
    conamee: null,
    conamec: null,
    abbreviation: null,
    countrye: null,
    statee: null,
    citye: null,
    coaddre: null,
    zipcode: null,
    phone: null,
    fax: null,
    email: null,
    grade: null,
    monthsofcontact: null,
    status: null,
    minorderquan: null,
    firactdate: null,
    lastactdate: null,
    accountmg: null,
    qastatus: null,
    lastauditdate: null,
    cotype: null,
    salevolume: null,
    description: null,
    facility: null,
    authority: null,
    competionsituation: null,
    specialremarks: null,
    vendorid: null,
    accno: null,
    taxno: null,
    accountno: null,
    bankname: null,
    creditquota: null,
    legalman: null,
    vendorc1: null,
    vendorc2: null,
    vendorc3: null,
    fenlmc: null,
    spplyno: null,
    vndcst: null,
    sharesign: null,
    iPName: null,
    contrlb: null,
    contact: null,
    title: null,
    shipdesc: null,
    employeeId: null,
    groupID: null,
    deptId: null,
    contactDate: null,
    appraisement: null,
    empid: null,
    mngid: null,
    mngDate: null,
    mngFlag: null,
    salesLicence: null,
    registeredCap: null,
    workingArea: null,
    type1: 'N',
    type2: null,
    type3: null,
    type4: null,
    type5: null,
    type1A: null,
    type2A: null,
    type3A: null,
    type4A: null,
    type5A: null,
    type7A: null,
    type8A: null,
    type9A: null,
    jhwlflag: null,
    xyfhed: null,
    xyfhdays: null,
    zcdz: null,
    type6: null,
    type7: null,
    zjm: null,
    type8: null,
    type9: null,
    rate_bzj: null,
    rate_dlf: null,
    logo: null,
    insurLimit: null,
    accountno2: null,
    bankname2: null,
    addr2: null,
    phone2: null,
    boundno: null,
    actStatus: null,
    type10: null,
    type11: null,
    type12: null,
    type13: null,
    type14: null,
    type15: null,
    type16: null,
    type17: null,
    type18: null,
    type19: null,
    type20: null,
    type10A: null,
    type11A: null,
    type12A: null,
    type13A: null,
    type14A: null,
    passwd: null,
    strAuditFlag: null,
    strInfoPower: null,
    strLoginLanguage: null,
    insurNum: null,
    userno: null,
    mnguserno: null,
    auditStatus: 'D',
    auditorno: null,
    auditdate: null,
    cogroup: null,
    coproperty: null,
    background: null,
    orggroup: null,
    vendorno1: null,
    flag: null,
    pkid: null,
    code_nc: null,
    name_nc: null,
    sequence: null,
    conamee1: null,
    basesource: null,
    conamee2: null,
    snapsno: null,
    banktypeno: null,
    conamec_1: null,
    conamee_1: null,
    taxno_1: null,
    accno_1: null,
    orgname: null,
    empname: null,
    employeename: null,
    auditorname: null,
    orgcono: null,
    sapcode: '',
  })
  //撤销审批
  const undoApplyShow = ref(false)
  const changeInput = ref(false)

  // 新增一个供应商档案
  const addOrder = () => {
    for (let key in backupFormData.value) {
      formData.value[key] = clone(backupFormData.value[key])
    }
    tabActive.value = 0
    formData.value.vendorNo = ''
    formData.value.type6 = 'A'
    formData.value.auditstatus = 'D'
    formData.value.strAuditFlag = null
    formData.value.orggroup = '江西汇和'
    formData.value.pkid = null
    formData.value.orgcono = getDefaultOrgCoNo()
    formData.value.auditname = '未申请审批'
    formData.value.type1 = 'N'
    formData.value.empname = getCookie('loginInfo').username
    formData.value.employeename = getCookie('loginInfo').username
    formData.value.userno = getCookie('loginInfo').userNo
    formData.value.employeeId = getCookie('loginInfo').userNo
    formData.value.orgname = getCookie('loginInfo').orgName
    formData.value.countrye = '中国'
    formData.value.vendorc1 = 'China'
    formData.value.bankname = null
    formData.value.snapsno = null
    formData.value.vndcst = null
    // formData.value.vndcst = 'Z1'
    formData.value.grade = null
    formData.value.docno = null
    formData.value.contactDate = null
    formData.value.vendorno1 = null
    formData.value.taxno = ''
    formData.value.abbreviation = ''
    formData.value.conamec = ''
    formData.value.conamee = ''
    formData.value.grade = null
    formData.value.contact = ''
    formData.value.phone = ''
    formData.value.email = ''
    formData.value.applytype = '1'
    formData.value.type2 = 'Y'
    formData.value.type15 = 'N'
    formData.value.type16 = 'N'
    formData.value.type17 = 'N'
    formData.value.type18 = 'N'
    formData.value.type19 = 'N'
    formData.value.type20 = 'N'
    editStatus.value = 'add'
    setBtnStatus()
  }

  onBeforeMount(() => {
    docno.value = route.query.primaryKey
    formData.value.orgcono = getDefaultOrgCoNo()
    formData.value.orggroup = '江西汇和'
    if (route.query.applytype === '2') {
      editStatus.value = 'edit'
      changeInput.value = true
      formData.value.auditname = '变更（基本信息)'
      getVendorInfoDetail()
    } else {
      if (docno.value && docno.value !== '') {
        loadDetail()
      } else {
        addOrder()
      }
    }
  })
  const getVendorInfoDetail = () => {
    // 获取 资料详情的接口
    getVendorInfo(route.query.primaryKey).then((res) => {
      if (res.code == 0) {
        for (const key in formData.value) {
          formData.value[key] = res.data[key]
        }
        if (route.query.applytype === '2') {
          formData.value.applytype = '2'
          formData.value.auditStatus = 'D'
          formData.value.orgcono = getDefaultOrgCoNo()
          for (
            let index = 0;
            index < formData.value.userItems.length;
            index++
          ) {
            formData.value.userItems[index].flag1 = 1
            formData.value.userItems[index].shareflag = 1
          }
          for (
            let index = 0;
            index < formData.value.bankItems.length;
            index++
          ) {
            formData.value.bankItems[index].vendorno = null
          }
          formData.value.fileItems = []
        }
        setBtnStatus()
      }
    })
  }
  // 加载 当前的数据
  const loadDetail = () => {
    if (!docno.value) {
      docno.value = formData.value.docno
    }
    vendorApplyInfo(docno.value)
      .then((res) => {
        for (let key in res.data) {
          if (res.data[key] !== null) {
            formData.value[key] = res.data[key]
          }
        }
        formData.value.bankItems.forEach((item) => {
          item.defaultflag = item.defaultflag + ''
          item.useflag = item.useflag + ''
        })
        // formData.value.grade = 'Z1'
        // formData.value.vndcst = 'Z1'
        setBtnStatus()
      })
      .catch((err) => {
        console.log(err)
        setBtnStatus()
      })
  }
  // 当前详情是否可以修改
  const getOrderCanEdit = () => {
    let docEntrys = formData.value.docno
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
      tileName.value = getOrgNameAbbr() + '供应商档案申请编辑'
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
        // 审批同意
        btnDeleteShow.value = false // 不可删除
        btnEditShow.value = false //  不可编辑
        btnAuditShow.value = false // 不可提交审批
        btnCancelAuditShow.value = true // 可以撤销审批
        updateShow.value = true
        let sapcode = formData.value.sapcode
        btnIsCancel.value = true
        // 增加作废或取消作废
        btnSapShow.value = true // 提交sap
      } else if (auditStatu === 'N') {
        // 审批同意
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

  provide('title', '供应商档案申请详情')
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
    editStatus,
    changeInput,
    formData,
    docno,
    cancelApplyRef,
    detailMainRef,
    handleUpdate,
    setBtnStatus,
    addOrder,
    loadDetail,
    getVendorInfoDetail,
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
