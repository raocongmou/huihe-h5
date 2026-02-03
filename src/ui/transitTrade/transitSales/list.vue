<template>
  <NavBar />
  <List
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.SM07"
    :objNo="ListModel.objNo"
    :fetchData="getOrderList"
    :formConfigs="ListModel.formConfigs(instance)"
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getOrderList } from '@/api/newProject/erp.orders'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    orderNo: '',
    auditStatus: '',
    coNameE: '',
    orderType: '转口',
    pdtnamee: '',
    pdtno1: '',
    orgName: '',
    empName: '',
    employeeName: '',
    totalprice1: '',
    totalprice2: '',
    orderDate1: '',
    orderDate2: '',
    signDate1: '',
    signDate2: '',
    dlvTerm: '',
    payTerm: '',
    portShipping: '',
    portDesignation: '',
    status: '',
    isDouble: '',
    sapcode: '',
    cktype: '',
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
    objectNo: ObjectNoTypeConstant.SM07,
    userNo: '',
  })

  provide('title', '转口销售合同')
</script>
