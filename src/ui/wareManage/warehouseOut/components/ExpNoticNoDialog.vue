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
          v-model="orderObjectName"
          label="合同类型"
          placeholder="合同类型"
          right-icon="edit"
          :readonly="fromMain"
          @click="handleOrderObjectNo"
        />
        <van-field
          v-model="form.orderNo"
          label="销售合同号"
          :readonly="fromMain"
          placeholder="销售合同号"
        />
        <van-field
          label="客户名称"
          v-model="form.vendorName"
          placeholder="客户名称"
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
            <span class="content-item-desc">{{ item.orderNo }}</span>
            <span class="content-item-desc">{{ item.vendorName }}-{{ item.saleType }}</span>
            <span class="content-item-desc">{{ item.pdtName }}-{{ item.wckQty }}</span>
            <span class="content-item-desc">{{ item.currencyCode }}-{{ item.exchRate }}</span>
            <span class="multi-checkbox">
              <van-checkbox v-model="item.checked" />
            </span>
          </div>
        </div>
      </van-list>
    </van-pull-refresh>
    <van-popup
      v-model:show="showPicker"
      position="bottom"
      :style="{ height: '50%', width: '100%' }"
    >
      <van-picker
        :columns="columns"
        @confirm="handleConfirm"
        @cancel="showPicker = false"
        :columns-field-names="{ text: 'text', value: 'value' }"
      />
    </van-popup>
  </van-popup>
</template>

<script setup>
  import { provide, reactive, ref, watch } from 'vue'
  import { Notify } from 'vant'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  import { outGetOrder } from '@/api/newProject/erp.warehouse'

  const emits = defineEmits(['handleAdd'])

  let form = ref({
    orderNo: '', // 单据号
    vendorName: '',
    orgCoNo: getDefaultOrgCoNo(),
    pdtName: '',
    docentry: '',
    orderObjectNo: 'PM03', // 默认销售合同
    pageSize: 10,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })
  const fromMain = ref(false)
  const showPopup = ref(false)
  const columns = [
    { text: '销售合同', value: 'PM03' },
    // { text: '出口单证', value: 'SD01' },
    // { text: '转口单证', value: 'SM07' },
  ]
  const total = ref(0)
  const orderObjectNo = ref('PM03')
  const orderObjectName = ref('销售合同')
  const showPicker = ref(false)
  let selections = reactive([])
  let data = ref([])
  const loading = ref(false);
  const finished = ref(false);
  const refreshing = ref(false);

  const onLoad = () => {
    form.value.pageNum = form.value.pageNum + 1
    outGetOrder(form.value).then((res) => {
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
  // 确认选择合同类型
  const handleConfirm = (item) => {
    orderObjectName.value = item.text
    orderObjectNo.value = item.value
    form.value.orderObjectNo = item.value
    handleClosed()
    onRefresh()
    showPicker.value = false
  }
  const handleOrderObjectNo = () => {
    showPicker.value = true
  }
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
  // 添加
  const handleAdd = () => {
    const index = selections.findIndex((item) => {
      return item.orderNo !== selections[0].orderNo && selections.length > 1
    })
    const indey = selections.findIndex((item) => {
      return item.saleType !== selections[0].saleType && selections.length > 1
    })
    if (index > -1) {
      Notify({
        type: 'danger',
        message: `请选择相同合同号的数据`,
      })
      return
    }
    if (indey > -1) {
      Notify({
        type: 'danger',
        message: `请选择相同销售类型的数据`,
      })
      return
    }
    if (selections.length == 0) {
      Notify({
        type: 'danger',
        message: `请选择数据`,
      })
      return
    }
    emits('handleAdd', selections, orderObjectNo.value)
    selections = []
  }

  const show = (objectNo3, expNoticNo, vendorName, readonly) => {
    form.value.orderNo = ''
    form.value.vendorName = ''
    if (objectNo3) {
      columns.forEach((item) => {
        if (item.value == objectNo3) {
          orderObjectName.value = item.text 
        }
      })
      form.value.orderObjectNo = objectNo3
      form.value.orderNo = expNoticNo
      form.value.vendorName = vendorName
      fromMain.value = readonly
    }
    showPopup.value = true
  }
  const hide = () => {
    data.value.forEach(selection => {
      selection.checked = false
    })
    selections = []
    showPopup.value = false
  }

  const handleClosed = () => {
    data.value.forEach(selection => {
      selection.checked = false
    })
    selections.length = 0
  }

  provide('title', '选择上游单据')

  watch(() => orderObjectName.value, (newVal) => {
    columns.forEach((item) => {
      if (item.text == newVal) {
        form.value.orderObjectNo = item.value
      }
    })
  }, { immediate: true, deep: true })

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
