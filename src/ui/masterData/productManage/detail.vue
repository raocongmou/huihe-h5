<template>
  <NavBar />
  <StepBar v-model="active" :steps="steps" />
  <DetailMain v-if="active === 0" v-model="formData" />
  <DetailSale v-if="active === 1" v-model="formData" />
  <DetailPackage v-if="active === 2" v-model="formData" />
  <DetailSalesOrganiz v-if="active === 3" v-model="formData" />
</template>

<script setup>
  import DetailMain from './components/DetailMain.vue'
  import DetailSale from './components/DetailSale.vue'
  import DetailPackage from './components/DetailPackage.vue'
  import DetailSalesOrganiz from './components/DetailSalesOrganiz.vue'
  import { onMounted, provide, ref } from 'vue'
  import { Notify } from 'vant'
  import { getProductInfo } from '@/api/newProject/erp.pdt'
  import { useRoute } from 'vue-router'

  const route = useRoute()
  const active = ref(0)
  const steps = ref(['主表信息', '销售信息', '包装信息', '销售组织'])
  const formData = ref({
    items: [],
    taxRateItems: [],
    pdtId: '', //主键
    pdtNo1: '', //编码
    pdtNameC: null,
    acctPdt: null,
    amountflag: null,
    amountPs: null,
    amountps1: null,
    amountps2: null,
    amountps3: null,
    barCode: null,
    cmpsFlag: null,
    cmpsPrnt: null,
    colorC: null,
    control1: null,
    control2: null,
    control3: 0,
    dateStart: null,
    deptId: null,
    descriptionC: null,
    descriptionE: null,
    empId: null,
    employeeId: null,
    fl1: null,
    fl2: null,
    fl3: null,
    fl4: null,
    fl5: null,
    grossWeight: 0,
    groupId: null,
    height: null,
    hl: null,
    impExp: null,
    importantPdt: null,
    labelTypeC: null,
    labelTypeE: null,
    length: null,
    lengthRate: 1,
    licensNo: null,
    licensclass: null,
    maTkl: null,
    measureUOM: null,
    mngDate: null,
    mngFlag: null,
    mngId: null,
    mngUserNo: null,
    mtBez: null,
    mvGr1: null,
    mvGr2: null,
    mvGr3: null,
    netWeight: null,
    oid: null,
    packColor: '',
    packDescriptionC: null,
    packDescriptionE: null,
    packTypeC: null,
    packTypeE: null,
    packUnit: null,
    pdtcodeC: null,
    pdtcodeE: null,
    pdtCtlG: null,
    pdtNameE: null,
    prodClassC: null,
    prodGroupC: null,
    prodLineC: null,
    prodTypeC: null,
    prodstyleC: null,
    quaAssC: null,
    quaAssE: null,
    qualityDesC: null,
    qualityDesE: null,
    remark: null,
    salunit: null,
    sapunit: null,
    sapunitrate: null,
    sbys: null,
    shareFlag: null,
    specificationC: null,
    specificationE: null,
    taxCode: null,
    taxName: null,
    taxType: null,
    unitCostM: null,
    unitPriceM: null,
    unitSTDCost: null,
    unitSTDPrice: null,
    uOM: null,
    uOM1: null,
    useFlag: null,
    usedFlag: null,
    userno: null,
    validDate: null,
    vkorg: null,
    volume: null,
    volumeRate: null,
    volumeUOM: null,
    wareLocationM: null,
    weightRate: null,
    weightUOM: null,
    width: null,
    zSPm: null,
    atr: null,
    dtra: null,
    trc: null,
    dtrc: null,
    trcst: null,
    othertaxrate: null,
  })

  // 重新加载所有的数据
  const loadDetail = () => {
    getProductInfo(formData.value.pdtId ? formData.value.pdtId : route.query.primaryKey)
    .then((res) => {
      for(const key in res.data) {
        formData.value[key] = res.data[key]
      }
    })
    .catch((res) => {
      Notify({ type: 'danger', message: res })
    })
  }

  onMounted(() => {
    document.title = route.matched[0].meta.name
    loadDetail()
  })

  provide('title', '商品资料管理详情')
</script>