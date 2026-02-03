<template>
  <NavBar />
  <List 
    v-model="form" 
    :lists="ListModel.lists"
    :path="ListModel.path"
    :popupTitle="ListModel.title"
    :primaryKey="ListModel.primaryKey"
    :fetchData="getDeliveryCostList"
    :formConfigs="ListModel.formConfigs(instance)"
  />
</template>

<script setup>
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getDeliveryCostList } from '@/api/busiManage/salesCostSegment'
  import { ListModel } from './model'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const instance = getCurrentInstance()
  const form = ref({
    docNum: '', // 销售交割成本编号
    docDate: '', // 交割日期
    createTime: '', // 创建时间
    empName: '', // 导入人
    pdtNo1: '', // 商品编码
    pdtName: '', // 商品名称
    sapUnit: '', // SAP计量单位
    sapPrice: '', // 销售交割成本CNY
    docVersion: null, // 版本
    auditStatus: '', // 审批状态
    objectNo: '',
    // objectNo: ObjectNoTypeConstant.PDT13,
    pageSize: 20,
    pageNum: 0,
    sort: "",
    sortOrder: "",
    pageQuery: true,
    sortType: "",
  })

  provide('title', '销售成本交割单')
</script>
