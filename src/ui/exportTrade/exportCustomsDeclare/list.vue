<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getDecheadList"
    :formConfigs="ListModel.formConfigs(instance)"
  />

</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getDecheadList } from '@/api/newProject/erp.customsDeclaration'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    orgCoNo: "",
    userNo :"",
    entry_Id: "",
    objectNo: ObjectNoTypeConstant.DEC01,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '出口报关单')
</script>
