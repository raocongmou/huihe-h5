<template>
  <NavBar />
  <List
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM09S"
    :objNo="ListModel.objNo"
    :fetchData="getPaySettlesList"
    :formConfigs="ListModel.formConfigs(instance)"
    showOperation
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPaySettlesList } from '@/api/fundMng/accPaySettleState'
  import ListModel from './model/listModel'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    payNo: '', // 付款单
    payNo1: '', // 预付款单
    poNo: '', // 采购合同
    settleNo: '', // 结算单
    settleDateRange: [], // 结算日期
    startSettleDate: '', // 结算日期开始
    endSettleDate: '', // 结算日期结束
    currencyCode: '', // 币种
    employeeName: '', // 业务员
    auditStatus: '', // 审批状态
    vendorName: '', // 供应商名称
    sapVendorNo: '', // 供应商SAP 编号
    objectNo: ObjectNoTypeConstant.PM09S,
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '应付款结算单')
</script>
