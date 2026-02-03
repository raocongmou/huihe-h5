<template>
  <div class="detail-goods">
    <div class="add-btn" v-if="!readonly">
      <van-button
        size="small"
        icon="plus"
        color="#2394f2"
        @click="handleAddGoods"
      >
        新增
      </van-button>
    </div>
    <div :class="['scroll-wrap', readonly ? '' : 'active']">
      <van-collapse v-model="active" accordion>
        <van-collapse-item
          v-for="(item, index) in formData.bank1"
          :key="item.poproductId"
          :title="setTitle(item, index)"
        >
          <van-form label-width="120">
            <FieldSelect
              v-model="item.cono"
              fieldName="cono"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="80"
              label="平台公司"
              :columns="Storage.get('orgCoList')"
            />
            <FieldSelect
              v-model="item.usageFlag"
              fieldName="usageFlag"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="80"
              label="是否启用"
              :columns="usageFlagList"
            />
            <van-field
              v-model="item.memo"
              :readonly="readonly"
              label="备注"
              :ref="(el) => setMemoRefMap(el, 'memoRef' + index)"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="memoRefs['memoRef' + index].focus()"
            />
            <van-cell title="操作行" v-if="!readonly">
              <template #right-icon>
                <van-button
                  color="#e85452"
                  square
                  size="small"
                  type="danger"
                  icon="delete"
                  text="删除"
                  style="height: 26px; width: 64px"
                  @click="handleDeleteGoods(index)"
                />
              </template>
            </van-cell>
          </van-form>
        </van-collapse-item>
      </van-collapse>
    </div>
    <ProductSelect ref="productSelectRef" @handleAdd="handleAddProductSelect" />
  </div>
</template>

<script setup>
  import { ref, computed, watch, reactive } from 'vue'
  import { Dialog, Notify } from 'vant'
  import Storage from '@/utils/storage'
  import ObjectNoTypeConstant from '@/constant/objectNoTypeConstant'

  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
  })

  const emits = defineEmits(['update:modelValue'])
  const formData = ref({ ...props.modelValue })
  const active = ref(0)
  const conoRefs = reactive({})
  const usageFlagRefs = reactive({})
  const memoRefs = reactive({})
  const productSelectRef = ref(null)
  const usageFlagList = [
    { value: 'Y', label: '启用' },
    { value: 'N', label: '禁用' },
  ]
  let items = reactive({
    amount: null,
    pdtGroup: '',
    pdtName: '',
    pdtNo: '',
    poMid: null,
    poNo: '',
    price: 0,
    quantity: null,
    spec: '',
    uom: '',
    vendorName: '',
    vendorNo: '',
    atr: null,
    oid: '',
  })

  const setMemoRefMap = (el, item) => {
    if (el && item) {
      memoRefs[item] = el
    }
  }
  const handleAddGoods = () => {
    if (
      formData.value.poType === null ||
      formData.value.poType === '' ||
      formData.value.poType === undefined
    ) {
      Notify({
        type: 'danger',
        message: '请先选择采购类型!',
      })
      return
    }
    productSelectRef.value.show(
      '',
      ObjectNoTypeConstant.PM02A,
      formData.value.poType
    )
  }
  const handleAddProductSelect = (selections) => {
    if (selections && selections.length) {
      selections.forEach((item) => {
        let detail = Object.assign({}, items)
        detail.uom = item.uom
        detail.pdtName = item.pdtNameC
        detail.pdtNo = item.pdtNo1
        detail.spec = item.specificationC
        detail.pdtGroup = item.labelTypeE
        detail.atr = item.atr
        formData.value.items.push(detail)
      })
    }
    productSelectRef.value.hide()
  }
  const setTitle = computed(() => (item, index) => {
    Storage.get('orgCoList').forEach((x) => {
      if (x.value === item.cono) {
        item.cono = x.label
      }
    })
    return index + 1 + '.' + (item.cono ? item.cono : '')
  })
  // 出库商品删除
  const handleDeleteGoods = (index) => {
    Dialog.confirm({
      title: '提示',
      message: '确认删除当前商品吗?',
    })
      .then(() => {
        if (
          formData.value.items[index].poMid ||
          formData.value.items[index].poMid == 0
        ) {
          formData.value.filterItems.push(formData.value.items[index])
        }
        formData.value.items.splice(index, 1)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
</script>

<style lang="less" scoped>
  .detail-goods {
    position: relative;
    height: calc(100vh - 46px - 51.98px - 54.39px);
    .add-btn {
      width: calc(100% - 32px);
      margin: auto;
      height: 31.98px;
      display: flex;
      button {
        width: 100%;
      }
    }

    .goods-tip {
      margin: auto;
      margin-top: 5px;
      width: calc(100% - 0.8rem);
      font-size: 12px;
      color: red;
      .span {
        color: red;
      }
    }
    .scroll-wrap {
      position: absolute;
      width: 100%;
      height: calc(100vh - 46px - 51.98px - 54.39px);
      overflow: auto;
      &.active {
        height: calc(100vh - 46px - 51.98px - 54.39px - 31.98px - 19.9px);
      }
    }
  }
</style>
