<template>
  <van-popup
    v-model:show="showPopup"
    position="bottom"
    :style="{ height: '100%' }"
  >
    <NavBar />
    <Button :btns="ButtonModel.btns(instance)" />
    <van-steps
      :active="active"
      @click-step="clickStep"
      active-color="#01b3ef"
      inactive-color="#dce1e5"
    >
      <van-step v-for="item in stepList">{{ item }}</van-step>
    </van-steps>
    <Main v-model="formData" :readonly="readonly" v-if="active == 0" />
    <Company v-model="formData" :readonly="readonly" v-if="active == 1" />
    <Account v-model="formData" :readonly="readonly" v-if="active == 2" />
  </van-popup>
</template>

<script setup>
  import { ref, getCurrentInstance } from 'vue'
  import { getBankInfo } from '@/api/basicData/bankInfo'
  import ButtonModel from '../model/buttonModel'
  import Main from './Main.vue'
  import Company from './Company.vue'
  import Account from './Account.vue'

  const instance = getCurrentInstance()
  const showPopup = ref(false)
  const showSave = ref(false)
  const showUpdate = ref(false)
  const active = ref(0)
  const readonly = ref(false)
  const stepList = ['主表信息', '平台公司', '账号']
  const formData = ref({
    bank1: [],
    filterBank1: [],
    filterNegotBank: [],
    pkid: null, //主键
    banknameabbr: null, //简称
    szno: null, //收支号
    snapsno: null, //联行号
    bankCode: null, //银行编码
    bankNameC: null, //名称(中)
    banknameE: null, //名称(英)
  })

  const clickStep = (e) => {
    if (active.value == e) return
    active.value = e
  }
  const show = async({editStatus, bankCode}) => {
    if(editStatus !== 'preview') {
      readonly.value = false
      showSave.value = true
      showUpdate.value = false
    } else {
      readonly.value = true
      showSave.value = false
      showUpdate.value = true
    }
    if(editStatus !== 'add'){
      const { data } = await getBankInfo(bankCode)
      if(data){
        formData.value = data
      }
    }
    showPopup.value = true
  }

  const hide = () => {
    showPopup.value = false
  }

  defineExpose({
    show,
    hide,
  })
</script>
