<template>
  <div>
    <NavBar />
    <!-- <div class="tools-bar">
      <van-button size="small" color="#1fa2e8" @click="handleContractPreview">
        合同预览
      </van-button>
    </div> -->
    <StepBar v-model="active" :steps="steps" /> <!-- 步骤条 --> 
    <DetailMain v-if="active === 0" v-model="formData" /> <!-- 主表信息 -->
    <DetailPaymentItemsList v-else-if="active === 1" v-model="formData" /> 
    <DetailActualPaymentProject v-else-if="active === 2" v-model="formData" /> 
    <!-- <DetailFile v-else-if="active === 3" v-model="formData" /> -->
    <!-- <DetailVersion v-else-if="active === 4" v-model="formData" />   -->
    <ReportTemplate ref="reportTemplateRef" />
  </div>
</template>

<script setup>
  import DetailMain from './components/DetailMain.vue'
  import DetailPaymentItemsList from './components/DetailPaymentItemsList.vue'
  import DetailActualPaymentProject from './components/DetailActualPaymentProject.vue'
  // import DetailVersion from './components/DetailVersion.vue'
  // import DetailFile from './components/DetailFile.vue'
  import { useRoute, useRouter } from 'vue-router'
  import { provide, ref, reactive, onMounted } from 'vue'
  import { Notify } from 'vant'
  import { getPaymentDetail } from '@/api/newProject/erp.payment'
  import { annexText } from '@/api/newProject/erp.isinland'

  let formData = ref({
    items: [],
    sapItems: [],
    fileItems:[],
    filterItems: [],
    filterFileItems: [],
    payNo: '',
    billDate: '',
    duePayDate: '',
    objectNo: '',
    orderId: null,
    contractNo: null,
    orderNo: '',
    orderTypeNo: '',
    orderType: '',
    payType: '',
    payMode: '',
    bankName: '',
    accountNo: '',
    taxNo: '',
    rcvCoName: '',
    currencyCode: '',
    exchRate: null,
    dueAmount: null,
    dueAmountS: null,
    amount: null,
    amountS: null,
    remark: '',
    personId: null,
    managerId: null,
    auditDate: null,
    auditStatus: '',
    accountant: null,
    accPayDate: null,
    employeeId: null,
    groupId: null,
    deptId: null,
    CoType: '',
    companyNo: '',
    invoiceNo: '',
    changeRate: null,
    reltvContrNo: '',
    bankListNo: '',
    banklistPw: '',
    accMen: null,
    accMen1: null,
    accAudDate: null,
    accStaut: '',
    accComm: '',
    state: '',
    city: '',
    pingZz: null,
    pingZh: null,
    acctMon: null,
    control10: null,
    accountantDate: null,
    drawbackFlag: null,
    voucherManId: null,
    drawbackNo: '',
    drawer: null,
    dataSource: null,
    baseType: null,
    baseEntry: null,
    bankName2: null,
    accountNo2: null,
    draftNo: null,
    docDate: null,
    dueDate: null,
    period: null,
    draftRmk: null,
    draftFlag: null,
    dpAmount: null,
    dpFlag: null,
    fee: null,
    acFee: null,
    objId: null,
    acFeeRate: null,
    status: null,
    serialCode: '',
    coNo: '',
    coName: '',
    printFlag: '',
    bankCode: '',
    orgCoNo: '',
    orgNo: '',
    employeeNo: '',
    empNo: '',
    auditorNo: null,
    acctorNo: null,
    acctorNo1: null,
    acctorNo2: null,
    docEntry: null,
    currencyCode1: null,
    exchRate1: null,
    flag1: null,
    flag2: null,
    flag3: null,
    flag4: null,
    flag5: null,
    consignorId: null,
    consignorNo: '',
    consignorName: '',
    rcvCoAddr: '',
    bankNameSwift: '',
    bankNameAddr: '',
    protocolNo: '',
    otherRate: null,
    settlementNo: '',
    baseDource: '',
    ncFlag: null,
    ncStatus: null,
    lastAuditStatus: null,
    orgName: '',
    employeeName: '',
    empName: '',
    sapType: '',
    sapOrderNo: '',
    sapCreateDate: '',
    huilyOrderNo: '',
    oaRequestId: '',
    poStatus: '',
    coType: '',
  })
  const active = ref(0)
  const steps = reactive(['主表信息', '付款项目清单', '实付项目'])
  // const steps = reactive(['主表信息', '付款项目清单', '实付项目', '附件'])
  const route = useRoute()
  const router = useRouter()
  const reportTemplateRef = ref(null)
  onMounted(() => {
    loadDetail()
  })

  const loadDetail = () => {
    getPaymentDetail(route.query.primaryKey)
      .then((res) => {
        for (let key in res.data) {
          formData.value[key] = res.data[key]
        }
      })
      .catch((res) => {
        Notify({ type: 'danger', message: res })
      })
  }

  const handleContractPreview = () => {
    let objNo = formData.value.orderNo
    let objId = formData.value.orderSId
    annexText('PM09').then((res) => {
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
              objectNo: 'PM09',
              text: templateFile,
            },
          })
        } else {
          reportTemplateRef.value.show(data, {
            objNo,
            objId,
            objectNo: 'PM09',
          })
        }
      } else {
        Notify({ type: 'danger', message: res.data.msg })
      }
    })
  }

  provide('title', '付款单-费用详情')
</script>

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
