<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM08R"
    :objNo="ListModel.objNo"
    :fetchData="getImwareRpaList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getImwareRpaList } from '@/api/wareManage/wareOutReturns'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    objectNo: ObjectNoTypeConstant.PM08R,
    orgName1: '', // 销售公司
    orgName: '', // 业务部门
    employeeName: '', // 业务员
    vendorName: '', // 客户名称
    sapVendorNo: '', // SAP客户编码
    empName: '', // 制单人
    rpaNo: '', // 销售退/调单号
    rpaType: '', // 调/退类型
    rpaRemark: '', // 调/退原因
    auditStatus: '', // 审批状态
    wareLocName: '', // 仓库名称
    oriSapVouNo: '', // SAP销售订单
    sapvouno: '', // SAP交货单
    remark: '', // 备注
    oriWareHsNo: null, // 原出库单号
    oriSaleOrderNo: '', // 原销售合同号
    remark: '', // 备注
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
    userNo: '',
  })

  provide('title', '销售退调单')
</script>

