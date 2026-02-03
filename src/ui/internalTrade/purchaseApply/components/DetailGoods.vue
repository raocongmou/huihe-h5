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
    <div class="goods-tip" v-if="!readonly">
      <pre style="color: red; font-family: 'Microsoft YaHei'">
若对申购的物料编码\含税单价等信息有疑问,请联系相关采购人员</pre
      >
    </div>
    <div :class="['scroll-wrap', readonly ? '' : 'active']">
      <van-collapse v-model="active" accordion>
        <van-collapse-item
          v-for="(item, index) in formData.items"
          :key="item.poMid"
          :title="setTitle(item, index)"
        >
          <van-form label-width="120">
            <van-field
              v-model="item.pdtGroup"
              readonly
              label-width="56"
              label="物料组"
            />
            <van-field
              v-model="item.pdtNo"
              readonly
              label-width="80"
              label="物料编码"
            />
            <van-field
              v-model="item.pdtName"
              readonly
              label="物料名称"
              label-width="80"
            />
            <!-- <van-field
              :ref="(el) => setPdtGroupRefMap(el, 'pdtGroupRef' + index)"
              v-model="item.pdtGroup"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="pdtGroupRefs['pdtGroupRef' + index].focus()"
              label-width="56"
              label="物料组"
            />
            <van-field
              :ref="(el) => setPdtNoRefMap(el, 'pdtNoRef' + index)"
              v-model="item.pdtNo"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="pdtNoRefs['pdtNoRef' + index].focus()"
              label-width="56"
              label="物料编码"
            /> 
            <van-field
              :ref="(el) => setPdtNameRefMap(el, 'pdtNameRef' + index)"
              v-model="item.pdtName"
              :readonly="readonly"
              label="物料名称"
              label-width="80"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="pdtNameRefs['pdtNameRef' + index].focus()"
            /> -->
            <van-field
              :ref="(el) => setSpecRefMap(el, 'specRef' + index)"
              v-model="item.spec"
              :readonly="readonly"
              label="规格型号"
              label-width="80"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="specRefs['specRef' + index].focus()"
            />
            <van-field
              v-model="item.uom"
              readonly
              label="单位"
              label-width="60"
            />
            <van-field
              :ref="(el) => setQuantityRefMap(el, 'quantityRef' + index)"
              v-model="item.quantity"
              :readonly="readonly"
              label="申购数量"
              required
              type="number"
              :right-icon="readonly ? '' : 'edit'"
              :formatter="beforeInput"
              @click-right-icon="quantityRefs['quantityRef' + index].focus()"
              @blur="formula($event, item, 'quantity', index)"
            />
            <van-field
              :ref="(el) => setPriceRefMap(el, 'priceRef' + index)"
              v-model="item.price"
              :readonly="readonly"
              label="含税单价(元)"
              :right-icon="readonly ? '' : 'edit'"
              type="number"
              :formatter="beforeInput"
              @click-right-icon="priceRefs['priceRef' + index].focus()"
              @blur="formula($event, item, 'price', index)"
            />
            <van-field
              :ref="(el) => setAmountRefMap(el, 'amountRef' + index)"
              v-model="item.amount"
              :readonly="readonly"
              label="含税金额(元)"
              :right-icon="readonly ? '' : 'edit'"
              type="number"
              :formatter="beforeInput"
              @click-right-icon="amountRefs['amountRef' + index].focus()"
              @blur="formula($event, item, 'amount', index)"
            />
            <van-field v-model="item.atr" readonly label="增值税率(%)" />
            <van-field
              :ref="(el) => setRemarkRefMap(el, 'remarkRef' + index)"
              v-model="item.remark"
              label="备注"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              @click-right-icon="remarkRefs['remarkRef' + index].focus()"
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
  const pdtGroupRefs = reactive({})
  const pdtNoRefs = reactive({})
  const pdtNameRefs = reactive({})
  const specRefs = reactive({})
  const quantityRefs = reactive({})
  const priceRefs = reactive({})
  const amountRefs = reactive({})
  const remarkRefs = reactive({})
  const productSelectRef = ref(null)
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

  const handleBlur = (e) => {
    e.target.value = Number(e.target.value).toFixed(2)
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
    return (
      index +
      1 +
      '.' +
      (item.pdtNo ? item.pdtNo : '') +
      (item.pdtGroup ? '-' + item.pdtGroup : '')
    )
  })
  const setSpecRefMap = (el, item) => {
    if (el && item) {
      specRefs[item] = el
    }
  }
  const setQuantityRefMap = (el, item) => {
    if (el && item) {
      quantityRefs[item] = el
    }
  }
  const setPriceRefMap = (el, item) => {
    if (el && item) {
      priceRefs[item] = el
    }
  }
  const setAmountRefMap = (el, item) => {
    if (el && item) {
      amountRefs[item] = el
    }
  }
  const setRemarkRefMap = (el, item) => {
    if (el && item) {
      remarkRefs[item] = el
    }
  }
  // 金额相关处理
  const beforeInput = (value) => {
    if (value == '' || value == undefined) {
      return null
    }
    return value.replace(/\-/g, '')
  }
  //计算金额
  const formula = ($event, row, field) => {
    row[field] = $event.target.value = Number($event.target.value).toFixed(
      field === 'price' ? 4 : field === 'quantity' ? 3 : 2
    )
    if (field === 'price') {
      // 含税金额(元) = 申购数量 * 含税单价(元)
      row.amount = (
        Number(row.quantity).toFixed(3) * $event.target.value
      ).toFixed(2)
    } else if (field === 'quantity') {
      // 含税金额(元) = 申购数量 * 含税单价(元)
      row.amount = ($event.target.value * Number(row.price).toFixed(4)).toFixed(
        2
      )
    } else if (field === 'amount') {
      // 含税单价(元) = 含税金额(元) / 申购数量
      if (row.quantity != undefined && row.quantity != 0) {
        row.price = (
          $event.target.value / Number(row.quantity).toFixed(3)
        ).toFixed(4)
      }
    }
    formData.value.poAmount = formData.value.items
      .reduce((pre, item) => pre + Number(item.amount), 0)
      .toFixed(2)
  }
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
