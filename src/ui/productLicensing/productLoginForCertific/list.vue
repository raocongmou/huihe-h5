<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getPdtCertificationList"
    :formConfigs="ListModel.formConfigs(instance)"
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPdtCertificationList } from '@/api/productLicensing/productLoginForCertific'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    poNo: '',
    titleName: '',
    prodName: '',
    poDate1: '',
    poDate2: '',
    countryName: '',
    empName: '',
    objectNo: ObjectNoTypeConstant.PDT13,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '产品立项登记')
</script>
