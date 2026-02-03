<template>
  <div>
    <NavBar />
    <StepBar v-model="active" :steps="steps" /> <!-- 步骤条 --> 
    <DetailMain v-if="active === 0" v-model="formData" /> <!-- 主表信息 -->
    <DetailPaymentItemList v-if="active === 1" v-model="formData" /> <!-- 收款项目清单 -->
    <DetailBillDetails v-if="active === 2" v-model="formData" /> <!-- 票据明细 -->
  </div>
</template>

<script setup>
  import DetailMain from './components/DetailMain.vue'
  import DetailPaymentItemList from './components/DetailPaymentItemList.vue'
  import DetailBillDetails from './components/DetailBillDetails.vue'
  import Storage from '@/utils/storage'
  import { provide, ref, reactive, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import { Notify } from 'vant'
  import { getRecRegistInfo } from '@/api/newProject/receiptBillManage'

  let formData = ref({
    items: [],
    filterItems: [],
    noteItems: [],
    fileItems: [],
    filterFileItems: [],
    raNo: '',
    ObjectNo: 'PM03',
    raClass: '',
    issueDate: null,
    contractNo: null,
    orderNo: '',
    orderSId: null,
    protocolNo: null,
    custNo: '',
    coName: '',
    paymentCoNo: '',
    paymentCo: '',
    payMode: '',
    bankName: '',
    acountNo: '',
    currencyCode: 'CNY',
    exchRate: 1.0,
    amntFeeSum: 0,
    amntFeeASum: 0,
    commentF: '',
    acctFlag: null,
    deptId: 0,
    groupId: 0,
    employeeId: 0,
    empId: 0,
    comform: 'N',
    controlA: '',
    controlB: '',
    recDate: null,
    bankName1: null,
    acountNo1: null,
    acctDate: null,
    isInvoiceNo: null,
    orderType: null,
    ordTypNo: null,
    ticketNo: null,
    refNo: null,
    impNoticNo: null,
    acctMan: null,
    pingZz: null,
    pingZh: null,
    acctMon: null,
    control10: null,
    drawbackFlag: null,
    voucherManId: null,
    coType: null,
    issueBank: null,
    draftNo: null,
    drawer: null,
    docDate: null,
    dueDate: null,
    discntDate: null,
    discntDays: null,
    discntRate: null,
    discntFee: null,
    draftRmk: null,
    isCollect: null,
    isTransfer: null,
    isDiscount: null,
    recieveDate: null,
    transferDate: null,
    transferFee: null,
    uReqDoc: null,
    coNo: null,
    serialCode: null,
    vendorNo: null,
    vendorName: null,
    discountDate: null,
    discountFlag: null,
    orgCoNo: '',
    orgNo: '',
    employeeNo: '',
    empNo: '',
    mEmpno: null,
    auditorNo: null,
    acctorNo: null,
    acctorNo1: null,
    docEntry: null,
    currencyCode1: null,
    amount: null,
    amountYe: null,
    flag1: null,
    acctFlag2: null,
    acctorNo2: null,
    acctDate2: null,
    recDate1: null,
    orgName: '',
    employeeName: '',
    empName: '',
    sapType: null,
    sapOrderNo: null,
    sapCreateDate: null,
    sapYear: null,
    bankFlowNo: null,
    coDisplay: "",
  })
  const active = ref(0)
  const steps = reactive(['主表信息', '收款项目清单', '票据明细'])
  let route = useRoute()
  onMounted(() => {
    loadDetail()
  })

  const loadDetail = () => {
    getRecRegistInfo(route.query.primaryKey)
    .then((res) => {
      for (let key in res.data) {
        formData.value[key] = res.data[key]
      }
      let orgCoNoList = Storage.get('orgCoList')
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

  provide('title', '收款领用详情')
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
