<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM02"
    :objNo="ListModel.objNo"
    :fetchData="getList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getList } from '@/api/newProject/erp.purchase'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    objectNo: ObjectNoTypeConstant.PM02,
    userNo: '',
    poNo: '', // 采购合同号
    vendorName: '', // 供应商名称
    empName: '', // 制单人
    payMode: '', // 结算方式
    orderMode: '', // 合同类型
    orgName: '', // 部门
    employeeName: '', // 采购员
    flag4: '', // 是否双签
    prodName: '', // 商品名称
    pdtNo1: '', // 商品编号
    poDateRange: [], // 制单日期
    startPoDate: '', // 制单日期开始
    endPoDate: '', // 制单日期结束
    auditStatus: '', // 审批状态
    rkFlagName: '', // 入库状态
    poStatus: '', // 合同执行状态
    signDateRange: [], // 签约日期
    startSignDate: '', // 签约日期开始
    endSignDate: '', // 签约日期结束
    pageSize: 10,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '采购合同')
</script>

