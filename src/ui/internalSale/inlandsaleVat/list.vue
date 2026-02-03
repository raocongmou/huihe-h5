<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getInlandsaleVatList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getInlandsaleVatList } from '@/api/internalSale/inlandsaleVat'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    isInvoiceNo: '', // 销售合同
    auditStatus: '', // 审批状态
    objectNo: ObjectNoTypeConstant.PM26,
    userNo: '',
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '国内销售开票')
</script>

