<template>
  <NavBar />
  <List
    ref="listRef"
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.SD01"
    :objNo="ListModel.objNo"
    :fetchData="getList"
    :formConfigs="ListModel.formConfigs(instance)"
    showOperation
  />
</template>

<script setup>
  import ListModel from './model/listModel'
  import { provide, ref } from 'vue'
  import { getList } from '@/api/newProject/erp.document'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const form = ref({
    auditStatu: '',
    blflag: '',
    cktype: '',
    coNameE: '',
    country: '',
    creditNo: '',
    doubleFlag: '',
    empName: '',
    employeeName: '',
    exptport: '',
    invoiceDate1: '',
    invoiceDate2: '',
    invoiceNo: '',
    invoiceType: '',
    isRecEnd: '',
    negobank: '',
    objectNo: ObjectNoTypeConstant.SD01,
    orderNo: '',
    orderType: '转口',
    orgName: '',
    pageNum: 0,
    pageQuery: true,
    pageSize: 20,
    payTerm: '',
    pdtnamee: '',
    pdtno1: '',
    portDesignation: '',
    portShipping: '',
    refnotitle3: '',
    sapcode: '',
    sort: '',
    sortOrder: '',
    sortType: '',
    status: '',
    totalprice1: '',
    totalprice2: '',
    userNo: '',
  })

  provide('title', '转口单证')
</script>
