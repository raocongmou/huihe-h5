<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM07A"
    :objNo="ListModel.objNo"
    :fetchData="getImAdjustPriceList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
    showOperation 
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getImAdjustPriceList } from '@/api/internalTrade/purchaseAdjustPrice'
  import { ListModel } from './model'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    objectNo: ObjectNoTypeConstant.PM07A,
    platformCompany: getDefaultOrgCoNo(), // 平台公司
    purchasingDept: '', // 采购部门
    purchaser: '', // 采购员
    documentPreparer: '', // 制单人
    vendorName: '', // 供应商名称
    sapVendorNo: '', // SAP供应商编码
    warehouseName: '', // 仓库名称
    documentDateRange: [], // 制单日期
    startDocumentDate: '', // 开始制单日期
    endDocumentDate: '', // 结束制单日期
    purchaseReturnOrderNo: '', // 采购调价单号
    reasonsAdjustPrice: '', // 调价原因
    productNo: '', // 商品编码
    modeTrade: '', // 贸易方式
    auditStatus: '', // 审批状态
    sapPurchaseOrderNo: '', // sap采购订单
    sapMaterialDocumentNo: '', // sap物料凭证号
    oriWarehousingOrderNo: '', // 原入库单号
    remark: '', // 备注
    hOriSapVouNo: '', // SAP采购订单(退)
    hzsapvouno: '', // SAP物料凭证号(退)
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
    userNo: '',
  })

  provide('title', '采购调价单')
</script>

