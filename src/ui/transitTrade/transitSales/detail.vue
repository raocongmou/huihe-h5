<template>
  <div>
    <NavBar />
    <div class="tools-bar">
      <van-button size="small" color="#1fa2e8" @click="handleContractPreview">
        合同预览 
      </van-button> 
    </div>
    <StepBar v-model="active" :steps="steps" class="transit" /> <!-- 步骤条 --> 
    <DetailMain v-if="active === 0" v-model="formData" /> <!-- 主表信息 -->
    <DetailGoods v-else-if="active === 1" v-model="formData" /> <!-- 商品信息 -->
    <DetailContact v-else-if="active === 2" v-model="formData" /> <!-- 联系人信息 -->
    <DetailBaseInfo v-else-if="active === 3" v-model="formData" /> <!-- 基本信息 -->
    <DetailFile v-else-if="active === 4" v-model="formData" /> <!-- 文件信息 -->
    <DetailVersion v-else-if="active === 5" v-model="formData" /> <!-- 版本 -->
    <ReportTemplate ref="reportTemplateRef" />
  </div>
</template>

<script setup>
  import DetailMain from './components/DetailMain.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailContact from './components/DetailContact.vue'
  import DetailBaseInfo from './components/DetailBaseInfo.vue'
  import DetailFile from './components/DetailFile.vue'
  import DetailVersion from './components/DetailVersion.vue'
  import Storage from '@/utils/storage'
  import { useRouter, useRoute } from 'vue-router'
  import { provide, ref, reactive, onMounted } from 'vue'
  import { Notify } from 'vant'
  import { getOrderInfo } from '@/api/newProject/erp.orders'
  import { annexText } from '@/api/newProject/erp.isinland'

  let formData = ref({
    items: [],
    objectItems: [],
    changeList: [],
    contactItems: [],
    fileItems: [],
    MSD: '',
    preRecAmount: null,
    RcvComfirmdatetime: '',
    acctorNo: '',
    auditStatu: '',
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
    contrlb: '',
    currencyCode: '',
    currencyCode1: '',
    currentVersion: null,
    delivery: '',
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
    isDate: '',
    isNo: '',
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
    orderTypeNo: '',
    orgCoNo: '', // 平台公司 编号
    orgCoName: '', // 平台公司 名称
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
    poPeriod: '',
    poPreAmount: null,
    prePecAmount: null,
    preProportion: null,
    preSum: null,
    prepaydatetime: '',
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
    refNoTitle2: '',
    refNoTitle3: '',
    remark: '',
    saleType: '',
    sapCreateDate: '',
    sapOrderNo: '',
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
    totalIsValue: 0,
    totalIsValueS: 0,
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
  const active = ref(0)
  const steps = reactive(['主表信息', '商品信息', '联系信息', '基本信息', '附件', '版本'])
  let route = useRoute()
  let router = useRouter()
  let docentry1 = ref('')
  const reportTemplateRef = ref(null)
  onMounted(() => {
    docentry1.value = route.query.primaryKey
    loadDetail()
  })

  const loadDetail = () => {
    getOrderInfo(docentry1.value)
      .then((res) => {
        for (let key in res.data) {
          formData.value[key] = res.data[key]
        }
        let orgCoNoList = Storage.get('orgCoList')
        console.log(orgCoNoList);
        orgCoNoList.forEach((item) => {
          if(item.orgNo === formData.value.orgCoNo) {
            formData.value.orgCoName = item.orgName
          }
        })
      })
      .catch((res) => {
        Notify({ type: 'danger', message: res })
      })
  }

  const handleContractPreview = () => {
    let objNo = formData.value.orderNo
    let objId = formData.value.orderSId
    annexText('SM07').then((res) => {
      if(res.data.code === 0) {
        let { data } = res.data
        if(data.length === 0) {
          Notify({ type: 'danger', message: '当前没有可预览的模板' })
          return
        } else if(data.length === 1) {
          let templateFile = data[0].templateFile
          router.push({
            path: '/pdforder',
            query: {
              objNo,
              objId,
              objectNo: 'SM07',
              text: templateFile,
            },
          })
        } else {
          reportTemplateRef.value.show(data, {
            objNo,
            objId,
            objectNo: 'SM07',
          })
        }
      } else {
        Notify({ type: 'danger', message: res.data.msg })
      }
    })
  }

  provide('title', '转口销售合同详情')
</script>

<style lang="less">
  .transit {
    &.van-steps--horizontal {
      width: calc(100% - 0.26667rem - 0.26667rem);
      overflow-x: auto;
      padding: 10px 0.26667rem 0px 0.26667rem !important;
      height: 50px;
      .van-steps__items {
        width: 110%;
        margin-right: 0.26667rem;
        flex-wrap: nowrap;
      }
    }
  }
</style>

<style scoped lang="less">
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
    textarea.van-field__control {
      border: 1px solid rgb(134, 154, 232);
      padding-left: 9px;
    }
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
    // display: flex;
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
    background-color: #eeeeee;
    height: calc(100vh - 57.93px);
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
  .wrappers-main {
    height: calc(100vh - 135.43px);
  }
  .wrappers-contact {
    height: calc(100vh - 194.43px);
  }
  .wrappers-status-detail {
    height: calc(100vh - 137.93px);
    background-color: #ffffff;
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
  .rmb_tip {
    height: 100%;

    color: #afafaf;
    font-size: 13px;
    text-align: center;
    padding-top: 12px;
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
    padding: 8px 8px 0 8px;
    background-color: #ffffff;
    justify-content: space-between;
    button {
      width: 100%;
    }
  }
  .oa-status-item {
    background-color: #1fa2e8;
  }
</style>
