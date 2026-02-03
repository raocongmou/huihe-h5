<template>
  <NavBar @updatePlatform="updatePlatform" />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM03"
    :objNo="ListModel.objNo"
    :fetchData="getSaleAgreementList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getOrgNameAbbr } from '@/utils/user.setting'
  import { getSaleAgreementList } from '@/api/internalSale/strategicCooperatAgree'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const listCardRef = ref()
  const form = ref({
    vendorName: '', // 客户名称
    docNum: '', // 销售合同号
    orgName1: '', // 销售公司
    pdtNo: '', // 商品编号
    pdtNameC: '', // 商品名称
    employeeName: '', // 业务员
    empName: '', // 制单人
    flag4: null, // 是否双签
    payMode: '', // 结算方式
    orderMode: '', // 合同类型
    docDateRange: [], // 制单日期
    startDocDate: '',
    endDocDate: '',
    auditStatus: '', // 审批状态
    ckBj: '', // 出库状态
    isStatus: '', // 合同执行状态
    signDateRange: [], // 签约日期
    startSignDate: '',
    endSignDate: '',
    objectNo: ObjectNoTypeConstant.PM03,
    // 固定参数
    pageSize: 20,
    pageNum: 0,
    userNo: '',
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })
  // 切换平台
  const updatePlatform = () => {
    listCardRef.value.queryForm.pageNum = 0
    listCardRef.value.data = []
    listCardRef.value.getInlandsaleList()
  }
  provide('title', getOrgNameAbbr() + '战略合作协议')
</script>
