<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getWareHouseLocList"
    :formConfigs="ListModel.formConfigs(instance)"
  />

</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getWareHouseLocList } from '@/api/wareManage/warehouseSetup'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    isNo: '',
    wareLocNo:'',
    wareLoc:'',
    wareName:'',
    sapCode:'',
    wareType:'',
    custName:'',
    objectNo: ObjectNoTypeConstant.WA01,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '仓库设置')
</script>
