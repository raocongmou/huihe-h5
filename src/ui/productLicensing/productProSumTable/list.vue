<template>
  <NavBar />
  <List
    ref="listRef"
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getPdtProInfoList"
    :formConfigs="ListModel.formConfigs(instance)"
    @handleClickPopup="handleClickPopup"
  />
  <CompanySelect ref="companySelectRef" @handleAdd="handleAdd" />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPdtProInfoList } from '@/api/productLicensing/productProSumTable'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const listRef = ref()
  const companySelectRef = ref()
  const form = ref({
    orgCoNo: '',
    year1: new Date().getFullYear().toString(),
    objectNo: ObjectNoTypeConstant.PDT11A,
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  const handleClickPopup = (formConfig) => {
    console.log('formConfig', formConfig)
    companySelectRef.value.show()
  }

  const handleAdd = (selections) => {
    let selection = []
    selections.forEach((item) => {
      selection.push(item.orgNo)
    })
    form.value.orgCoNo = selection.join(',')
    console.log('form', form.value, listRef.value);
    listRef.value.searchPopupRef.setFormValue('orgCoNo', form.value.orgCoNo)
  }

  provide('title', '产品立项汇总表')
</script>
