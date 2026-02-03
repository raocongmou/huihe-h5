<template>
  <van-popup
    v-model:show="showPopup"
    position="bottom"
    :style="{ height: '80%', width: '100%' }"
    @closed="handleClosed"
  >
    <TitleBar />
    <div class="tool_bar">
      <div class="btns">
        <van-button size="small" type="primary" @click="handleSearch">查找</van-button>
        <van-button size="small" type="primary" @click="handleAdd">
          添加
        </van-button>
      </div>
      <van-form>
        <van-field
          v-model="form.pdtNo"
          label-width="60"
          label="商品编码"
        />
        <van-field
          v-model="form.productName"
          label-width="60"
          label="商品名称"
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
            v-for="item in data" 
            :key="item.pdtId" 
            @click="handleSelectItem(item)"
          >
            <span class="content-item-desc">商品名称：{{ item.pdtNameC }} - {{ item.pdtNo1 }}</span>
            <span class="content-item-desc">商品规格：{{ item.specificationC }}</span>
            <span class="content-item-desc">
              sap单位：{{ item.sapUnit }}&nbsp;&nbsp;&nbsp; sap转换比：{{ item.sapUnitRate }}
            </span>
            <span class="multi-checkbox">
              <van-checkbox v-model="item.checked" />
            </span>
          </div>
        </div>
      </van-list>
    </van-pull-refresh>
  </van-popup>
</template>

<script>
  export default {
    name: 'ProductSelect',
  }
</script>

<script setup>
  import { ref, provide, reactive} from 'vue'
  import { Notify } from 'vant'
  import { getProduct } from '@/api/newProject/erp.pdt'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  
  const props = defineProps({
    orgNo: {
      type: String,
      default: '',
    },
  })
  const emits = defineEmits(['selectItemProduct'])

  const form = ref({
    pdtNo: '',
    productName: '',
    orgNo: '',
    objectNo: '',
    labelTypeE: '',
    orgCoNo: getDefaultOrgCoNo(),
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
    userNo: '',
  })
  let selections = reactive([])
  const data = ref([])
  const total = ref(0)
  const showPopup = ref(false)
  // 列表加载
  const loading = ref(false)
  const finished = ref(false)
  const refreshing = ref(false)

  const handleSearch = () => {
    onRefresh()
  }

  const handleSelectItem = (item) => {
    item.checked = !item.checked
    setSelections(item)
  }

  const setSelections = (item) => {
    if (item.checked) {
      selections.push(item)
    } else {
      selections.splice(
        selections.findIndex((iten) => iten.orderMid === item.orderMid),
        1
      )
    }
  }
  const onLoad = () => {
    form.value.pageNum = form.value.pageNum + 1
    getProduct(form.value).then((res) => {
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

  // 添加
  const handleAdd = () => {
    if (selections.length == 0) {
      Notify({
        type: 'danger',
        message: `请选择数据`,
      })
      return
    }
    emits('handleAdd', selections)
    selections = []
  }

  const handleClosed = () => {
    data.value.forEach(selection => {
      selection.checked = false
    })
    selections.length = 0
  }
  const show = (orgNo, objectNo, labelTypeE) => {
    form.value.orgNo = orgNo
    form.value.objectNo = objectNo
    form.value.labelTypeE = labelTypeE != undefined  && 
                      labelTypeE != null ? labelTypeE : ''
    onRefresh()
    showPopup.value = true
  }
  const hide = () => {
    showPopup.value = false
  }

  provide('title', '选择商品')

  defineExpose({
    show,
    hide,
  })
</script>

<style scoped lang="less">
  ::v-deep {
    .van-field__body input.van-field__control {
      text-align: left;
    }
  }
  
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
    height: calc(80vh - 30px - 97.98px - 5px - 20px);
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
