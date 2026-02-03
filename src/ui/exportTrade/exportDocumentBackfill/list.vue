<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getInvoiceBackFillList"
    :formConfigs="ListModel.formConfigs(instance)"
  />

</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getInvoiceBackFillList } from '@/api/exportTrade/exportDocumentBackfill'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    userNo :"",
    invoiceNo: "",
    orderType: "出口",
    objectNo: ObjectNoTypeConstant.SD16,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '出口单证回填')
</script>
