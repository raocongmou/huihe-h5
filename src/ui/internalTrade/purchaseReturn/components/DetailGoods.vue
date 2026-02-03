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
            <van-field v-model="item.productName" readonly label="商品名称" />
            <van-field v-model="item.productNo" readonly label="商品编码" />
            <van-field
              v-model="item.specificationModel"
              readonly
              label="规格型号"
            />
            <van-field v-model="item.sapLotNo" readonly label="批次" />
            <van-field v-model="item.taxRate" readonly label="税率" />
            <van-field v-model="item.purchaseUnit" readonly label="采购单位" />
            <van-field
              v-model="item.oriReceivedNo"
              readonly
              label="退前已入数量"
            />
            <van-field
              v-formatNumber="4"
              v-model="item.oriPurchaseUnitPrice"
              readonly
              label="退前单价"
            />
            <van-field
              v-model="item.oriReceivedAmount"
              readonly
              label="调前已入金额"
            />
            <van-field
              v-formatNumber="3"
              :ref="
                (el) => setReturnQuantityRefMap(el, 'returnQuantityRef' + index)
              "
              v-model="item.returnQuantity"
              :readonly="readonly"
              required
              :right-icon="readonly ? '' : 'edit'"
              label-width="105"
              label="申请退货数量"
              type="number"
              :formatter="beforeInput"
              @change="formula(item, 'returnQuantity', index)"
              @click-right-icon="
                returnQuantityRefs['returnQuantityRef' + index].focus()
              "
            />
            <van-field
              v-formatNumber="4"
              :ref="
                (el) => setRefundPriceReqRefMap(el, 'refundPriceReqRef' + index)
              "
              v-model="item.refundPriceReq"
              :readonly="readonly"
              required
              :rules="ValidateModel.goodsRules.refundPriceReq"
              :right-icon="readonly ? '' : 'edit'"
              label-width="105"
              label="申请退货单价"
              type="number"
              :formatter="beforeInput"
              @change="formula(item, 'refundPriceReq', index)"
              @click-right-icon="
                refundPriceReqRefs['refundPriceReqRef' + index].focus()
              "
            />
            <van-field
              v-model="item.returnAmount"
              readonly
              label-width="105"
              label="申请退货金额"
              type="number"
            />
            <!-- <van-field
              v-model="item.requestReturnAmount"
              readonly
              label-width="105"
              label="申请退货金额"
              type="number"
            /> -->
            <van-field
              v-model="item.actualReturnNo"
              readonly
              label-width="125"
              label="实际退货入库数量"
              type="number"
            />
            <van-field
              v-model="item.actualReturnAmount"
              readonly
              label-width="125"
              label="实际退货入库金额"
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
            <van-field
              v-model="item.sapRequestReturnNo"
              readonly
              label-width="125"
              label="SAP申请退货数量"
              type="number"
            />
            <van-field
              v-formatNumber="4"
              v-model="item.sapRefundPriceReq"
              readonly
              label-width="125"
              label="SAP申请退货单价"
              type="number"
            />
            <van-field
              v-model="item.sapRequestReturnAmount"
              readonly
              label-width="125"
              label="SAP申请退货金额"
              type="number"
            />
            <FieldSelect
              v-model="item.oriTradeMode"
              fieldName="oriTradeMode"
              label-width="105"
              label="原贸易方式"
              :columns="oriTradeTypeList || []"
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
              label-width="80"
              label="原入库单号"
            />
            <!-- <van-field
              v-model="item.oriSapPurchaseOrder"
              readonly
              label-width="100"
              label="原出库单行号"
            /> -->
            <van-field
              v-model="item.oriSapPurchaseOrder"
              readonly
              label-width="115"
              label="原SAP采购订单"
            />
            <!-- <van-field
              v-model="item.oriSapCkdOrderNo"
              readonly
              label-width="115"
              label="原SAP交货单号"
            /> -->
            <van-field
              v-model="item.oriSapMaterialDocumentNo"
              readonly
              label-width="125"
              label="原SAP物料凭证号"
            />
            <van-field
              v-model="item.oriSapMaterialDocumentLineNo"
              readonly
              label-width="140"
              label="原SAP物料凭证行号"
            />
            <FieldSelect
              v-model="item.oriCurrency"
              fieldName="oriCurrency"
              label-width="60"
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
              v-model="item.originalWarehousingWarehouse"
              readonly
              label-width="80"
              label="原入库仓库"
            />
            <van-field
              v-model="item.requestReturnAmountCNY"
              readonly
              label-width="145"
              label="申请退货金额(CNY)"
            />
            <van-field
              v-model="item.actualReturnAmountCNY"
              readonly
              label-width="160"
              label="实际退货入库金额(CNY)"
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
    <GoodsSelect
      ref="goodsSelectRef"
      @handleAdd="handleGoodsSelect"
      :warehsmId1="warehsmId1"
    />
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
  const returnQuantityRefs = reactive({})
  const refundPriceReqRefs = reactive({})
  const goodsSelectRef = ref(null)
  const formRef = ref(null)
  const warehsmId1 = ref([]) // 商品明细warehsmId1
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
    pkid: null,
    rpaNo: '',
    productName: '',
    productNo: '',
    specificationModel: '',
    taxRate: null,
    purchaseUnit: '',
    refundPriceReq: null,
    oriReceivedNo: null,
    oriPurchaseUnitPrice: null,
    oriReceivedAmount: null,
    returnQuantity: null,
    returnAmount: null,
    actualReturnNo: null,
    actualReturnAmount: null,
    actualReceivedNo: null,
    actualReceivedAmount: null,
    sapConversionRatio: null,
    sapMeasurementUnit: '',
    sapRequestReturnNo: null,
    sapRequestReturnAmount: null,
    oriTradeMode: '',
    oriPurchaseContract: '',
    oriWarehousingOrderNo: '',
    oriSapPurchaseOrder: '',
    oriSapMaterialDocumentNo: '',
    oriSapMaterialDocumentLineNo: null,
    currency: '',
    cnyExchangeRate: null,
    originalWarehousingWarehouse: '',
    returnUnitPriceCNY: null,
    requestReturnAmount: null,
    requestReturnAmountCNY: null,
    actualReturnAmountCNY: null,
    sapZeile: '',
    warehsmId1: '',
    oriCnyExchangeRate: '',
    oriCurrency: '',
    sapLotNo: '',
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
    warehsmId1.value = formData.value.items.map((item) => item.warehsmId1)
    // if (formData.value.tradeType === '' || formData.value.tradeType === null) {
    //   Notify({ type: 'danger', message: '请先选择贸易方式!' })
    //   return
    // }
    goodsSelectRef.value.show(
      formData.value.vendorName,
      formData.value.vendorNo
    )
  }
  const handleGoodsSelect = (selections, callback) => {
    console.log('selections', selections)

    // 判断商品明细中是否已经存在该商品
    const hasSameWarehsmId1 = formData.value.items.some((item) => {
      return selections.find((i) => i.warehsmId1 === item.warehsmId1)
    })
    // 返回所有相同的warehsmId1
    // const idSet = new Set(formData.value.items.map(item => item.warehsmId1))
    // warehsmId1.value = selections.filter(item => idSet.has(item.warehsmId1)).map(item => item.warehsmId1)
    if (hasSameWarehsmId1) {
      Notify({
        type: 'danger',
        message: `以下红色商品明细已存在,请勿重复添加!`,
      })
      return
    }
    formData.value.warehouseName = selections[0].wareLocName
    formData.value.warehouseNo = selections[0].wareLocNo
    selections.forEach((item) => {
      let detail = Object.assign({}, items)
      detail.oriCurrency = item.currencyCode // 币种
      detail.oriCnyExchangeRate = item.exchangRt // 折人民币汇率
      detail.productName = item.pdtName // 商品名称
      detail.productNo = item.pdtVndNo // 商品编码
      detail.purchaseUnit = item.uom // 采购单位
      detail.oriPurchaseContract = item.purchaseNo // 采购合同
      detail.specificationModel = item.specification // 规格型号
      detail.oriReceivedNo = item.returnableQty // 退前已入数量
      detail.oriWarehousingOrderNo = item.wareHsNo // 原入库单号
      detail.taxRate = item.atr // 税率
      detail.oriPurchaseUnitPrice = item.unitCost // 退前单价
      detail.oriSapPurchaseOrder = item.oriSapVouNo // 原SAP采购订单
      detail.oriSapMaterialDocumentNo = item.sapVouNo // 原SAP物料凭证
      detail.oriSapMaterialDocumentLineNo = item.sapZeile // 原SAP物料凭证行号
      detail.sapConversionRatio = item.sapUnitRate // SAP转换比
      detail.sapMeasurementUnit = item.sapUnit // SAP计量单位
      detail.originalWarehousingWarehouse = item.wareLocName // 原入库仓库
      detail.warehsmId1 = item.warehsmId1 // 入库单号行号
      detail.oriTradeMode = item.objectNo // 原贸易方式
      detail.sapLotNo = item.sapLotNo // 批次
      detail.pkid = null
      detail.rpaNo = ''
      detail.oriReceivedAmount = null
      detail.returnAmount = null
      detail.actualReturnNo = null
      detail.actualReturnAmount = null
      detail.actualReceivedNo = null
      detail.actualReceivedAmount = null
      detail.sapRequestReturnNo = null
      detail.sapRequestReturnAmount = null
      detail.returnUnitPriceCNY = null
      detail.requestReturnAmount = null
      detail.requestReturnAmountCNY = null
      detail.actualReturnAmountCNY = null
      formData.value.items.push(detail)
    })
    callback()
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
  const setRefundPriceReqRefMap = (el, item) => {
    if (el && item) {
      refundPriceReqRefs[item] = el
    }
  }
  const setReturnQuantityRefMap = (el, item) => {
    if (el && item) {
      returnQuantityRefs[item] = el
    }
  }

  //计算金额
  const formula = (row, field, index) => {
    let {
      refundPriceReq = null, // 申请退货单价
      returnQuantity = null, // 申请退货数量
      actualReturnNo = null, // 实际退货入库数量
    } = row
    if (field === 'refundPriceReq') {
      // 申请退货金额 = 申请退货单价 * 申请退货数量
      row.returnAmount = Number(refundPriceReq * returnQuantity).toFixed(
        // row.requestReturnAmount = Number(refundPriceReq * returnQuantity).toFixed(
        2
      )
      // 实际退货入库金额 = 实际退货入库数量 * 申请退货单价
      row.actualReturnAmount = Number(actualReturnNo * refundPriceReq).toFixed(
        2
      )
      // SAP申请退货单价 = SAP转换比 * 申请退货单价
      row.sapRefundPriceReq = Number(
        Number(row.sapConversionRatio) * refundPriceReq
      ).toFixed(4)
      // SAP申请退货金额 = SAP申请退货数量 * SAP申请退货单价
      row.sapRequestReturnAmount = Number(
        Number(row.sapRequestReturnNo) * Number(row.sapRefundPriceReq)
      ).toFixed(2)
      // 申请退货金额(CNY) = 折人民币汇率 * 申请退货金额
      row.requestReturnAmountCNY = Number(
        Number(row.oriCnyExchangeRate) * Number(row.returnAmount)
      ).toFixed(2)
      // 实际退货入库金额(CNY) = 折人民币汇率 * 实际退货入库金额
      row.actualReturnAmountCNY = Number(
        Number(row.oriCnyExchangeRate) * Number(row.actualReturnAmount)
      ).toFixed(2)
    } else if (field === 'returnQuantity') {
      // 申请退货金额 = 申请退货单价 * 申请退货数量
      row.returnAmount = Number(refundPriceReq * returnQuantity).toFixed(2)
      // SAP申请退货数量 = SAP转换比 * 申请退货数量
      row.sapRequestReturnNo = Number(
        Number(row.sapConversionRatio) * returnQuantity
      ).toFixed(2)
      // SAP申请退货金额 = SAP申请退货数量 * SAP申请退货单价
      row.sapRequestReturnAmount = Number(
        Number(row.sapRequestReturnNo) * Number(row.sapRefundPriceReq)
      ).toFixed(2)
      // 申请退货金额(CNY) = 折人民币汇率 * 申请退货金额
      row.requestReturnAmountCNY = Number(
        Number(row.oriCnyExchangeRate) * Number(row.returnAmount)
      ).toFixed(2)
      console.log('returnQuantity oriCnyExchangeRate', row.oriCnyExchangeRate)
      console.log('returnQuantity returnAmount', row.returnAmount)
      console.log('returnQuantity', row.requestReturnAmountCNY)

      // 实际退货入库金额(CNY) = 折人民币汇率 * 实际退货入库金额
      // row.actualReturnAmountCNY = row.oriCnyExchangeRate * row.actualReturnAmount // TODO: 这里需要根据实际情况进行修改
      formData.value.returnQuantity = formData.value.items.reduce(
        (pre, item) => {
          return pre + Number(item.returnQuantity)
        },
        0
      )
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
