<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.VD06"
    :objNo="ListModel.objNo"
    :fetchData="getUnitList"
    :formConfigs="ListModel.formConfigs(instance)"
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getUnitList } from '@/api/newProject/erp.vendor'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    queryType: 'info',
    type1: 'N',
    contrlbName: '',
    vendorName: '',
    vendorNo: '',
    orderNo: '',
    sapOrderNo: '',
    objectNo: ObjectNoTypeConstant.VD06,
    userNo: '',
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '供应商档案查询')
</script>

