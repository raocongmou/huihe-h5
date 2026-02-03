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
              v-model="item.adjustType"
              readonly
              label-width="80"
              label="调整类型"
            />
            <van-field
              v-model="item.productName"
              readonly
              label-width="80"
              label="商品名称"
            />
            <van-field
              v-model="item.productNo"
              readonly
              label-width="80"
              label="商品编码"
            />
            <van-field
              v-model="item.specificationModel"
              readonly
              label-width="80"
              label="规格型号"
            />
            <van-field
              v-model="item.taxRate"
              readonly
              label-width="80"
              label="税率"
            />
            <van-field
              v-model="item.purchaseUnit"
              readonly
              label-width="80"
              label="采购单位"
            />
            <van-field
              v-model="item.oriReceivedNo"
              readonly
              label-width="120"
              label="调前已入数量"
            />
            <van-field
              v-formatNumber="4"
              v-model="item.oriPurchaseUnitPrice"
              readonly
              label-width="100"
              label="调前单价"
            />
            <van-field
              v-model="item.oriReceivedAmount"
              readonly
              label-width="120"
              label="调前已入金额"
            />
            <van-field
              v-formatNumber="4"
              :ref="(el) => setAdjustPriceRefMap(el, 'adjustPriceRef' + index)"
              v-model="item.adjustPrice"
              :readonly="readonly"
              required
              :right-icon="readonly ? '' : 'edit'"
              label-width="105"
              label="调后单价"
              type="number"
              :formatter="beforeInput"
              @change="formula(item, 'adjustPrice', index)"
              @click-right-icon="
                adjustPriceRefs['adjustPriceRef' + index].focus()
              "
            />
            <van-field
              v-model="item.qtyAdjustment"
              readonly
              label-width="125"
              label="申请调价数量"
              type="number"
            />
            <!-- <van-field
              :ref="
                (el) => setQtyAdjustmentRefMap(el, 'qtyAdjustmentRef' + index)
              "
              v-model="item.qtyAdjustment"
              :readonly="readonly"
              required
              :rules="ValidateModel.goodsRules.qtyAdjustment"
              :right-icon="readonly ? '' : 'edit'"
              label-width="125"
              label="申请调整数量"
              type="number"
              :formatter="beforeInput"
              @change="formula(item, 'qtyAdjustment', index)"
              @click-right-icon="
                qtyAdjustmentRefs['qtyAdjustmentRef' + index].focus()
              "
            /> -->
            <van-field
              v-model="item.adjustAmount"
              readonly
              label-width="125"
              label="申请调价金额"
              type="number"
            />
            <!-- <van-field
              v-model="item.adjustAmount"
              readonly
              label-width="125"
              label="申请调整金额"
              type="number"
            /> -->
            <van-field
              v-model="item.actualPriceAdjustment"
              readonly
              label-width="125"
              label="实际调价数量"
              type="number"
            />
            <van-field
              v-model="item.actualAmountAdjustment"
              readonly
              label-width="125"
              label="实际调价金额"
            />
            <van-field
              v-model="item.actualReturnAmountCNY"
              readonly
              label-width="135"
              label="实际调价金额(CNY)"
            />
            <van-field
              v-model="item.sapConversionRatio"
              readonly
              label-width="80"
              label="SAP转换比"
              type="number"
            />
            <van-field
              v-model="item.sapMeasurementUnit"
              readonly
              label-width="105"
              label="SAP计量单位"
            />
            <!-- <van-field
              v-model="item.genWarehsNo"
              readonly
              label-width="105"
              label="生成入库单号"
            />
            <van-field
              v-model="item.genPurchaseReturnOrderNo"
              readonly
              label-width="105"
              label="生成采购调价单号"
            /> -->
            <van-field
              v-model="item.oriDocType"
              readonly
              label-width="105"
              label="原单据类型"
            />
            <van-field
              v-model="item.oriPurchaseContract"
              readonly
              label-width="105"
              label="原采购合同"
            />
            <van-field
              v-model="item.oriWarehousingOrderNo"
              readonly
              label-width="100"
              label="原入库单号"
            />
            <van-field
              v-model="item.oriWarehousingOrderLineNo"
              readonly
              label-width="120"
              label="原入库单行号"
            />
            <van-field
              v-model="item.oriSapPurchaseOrder"
              readonly
              label-width="125"
              label="原SAP采购订单"
            />
            <van-field
              v-model="item.oriSapMaterialDocumentNo"
              readonly
              label-width="125"
              label="原SAP物料凭证号"
            />
            <van-field
              v-model="item.oriSapRkItemNo"
              readonly
              label-width="140"
              label="原SAP物料凭证行号"
            />
            <FieldSelect
              v-model="item.oriCurrency"
              fieldName="oriCurrency"
              label-width="80"
              label="原币种"
              :columns="Storage.get('enumList').currencyCode"
            />
            <van-field
              v-model="item.oriCnyExchangeRate"
              readonly
              label-width="120"
              label="原折人民币汇率"
            />
            <van-field
              v-model="item.oriShippingWarehouse"
              readonly
              label-width="100"
              label="原入库仓库"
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
  const adjustPriceRefs = reactive({})
  const qtyAdjustmentRefs = reactive({})
  const goodsSelectRef = ref(null)
  const formRef = ref(null)
  let items = reactive({
    pkid: 0,
    auditStatus: '',
    documentDate: '',
    documentPreparer: '',
    purchaseReturnOrderNo: '',
    reasonsReturn: '',
    modeTrade: '',
    platformCompany: '',
    purchasingDept: '',
    purchaser: '',
    vendorName: '',
    sapVendorNo: '',
    productName: '',
    productNo: '',
    specificationModel: '',
    taxRate: null,
    purchaseUnit: '',
    oriReceivedNo: null,
    oriPurchaseUnitPrice: null,
    oriReceivedAmount: null,
    adjustPrice: null,
    adjustAmount: null,
    qtyAdjustment: null,
    actualPriceAdjustment: null,
    actualAmountAdjustment: null,
    sapConversionRatio: null,
    sapMeasurementUnit: '',
    sapRequestAdjustmentNo: null,
    sapPriceAdjustmentApplication: '',
    oriTradeMode: '',
    oriDocType: '', // 原单据类型
    genWarehsNo: '', // 生成入库单号
    genPurchaseReturnOrderNo: '', // 生成采购调价单号
    oriPurchaseContract: '',
    oriWarehousingOrderNo: '',
    oriWarehousingOrderLineNo: '',
    oriSapPurchaseOrder: '',
    oriSapMaterialDocumentNo: null,
    currency: '',
    cnyExchangeRate: null,
    oriShippingWarehouse: '',
    returnUnitPriceCNY: null,
    requestReturnAmountCNY: null,
    actualReturnAmountCNY: null,
    rpaNo: '',
    sapZeile: '',
    oriSapRkItemNo: '', // 原SAP物料凭证行号
    oriCnyExchangeRate: '',
    oriCurrency: '',
    warehsmId1: '',
  })

  // 金额相关处理
  const beforeInput = (value) => {
    return value.replace(/\-/g, '')
  }
  const handleAddGoods = () => {
    if (formData.value.employeeNo === '' || formData.value.vendorNo === '') {
      Notify({ type: 'danger', message: '请先选择业务员和客户名称!' })
      return
    }
    // if (formData.value.tradeType === '' || formData.value.tradeType === null) {
    //   Notify({ type: 'danger', message: '请先选择贸易方式!' })
    //   return
    // }
    goodsSelectRef.value.show(
      formData.value.vendorName,
      formData.value.vendorNo
    )
  }
  const handleGoodsSelect = (selections) => {
    formData.value.warehouseName = selections[0].wareLocName
    formData.value.warehouseNo = selections[0].wareLocNo
    // formData.value.purchaseReturnOrderNo = selections[0].purchaseNo
    selections.forEach((item) => {
      let detail = Object.assign({}, items)
      detail.oriCurrency = item.currencyCode // 币种
      detail.oriCnyExchangeRate = item.exchangRt // 折人民币汇率
      detail.productName = item.pdtName // 商品名称
      detail.productNo = item.pdtVndNo // 商品编码
      detail.taxRate = item.atr // 税率
      detail.purchaseUnit = item.uom // 采购单位
      detail.oriPurchaseUnitPrice = item.unitCost // 退前单价
      detail.sapConversionRatio = item.sapUnitRate // SAP转换比
      detail.sapMeasurementUnit = item.sapUnit // SAP计量单位
      detail.oriPurchaseContract = item.purchaseNo // 采购合同
      detail.oriWarehousingOrderNo = item.wareHsNo // 原入库单号
      detail.sapZeile = item.sapZeile // 原SAP物料凭证行号
      detail.oriSapRkItemNo = item.sapZeile // 原SAP物料凭证行号
      // detail.currency = item.currencyCode // 币种
      // detail.cnyExchangeRate = item.exchangRt // 折人民币汇率
      detail.specificationModel = item.specification // 规格型号
      detail.oriReceivedNo = item.returnableQty // 退前已入数量
      detail.qtyAdjustment = item.returnableQty // 申请调整数量
      detail.oriWarehousingOrderLineNo = item.warehsmId1 // 原入库单行号
      detail.warehsmId1 = item.warehsmId1 // 原入库单行号
      detail.oriTradeMode = item.objectNo // 原贸易方式
      // detail.genPurchaseReturnOrderNo = form.rpaNo // 生成采购调价单号
      detail.oriDocType = item.objectDocNo // 原单据类型
      detail.genWarehsNo = item.wareHsNo // 生成入库单号
      // detail.sapMeasurementUnit = item.sapUnit // 原单据类型
      detail.oriSapPurchaseOrder = item.oriSapVouNo // 原SAP采购订单
      detail.oriSapMaterialDocumentNo = item.sapVouNo // 原SAP物料凭证号
      detail.oriShippingWarehouse = item.wareLocName // 原入库仓库
      formData.value.items.push(detail)
    })
    goodsSelectRef.value.hide()
  }
  const setTitle = computed(() => (item, index) => {
    return (
      index +
      1 +
      '.' +
      (item.productName ? item.productName : '') +
      (item.productNo ? '-' + item.productNo : '')
    )
  })
  const setQtyAdjustmentRefMap = (el, item) => {
    if (el && item) {
      qtyAdjustmentRefs[item] = el
    }
  }
  const setAdjustPriceRefMap = (el, item) => {
    if (el && item) {
      adjustPriceRefs[item] = el
    }
  }

  //计算金额
  const formula = (row, field, index) => {
    let {
      qtyAdjustment = null, // 申请退货单价
      adjustPrice = null, // 申请退货数量
      oriPurchaseUnitPrice = null, // 实际退货入库数量
    } = row
    if (field === 'adjustPrice' || field === 'qtyAdjustment') {
      // 申请调整金额 = (调后单价 - 调前单价) * 申请调整数量
      row.adjustAmount = Number(
        (adjustPrice - oriPurchaseUnitPrice) * qtyAdjustment
      ).toFixed(2)
    }
    if (row.adjustPrice > row.oriPurchaseUnitPrice) {
      row.adjustType = '价格调增'
    } else if (row.adjustPrice < row.oriPurchaseUnitPrice) {
      row.adjustType = '价格调减'
    } else {
      Notify({
        type: 'danger',
        message: '调后单价不能等于退前单价，请重新输入!',
      })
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
    () => formData.value,
    (newVal) => {
      emits('update:modelValue', newVal)
    },
    { deep: true, immediate: true }
  )
  watch(
    () => formData.value.items,
    (newVal) => {
      if (newVal && newVal.length > 0) {
        formData.value.items.forEach((item) => {
          // 调前已入金额 = 退前已入数量 * 退前单价
          item.oriReceivedAmount = (
            Number(item.oriReceivedNo) * Number(item.oriPurchaseUnitPrice)
          ).toFixed(2)
          // 申请调整数量(SAP) = 申请调整数量 / SAP转化比
          if (item.sapConversionRatio !== 0) {
            item.sapRequestAdjustmentNo = (
              Number(item.qtyAdjustment) / Number(item.sapConversionRatio)
            ).toFixed(2)
          } else {
            item.sapRequestAdjustmentNo = 0
          }
        })
      }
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
