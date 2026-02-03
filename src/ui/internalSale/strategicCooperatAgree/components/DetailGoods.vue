<template>
  <div class="detail-goods">
    <div class="add_goods_btn" v-if="!readonly">
      <van-button
        type="default"
        size="small"
        icon="plus"
        color="#2394f2"
        style="width: 95%"
        @click="handleAddGoods"
      >
        添加商品
      </van-button>
    </div>
    <div :class="setGoodsClass">
      <van-collapse
        v-model="active"
        accordion
      >
        <template v-for="(item, index) in formData.items" :key="index">
          <van-collapse-item
            :name="index"
            :title="setTitle(item, index)"
          >
            <van-form>
              <van-field
                label-width="68"
                required
                v-model="item.pdtNameC"
                readonly
                label="中文品名"
              />
              <van-row>
                <van-col span="14">
                  <van-field
                    label-width="68"
                    v-model="item.pdtNo1"
                    readonly
                    label="商品编号"
                  />
                </van-col>
                <van-col span="10">
                  <van-field
                    :ref="(el) => setAtrRefMap(el, 'atrRef' + index)"
                    label-width="56"
                    v-model="item.atr"
                    :readonly="readonly"
                    label="税率(%)"
                    placeholder="税率(%)"
                    type="number"
                    :right-icon="readonly ? '' : 'edit'"
                    :formatter="beforeInput"
                    @click-right-icon="atrRefs['atrRef' + index].focus()"
                  />
                </van-col>
              </van-row>
              <van-field
                :ref="(el) => setSpecRefMap(el, 'specRef' + index)"
                label-width="68"
                v-model="item.spec"
                border
                :readonly="readonly"
                label="规格型号"
                :right-icon="readonly ? '' : 'edit'"
                @click-right-icon="specRefs['specRef' + index].focus()"
              />
              <van-field
                :ref="(el) => setHlRefMap(el, 'hlRef' + index)"
                label-width="68"
                v-model="item.hl"
                border
                :readonly="readonly"
                label="含量(%)"
                type="number"
                :right-icon="readonly ? '' : 'edit'"
                :formatter="beforeInput"
                @click-right-icon="hlRefs['hlRef' + index].focus()"
              />
              <van-field
                :ref="(el) => setQuantityRefMap(el, 'quantityRef' + index)"
                required
                label-width="68"
                v-model="item.quantity"
                @change="changePdtItemNum(index, 'quantity')"
                border
                :readonly="readonly"
                label="下单数量"
                placeholder="下单数量"
                type="number"
                :right-icon="readonly ? '' : 'edit'"
                :formatter="beforeInput"
                @click-right-icon="quantityRefs['quantityRef' + index].focus()"
              />
              <van-field
                :ref="(el) => setUnitPriceRefMap(el, 'unitPriceRef' + index)"
                label-width="68"
                v-model="item.unitPrice"
                required
                :readonly="readonly || formData.saleType === '4085'"
                type="number"
                @change="changePdtItemNum(index, 'unitPrice')"
                label="物料单价"
                placeholder="物料单价"
                :right-icon="
                  formData.saleType === '4085' || readonly ? '' : 'edit'
                "
                :formatter="beforeInput"
                @click-right-icon="unitPriceRefs['unitPriceRef' + index].focus()"
              />
              <van-field
                label-width="68"
                v-model="item.amount"
                required
                readonly
                @change="changePdtItemNum(index, 'amount')"
                label="订单金额"
                placeholder="输入单价和下单数量自动换算"
              />
              <van-field
                :ref="(el) => setUnitStdCostRefMap(el, 'unitStdCostRef' + index)"
                label-width="68"
                v-model="item.unitStdCost"
                :readonly="readonly"
                label="成本单价"
                :right-icon="readonly ? '' : 'edit'"
                placeholder="成本单价"
                type="number"
                @click-right-icon="unitStdCostRefs['unitStdCostRef' + index].focus()"
              />
              <van-field
                :ref="(el) => setRemarkRefMap(el, 'remarkRef' + index)"
                label-width="68"
                v-model="item.remark"
                :readonly="readonly"
                type="textarea"
                autosize
                rows="1"
                label="备注"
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
                    @click="handleDeleteGoods(item, index)"
                  />
                </template>
              </van-cell>
            </van-form>
          </van-collapse-item>
        </template>
      </van-collapse>
    </div>
    <ProductSelect ref="productSelectRef" @handleAdd="handleAddProductSelect" />
  </div>
</template>

<script setup>
  import { watch, ref, computed, reactive } from 'vue'
  import { Dialog, Notify } from 'vant'
  import { numberFormat } from '@/utils/format'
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

  const formData = ref({ ...props.modelValue })
  const active = ref(0)
  const productSelectRef = ref(null)
  let atrRefs = reactive({})
  let specRefs = reactive({})
  let hlRefs = reactive({})
  let quantityRefs = reactive({})
  let unitPriceRefs = reactive({})
  let unitStdCostRefs = reactive({})
  let remarkRefs = reactive({})
  let items = reactive({
    amount: null,
    amountPs: null,
    atr: null,
    cartons: null,
    changeFlag1: null,
    changeFlag2: null,
    ckAmount: null,
    ckAmount1: null,
    ckFlag: null,
    docentry: null,
    empid1: null,
    empid2: null,
    fee: null,
    flag1: null,
    flag2: null,
    flag3: null,
    flag4: null,
    groupNo: null,
    hl: null,
    isMid: null,
    isno: '',
    objectNo: '',
    oid: null,
    orderMid1: null,
    orderMid2: null,
    orderMidSource: null,
    orderNo: '',
    orderSid: null,
    originalCountry: '',
    overage: null,
    pManufactory: '',
    pdtId: null,
    pdtNameC: '',
    pdtNameE: '',
    pdtNo1: '',
    pkId: null,
    poPdtId: null,
    qualityLevel: '',
    quantity: null,
    quantity1: null, // 出库单数量
    quantity2: null,
    quantity3: null,
    quantity4: null,
    remark: '',
    reqCost: null,
    reqPrice: null,
    reqQuantity: null,
    saleType: '',
    sapOrderNo: '',
    sapPosNr: '',
    shortage: null,
    spec: '',
    unitPrice: null,
    unitStdCost: null,
    uom: '',
    uom1: '',
    wareLoc: '',
    wareLocNo: '',
    sapUnit: '',
    sapUnitRate: '',
    sapPrice: null,
    sapQtty: null,
    uomName: '',
    sapQtty1: '', // 出库数量
    wckQty: '', // 未出库数量
    ckzyQty: '', // 出库占用数量
  })
  // 当前是新增商品名称还是编辑商品名称
  const emits = defineEmits(['update:modelValue'])
  const setGoodsClass = computed(() => {
    return [!props.readonly ? 'goods-active' : '', 'goods_list']
  })
  const setTitle = computed(() => (item, index) => {
    return index + 1 + '.' + item.pdtNameC + '-' + item.pdtNo1
  })
  const setRemarkRefMap = (el, item) => {
    if (el && item) {
      remarkRefs[item] = el
    }
  }
  const setUnitStdCostRefMap = (el, item) => {
    if (el && item) {
      unitStdCostRefs[item] = el
    }
  }
  const setUnitPriceRefMap = (el, item) => {
    if (el && item) {
      unitPriceRefs[item] = el
    }
  }
  const setQuantityRefMap = (el, item) => {
    if (el && item) {
      quantityRefs[item] = el
    }
  }
  const setHlRefMap = (el, item) => {
    if (el && item) {
      hlRefs[item] = el
    }
  }
  const setAtrRefMap = (el, item) => {
    if (el && item) {
      atrRefs[item] = el
    }
  }
  const setSpecRefMap = (el, item) => {
    if (el && item) {
      specRefs[item] = el
    }
  }
  //点击添加商品
  const handleAddGoods = () => {
    productSelectRef.value.show(formData.value.orgNo, ObjectNoTypeConstant.PM03)
  }
  const handleAddProductSelect = (selections) => {
    if (selections && selections.length) {
      selections.forEach((item) => {
        let detail = Object.assign({}, items)
        detail.pdtId = item.pdtId
        detail.pdtNo1 = item.pdtNo1
        detail.uom = item.uom
        detail.uom1 = item.uom1
        detail.amountPs = item.amountPs
        detail.pdtNameC = item.pdtNameC
        detail.pdtNameE = item.pdtNameE
        detail.spec = item.specificationC
        detail.hl = item.hl
        detail.sapUnit = item.sapUnit
        detail.sapUnitRate = item.sapUnitRate
        detail.uomName = item.uomName
        detail.atr = item.atr
        formData.value.items.push(detail)
      })
    }
    productSelectRef.value.hide()
  }

  const changePdtItemNum = (index, changeField) => {
    let quantity = formData.value.items[index].quantity
    let unitPrice = formData.value.items[index].unitPrice
    let amount = formData.value.items[index].amount
    let sapUnitRate = formData.value.items[index].sapUnitRate
    let sapQtty = formData.value.items[index].sapQtty
    let sapPrice = formData.value.items[index].sapPrice
    if (changeField === 'quantity') {
      if (unitPrice && unitPrice > 0) {
        formData.value.items[index].amount = quantity * unitPrice
        formData.value.items[index].amount = numberFormat(
          formData.value.items[index].amount,
          2
        )
        computeAllAmount()
      } else if (amount) {
        formData.value.items[index].unitPrice = amount / quantity
        formData.value.items[index].sapPrice = (amount / quantity) * sapUnitRate
      }
      if (sapUnitRate && sapUnitRate > 0) {
        // 重新计算 sap的销售数量
        formData.value.items[index].sapQtty = quantity / Number(sapUnitRate)
      }
      computeAllQuantiy()
    } else if (changeField === 'unitPrice') {
      // 单价的修改
      if (quantity && quantity > 0) {
        formData.value.items[index].amount = quantity * unitPrice
        formData.value.items[index].amount = numberFormat(
          formData.value.items[index].amount,
          2
        )
        computeAllAmount()
      } else if (amount) {
        formData.value.items[index].quantity = amount / unitPrice
      }
      if (sapUnitRate && sapUnitRate > 0) {
        // 重新计算 sap的销售数量
        formData.value.items[index].sapPrice = unitPrice * Number(sapUnitRate)
      }
    } else if (changeField === 'sapPrice') {
      formData.value.items[index].unitPrice = sapPrice / Number(sapUnitRate)
      if (amount && amount > 0) {
        formData.value.items[index].sapQtty = amount / sapPrice
        formData.value.items[index].quantity =
          amount / (sapPrice / Number(sapUnitRate))
        computeAllQuantiy()
      } else {
        // 不存在金额，则计算金额 sap 销售单价 sap 单位
        if (sapQtty && sapQtty > 0) {
          formData.value.items[index].amount = sapPrice * sapQtty
          computeAllAmount()
        }
      }
    } else if (changeField === 'sapQtty') {
      formData.value.items[index].quantity = sapQtty * Number(sapUnitRate)
      if (sapPrice && sapPrice > 0) {
        formData.value.items[index].amount = sapQtty * sapPrice
        computeAllAmount()
      }
      computeAllQuantiy()
    } else if (changeField === 'amount') {
      if (quantity && quantity > 0) {
        // 数量存在，  计算 单价 以及sap 单价
        formData.value.items[index].unitPrice = amount / quantity
        formData.value.items[index].sapPrice = (amount / quantity) * sapUnitRate
      }
      computeAllAmount()
    }
  }

  //删除明细
  const handleDeleteGoods = (item, index) => {
    if (props.readonly) {
      Notify({ type: 'warning', message: '当前单据是只读状态,不可删除!' })
      return
    }
    Dialog.confirm({
      title: '提示',
      message: `确认删除${item.pdtNameC + '-' + item.pdtNo1}商品吗?`,
    })
      .then(() => {
        doDeletePdtItem(index)
      })
      .catch((res) => {})
  }

  const doDeletePdtItem = (index) => {
    if (formData.value.items[index].isMid) {
      var len = formData.value.filterItems.length
      formData.value.filterItems[len] = formData.value.items[index]
    }
    formData.value.items.splice(index, 1)
    computeAllQuantiy()
    computeAllAmount()
  }

  // 重新计算主表的总数量
  const computeAllQuantiy = () => {
    let quantity = 0
    for (let index = 0; index < formData.value.items.length; index++) {
      const element = formData.value.items[index]
      if (element && element.quantity) {
        quantity = quantity + Number(element.quantity)
      }
    }
    formData.value.quantity = quantity
  }

  // 重新计算主表的总金额
  const computeAllAmount = () => {
    let amount = 0
    for (let index = 0; index < formData.value.items.length; index++) {
      const element = formData.value.items[index]
      if (element && element.amount) {
        amount = amount + Number(element.amount)
      }
    }
    formData.value.totalIsValue = amount
    let totalIsValue = Number(formData.value.totalIsValue)
    let rate = Number(formData.value.preProportion)
    if (totalIsValue && rate) {
      formData.value.preSum = (totalIsValue * rate) / 100
    }
    emits('update:modelValue', formData.value)
  }

  // 处理商品信息是否录入
  const commodityInfo = () => {
    let isCorrect = true
    if (!formData.value.items.length > 0) {
      isCorrect = false
      Notify({ type: 'warning', message: '请新增商品' })
    } else {
      // 判断商品里面的数据有没有填写完整
      for (let i = 0; i < formData.value.items.length; i++) {
        let { quantity, unitPrice, atr, amount } = formData.value.items[i]
        if (!quantity) {
          Notify({
            type: 'warning',
            message: '请输入第' + (i + 1) + '个商品的下单数量',
          })
          isCorrect = false
          break
        }

        if (quantity < 0 || quantity == 0) {
          Notify({
            type: 'warning',
            message: '第' + (i + 1) + '个商品的下单数量不能小于或等于0',
          })
          isCorrect = false
          break
        }
        if (!unitPrice && formData.value.saleType !== '4085') {
          Notify({
            type: 'warning',
            message: '请输入第' + (i + 1) + '个商品的物料单价',
          })
          isCorrect = false
          break
        }
        if (
          (unitPrice < 0 || unitPrice == 0) &&
          formData.value.saleType !== '4085'
        ) {
          Notify({
            type: 'warning',
            message: '第' + (i + 1) + '个商品的物料单价不能小于或等于0',
          })
          isCorrect = false
          break
        }
        if (amount == 0)
          return Notify({
            type: 'warning',
            message: '第' + (i + 1) + '个商品的金额不能为0',
          })
      }
    }
    return isCorrect
  }

  // 金额相关处理
  const beforeInput = (value) => {
    return value.replace(/\-/g, '')
  }

  watch(
    () => formData.value,
    (val) => {
      emits('update:modelValue', val)
    },
    { deep: true, immediate: true }
  )

  defineExpose({ commodityInfo })
</script>

<style lang="less" scoped>
  .detail-goods {
    height: auto;
    .add_goods_btn {
      height: 31.98px;
      display: flex;
      justify-content: center;
    }
    .goods_list {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: calc(100% - 54.39px - 51.98px - 46px);
      overflow-y: scroll;
      &.goods-active {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 40px;
        height: calc(100% - 54.39px - 51.98px - 46px - 40px - 31.98px);
        overflow-y: scroll;
      }
    }
  }
</style>
