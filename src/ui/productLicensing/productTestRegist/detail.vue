<template>
  <div>
    <NavBar />
    <StepBar v-model="active" :steps="steps" class="document" />
    <DetailMain v-if="active === 0" v-model="formData" />
    <DetailGoods v-if="active === 1" v-model="formData" />
    <DetailOecdGlp v-if="active === 2" v-model="formData" />
    <DetailOther v-if="active === 3" v-model="formData" />
    <DetailFile v-if="active === 4" v-model="formData" />
    <ModificationRecord v-if="active === 5" v-model="formData" />
  </div>
</template>

<script setup>
  import DetailMain from './components/DetailMain.vue'
  import ModificationRecord from './components/ModificationRecord.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailOecdGlp from './components/DetailOecdGlp.vue'
  import DetailOther from './components/DetailOther.vue'
  import DetailFile from './components/DetailFile.vue'
  import { onMounted, provide, ref } from 'vue'
  import { Notify } from 'vant'
  import { getPdtResearchInfo } from '@/api/productLicensing/productTestRegist'
  import { useRoute } from 'vue-router'

  const route = useRoute()
  const active = ref(0)
  const steps = ref([
    '主表信息',
    '试验项目',
    '试验项目-OECD-GLP报告',
    '试验项目-其他费用项目',
    '附件',
    '修改记录',
  ])
  const formData = ref({
    filterFileItems: [],
    filterItems: [],
    items: [],
    oecdReportItems: [],
    otherExpensesItems: [],
    //objectItems: [],
    docUpdateInfoItems: [],
    docVisitItems: [],
    fileItems: [],
    poproductId: null,
    poNo: null,
    refNo: null,
    pdtId: null,
    poDate: null,
    createTime: null,
    postatus: 'U',
    remark: null,
    countryName: null,
    titleName: null,
    orgcoName: null,
    control1: null,
    pdtno1: null,
    prodNo: null,
    vprodNo: null,
    prodName: null,
    proddescript: null,
    packType: null,
    packdescript: null,
    specification: null,
    shipmark: null,
    lotNo: null,
    serialNo: null,
    uom: null,
    unitstdcost: null,
    unitstdcosts: null,
    amountps: null,
    uom1: null,
    quantity: null,
    subsumvalue: null,
    subsumvalues: null,
    volume: null,
    volumeuom: null,
    grossweight: null,
    netweight: null,
    weightuom: null,
    subsumvolume: null,
    uintprice: null,
    uintpricea: null,
    subprice: null,
    subpricea: null,
    expvolume1: null,
    sizespec: null,
    labeling: null,
    usercommit: null,
    feetotal: null,
    fee1: null,
    fee2: null,
    fee3: null,
    expweight: null,
    weightrate: null,
    volumerate: null,
    dtra: null,
    dtrc: null,
    atr: null,
    trc: null,
    trcst: null,
    licensfee: null,
    licensqtty: null,
    discountrate: null,
    oreintprice: null,
    piece: null,
    overage: null,
    shortage: null,
    pmanufactory: null,
    shipmentDate: null,
    refno1: null,
    refno2: null,
    refno3: null,
    remark1: null,
    docEntry: null,
    contractNo: null,
    pdtCodec: null,
    custNo: null,
    custName: null,
    empNo: null,
    employeeNo: null,
    orgNo: null,
    orgCoNo: null,
    issueDate: null,
    inputDate: null,
    docDate1: null,
    docDate2: null,
    docDate3: null,
    docDate4: null,
    docDate5: null,
    docDate6: null,
    docDate7: null,
    orgName: null,
    employeeName: null,
    empName: null,
    titleNamebel: '',
  })
  // 重新加载所有的数据
  const loadDetail = () => {
    getPdtResearchInfo(route.query.primaryKey)
      .then((res) => {
        // for (const key in res.data) {
        //   formData.value[key] = res.data[key]
        // }
        let dataForm = res.data

        dataForm['oecdReportItems'] = []
        dataForm['otherExpensesItems'] = []

        if (dataForm['items'] && dataForm['items'].length) {
          for (var i = 0; i < dataForm['items'].length; i++) {
            if (dataForm['items'][i].type === 'OECD-GLP报告') {
              dataForm['oecdReportItems'].unshift(dataForm['items'][i])
            }
            if (dataForm['items'][i].type === '其他') {
              dataForm['otherExpensesItems'].unshift(dataForm['items'][i])
            }
          }

          dataForm['items'] = dataForm['items'].filter((item) => {
            return !(item.type === 'OECD-GLP报告' || item.type === '其他')
          })
        }

        for (const key in dataForm) {
          formData.value[key] = dataForm[key]
        }
      })
      .catch((res) => {
        Notify({ type: 'danger', message: res })
      })
  }

  onMounted(() => {
    loadDetail()
  })

  provide('title', '产品试验登记详情')
</script>

<style lang="less">
  .document {
    &.van-steps--horizontal {
      width: calc(100% - 0.26667rem - 0.26667rem);
      overflow-x: auto;
      padding: 10px 0.26667rem 0 0.26667rem !important;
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
