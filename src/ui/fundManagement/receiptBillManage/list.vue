<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.RE02A"
    :objNo="ListModel.objNo"
    :fetchData="getCollectionList"
    :formConfigs="ListModel.formConfigs(instance)"
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getCollectionList } from '@/api/newProject/receiptBillManage'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    orgCoNo: "", // 平台公司
    userNo: "",
    paymentCo: "", // 付款单位
    raNo: "", // 收款单号
    payMode: "", // 付款方式
    objectNo: ObjectNoTypeConstant.RE02A,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '收款领用')
</script>

