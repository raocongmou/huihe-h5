<template>
  <div>
    <NavBar />
    <StepBar v-model="active" :steps="steps" />
    <DetailMain v-if="active === 0" v-model="formData" />
    <DetailGoods v-if="active === 1" v-model="formData" />
    <DetailFile v-if="active === 2" v-model="formData" />
    <ModificationRecord v-if="active === 3" v-model="formData" />
  </div>
</template>

<script setup>
  import DetailMain from './components/DetailMain.vue'
  import ModificationRecord from './components/ModificationRecord.vue'
  import DetailGoods from './components/DetailGoods.vue'
  import DetailFile from './components/DetailFile.vue'
  import { onMounted, provide, ref } from 'vue'
  import { Notify } from 'vant'
  import { getpdtCertification } from '@/api/productLicensing/productLoginForCertific'
  import { useRoute } from 'vue-router'

  const route = useRoute()
  const active = ref(0)
  const steps = ref(['主表信息', '明细表', '附件', '修改记录'])
  const formData = ref({
    filterFileItems: [],
    filterItems: [],
    items: [],
    docUpdateInfoItems: [],
    docVisitItems: [],
    contactItems: [],
    fileItems: [],
    docentry: null,
    poNo: null,
    poDate: null,
    currencyCode: 'CNY',
    exchrate: 1,
    payDate: null,
    countryName: '中国',
    countryCode: null,
    msd: null,
    totalpovalue: null,
    totalpovalues: null,
    podocNo: null,
    lglterm: '',
    postatus: 'U',
    vproposalrefNo: null,
    refNo: null,
    control1: '0',
    control2: null,
    remark: null,
    titleName: null,
    refnotitle1: '一般项目',
    refnotitle2: null,
    refnotitle3: null,
    orgCoNo: null,
    orgNo: null,
    morgNo: null,
    employeeNo: null,
    empNo: null,
    mempNo: null,
    auditorNo: null,
    acctorNo: null,
    docversion: 1.0,
    currentversion: 0,
    versionDate: null,
    lastauditstatus: null,
    orgName: null,
    empName: null,
  })
  // 重新加载所有的数据
  const loadDetail = () => {
    getpdtCertification(route.query.primaryKey)
      .then((res) => {
        for (const key in res.data) {
          formData.value[key] = res.data[key]
        }
      })
      .catch((res) => {
        Notify({ type: 'danger', message: res })
      })
  }

  onMounted(() => {
    loadDetail()
  })

  provide('title', '产品立项登记详情')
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
