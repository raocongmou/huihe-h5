<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM08A"
    :objNo="ListModel.objNo"
    :fetchData="getSTockAccountsList"
    :formConfigs="ListModel.formConfigs(instance)"
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getSTockAccountsList } from '@/api/wareManage/inventoryAccountQuery'
  import ListModel from './model/listModel'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    objectNo: ObjectNoTypeConstant.SAP01,
    maktx: '', // 商品名称
    matnr: '', // 商品编码 
    lgobe: '', // 仓库名称
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
    userNo: '',
  })

  provide('title', '库存帐查询')
</script>

