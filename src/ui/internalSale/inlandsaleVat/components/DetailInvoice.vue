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
          v-for="(item, index) in formData.items"
          :key="item.pkId"
          :title="setTitle(item, index)"
        >
          <van-form label-width="120">
            <van-field
              v-model="item.invGroup"
              readonly
              label-width="56"
              label="开票分组"
            />
            <van-field
              v-model="item.pdtName"
              readonly
              label="商品名称"
              label-width="80"
            />
            <van-field
              v-model="item.pdtNo1"
              readonly
              label="商品编码"
              label-width="80"
            />
            <van-field
              v-model="item.specification"
              readonly
              label="规格"
              label-width="80"
            />
            <van-field
              v-model="item.uom"
              readonly
              label="单位"
              label-width="80"
            />
            <van-field
              v-model="item.pieces"
              readonly
              label="件数"
              label-width="80"
            />
            <van-field
              v-model="item.quantity"
              readonly
              label="数量"
              label-width="80"
            />
            <van-field
              v-model="item.unitCostNt"
              readonly
              label="含税单价"
              label-width="80"
            />
            <van-field
              v-model="item.subSumValue"
              readonly
              label="无税金额"
              label-width="80"
            />
            <van-field
              v-model="item.totalAmount"
              readonly
              label="价税合计"
              label-width="80"
            />
            <van-field
              v-model="item.taxRate"
              readonly
              label="税率(%)"
              label-width="80"
            />
            <van-field
              v-model="item.taxAmount"
              readonly
              label="税额"
              label-width="80"
            />
            <van-field
              v-model="item.taxCode"
              readonly
              label="开票末级编码"
              label-width="100"
            />
            <van-field
              v-model="item.taxType"
              readonly
              label="开票大类名称"
              label-width="100"
            />
            <van-field
              v-model="item.fpDm"
              readonly
              label="发票代码"
              label-width="80"
            />
            <van-field
              v-model="item.fpNo"
              readonly
              label="增值税发票号"
              label-width="100"
            />
            <van-field
              v-model="item.fpDate"
              readonly
              label="发票日期"
              label-width="80"
            />
            <van-field
              v-model="item.fpStatus"
              readonly
              label="发票状态"
              label-width="80"
            />
            <van-field
              v-model="item.chIsInvoiceNo1"
              readonly
              label="原发票号"
              label-width="80"
            />
            <van-field
              v-model="item.isNo"
              readonly
              label="销售合同"
              label-width="80"
            />
            <van-field
              v-model="item.refNo"
              readonly
              label="客户合同号"
              label-width="80"
            />
            <van-field
              v-model="item.wareHsNo"
              readonly
              label="出库单"
              label-width="80"
            />
            <van-field
              v-model="item.inWareHsNo"
              readonly
              label="入库单"
              label-width="80"
            />
            <van-field
              v-model="item.wareUnitCost"
              readonly
              label="含税成本价"
              label-width="80"
            />
            <van-field
              v-model="item.wareUnitCostNt"
              readonly
              label="不含税成本价"
              label-width="100"
            />
            <van-field
              v-model="item.orderMid"
              readonly
              label="识别码"
              label-width="80"
            />
            <van-field
              v-model="item.chIsInvoiceNo1"
              readonly
              label="原发票号"
              label-width="80"
            />
            <van-field
              v-model="item.orderNo"
              readonly
              label="进口/内采合同"
              label-width="100"
            />
            <van-field
              v-model="item.refNo1"
              readonly
              label="供货商合同号"
              label-width="100"
            />
            <van-field
              v-model="item.impNoticNo"
              readonly
              label="进口发票"
              label-width="80"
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
  </div>
</template>

<script setup>
  import { ref, computed, watch, reactive } from 'vue'
  import { Dialog } from 'vant'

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
  const base_refRefs = reactive({})
  const specificationRefs = reactive({})
  const hlRefs = reactive({})
  const unitStdCostRefs = reactive({})
  const quantityRefs = reactive({})
  const subSumValueRefs = reactive({})
  const remarkRefs = reactive({})
  const contractGoodsSelectRef = ref(null)
  let item = reactive({
    pkid: null,
    poProductId: null,
    poNo: '',
    pdtId: null,
    pdtNo1: '',
    prodNo: '',
    vProdNo: '',
    prodName: '',
    prodDescript: '',
    packType: '',
    packDescript: '',
    specification: '',
    shipMark: '',
    lotNo: '',
    serialNo: null,
    uom: '',
    unitStdCost: null,
    unitStdCostS: null,
    amountPs: null,
    uom1: '',
    quantity: null,
    subSumValue: null,
    subSumValueS: null,
    volume: '',
    volumeUom: '',
    grossWeight: null,
    netWeight: null,
    weightUom: '',
    subSumVolume: null,
    remark: '',
    vProdId: null,
    cmpsFlag: '',
    cmpsPrnt: '',
    uintPrice: null,
    uintPriceA: null,
    subPrice: null,
    subPriceA: null,
    expVolume1: '',
    sizeSpec: '',
    labeling: '',
    userCommit: '',
    feetotal: null,
    reqCost: null,
    reqPrice: null,
    reqQuantity: null,
    expWeight: '',
    weightRate: '',
    volumeRate: '',
    dtrA: null,
    dtrC: null,
    atr: null,
    trC: null,
    trCst: null,
    licensFee: '',
    licensQtty: '',
    discountRate: '',
    oreintPrice: '',
    piece: null,
    overage: null,
    shortage: null,
    pManuFactory: '',
    shipmentDate: null,
    refNo1: null,
    refNo2: null,
    refNo3: null,
    specId: null,
    rkFlag: null,
    rkSl: null,
    rkSl1: null,
    rkChSl: null,
    rkChSl1: null,
    ydSl: null,
    ydSl1: null,
    bhSl: null,
    ztSl: null,
    kydSl: null,
    krkSl: null,
    dyzSl: null,
    execSl: null,
    execSl1: null,
    empId: null,
    deptId: null,
    orderTypeNo: '',
    auditStatus: '',
    isOrderMid: null,
    isNo: null,
    orderSid: null,
    orderNo: null,
    execFlag: null,
    bhsDj: null,
    hsDj: null,
    otherTaxRate: null,
    pdtNameE: '',
    deliverPort: null,
    deliverDate: null,
    wareHsId: null,
    wareHsMid: null,
    soType: '',
    vendorNo: '',
    vendorName: '',
    remark1: null,
    docEntry: '',
    wareLocNo: '',
    wareLoc: '',
    originalCountry: null,
    qualityLevel: null,
    rkAmount: null,
    quantity1: null,
    rkAmount1: null,
    rkDate: null,
    orderMid1: null,
    orderMid2: null,
    changeFlag1: null,
    changeFlag2: null,
    fee: null,
    flag1: null,
    flag2: null,
    invFlag: null,
    invSl: null,
    invAmount: null,
    contractNo: null,
    pdtCodeC: null,
    reqMid: null,
    baseSource: null,
    ckQnt: null,
    ckAmnt: null,
    hxSl: null,
    hxAmount: null,
    hxAmountNt: null,
    hxFlag: null,
    custNo: null,
    custName: null,
    employeeNo: '',
    orgNo: '',
    salUnit: null,
    packUnit: null,
    volumeSum: null,
    netWeighSum: null,
    grossWeighSum: null,
    amountPs1: null,
    hl: null,
    sapEbelp: null,
    sapOrderNo: '',
    sapUnit: null,
    sapUnitRate: null,
    sapPrice: null,
    sapQtty: null,
    base_ref: '',
    base_type: '',
    base_entry: null,
    base_line: null,
    purchase_flag: null,
    uomName: '',
    labelTypeC: null, // 采购类型
    labelTypeE: '', // 物料组
    maxQty: '', // 未购数量
  })
  const base_typeList = [
    {
      value: 'PM03',
      label: '销售合同',
    },
    {
      value: 'SM07',
      label: '出口合同',
    },
    {
      value: 'PM02',
      label: '商品库商品',
    },
    {
      value: 'PM02A',
      label: '采购申请单',
    },
  ]
  const labelTypeCList = [
    {
      label: '原材料、成品',
      value: '0',
    },
    {
      label: '日常五金配件',
      value: '1',
    },
    {
      label: '日常包材',
      value: '2',
    },
    {
      label: '日常试验耗材',
      value: '3',
    },
    {
      label: '日常设备',
      value: '4',
    },
    {
      label: '应急五金配件',
      value: '5',
    },
  ]
  const purchase_flagList = [
    { label: '否', value: 0 },
    { label: '是', value: 1 },
  ]

  const handleAddGoods = () => {
    contractGoodsSelectRef.value.show()
  }
  const handleAddContractGoods = (selections, params) => {
    selections.forEach((selection) => {
      let detail = Object.assign({}, item)
      if (params.objectNo == 'SM07' || params.objectNo == 'PM03') {
        // 出口合同&国内销售合同
        detail.purchase_flag = 1
      } else {
        // 商品库商品
        detail.purchase_flag = 0
      }

      detail.pdtId = selection.pdtId
      detail.pdtNo1 = selection.pdtNo1
      if (params.objectNo === 'PM02A') {
        detail.serialNo = selection.control1 // 是否电商平台采购
        detail.unitStdCost = selection.price
      }
      if (params.objectNo !== 'PM02') {
        detail.quantity = selection.maxQty
      }
      detail.volumeUom = selection.volumeUom
      detail.volume = selection.volume
      detail.grossWeight = selection.grossWeight
      detail.netWeight = selection.netWeight
      detail.weightUom = selection.weightUom
      detail.base_type = params.objectNo
      detail.base_ref = selection.orderNo
      detail.base_entry = selection.docEntry
      detail.base_line = selection.orderMid
      detail.labelTypeE = selection.labelTypeE
      detail.labelTypeC = selection.labelTypeC

      detail.uom = selection.uom
      detail.uom1 = selection.uom1
      detail.packUnit = selection.packUnit
      detail.amountPs = selection.amountPs
      detail.cmpsPrnt = 'N'
      detail.refNo1 = selection.control1
      detail.refNo2 = selection.control2
      detail.refNo3 = ''
      detail.prodName = selection.pdtNameC
      detail.specification = selection.specificationC
      detail.prodDescript = ''
      detail.packDescript = selection.packDescriptionC
      detail.packType = selection.packType
      detail.pdtCodeC = selection.pdtCodeC
      detail.hl = selection.hl
      detail.atr = selection.atr // 增值税率
      // 计算 unitStdCosts
      detail.sapUnit = selection.sapUnit
      detail.sapUnitRate = selection.sapUnitRate
      detail.uomName = selection.uomName
      formData.value.items.push(detail)
    })
    handleComputedGoods()
    contractGoodsSelectRef.value.hide()
  }
  // 商品计算
  const handleComputedGoods = () => {
    formData.value.items.forEach((item) => {
      // 有【采购数量】和【采购单价】时计算【采购金额】，采购金额 = 采购数量 * 采购单价
      if (
        item.quantity !== null &&
        item.quantity !== '' &&
        item.quantity !== 0 &&
        item.unitStdCost !== null &&
        item.unitStdCost !== '' &&
        item.unitStdCost !== 0
      ) {
        item.subSumValue = item.quantity * item.unitStdCost
      }

      // 有【采购数量】和【采购金额】时计算【采购单价】，采购单价 = 采购金额 / 采购数量(分母不能为0)
      if (
        item.quantity !== null &&
        item.quantity !== '' &&
        item.quantity !== 0 &&
        item.subSumValue !== null &&
        item.subSumValue !== '' &&
        item.subSumValue !== 0
      ) {
        item.unitStdCost = item.subSumValue / item.quantity
      }

      // 有【采购金额】和【采购单价】时计算【采购数量】，采购数量 =  采购金额 / 采购单价(分母不能为0)
      if (
        item.subSumValue !== null &&
        item.subSumValue !== '' &&
        item.subSumValue !== 0 &&
        item.unitStdCost !== null &&
        item.unitStdCost !== '' &&
        item.unitStdCost !== 0
      ) {
        item.quantity = item.subSumValue / item.unitStdCost
      }
    })
  }
  const setTitle = computed(() => (item, index) => {
    return (
      index +
      1 +
      '.' +
      (item.base_type ? getBaseType(item.base_type) : '') +
      (item.base_ref ? '-' + item.base_ref : '')
    )
  })
  //计算金额
  const formula = (row, field, index) => {
    let subSumValue = Number(row.subSumValue)
    let quantity = Number(row.quantity)
    let unitStdCost = Number(row.unitStdCost)
    if (field === 'unitStdCost') {
      // 含税金额(元) = 申购数量 * 含税单价(元)
      subSumValue = quantity * unitStdCost
      row.subSumValue = subSumValue.toFixed(2)
    } else if (field === 'quantity') {
      // 含税金额(元) = 申购数量 * 含税单价(元)
      subSumValue = quantity * unitStdCost
      row.subSumValue = subSumValue.toFixed(2)
    } else if (field === 'subSumValue') {
      // 含税单价(元) = 含税金额(元) / 申购数量
      if (quantity != undefined && quantity != 0) {
        unitStdCost = subSumValue / quantity
        row.unitStdCost = unitStdCost.toFixed(2)
      }
    }
    formData.value.totalPoValue = formData.value.items
      .reduce((pre, item) => pre + Number(item.subSumValue), 0)
      .toFixed(2)
    formData.value.prepaySum =
      (formData.value.totalPoValue * formData.value.prepayPortion) / 100
  }
  const getBaseType = (base_type) => {
    return base_typeList.filter((item) => item.value === base_type)[0].label
  }
  const setBase_refRefMap = (el, item) => {
    if (el && item) {
      base_refRefs[item] = el
    }
  }
  const setHlRefMap = (el, item) => {
    if (el && item) {
      hlRefs[item] = el
    }
  }
  const setSpecificationRefMap = (el, item) => {
    if (el && item) {
      specificationRefs[item] = el
    }
  }
  const setUnitStdCostRefMap = (el, item) => {
    if (el && item) {
      unitStdCostRefs[item] = el
    }
  }
  const setQuantityRefMap = (el, item) => {
    if (el && item) {
      quantityRefs[item] = el
    }
  }
  const setSubSumValueRefMap = (el, item) => {
    if (el && item) {
      subSumValueRefs[item] = el
    }
  }
  const setRemarkRefMap = (el, item) => {
    if (el && item) {
      remarkRefs[item] = el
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
          formData.value.items[index].pkId ||
          formData.value.items[index].pkId == 0
        ) {
          formData.value.filterItems.push(formData.value.items[index])
        }
        formData.value.items.splice(index, 1)
        handleComputedGoods()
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
