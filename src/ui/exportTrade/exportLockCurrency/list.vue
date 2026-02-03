<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getInvLockList"
    :formConfigs="ListModel.formConfigs(instance)"
  />

</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getInvLockList } from '@/api/exportTrade/exportLockCurrency'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    invoiceNo: '',
    coNameE: '',
    auditStatu: '',
    orderType: '',
    orderNo: '',
    refnotitle3: '',
    exptport: '',
    creditNo: '',
    negobank: '',
    country: '',
    pdtnamee: '',
    pdtno1: '',
    orgName: '',
    empName: '',
    employeeName: '',
    totalprice1: '',
    totalprice2: '',
    invoiceDate1: '',
    invoiceDate2: '',
    isRecEnd: '',
    invoiceType: '',
    payTerm: '',
    portShipping: '',
    portDesignation: '',
    status: '',
    doubleFlag: '',
    sapcode: '',
    cktype: '',
    blflag: '',
    objectNo: ObjectNoTypeConstant.SD01L,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '出口锁汇')
</script>
