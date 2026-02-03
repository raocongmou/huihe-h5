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
    />
    <!-- <DetailRegionConfig 
      v-if="indexValue == 1" 
      v-model="formData" 
    />
    <DetailBankAccount 
      v-if="indexValue == 2"
      v-model="formData"
    /> -->
    <DetailChangeRecord 
      v-show="indexValue == 1"
      v-model="formData"
    />
    <DetailFile 
      v-if="indexValue == 2"
      v-model="formData" 
    />
  </div>
</template>

<script setup>
  import { onBeforeMount, provide, ref, getCurrentInstance } from 'vue'
  import DetailMain from './components/DetailMain.vue'
  import DetailRegionConfig from './components/DetailRegionConfig.vue'
  import DetailBankAccount from './components/DetailBankAccount.vue'
  import DetailChangeRecord from './components/DetailChangeRecord.vue'
  import DetailFile from './components/DetailFile.vue'
  import { getVendorInfo } from '@/api/newProject/erp.vendor'
  import Storage from '@/utils/storage'
  import { useRoute } from 'vue-router'
  import { ButtonModel } from './model'

  const instance = getCurrentInstance()
  let stepList = ['主表信息', '变更记录', '附件']
  // let stepList = ['主表信息', '区域配置', '银行账号', '变更记录', '附件']
  const active = ref(0)
  const indexValue = ref(0)
  const route = useRoute()
  const btnIsCancelShow = ref(true)
  const btnUpdateShow = ref(true)
  let formData = ref({
    userItems: [],
    bankItems: [],
    fileItems: [],
    versionItems: [],
    filterFileItems: [],
    filterBankItems: [],
    filterItems: [],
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

  onBeforeMount(() => {
    loadDetail()
  })

  const loadDetail = () => {
    getVendorInfo(route.query.primaryKey)
    .then((res) => {
      for(let key in res.data) {
        if(res.data[key] !== null) {
          formData.value[key] = res.data[key]
        }
      }
      formData.value.bankItems.forEach((item) => {
        item.defaultflag = item.defaultflag + ''
        item.useflag = item.useflag + ''
      })
      if (formData.value.fileItems.length > 0) {
        formData.value.fileItems.forEach((item, index, arr) => {
          let i = columns.value.findIndex((x) => x.value == item.flag4)
          if (i !== -1) {
            arr[index].label = columns.value[i].text
          }
        })
      }
      formData.value.auditname = Storage.get('enumList').auditStatus.filter(item => item.value === formData.value.auditStatus)[0].label
      formData.value.vndcst = 'Z1'
    })
    .catch((err) => {
      console.log(err)
    })
  }
  const clickStep = (e) => {
    if (indexValue.value == e) return
      indexValue.value = e
      active.value = e
  }
  
  provide('title', '供应商档案查询详情')

  defineExpose({
    btnIsCancelShow,
    btnUpdateShow,
    formData,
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
    .van-tabs__line {
      background-color: #2394f2;
    }
  }
</style>
