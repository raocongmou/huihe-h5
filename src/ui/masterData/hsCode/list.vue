<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :popupTitle="ListModel.title"
    :objectNo="ObjectNoTypeConstant.CP06"
    :fetchData="getPdtCodeCtList"
    :formConfigs="ListModel.formConfigs(instance)"
  />
</template>

<script setup>
  import ListModel from './model/listModel'
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPdtCodeCtList } from '@/api/masterData/hsCode'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    objectNo: ObjectNoTypeConstant.CP06,
    orgCoNo: '',
    pdtCodeC: '',
    pdtNameC: '',
    pageSize: 6,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '海关编码资料')
</script>