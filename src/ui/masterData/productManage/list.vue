<template>
  <NavBar v-on="{ setChangeNewOrgCo: setChangeNewOrgCo }" />
  <PlainSearch v-model="form.pdtName" label="品名" @handleSearch="handleSearch" /> 
  <List 
    ref="listRef"
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="productList"
    :showSearchBtn="false"
  />
</template>

<script setup>
  import ListModel from './model/ListModel'
  import { provide, ref } from 'vue'
  import { productList } from '@/api/newProject/erp.pdt'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const listRef = ref()
  const form = ref({
    pdtName: '',
    objectNo: ObjectNoTypeConstant.CP01,
    orgCoNo: '',
    userNo: '',
    isNo: null,
    pdtNo1: '',
    pageSize: 6,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  const handleSearch = () => {
    listRef.value.handleSearch()
  }

  provide('title', '商品资料管理')
</script>