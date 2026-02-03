<template>
  <NavBar />
  <List
    v-model="form"
    :lists="ListModel.lists"
    :popupTitle="ListModel.title"
    :fetchData="getBankList"
    :formConfigs="ListModel.formConfigs(instance)"
    @handleAdd="ListModel.handleAdd(instance)"
    showAdd
    showOperation
  >
    <template #default="{ row }">
      <van-button type="primary" color="#1598fa" size="mini" @click="ListModel.handleUpDate(instance, row)">
        修改
      </van-button>
      <van-button type="primary" color="#1598fa" size="mini" @click="ListModel.handlePreview(instance, row)">
        查看
      </van-button>
    </template>
  </List>
  <BankInfoDialog ref="bankInfoDialogRef" />
</template>

<script setup>
  import ListModel from './model/listModel'
  import BankInfoDialog from './components/BankInfoDialog.vue'
  import { provide, ref, getCurrentInstance } from 'vue'
  import { getBankList } from '@/api/basicData/bankInfo'

  const instance = getCurrentInstance()
  const form = ref({
    objectNo: '',
    orgCoNo: '',
    bankNameC: '',
    pageSize: 6,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })

  const bankInfoDialogRef = ref(null)

  defineExpose({
    bankInfoDialogRef,
  })

  provide('title', '银行资料')
</script>
