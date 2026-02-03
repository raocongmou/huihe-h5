<template>
  <van-popup
    v-model:show="showPopup"
    position="bottom"
    :style="{ height: '50%', width: '100%' }"
  >
    <PlainSearch v-model="wareLocName" label="编号/简称" @handleSearch="handleSearch" /> 
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh" class="list-box">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <div class="content">
          <div v-for="(item, i) in data" :key="i" @click="itemClick(item)">
            <div class="company-money">
              <span>{{ item.wareLoc }} ({{ item.wareLocNo }})</span>
            </div>
            <div class="company-money">
              <span>{{ item.custName }}</span>
            </div>
            <div class="company-money">
              <span>{{ item.wareType }}</span>
            </div>
          </div>
        </div>
      </van-list>
    </van-pull-refresh>
  </van-popup>
</template>

<script>
  export default {
    name: 'WareLocSelect',
  }
</script>

<script setup>
  import { ref } from 'vue'
  import { wareHouseLocList } from '@/api/newProject/erp.warehouse.js'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'

  const emits = defineEmits(['handleWareLocSelect'])
  const data = ref([])
  const total = ref(0)
  const showPopup = ref(false)
  const pageNum = ref(0)
  const wareLocName = ref()
  // 列表加载
  const loading = ref(false)
  const finished = ref(false)
  const refreshing = ref(false)

  const handleSearch = () => {
    onRefresh()
  }
  const itemClick = (item) => {
    emits('handleWareLocSelect', item)
  }
  const onLoad = () => {
    pageNum.value = pageNum.value + 1
    var param = {
      orgCoNo: getDefaultOrgCoNo(),
      pageSize: 10,
      pageNum: pageNum.value,
      wareLocNo: '',
      wareLoc: wareLocName.value,
      wareLocName: wareLocName.value,
      wareName: wareLocName.value,
    }
    if (refreshing.value) {
      data.value = []
      refreshing.value = false
    }
    wareHouseLocList(param).then((res) => {
      data.value = data.value.concat(res.data)
      total.value = res.total
      loading.value = false
      if (data.value.length >= total.value || total.value == data.value) {
        finished.value = true
      }
    })
  }
  const onRefresh = () => {
    pageNum.value = 0
    data.value = []
    finished.value = false
    loading.value = true
    onLoad()
  }
  const show = () => {
    onRefresh()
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

<style scoped lang="less">

  .van-cell {
    margin-left: 5px;
    padding: 0px;
    border-bottom: 1px solid rgb(134, 154, 232);
  }
  .list-box {
    background-color: #eeeeee;
    margin-top: 5px;
    height: calc(100% - 54px);
    width: 100%;
    overflow: auto;
    .content {
      div {
        display: flex;
        flex-direction: column;
        width: 100vw;
        margin: 5px auto;
        border-radius: 5px;
        font-size: 14px !important;
        background-color: #fff;
        color: #777777;
        overflow: hidden;
        .contact-number,
        .company-money {
          margin-left: 20px;
          span {
            width: 250px;
          }
        }
      }
    }
  }
</style>
