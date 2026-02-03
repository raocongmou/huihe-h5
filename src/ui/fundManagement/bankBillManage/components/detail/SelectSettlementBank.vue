<template>
  <van-popup
    v-model:show="showPopup"
    position="bottom"
    :style="{ height: '80%', width: '100%' }"
  >
    <TitleBar />
    <div class="tool_bar">
      <div class="btns">
        <van-button size="small" type="primary" @click="handleSearch">查找</van-button>
      </div>
      <van-form>
        <van-field
          label="银行"
          v-model="form.bankName"
          placeholder="银行"
        />
      </van-form>
    </div>
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh" class="list-box">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <div class="content">
          <div
            class="content-item"
            v-for="(item, i) in data"
            :key="i"
            @click="handleSelectItem(item)"
          >
            <span class="content-item-desc">{{ item.bankCode }}</span>
            <span class="content-item-desc">{{ item.currencyCode }}</span>
            <span class="content-item-desc">{{ item.bankNameC }}-{{ item.bankNameE }}</span>
            <span class="content-item-desc">{{ item.accountNo }}-{{ item.memo }}</span>
          </div>
        </div>
      </van-list>
    </van-pull-refresh>
  </van-popup>
</template>

<script setup>
  import { provide, reactive, ref } from 'vue'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  import { getSelectBank } from '@/api/newProject/basic.select'

  const emits = defineEmits(['handleAdd'])

  let form = ref({
    bankName: '',
    orgCoNo: getDefaultOrgCoNo(),
    pageSize: 10,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
    userNo: '',
  })
  const showPopup = ref(false)
  const total = ref(0)
  let selections = reactive([])
  let data = ref([])
  const loading = ref(false);
  const finished = ref(false);
  const refreshing = ref(false);

  const onLoad = () => {
    form.value.pageNum = form.value.pageNum + 1
    getSelectBank(form.value).then((res) => {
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
  const handleSelectItem = (item) => {
    emits('handleAdd', item)
    showPopup.value = false
  }

  const show = () => {
    showPopup.value = true
  }
  const hide = () => {
    showPopup.value = false
  }

  provide('title', '选择银行')

  defineExpose({ show, hide })
</script>

<style scoped lang="less">
  .tool_bar {
    width: 100%;
    .btns {
      display: flex;
      margin-left: 10px;
      margin-right: 10px;
      margin-bottom: 5px;
      margin-top: 5px;
      button {
        width: calc(100% - 20px);
        height: 25px;
        &:last-child {
          margin-left: 5px;
        }
      }
    }
    margin-bottom: 20px;
  }
  .list-box {
    background-color: #eeeeee;
    height: calc(80vh - 30px - 131.98px - 5px - 20px);
    width: 100%;
    overflow: auto;
    .content {
      .content-item {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        width: 100vw;
        margin: 5px auto;
        border-radius: 5px;
        font-size: 14px !important;
        background-color: #fff;
        color: #777777;
        overflow: hidden;
        .content-item-desc {
          margin-left: 10px;
          line-height: 28px;
        }
        .multi-checkbox {
          position: absolute;
          right: 10px;
          top: 50%;
          z-index: -1;
          transform: translateY(-50%);
        }
      }
    }
  }
</style>
