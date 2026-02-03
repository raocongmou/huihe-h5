<template>
  <van-popup 
    v-model:show="showPopup"
    position="bottom"
    :style="{
      width: '100%', 
      height: '80%',
      '--wth': wth,
    }"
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
        <FieldSelect 
          v-model="form.objectNo"
          fieldName="objectNo"
          :readonly="false"
          label-width="60"
          label="单据类型"
          :columns="objectNoList"
        />
        <van-field
          v-model="form.productName"
          label-width="60"
          label="商品名称"
        />
        <van-field
          v-if="form.objectNo == 'PM02'"
          v-model="form.pdtNo"
          label-width="100"
          label="SAP商品编码"
        />
        <van-field
          v-if="form.objectNo !== 'PM02'"
          v-model="form.orderNo"
          label-width="60"
          label="单据号"
        />
        <van-field
          v-if="form.objectNo == 'PM03' || form.objectNo == 'SM07'"
          v-model="form.vendorName"
          label-width="60"
          label="客户名称"
        />
        <van-field
          v-if="form.objectNo == 'PM02' || form.objectNo == 'PM02A'"
          v-model="form.labelTypeE"
          label-width="60"
          label="物料组"
        />
        <van-field
          v-if="form.objectNo !== 'PM02'"
          v-model="form.empName"
          label-width="60"
          label="申请人"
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
            <span class="content-item-desc">{{ item.pdtNo1 }}{{setHyphen(item.pdtNo1, item.pdtNameC)}}{{ item.pdtNameC }}</span>
            <template v-if="form.objectNo == 'PM02'">
              <span class="content-item-desc">{{ item.labelTypeE }}{{setHyphen(item.labelTypeE, item.prodGroupC)}}{{ item.prodGroupC }}</span>
              <span class="content-item-desc">{{ item.atr }}(增值税率){{setHyphen(item.atr, item.specificationE)}}{{ item.specificationE }}</span>
            </template>
            <template v-else>
              <span class="content-item-desc">{{ item.userNo }}{{setHyphen(item.userNo, item.labelTypeE)}}{{ item.labelTypeE }}</span>
              <span class="content-item-desc">{{ item.prodGroupC }}(物料组编码){{setHyphen(item.prodGroupC, item.maxQty)}}{{ item.maxQty }}(未购数量)</span>
              <span class="content-item-desc">{{ item.orderNo }}</span>
              <span v-if="form.objectNo != 'PM02A' && form.objectNo != 'PM02AS'" class="content-item-desc">{{ item.vendorName }}</span>
            </template>
            <span class="multi-checkbox">
              <van-checkbox v-model="item.checked" />
            </span>
          </div>
        </div>
      </van-list>
    </van-pull-refresh>
  </van-popup>
</template>

<script setup>
  import { ref, reactive, provide, watch, computed } from 'vue'
  import { Notify } from 'vant' 
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  import { getPurchaseOrder } from '@/api/newProject/basic.select'

  const emits = defineEmits(['handleAdd'])

  const showPopup = ref(false)
  const form = ref({
    objectNo: 'PM02', // 单据类型
    orderNo: '', // 单据号
    vendorName: '', // 客户名称
    userNo: '',
    pdtNo: '',
    labelTypeE: '',
    productName: '', // 商品名称
    empName: '', // 申请人
    orgCoNo: getDefaultOrgCoNo(),
    pageSize: 20,
    pageNum: 0,
    sort: '',
    sortOrder: '',
    pageQuery: true,
    sortType: '',
  })
  const objectNoList = reactive([
    { value: 'SM07', label: '出口合同' },
    { value: 'PM03', label: '国内销售合同' },
    { value: 'PM02', label: '商品库商品 ' },
    { value: 'PM02A', label: '采购申请单 ' },
    { value: 'PM02AS', label: '采购申请单(安全经费)' },
  ])
  let selections = reactive([])
  let data = ref([])
  const total = ref(0)
  const loading = ref(false)
  const finished = ref(false)
  const refreshing = ref(false)
  const wth = ref('calc(80vh - 30px - 165.98px - 5px - 20px)')

  const setHyphen = computed(() => (fieldValueA, fieldValueB) => {
    if (fieldValueA && fieldValueB && fieldValueB != 0 && fieldValueA != 0) {
      return '-'
    } else {
      return ''
    }
  })
  const onLoad = () => {
    form.value.pageNum = form.value.pageNum + 1
    getPurchaseOrder(form.value).then((res) => {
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
    if (selections.length == 0) {
      Notify({
        type: 'danger',
        message: `请选择数据`,
      })
      return
    }
    emits('handleAdd', selections, form.value)
    selections = []
  }

  const handleClosed = () => {
    data.value.forEach(selection => {
      selection.checked = false
    })
    selections.length = 0
  }

  const show = () => {
    showPopup.value = true
  }

  const hide = () => {
    showPopup.value = false
  }

  watch(() => form.value.objectNo, (val) => {
    onRefresh()
    if(val === 'PM02A' || val === 'SM07') {
      wth.value = 'calc(80vh - 30px - 199.98px - 5px - 20px)'
    } else {
      wth.value = 'calc(80vh - 30px - 165.98px - 5px - 20px)'
    }
  }, { immediate: true, deep: true })

  defineExpose({ show, hide })

  provide('title', '选择合同商品')
</script>

<style lang="less" scoped>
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
    height: var(--wth);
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