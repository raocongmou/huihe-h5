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
    <div
      :class="['scroll-wrap', readonly ? '' : 'active']"
      v-if="formData.items.length"
    >
      <van-collapse v-model="active" accordion>
        <van-collapse-item
          v-for="(item, index) in formData.items"
          :key="item.pkid"
          :title="setTitle(item, index)"
        >
          <van-form ref="formRef" label-width="120">
            <van-field
              v-model="item.pdtName"
              readonly
              label-width="56"
              label="商品名称"
            />
            <van-field
              v-model="item.pdtNo"
              readonly
              label-width="56"
              label="商品编码"
            />
            <van-field
              v-model="item.spec"
              readonly
              label-width="56"
              label="规格型号"
            />
            <van-field
              v-model="item.atr"
              readonly
              label-width="56"
              label="税率"
            />
            <van-field
              v-model="item.uom"
              readonly
              label-width="56"
              label="销售单位"
            />
            <van-field
              v-model="item.oriQty"
              readonly
              label-width="80"
              label="原已出数量"
            />
            <van-field
              v-model="item.oriPrice"
              readonly
              label-width="80"
              label="原销售单价"
            />
            <van-field
              v-model="item.oriAmount"
              readonly
              label-width="80"
              label="原已出金额"
            />
            <van-field
              :ref="(el) => setPriceRefMap(el, 'priceRef' + index)"
              v-model="item.price"
              :readonly="readonly"
              required
              :rules="ValidateModel.goodsRules.price"
              :right-icon="readonly ? '' : 'edit'"
              label-width="80"
              label="退/调单价"
              type="number"
              @change="formula(item, 'price', index)"
              @click-right-icon="priceRefs['priceRef' + index].focus()"
            />
            <van-field
              :ref="(el) => setQuantityRefMap(el, 'quantityRef' + index)"
              v-model="item.quantity"
              :readonly="readonly"
              required
              :rules="ValidateModel.goodsRules.quantity"
              :right-icon="readonly ? '' : 'edit'"
              label-width="105"
              label="申请调/退数量"
              type="number"
              @change="formula(item, 'quantity', index)"
              @click-right-icon="quantityRefs['quantityRef' + index].focus()"
            />
            <van-field
              :ref="(el) => setAmountRefMap(el, 'amountRef' + index)"
              v-model="item.amount"
              :readonly="readonly"
              required
              :rules="ValidateModel.goodsRules.amount"
              :right-icon="readonly ? '' : 'edit'"
              label-width="105"
              label="申请调/退金额"
              type="number"
              @change="formula(item, 'amount', index)"
              @click-right-icon="amountRefs['amountRef' + index].focus()"
            />
            <van-field
              v-model="item.quantity1"
              readonly
              label-width="105"
              label="实际调/退数量"
            />
            <van-field
              v-model="item.amount1"
              readonly
              label-width="105"
              label="实际调/退金额"
            />
            <van-field
              v-model="item.sapUnitRate"
              readonly
              label-width="80"
              label="SAP转换比"
            />
            <van-field
              v-model="item.sapUnit"
              readonly
              label-width="105"
              label="SAP计量单位"
            />
            <van-field
              v-model="item.sapQty"
              readonly
              label-width="125"
              label="SAP申请调/退数量"
            />
            <FieldSelect
              v-model="item.oriTradeType"
              fieldName="oriTradeType"
              label-width="105"
              label="原贸易方式"
              :columns="oriTradeTypeList || []"
            />
            <van-field
              v-model="item.oriSaleOrderNo"
              readonly
              label-width="125"
              label="原销售合同/发票号"
            />
            <van-field
              v-model="item.oriWareHsNo"
              readonly
              label-width="80"
              label="原出库单号"
            />
            <van-field
              v-model="item.oriWarehsmid"
              readonly
              label-width="100"
              label="原出库单行号"
            />
            <van-field
              v-model="item.oriSapSaleOrderNo"
              readonly
              label-width="125"
              label="原SAP销售订单"
            />
            <van-field
              v-model="item.oriSapCkdOrderNo"
              readonly
              label-width="125"
              label="原SAP交货单号"
            />
            <van-field
              v-model="item.oriSapCkdItemNo"
              readonly
              label-width="125"
              label="原SAP交货单行号"
            />
            <FieldSelect
              v-model="item.currencyCode"
              fieldName="currencyCode"
              label-width="60"
              label="币种"
              :columns="Storage.get('enumList').currencyCode"
            />
            <van-field
              v-model="item.exchangRt"
              readonly
              label-width="100"
              label="折人民币汇率"
            />
            <van-field
              v-model="item.oriWareLocName"
              readonly
              label-width="80"
              label="原发货仓库"
            />
            <van-field
              v-model="item.priceCny"
              readonly
              label-width="125"
              label="退/调单价(CNY)"
            />
            <van-field
              v-model="item.amountCny"
              readonly
              label-width="145"
              label="申请调/退金额(CNY)"
            />
            <van-field
              v-model="item.amount1Cny"
              readonly
              label-width="145"
              label="实际调/退金额(CNY)"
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
    <GoodsSelect ref="goodsSelectRef" @handleAdd="handleGoodsSelect" />
  </div>
</template>

<script setup>
  import { ref, computed, watch, reactive } from 'vue'
  import { Dialog, Notify } from 'vant'
  import { ValidateModel } from '../model'
  import Storage from '@/utils/storage'
  import GoodsSelect from './GoodsSelect.vue'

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
  const priceRefs = reactive({})
  const quantityRefs = reactive({})
  const amountRefs = reactive({})
  const goodsSelectRef = ref(null)
  const formRef = ref(null)
  const oriTradeTypeList = [
    {
      value: 'N',
      label: '国内',
    },
    {
      value: 'E',
      label: '出口',
    },
    {
      value: 'T',
      label: '转口',
    },
  ]
  let items = reactive({
    amount: null,
    amountCny: null,
    atr: null,
    currencyCode: '',
    exchangRt: null,
    orgCoNo: '',
    oriAmount: null,
    oriPrice: null,
    oriQty: null,
    oriSapCkdItemNo: '',
    oriSapCkdOrderNo: '',
    oriSapSaleOrderNo: '',
    oriTradeType: '',
    oriWareHsNo: null,
    oriWareLocName: '',
    oriWarehsmid: null,
    pdtName: '',
    pdtNo: '',
    pkid: null,
    price: null,
    priceCny: null,
    quantity: null,
    quantity1: null,
    rpaNo: '',
    sapUnitRate: null,
    spec: '',
    saleOrderNo: '',
    uom: '',
  })

  const handleAddGoods = () => {
    if (formData.value.employeeNo === '' || formData.value.vendorNo === '') {
      Notify({ type: 'danger', message: '请先选择业务员和客户名称!' })
      return
    }
    if (formData.value.tradeType === '' || formData.value.tradeType === null) {
      Notify({ type: 'danger', message: '请先选择贸易方式!' })
      return
    }
    goodsSelectRef.value.show(
      formData.value.employeeNo,
      formData.value.vendorNo,
      formData.value.tradeType
    )
  }
  const handleGoodsSelect = (selections) => {
    formData.value.wareLocName = selections[0].wareLocName
    formData.value.wareLocNo = selections[0].wareLocNo 
    selections.forEach((item) => {
      let detail = Object.assign({}, items)
      detail.amount = null
      detail.amountCny = null
      detail.atr = item.atr
      detail.currencyCode = item.currencyCode
      detail.exchangRt = item.exchangRt
      detail.orgCoNo = ''
      detail.oriAmount = item.amount
      detail.oriPrice = item.price
      detail.oriQty = item.sapCkQty
      detail.oriSapCkdItemNo = item.sapCkdItemNo
      detail.oriSapCkdOrderNo = item.sapCkdOrderNo
      detail.oriTradeType = item.tradeType
      detail.oriWareHsNo = item.wareHsNo
      detail.oriWareLocName = item.wareLocName
      detail.oriWarehsmid = item.warehsMid1
      detail.pdtName = item.pdtName
      detail.pdtNo = item.pdtNo
      detail.pkid = null
      detail.price = null
      detail.priceCny = null
      detail.lotNo = item.lotNo
      detail.hl = item.hl
      detail.quantity = item.canMaxQty
      detail.sapUnitRate = item.sapUnitRate
      detail.spec = item.spec
      detail.sapUnit = item.sapUnit
      detail.saleOrderNo = item.saleOrderNo
      detail.oriSapSaleOrderNo = item.sapSaleOrderNo
      detail.oriSaleOrderNo = item.saleOrderNo
      detail.oriSapCkdOrderNo = item.sapCkdOrderNo
      detail.uom = item.uom
      formData.value.items.push(detail)
    })
    computedAmount()
    goodsSelectRef.value.hide()
  }
  // 计算申请调/退金额
  const computedAmount = () => {
    formData.value.amount = formData.value.items
      .reduce((pre, item) => {
        return pre + Number(item.amount)
      }, 0)
      .toFixed(2)
    formData.value.items.forEach((item) => {
      if (item.oriQty && item.oriPrice) {
        item.oriAmount = Number(item.oriQty) * Number(item.oriPrice).toFixed(2)
      } else if (item.oriQty && item.oriAmount) {
        item.oriPrice = Number(item.oriAmount) / Number(item.oriQty).toFixed(2)
      } else if (item.oriPrice && item.oriAmount) {
        item.oriQty = Number(item.oriAmount) / Number(item.oriPrice).toFixed(2)
      }
    })
  }
  const setTitle = computed(() => (item, index) => {
    return (
      index +
      1 +
      '.' +
      (item.pdtName ? item.pdtName : '') +
      (item.pdtNo ? '-' + item.pdtNo : '')
    )
  })
  const setPriceRefMap = (el, item) => {
    if (el && item) {
      priceRefs[item] = el
    }
  }
  const setQuantityRefMap = (el, item) => {
    if (el && item) {
      quantityRefs[item] = el
    }
  }
  const setAmountRefMap = (el, item) => {
    if (el && item) {
      amountRefs[item] = el
    }
  }

  //计算金额
  const formula = (row, field, index) => {
    let {
      price = null, // 退/调单价
      quantity = null, // 申请调/退数量
      amount = null, // 申请调/退金额
      sapUnitRate = null, // SAP转换比
    } = row
    if (field === 'price') {
      amount = quantity * price
      row.amount = amount.toFixed(2)
      // sap单价
      row.sapQty = Number(quantity) * Number(sapUnitRate).toFixed(2)
      // 退/调单价(CNY) = 退/调单价 * 折人民币汇率
      row.priceCny = (row.price * formData.value.exchangeRate).toFixed(2)
    } else if (field === 'quantity') {
      amount = Number(quantity) * Number(price)
      row.amount = amount.toFixed(2)
      row.sapQty = Number(quantity) / Number(sapUnitRate).toFixed(2)
      // sap 数量
    } else if (field === 'amount') {
      // 申请调/退金额(CNY) = 申请调/退金额 * 折人民币汇率
      row.amountCny = (row.amount * formData.value.exchangeRate).toFixed(2)
      if (quantity != undefined && quantity != 0) {
        price = Number(amount) / Number(quantity)
        row.price = price.toFixed(2)
        row.quantity = quantity.toFixed(2)
        row.sapQty = Number(quantity) * Number(sapUnitRate).toFixed(2)
        // sap单价
      } else if (price != undefined && price != 0) {
        quantity = Number(amount) / Number(price)
        row.quantity = quantity.toFixed(2)
        row.sapQtty = Number(quantity) / Number(sapUnitRate).toFixed(2)
      }
    }
  }
  // 出库商品删除
  const handleDeleteGoods = (index) => {
    Dialog.confirm({
      title: '提示',
      message: '确认删除当前商品吗?',
    })
      .then(() => {
        if (
          formData.value.items[index].pkid ||
          formData.value.items[index].pkid == 0
        ) {
          formData.value.filterItems.push(formData.value.items[index])
        }
        formData.value.items.splice(index, 1)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const validateGoods = () => {
    return new Promise((resolve, reject) => {
      formRef.value
        .validate()
        .then(() => {
          resolve(true)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }
  watch(
    () => formData.value.items,
    (val) => {
      if (val) {
        if (formData.value.exchangeRate === 0 || !formData.value.exchangeRate) {
          return
        }
        for (let i = 0; i < formData.value.items.length; i++) {
          // 退/调单价(CNY) = 退/调单价 * 折人民币汇率
          formData.value.items[i].priceCny = (
            Number(formData.value.items[i].price) * Number(formData.value.exchangeRate)
          ).toFixed(2)
          // 申请调/退金额(CNY) = 申请调/退金额 * 折人民币汇率
          formData.value.items[i].amountCny = (
            Number(formData.value.items[i].amount) * Number(formData.value.exchangeRate)
          ).toFixed(2)
        }
      }
    },
    { deep: true }
  )
  watch(
    () => formData.value.items,
    (val) => {
      if (val) {
        for(let i = 0; i < formData.value.items.length; i++) {
          formData.value.items[i].oriQty = Number(formData.value.items[i].oriQty).toFixed(2)
          formData.value.items[i].oriPrice = Number(formData.value.items[i].oriPrice).toFixed(2)
          formData.value.items[i].oriAmount = Number(formData.value.items[i].oriQty * formData.value.items[i].oriPrice).toFixed(2)
        }
      }
    },
    {deep: true}
  )

  watch(
    () => formData.value.items,
    (newVal) => {
      computedAmount()
    },
    { deep: true }
  )

  watch(
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )

  defineExpose({
    formRef,
    validateGoods,
  })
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
    .scroll-wrap {
      position: absolute;
      width: 100%;
      height: calc(100vh - 46px - 51.98px - 54.39px);
      overflow: auto;
      &.active {
        height: calc(100vh - 46px - 51.98px - 54.39px - 31.98px);
      }
    }
  }
</style>
