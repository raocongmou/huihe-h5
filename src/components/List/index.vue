<template>
  <div v-if="showSearchBtn" class="list-tool-btn">
    <van-button
      size="small"
      icon="search"
      type="primary"
      @click="showSearchPopup"
    >
      查找
    </van-button>
    <van-button
      v-if="showAdd"
      size="small"
      icon="add"
      type="primary"
      @click="handleAdd"
      style="margin-left: 10px"
    >
      新增
    </van-button>
  </div>
  <van-pull-refresh v-model="refreshing" @refresh="onRefresh" class="list-box">
    <van-list
      v-model:loading="loading"
      :finished="finished"
      finished-text="没有更多了"
      @load="onLoad"
    >
      <div class="content">
        <template v-for="(item, index) in data" :key="index">
          <div
            @click="handleItemClick(item)"
            @touchstart="handleTouchstart(item, index)"
            @touchend="handleTouchend"
          >
            <template v-for="list in lists" :key="list.prop">
              <div v-if="list.type === 'header'" class="list-header">
                <span>{{ item[list.prop] }}</span>
                <span v-if="list.formatter === 'number'">
                  {{ Number(item[list.prop1]).toFixed(1) }}
                </span>
                <span v-else>{{ item[list.prop1] }}</span>
                <span
                  v-if="list.prop2"
                  :class="list.setDictionaryClass(item[list.prop2])"
                >
                  {{
                    list.setDictionary
                      ? list.setDictionary(item[list.prop2])
                      : item[list.prop2] || '空值'
                  }}
                </span>
              </div>
              <div
                v-if="list.type === 'content'"
                class="list-content"
                :style="{
                  '--wth': list.label.length * 16 + 'px',
                }"
              >
                <span>{{ list.label }}</span>
                <span v-if="list.setDictionary">
                  {{ list.setDictionary(item, list.prop) }}
                </span>
                <span v-else-if="list.columns && list.columns.length">
                  {{ list.columns.filter((x) => x.value == item[list.prop])[0]?.label  }}
                </span>
                <span v-else>{{ item[list.prop] }}</span>
              </div>
              <div v-if="list.type === 'footer'" class="list-content">
                <span>{{ list.label }}</span>
                <span>
                  {{ item[list.prop1] }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  {{ item[list.prop2] }}
                </span>
              </div>
            </template>
            <div v-if="showOperation" class="list-operation">
              <span>操作列</span>
              <span class="operation">
                <slot :row="item">
                  <van-button
                    type="primary"
                    color="#1598fa"
                    size="mini"
                    @click.stop="handleFile(item)"
                  >
                    附件
                  </van-button>
                </slot>
              </span>
            </div>
          </div>
        </template>
      </div>
    </van-list>
  </van-pull-refresh>
  <van-action-sheet
    v-model:show="longClickShow"
    :actions="longClickActions"
    @select="longClickAction"
    description="请选择操作"
    cancel-text="取消"
  />
  <SearchPopup
    ref="searchPopupRef"
    v-model="form"
    :formConfigs="formConfigs"
    :title="popupTitle"
    @handleSearch="handleSearch"
    @handleReset="handleReset"
    @handleClickPopup="handleClickPopup" 
  />
  <Files ref="filesRef" />
</template>

<script>
  export default {
    name: 'List',
  }
</script>

<script setup>
  import ButtonEnumConstant from '@/constant/buttonEnumConstant'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'
  import { ref, watch, onMounted } from 'vue'
  import { getDefaultOrgCoNo } from '@/utils/user.setting'
  import { useRouter } from 'vue-router'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    }, // 表单双向绑定
    showSearchBtn: {
      type: Boolean,
      default: true,
    }, // 是否显示查询按钮
    showAdd: {
      type: Boolean,
      default: false,
    }, // 是否显示新增按钮
    fetchData: Function, // 获取列表《接口》
    lists: Array, // 列表配置
    formConfigs: Array, // 查询表单配置
    path: String, // 跳转详情路径
    popupTitle: String, // 查询弹窗标题
    primaryKey: String, // 详情接口主键
    showOperation: {
      // 是否显示操作列
      type: Boolean,
      default: false,
    },
    objectNo: String, // 单据类型 例如【PM03】
    objNo: String, // 单据编号 例如销售合同号字段名称-【isNo】
    objId: String, // 特殊模块用到 如客户档案申请、供应商档案申请等
  })

  const emits = defineEmits(['update:modelValue', 'handleClickPopup'])
  const form = ref({ ...props.modelValue })
  const backupForm = ref({})
  const searchPopupRef = ref()
  const total = ref(0)
  const data = ref([])
  const loading = ref(false)
  const finished = ref(false)
  const refreshing = ref(false)
  const router = useRouter()
  const longClickTargetItem = ref(null)
  const longClickTargetIndex = ref(null)
  const longClickShow = ref(false)
  const longClickActions = ref([])
  const timer = ref(null)
  const onceClick = ref(true)
  const lastTime = ref(null)
  const firstTime = ref(null)
  const filesRef = ref()
  // 获取列表
  const onLoad = () => {
    form.value.orgCoNo = form.value.orgCoNo || getDefaultOrgCoNo()
    form.value.pageNum = form.value.pageNum + 1
    delete form.value.undefined
    console.log('form', form.value);
    props
      .fetchData(form.value)
      .then((res) => {
        if (refreshing.value) {
          data.value = []
          refreshing.value = false
        }
        data.value = data.value.concat(res.data)
        total.value = res.total
        loading.value = false
        finished.value = false
        if (data.value.length >= total.value) {
          finished.value = true
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }
  // 点击查找
  const showSearchPopup = () => {
    searchPopupRef.value.show()
  }
  const handleFile = (item) => {
    const file = Object.assign(
      {},
      props.objectNo === ObjectNoTypeConstant.PM02A ||
        props.objectNo === ObjectNoTypeConstant.VD05 ||
        props.objectNo === ObjectNoTypeConstant.VD06
        ? {
            objectNo: props.objectNo,
            objNo: item[props.objNo],
          }
        : props.objectNo === ObjectNoTypeConstant.VD05_A ||
            props.objectNo === ObjectNoTypeConstant.VD06_A
          ? {
              objectNo: props.objectNo,
              objId: item[props.objId],
              objNo: item[props.objNo],
            }
          : {
              objectNo: props.objectNo,
              objId: item[props.primaryKey],
              objNo: item[props.objNo],
            }
    )
    filesRef.value.show(file)
  }
  const handleAdd = () => {
    if (props.primaryKey) {
      router.push({
        path: props.path,
        query: { [props.primaryKey]: null, edit: ButtonEnumConstant.add },
      })
    } else {
      emits('handleAdd')
    }
  }
  // 搜索
  const handleSearch = () => {
    onRefresh()
  }
  //点击重置
  const handleReset = () => {
    for (let key in backupForm.value) {
      form.value[key] = backupForm.value[key]
    }
    data.value = []
    form.value.pageNum = 0
    finished.value = false
    loading.value = true
  }

  const handleItemClick = (item) => {
    if (onceClick.value) {
      handleClick(item)
    }
  }

  // 点击弹出弹窗
  
  const handleClickPopup = (formConfig) => {
    emits('handleClickPopup', formConfig)
  }
  //跳转到详情界面
  const handleClick = (item) => {
    router.push({
      path: props.path,
      query: { primaryKey: item[props.primaryKey] },
    })
  }
  //长按
  const longClickAction = (action) => {
    longClickShow.value = false
    if (action.name === null || action.name == '') {
      return
    }
    if (action.name === '查阅') {
      handleClick(longClickTargetItem.value)
    } else if (action.name === '合同预览') {
      orderPdfView(longClickTargetItem.value, longClickTargetIndex.value)
    }
  }
  const onRefresh = () => {
    data.value = []
    form.value.pageNum = 0
    onLoad()
  }

  // 长按逻辑
  const handleTouchstart = (item, i) => {
    firstTime.value = new Date().getTime()
    timer.value = setTimeout(() => {
      handleLongClick(item, i)
    }, 800)
  }

  const handleTouchend = () => {
    lastTime.value = new Date().getTime()
    if (lastTime.value - firstTime.value < 300) {
      onceClick.value = true
    } else {
      onceClick.value = false
    }
    clearTimeout(timer.value)
  }

  const handleLongClick = (item, i) => {
    longClickTargetItem.value = null
    longClickTargetItem.value = item
    longClickTargetIndex.value = null
    longClickTargetIndex.value = i
    createDataLongClickActions(item)
    longClickShow.value = true
  }
  const createDataLongClickActions = (item) => {
    longClickActions.value[0] = { name: '合同预览' }
    longClickActions.value[1] = { name: '查阅' }
  }

  onMounted(() => {
    for (let key in form.value) {
      backupForm.value[key] = form.value[key]
    }
  })

  watch(
    () => form.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )

  defineExpose({
    handleSearch,
    searchPopupRef,
  })
</script>

<style scoped lang="less">
  .list-tool-btn {
    display: flex;
    width: calc(100% - 20px);
    padding: 10px;
    background-color: #eff3f6;
    button {
      width: 100%;
    }
  }
  .list-box {
    background-color: #eff3f6;
    height: calc(100vh - 84px);
    width: 100%;
    overflow: auto;
    .content {
      div {
        display: flex;
        flex-direction: column;
        margin: 0px 10px 10px 10px;
        border-radius: 10px;
        font-size: 14px !important;
        background-color: #fff;
        color: #777777;
        overflow: hidden;
        box-sizing: border-box;

        .list-header {
          margin: 0;
          flex-direction: row;
          justify-content: space-between;
          display: flex;
          line-height: 35px;
          border-bottom: 2px dashed #eee;
          padding-right: 5px;
          span {
            color: #212121;
          }
          span:nth-child(1) {
            font-size: 16px;
            margin-left: 20px;
            font-weight: 550;
          }
          span:nth-child(2) {
            font-size: 16px;
          }
          span:nth-child(3) {
            font-size: 13px;
          }
          .audit-bgc-red {
            color: white;
            background-color: red;
            height: 25px;
            line-height: 25px;
            padding: 0 10px 0 10px;
            font-size: 12px !important;
            margin-top: 5px;
          }
          .audit-bgc-black {
            color: white;
            background-color: #ddd;
            height: 25px;
            line-height: 25px;
            padding: 0 10px 0 10px;
            font-size: 12px !important;
            margin-top: 5px;
          }
          .audit-bgc-white {
            color: white;
            background-color: white;
            height: 25px;
            line-height: 25px;
            padding: 0 10px 0 10px;
            font-size: 12px !important;
            margin-top: 5px;
          }
          .audit-bgc-blue {
            color: white;
            background-color: #1598fa;
            height: 25px;
            line-height: 25px;
            padding: 0 10px 0 10px;
            font-size: 12px !important;
            margin-top: 5px;
          }
        }
        .list-content {
          margin: 0;
          flex-direction: row;
          justify-content: space-between;
          display: flex;
          line-height: 25px;
          span {
            color: #000;
          }
          span:nth-child(1) {
            color: #9d9d9d;
            margin-left: 20px;
            width: var(--wth);
          }
          span:nth-child(2) {
            flex: 1;
            text-align: right;
            color: #212121;
            margin-right: 20px;
            word-break: break-all;
          }
          .audit-bgc-red {
            color: red;
          }
          .audit-bgc-black {
            color: black;
          }
          .audit-bgc-blue {
            color: blue;
          }
        }
        .list-operation {
          margin: 0;
          flex-direction: row;
          justify-content: space-between;
          display: flex;
          line-height: 30px;
          span {
            color: #000;
          }
          span:nth-child(1) {
            color: #9d9d9d;
            margin-left: 20px;
          }
          span:nth-child(2) {
            color: #212121;
            margin-right: 20px;
          }
          .operation {
            display: flex;
            justify-content: center;
            align-items: center;
          }
        }

        .is-data-audit-status {
          margin: 0;
          flex-direction: row;
          justify-content: space-between;
          display: flex;
          line-height: 35px;
          span:nth-child(1) {
            margin-left: 20px;
            color: #19446d;
          }
          span:nth-child(3) {
            color: gray;
            margin-right: 20px;
          }
          .audit-bgc-red {
            color: red;
          }
          .audit-bgc-black {
            color: black;
          }
          .audit-bgc-blue {
            color: blue;
          }
        }
        // 往来单位
        .vendor-name {
          margin: 0;
          padding-left: 20px;
          color: #19446d;
        }
        .employee-code-total {
          margin: 0;
          display: flex;
          flex-direction: row;
          line-height: 46px;
          color: #777777;
          justify-content: space-between;
          span:nth-child(1) {
            margin-left: 20px;
          }
          span:nth-child(2) {
            margin-left: -90px;
          }
          span:nth-child(3) {
            margin-right: 20px;
            font-size: 12px !important;
          }
        }

        .employee-org-name {
          margin: 0;
          display: inline-block;
          color: #777777;
          span:nth-child(1) {
            margin-left: 20px;
          }
          span:nth-child(2) {
            margin-left: 20px;
          }
        }
        .contact-number {
          display: flex;
          flex-direction: row;
          span {
            width: 33.33%;
          }
        }
      }
    }
  }
  .van-button--mini {
    width: 46px;
  }
</style>
