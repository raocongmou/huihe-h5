<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM02A"
    :objNo="ListModel.objNo"
    :fetchData="getPurchaseApplyList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPurchaseApplyList } from '@/api/internalTrade/purchaseApply'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    objectNo: ObjectNoTypeConstant.PM02AS,
    userNo: '',
    poNo: '', // 采购申请单号
    vendorName: '', // 供应商名称
    pdtGroup: '', // 物料组
    aqjfFlag: 1, // 
    pdtName: '', // 商品名称
    pdtNo: '', // 商品编码
    poStatus: '', // 关闭状态
    poDateRange: [], // 制单日期
    startPoDate: '', // 制单日期开始
    endPoDate: '', // 制单日期结束
    deptType: '', // 部门类型
    poType: '', // 采购类型
    auditStatus: '', // 审批状态
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '采购申请(安全经费)')
</script>

