<template>
  <NavBar />
  <List
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.SU01"
    :objNo="ListModel.objNo"
    :fetchData="getRemittanceList"
    :formConfigs="ListModel.formConfigs(instance)"
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getRemittanceList } from '@/api/newProject/bankBillManage'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    orgCoNo: '', // 平台公司
    recType: '', // 收汇类型
    settlementNo: '', // 收汇单号
    cmpId: '', // 付款单位
    currencyCode: '', // 币种
    comform: '',
    sapCode: '',
    startSettlementMoneySd: '', // 收汇金额起始
    endSettlementMoneySd: '', // 收汇金额截止
    settlementBank: '', // 收款行
    startInputDate: '', // 制单起始日期
    endInputDate: '', // 制单截止日期
    startSettlementDate: '', // 结汇起始日期
    endSettlementDate: '', // 结汇截止日期
    empName: '', // 经手人
    sapOrderNo: '',
    objectNo: ObjectNoTypeConstant.SU01,
    userNo: '',
    pageSize: 10,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '收汇水单领用')
</script>
