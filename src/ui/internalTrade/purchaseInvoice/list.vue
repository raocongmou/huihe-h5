<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getPurchaseInvoiceList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPurchaseInvoiceList } from '@/api/internalTrade/purchaseInvoice'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    isNo: '', // 销售合同
    auditStatus: '', // 审批状态
    objectNo: ObjectNoTypeConstant.PI01,
    userNo: '',
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '采购发票')
</script>

