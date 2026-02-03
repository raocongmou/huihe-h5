<template>
  <NavBar />
  <List
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM09"
    :objNo="ListModel.objNo"
    :fetchData="getPaymentList"
    :formConfigs="ListModel.formConfigs(instance)"
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getPaymentList } from '@/api/newProject/erp.payment'
  import ListModel from './model/listModel'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    control10: 'F', // 代表 费用
    orgCoNo: '', // 平台公司
    invoicNo: '', // 业务单据号
    userNo: '',
    payNo: '', // 付款单
    rcvCoName: '', // 收款单位
    payType: '', // 付款类型
    payMode: '', // 付款方式
    ncStatus: '', // 支付状态
    auditStatus: '',
    accPayDateRange: [], // 付款日期
    startAccPayDate: '',
    endAccPayDate: '',
    objectNo: ObjectNoTypeConstant.PM09,
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
    payMode: '', // 付款方式
  })

  provide('title', '付款单-费用')
</script>
