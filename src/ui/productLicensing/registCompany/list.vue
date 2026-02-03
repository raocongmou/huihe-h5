<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getPdtRegCompanyList"
    :formConfigs="ListModel.formConfigs(instance)"
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPdtRegCompanyList } from '@/api/productLicensing/registCompany'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    poNo:'', //公司代码
    titleName:'', //公司名称
    empName:'', //录入人
    poDateRange: [],
    poDate: '', //录入日期
    poDate1:'', //录入日期
    poDate2:'', //录入日期
    objectNo: ObjectNoTypeConstant.PDT15,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '登记公司')
</script>
