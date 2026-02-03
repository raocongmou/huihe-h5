<template>
  <div>
    <NavBar />
    <StepBar v-model="active" :steps="steps" />
    <DetailMain v-if="active === 0" v-model="formData" />
    <DetailPrepay v-else-if="active === 1" v-model="formData" />
    <DetailPayable v-else-if="active === 2" v-model="formData" />
    <DetailFile v-else-if="active === 3" v-model="formData" />
    <ReportTemplate ref="reportTemplateRef" />
  </div>
</template>
<script setup>
  import DetailMain from './components/DetailMain.vue'
  import DetailPrepay from './components/DetailPrepay.vue'
  import DetailPayable from './components/DetailPayable.vue'
  import DetailFile from './components/DetailFile.vue'
  import { useRoute } from 'vue-router'
  import { provide, ref, reactive, onMounted } from 'vue'
  import { Notify } from 'vant'
  import { getPaySettlesDetail } from '@/api/fundMng/accPaySettleState'

  let formData = ref({
    accountId: null,
    amount: null,
    auditStatus: '',
    currency: '',
    empName: '',
    empNo: '',
    employeeName: '',
    employeeNo: '',
    payableHxList: [], // 应付
    filterPayableHxList: [], // 应付
    prepayHxList: [], // 预付
    filterPrepayHxList: [], // 预付
    orgCoName: '',
    orgCoNo: '',
    orgName: '',
    orgNo: '',
    payFlag: null,
    payNo: '',
    payable_hx: null,
    pkId: null,
    prepay_hx: null,
    remark: '',
    sapVendorNo: '',
    settleDate: '',
    settleId: null,
    settleNo: '',
    vendorName: '',
    vendorNo: '',
    vkorg: '',
    vtext: '',
    payMode: '', // 付款方式
    payType: '', // 付款类型
    orgName1: '', // 销售组织名称
    bankName: '', // 银行名称
    accountNo: '', // 银行账号
    exchRate: null, // 汇率
    duePayDate: null, // 应付日期
  })
  const active = ref(0)
  const steps = reactive(['主表信息', '预付明细', '应付明细', '附件'])
  const route = useRoute()
  const reportTemplateRef = ref(null)
  onMounted(() => {
    loadDetail()
  })

  const loadDetail = () => {
    getPaySettlesDetail(route.query.primaryKey)
      .then((res) => {
        console.log('res', res);
        
        for (let key in res.data) {
          formData.value[key] = res.data[key]
        }
      })
      .catch((res) => {
        Notify({ type: 'danger', message: res })
      })
  }

  provide('title', '应付预付台账详情')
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
