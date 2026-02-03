<template>
  <NavBar />
  <List
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.VD06_A"
    :objNo="ListModel.objNo"
    :objId="ListModel.objId"
    :fetchData="getUnitList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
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
    queryType: 'apply',
    type1: 'N',
    vendorName: '',
    contrlbName: '',
    docno: '',
    orderNo: '',
    sapOrderNo: '',
    objectNo: ObjectNoTypeConstant.VD06_A,
    userNo: '',
    pageSize: 10,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '供应商档案申请')
</script>
