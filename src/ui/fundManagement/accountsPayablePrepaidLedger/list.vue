<template>
  <NavBar />
  <List
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM09V"
    :objNo="ListModel.objNo"
    :fetchData="getPayList"
    :formConfigs="ListModel.formConfigs(instance)"
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPayList } from '@/api/fundMng/accountsPayablePrepaidLedger'
  import ListModel from './model/listModel'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    vendorName: '',
    sapVendorNo: '',
    objectNo: ObjectNoTypeConstant.PM09V,
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '应付预付台账')
</script>
