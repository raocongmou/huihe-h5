<template>
  <div>
    <NavBar />
    <DetailMain v-model="formData" />
  </div>
</template>

<script setup>
  import DetailMain from './components/DetailMain.vue'
  import { ref, onMounted, provide } from 'vue'
  import { useRoute } from 'vue-router'
  import { getCreditLetterDetail } from '@/api/newProject/erp.creditLetter'
  import { Notify } from 'vant'
  import Storage from '@/utils/storage'

  const formData = ref({
    creditNo: '',
    noticeNo: null,
    custNo: null,
    coNamee: null,
    issueDate: null,
    expDate: null,
    expadd: null,
    issuingbank: null,
    negobank: null,
    lastshipDate: null,
    recieveDate: null,
    getDate: null,
    remark: null,
    employeeId: null,
    groupId: null,
    deptId: null,
    empId: null,
    statusFlag: '',
    sendDate: null,
    currencyCode: 'USD',
    lcamount: null,
    auditstaus: 'U',
    auditor: null,
    auditDate: null,
    ordersId: null,
    contrala: null,
    refNo: null,
    portdes: null,
    pdtName: null,
    invoiceNo: null,
    jdFlag: null,
    jdamount: null,
    expectdays: null,
    expressNo: null,
    jdDate: null,
    lastjdDate: null,
    orgCoNo: '',
    orgNo: null,
    employeeNo: '',
    empNo: '',
    auditorNo: null,
    docentry: 0,
    contractNo: null,
    orderNo: null,
    auditvalue: null,
    exchrate: 1.0,
    packFlag: '',
    packbank: null,
    packsum: null,
    basesource: null,
    oid: '',
    statusFlag1: '',
    lcamountUsd: null,
    employeeName: '',
    empName: '',
    orgName: null,
    auditorName: null,
  })
  const route = useRoute()

  const loadDetail = () => {
    getCreditLetterDetail(route.query.primaryKey)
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

  onMounted(() => {
    loadDetail()
  })

  provide('title', '出口信用证详情')
</script>

<style lang="less" scoped>
</style>
