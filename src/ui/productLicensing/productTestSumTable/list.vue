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
  import { getPdtResearchList } from '@/api/productLicensing/productTestSumTable'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    orgcoName: '', // 平台公司
    year1: '',
    prodname1:'',
    pmanufactory:'',
    prodName:'',
    control1:'',
    employeeNo:'',
    issueDate:'',
    issueDate1:'',
    issueDate2:'',
    predocDate:'',
    predocDate1:'',
    predocDate2:'',
    objectNo: ObjectNoTypeConstant.PDT12A,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '产品试验汇总表')
</script>
