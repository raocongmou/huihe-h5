<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getPdtResearchList"
    :formConfigs="ListModel.formConfigs(instance)"
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPdtResearchList } from '@/api/productLicensing/productTestRegist'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    isNo: '',
    poNo:'',
    prodName:'',
    countryName:'',
    objectNo: ObjectNoTypeConstant.PDT12,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '产品试验登记')
</script>
