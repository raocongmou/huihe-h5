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
    objectNo: ObjectNoTypeConstant.SM07,
    orgCoNo: '',
    userNo: '',
    isNo: '',
    signDate1: '',
    signDate2: '',
    orderType: '出口',
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '出口合同')
</script>

