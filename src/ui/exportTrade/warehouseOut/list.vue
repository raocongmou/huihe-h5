<template>
  <NavBar @updatePlatform="updatePlatform" />
  <List
    v-model="form"
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :objectNo="ObjectNoTypeConstant.PM08"
    :objNo="ListModel.objNo"
    :fetchData="getOutboundList"
    :formConfigs="ListModel.formConfigs(instance)"
    showAdd
    showOperation
  />
</template>

<script setup>
  import { provide, ref } from 'vue'
  import { getOrgNameAbbr } from '@/utils/user.setting'
  import { getOutboundList } from '@/api/newProject/erp.warehouse'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const form = ref({
    auditStatus: '',
    ckBj: '',
    contractNo: '',
    custName: '',
    customerID: null,
    employeeName: '',
    endRecieveDate: '',
    endWareDate: '',
    expNoticNo: '',
    objectNo: ObjectNoTypeConstant.PM08,
    orgName1: '',
    oriSapVouNo: '',
    outType: '',
    pageNum: 0,
    pageQuery: true,
    pageSize: 20,
    pdtNameC: '',
    pdtVndNo: '',
    recieveDateRange: [],
    sapvouNo: '',
    sort: '',
    sortOrder: '',
    sortType: '',
    startRecieveDate: '',
    startWareDate: '',
    tradeType: '',
    userNo: '',
    wareDateRange: [],
    wareHsCode: '20  ',
    wareHsNo: '',
    wareLoc: '',
    groupId: null,
    deptId: null,
    employeeId: null,
    wldh: null, // 物流单号
    wLB: null, // 物流公司
    zFWLGS: null, // 备注
  })

  provide('title', getOrgNameAbbr() + '出库单')
</script>
