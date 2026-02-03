<template>
  <div>
    <NavBar v-on="{ setChangeNewOrgCo: setChangeNewOrgCo }" />
    <div class="tools-bar">
      <van-button
        size="small"
        type="primary"
        color="#1fa2e8"
        @click="handleContractPreview"
        >单证预览</van-button
      >
    </div>
    <StepBar v-model="active" :steps="steps" class="document" /> <!-- 步骤条 -->
    <DetailMain v-if="active === 0" v-model="formData" /> <!-- 主表信息 -->
    <DetailGoods v-else-if="active === 1" v-model="formData" /> <!-- 商品信息 -->
    <DetailContact v-else-if="active === 2" v-model="formData" /> <!-- 联系信息 -->
    <DetailBaseInfo v-else-if="active === 3" v-model="formData" /> <!-- 基本信息 -->
    <DetailCustomDeclaraInfo v-else-if="active === 4" v-model="formData" /> <!-- 报关资料 -->
    <DetailPrintDocuments v-else-if="active === 5" v-model="formData" /> <!-- 单据打印 -->
    <DetailFile v-else-if="active === 6" v-model="formData" /> <!-- 附件 -->
  </div>
</template>

<script setup>
  import DetailMain from './components/DetailMain.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailContact from './components/DetailContact.vue'
  import DetailBaseInfo from './components/DetailBaseInfo.vue'
  import DetailCustomDeclaraInfo from './components/DetailCustomDeclaraInfo.vue'
  import DetailPrintDocuments from './components/DetailPrintDocuments.vue'
  import DetailFile from './components/DetailFile.vue'
  import { onMounted, provide, ref } from 'vue'
  import { Notify } from 'vant'
  import { getInfo } from '@/api/newProject/erp.document'
  import { useRoute, useRouter } from 'vue-router'
  import { annexText } from '@/api/newProject/erp.isinland'

  const route = useRoute()
  const router = useRouter()
  const active = ref(0)
  const steps = ref([
    '主表信息', '商品信息', '联系信息', '基本信息',
    '报关资料', '单据打印', '附件',
  ])
  const heightIndex = ref('20px')
  const formData = ref({
    filterFileItems: [],
    filterItems: [],
    filterAttchItems: [],
    items: [],
    invoice1Items: [],
    attachItems: [],
    contactItems: [],
    fileItems: [],
    invoiceNo: null,
    objectNo: null,
    invoiceDate: null,
    orderId: null,
    contractNo: null,
    orderNo: null,
    ordertypNo: '1',
    orderType: '自营出口',
    prmyscny: null,
    customerNo: null,
    customerId: null,
    creditNo: null,
    bank: '',
    negobank: null,
    expDate: null,
    issueDate: null,
    countryCode: null,
    countryNamec: null,
    countryNamee: null,
    coNameE: null,
    referenceNo: null,
    currencyCode: 'USD',
    exchrate: 1,
    dlvterm: null,
    payterm: null,
    expectdays: null,
    latshipDate: null,
    dlvport: null,
    portshiping: null,
    portshipCode: null,
    portdesignation: null,
    exptport: null,
    exptportCode: null,
    deliverplace: null,
    pdtresource: null,
    resourceCode: null,
    transshipport: null,
    ship_via: null,
    shipviaCode: null,
    trnsmthd: null,
    transhipment: null,
    partialshipment: null,
    shipmark: '',
    containcomm: null,
    commision1: null,
    commamount1: null,
    cmmsnsign1: null,
    commision2: null,
    commamount2: null,
    cmmsnsign2: null,
    cmmsman1: null,
    cmmsman2: null,
    discountrate: null,
    discount1: null,
    totalprice: null,
    totalpricea: null,
    totalamountw: null,
    status: 'U',
    managNo: null,
    managDate: null,
    auditStatu: null,
    employeeId: null,
    groupId: null,
    deptId: null,
    contrla: null,
    contrlb: null,
    empId: null,
    jhDate1: null,
    jhDate2: null,
    usercommit: '',
    otherfee: null,
    titleName: null,
    refnotitle: null,
    settleFlag: null,
    contrlc: null,
    refnotitle2: null,
    refnotitle3: null,
    conform: null,
    conformDate: null,
    controld: null,
    disccomm: null,
    expnoticsId: null,
    invoiceno1: null,
    expnoticNo: null,
    recamount: null,
    commodity: '',
    pingzz: null,
    pingzh: null,
    acctmon: null,
    control10: null,
    protocolNo: null,
    protocolDate: null,
    yhf: null,
    zzr: null,
    sjshDate: null,
    dz_Type: '',
    customNo: null,
    handbookNo: null,
    postNo: null,
    postref: null,
    bksignDate: null,
    bkcontactman: null,
    bkpostNo: null,
    bkpostref: null,
    whpayDate: null,
    rmk1: '',
    rmk2: null,
    customctrcNo: null,
    acceptDate: null,
    draftDate: null,
    noticebank: '',
    negobankabb: null,
    bankcollec: null,
    docDate: null,
    docdueDate: null,
    toDate: null,
    pmntDate: null,
    negorate: null,
    negointrst: null,
    negoamnt: null,
    acctDate: null,
    vendorNo: null,
    vendorName: null,
    amount1: null,
    amount2: null,
    amount3: null,
    exchrate1: null,
    lcamount: null,
    jdFlag: null,
    acceptFlag: null,
    discountDate: null,
    discountFlag: null,
    recapplyNo: null,
    recapplyDate: null,
    orgCoNo: null,
    orgNo: null,
    employeeNo: null,
    empNo: null,
    auditorNo: null,
    docentry: null,
    acctorNo: null,
    objectno1: null,
    objid1: null,
    objno1: null,
    flag1: null,
    flag2: null,
    flag3: null,
    specialinvoceNo: null,
    invoiceType: 3,
    negotiationFlag: null,
    agentType: null,
    consignorId: null,
    consignorNo: null,
    consignorName: null,
    js_Type: null,
    hsNo: null,
    packlist_format: null,
    qsconform: null,
    qsDate: null,
    bank_bfd: null,
    bank_cdrq: null,
    jdtotalprice: null,
    jdren: null,
    jdbank: null,
    workday: null,
    creditday: null,
    gdDate: null,
    gdempId: null,
    shDate: null,
    shDate_last: null,
    baseType: null,
    basenum: null,
    shipment: null,
    controla: null,
    basesource: 'web',
    controlb: null,
    matchFlag: null,
    exchangerate: null,
    lastauditstatus: null,
    orgName: null,
    employeeName: null,
    empName: null,
    sapType: null,
    saporderNo: null,
    sapcreateDate: null,
    sapinvType: null,
    sapinvNo: null,
    sapinvcreateDate: null,
    attachText: '',
  })
  // 当前页面切换了平台公司
  const setChangeNewOrgCo = () => {
    router.go(-1) //返回上一层
  }
  // 重新加载所有的数据
  const loadDetail = () => {
    getInfo(route.query.primaryKey)
      .then((res) => {
        for(const key in res.data) {
          formData.value[key] = res.data[key]
        }
      })
      .catch((res) => {
        Notify({ type: 'danger', message: res })
      })
  }
  // 合同预览
  const handleContractPreview = () => {
    annexText('SD01').then(({ data }) => {
      let templateFile = data.data[0].templateFile
      let objId = formData.value.docEntry
      let objNo = formData.value.invoiceNo
      
      router.push({
        path: '/pdforder',
        query: {
          title: '单证预览',
          objNo,
          objId,
          text: templateFile,
          objectNo: 'SD01',
        },
      })
    })
  }

  onMounted(() => {
    loadDetail()
  })

  provide('title', '转口单证详情')
</script>

<style lang="less">
  .document {
    &.van-steps--horizontal {
      width: calc(100% - 0.26667rem - 0.26667rem);
      overflow-x: auto;
      padding: 10px 0.26667rem 0px 0.26667rem !important;
      height: 50px;
      .van-steps__items {
        width: 230%;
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
    height: 280px;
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
    background-color: #fff;
    height: calc(100vh - 137.93px + 47.95px);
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
    height: calc(100vh - 192.93px - v-bind(heightIndex));
  }
  .wrappers-goods-detail {
    height: calc(100vh - 192.93px - v-bind(heightIndex));
  }
  .wrappers-status-detail {
    height: calc(100vh - 137.93px);
    background-color: #ffffff;
  }
  .wrappers-file-detail {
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

  .detail_item {
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }
  .doc-preview {
    width: 80%;
    margin: 20px auto;
    .van-button {
      width: 100%;
      border-radius: 20px;
    }
  }
</style>
