<template>
  <van-popup
    v-model:show="showPopup"
    position="bottom"
    :style="{ height: '50%', width: '100%' }"
  >
    <van-search
      v-model="form.cityName"
      show-action
      label="签约地点"
      placeholder="请输入搜索关键词"
      @search="handleSearch"
      background="#024478"
      class="search"
    >
      <template #action>
        <div @click="handleSearch">搜索</div>
      </template>
    </van-search>
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh" class="list-box">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <div class="content">
          <div class="content-item" v-for="(item, i) in data" :key="i" @click="handleAdd(item)">
            <span class="content-item-desc">{{ item.label }}</span>
          </div>
        </div>
      </van-list>
    </van-pull-refresh>
  </van-popup>
</template>

<script>
  export default {
    name: 'SignSiteSelect',
  }
</script>

<script setup>
  import { ref } from 'vue'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  import { getCityName } from '@/api/newProject/basic.select'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    objectNo: {
      type: String,
      default: '',
    },
  })
  const emits = defineEmits(['handleAdd'])

  let form = ref({
    orgCoNo: getDefaultOrgCoNo(),
    pageSize: 20,
    pageNum: 0,
    cityName: '武汉',
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
    userNo: '',
    objectNo: props.objectNo,
  })
  let data = ref([])
  const total = ref(0)
  const showPopup = ref(false)
  const loading = ref(false);
  const finished = ref(false);
  const refreshing = ref(false);

  const handleAdd = (item) => {
    emits('handleAdd', item)
    hide()
  }
  const onLoad = () => {
    form.value.pageNum = form.value.pageNum + 1
    getCityName(form.value).then((res) => {
      if (refreshing.value) {
        data.value = []
        refreshing.value = false
      }
      data.value = data.value.concat(res.data)
      total.value = res.total
      loading.value = false
      if (data.value.length >= total.value || total.value == data.value) {
        finished.value = true
      }
    })
  }
  const onRefresh = () => {
    form.value.pageNum = 0
    data.value = []
    finished.value = false
    loading.value = true
    onLoad()
  }
  const handleSearch = () => {
    onRefresh()
  }
  
  const show = () => {
    showPopup.value = true
  }

  const hide = () => {
    showPopup.value = false
  }

  defineExpose({ show, hide })
</script>

<style scoped lang="less">
  .list-box {
    background-color: #eeeeee;
    height: calc(80vh - 54px);
    width: 100%;
    overflow: auto;
    .content {
      .content-item {
        display: flex;
        flex-direction: column;
        width: 100vw;
        margin: 10px auto;
        border-radius: 5px;
        font-size: 14px !important;
        background-color: #fff;
        color: #777777;
        overflow: hidden;
        .content-item-desc {
          margin-left: 10px;
          line-height: 28px;
        }
      }
    }
  }
</style>
  