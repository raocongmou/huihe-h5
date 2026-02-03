<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getResearchCompanyList"
    :formConfigs="ListModel.formConfigs(instance)"
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getResearchCompanyList } from '@/api/productLicensing/testingUnit'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    isNo: '',
    poNo:'',
    titleName:'',
    objectNo: ObjectNoTypeConstant.PDT14,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '试验单位')
</script>
