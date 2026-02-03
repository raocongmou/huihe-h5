<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM07"
    :objNo="ListModel.objNo"
    :fetchData="getWarehouseEntryList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getWarehouseEntryList } from '@/api/wareManage/warehouseEntry'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    objectNo: ObjectNoTypeConstant.PM07,
    userNo: '',
    orgName: '', // 采购部门
    employeeName: '', // 采购员
    cFlag: '', // 入库状态
    wareHsNo: null, // 入库单号
    purchaseNo: '', // 采购合同号
    wareLoc: '', // 仓库名称
    wareHsClss: '', // 采购类型
    vendorName: '', // 供应商名称
    outType: '', // 交货方式
    wareType: '', // 仓库类型
    wareDateRange: [], // 制单日期
    startWareDate: '', // 制单日期开始
    endWareDate: '', // 制单日期结束
    vendorNo: '', // 供应商编码
    pdtVndNo: '', // 商品编码
    customerID: '', // 客户账期
    recieveDateRange: [], // 验收日期
    startRecieveDate: '', // 验收日期开始
    endRecieveDate: '', // 验收日期结束
    // objectNo: '', // 贸易类型
    pdtName: '', // 商品名称
    currencyCode: '', // 币别
    amntRmb: '', // 入库金额
    // TODO: '', // 付款方式
    payMode: '', // 结算方式
    // TODO2: '', // 应付日期
    empName: '', // 制单人
    oriSapVouNo: '', // SAP采购订单号
    sapVouNo: '', // SAP采购入库单
    exchangRt: '', // 汇率
    auditStatus: '', // 审批状态
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  provide('title', '采购入库单')
</script>

