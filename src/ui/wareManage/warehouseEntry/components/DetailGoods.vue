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
          v-for="(item, index) in formData.m1Items"
          :key="item.wareHsMid1"
          :title="setTitle(item, index)"
        >
          <van-form label-width="120">
            <van-field
              v-model="item.groupNo"
              readonly
              label-width="56"
              label="组号"
            />
            <FieldSelect
              v-model="item.labelTypeC"
              fieldName="labelTypeC"
              label-width="60"
              label="采购类型"
              :columns="labelTypeCList"
            />
            <van-field
              v-model="item.labelTypeE"
              readonly
              label-width="56"
              label="物料组"
            />
            <van-field
              v-model="item.pdtName"
              readonly
              label-width="56"
              label="中文品名"
            />
            <van-field
              :ref="
                (el) => setSpecificationRefMap(el, 'specificationRef' + index)
              "
              v-model="item.specification"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="56"
              label="规格"
              @click-right-icon="
                specificationRefs['specificationRef' + index].focus()
              "
            />
            <van-field
              :ref="(el) => setLotNoRefMap(el, 'lotNoRef' + index)"
              v-model="item.lotNo"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="56"
              label="厂家批次号"
              @click-right-icon="lotNoRefs['lotNoRef' + index].focus()"
            />
            <van-field
              :ref="(el) => setOtherRateRefMap(el, 'otherRateRef' + index)"
              v-model="item.otherRate"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="56"
              label="含量(%)"
              type="number"
              @click-right-icon="otherRateRefs['otherRateRef' + index].focus()"
            />
            <van-field
              v-model="item.uom"
              readonly
              label-width="56"
              label="采购单位"
            />
            <van-field
              :ref="
                (el) => setInQnttyPieceRefMap(el, 'inQnttyPieceRef' + index)
              "
              v-model="item.inQnttyPiece"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="56"
              label="应入数量"
              type="number"
              :formatter="beforeInput"
              @click-right-icon="
                inQnttyPieceRefs['inQnttyPieceRef' + index].focus()
              "
              @change="formula(item, 'inQnttyPiece', index)"
            />
            <van-field
              v-model="item.recQnttyPiece"
              readonly
              label-width="56"
              label="实入数量"
              type="number"
            />
            <van-field
              v-model="item.unitCost"
              readonly
              label-width="56"
              type="number"
              label="采购单价"
            />
            <van-field
              v-model="item.amntRMBIn"
              readonly
              label-width="85"
              label="应入含税金额"
              type="number"
            />
            <van-field
              v-model="item.amntRMBNtIn"
              readonly
              label-width="85"
              label="应入未税金额"
              type="number"
            />
            <van-field
              v-model="item.amountRMB"
              readonly
              label-width="85"
              label="实入含税金额"
              type="number"
            />
            <van-field
              v-model="item.amountRMBNt"
              readonly
              label-width="85"
              label="实入未税金额"
              type="number"
            />
            <van-field
              v-model="item.atr"
              readonly
              label-width="85"
              label="增值税率(%)"
              type="number"
            />
            <!-- <van-field
              :ref="(el) => setAtrRefMap(el, 'atrRef' + index)"
              v-model="item.atr"
              :readonly="readonly"
              :right-icon="readonly ? '' : 'edit'"
              label-width="85"
              label="增值税率(%)"
              type="number"
              @click-right-icon="atrRefs['atrRef' + index].focus()"
            /> -->
            <van-field
              v-model="item.pdtVndNo"
              readonly
              label-width="56"
              label="产品号"
            />
            <van-field
              v-model="item.pdtNameE"
              readonly
              label-width="56"
              label="英文品名"
            />
            <van-field
              v-model="item.orderNo"
              readonly
              label-width="56"
              label="内采合同"
            />
            <van-field
              v-model="item.orderMid"
              readonly
              label-width="56"
              label="识别码"
            />
            <van-field
              v-model="item.newSapOrderNo"
              readonly
              label-width="85"
              label="104冲销凭证"
            />
            <van-field
              v-model="item.sapLotNo"
              readonly
              label-width="85"
              label="SAP批次号"
            />
            <van-field
              v-model="item.sapUnit"
              readonly
              label-width="85"
              label="SAP计量单位"
            />
            <van-field
              v-model="item.sapPrice"
              readonly
              label-width="85"
              label="sap采购单价"
              type="number"
            />
            <van-field
              v-model="item.sapUnitRate"
              readonly
              label-width="85"
              label="SAP转换比"
              type="number"
            />
            <van-field
              v-model="item.sapQty"
              readonly
              label-width="85"
              label="sap应入数量"
              type="number"
            />
            <van-field
              v-model="item.sapQty1"
              readonly
              label-width="85"
              label="sap实入数量"
              type="number"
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
    <ProcurementContractSelect
      ref="procurementContractSelectRef"
      @handleAdd="handleAddProcurementContractGoods"
    />
  </div>
</template>

<script setup>
  import { ref, computed, watch, reactive } from 'vue'
  import { numberFormat } from '@/utils/format'
  import { Dialog, Notify } from 'vant'
  import ProcurementContractSelect from './ProcurementContractSelect.vue'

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
  const lotNoRefs = reactive({})
  const specificationRefs = reactive({})
  const otherRateRefs = reactive({})
  const inQnttyPieceRefs = reactive({})
  const atrRefs = reactive({})
  const procurementContractSelectRef = ref(null)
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
    {
      label: '应急设备',
      value: '6',
    },
    {
      label: '办公用品',
      value: '7',
    },
    {
      label: '安全经费',
      value: '安全经费',
    },
  ]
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
    quantity1: null,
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
    unitCost: null,
    uomName: '',
    // 需要添加的字段
    pdtName: '', // 物料名称
    pdtVndNo: '', // 物料编码
    specification: '', // 规格型号
    inQnttyPiece: null, // 入库数量
    orderMid: null, // 主键
    sapQty: null, // SAP数量
    unitCostNT: null, // 无税成本
    amountRMB: null, // 含税金额
    amntRMBIn: null, // 含税金额
    amntRMBNtIn: null, // 无税金额
    labelTypeC: '', // 采购类型
    labelTypeE: '', // 物料组
    sapLotNo: '', // SAP批次号
  })

  // 金额相关处理
  const beforeInput = (value) => {
    if (value == '' || value == undefined || value == null) return null
    if (value == 0) {
      Notify({ type: 'warning', message: '应入数量不能为0' })
      return null
    }
    return value.replace(/\-/g, '')
  }
  const handleAddGoods = () => {
    procurementContractSelectRef.value.show()
  }
  const handleAddProcurementContractGoods = (selections) => {
    const index = selections.slice(1, selections.length).findIndex((item) => {
      return item.orderNo !== selections[0].orderNo && selections.length > 1
    })
    if (index > -1) {
      ElMessage({
        type: 'error',
        message: `请选择相同采购合同号的数据`,
      })
      return
    }
    if (
      formData.value.purchaseNo &&
      formData.value.purchaseNo !== selections[0].orderNo
    ) {
      Dialog.confirm({
        type: 'warning',
        title: '温馨提示',
        message:
          '当前操作更换了采购合同，子表信息将会被清空、供应商信息将会对应修改，是否继续？',
      })
        .then(() => {
          // 主表信息录入
          formData.value.purchaseNo = selections[0].orderNo // 采购合同号
          formData.value.poType = selections[0].poType // 采购合同号
          formData.value.employeeName = selections[0].employeeName // 业务员
          formData.value.employeeNo = selections[0].employeeNo // 业务员编码
          formData.value.orgName = selections[0].orgName // 业务部门
          formData.value.orgNo = selections[0].orgNo // 业务部门编码
          formData.value.vendorNo = selections[0].vendorNo // 供应商编码
          formData.value.vendorName = selections[0].vendorName // 供应商名称
          formData.value.wareLoc = selections[0].wareLocName // 仓库名称
          formData.value.wareLocNo = selections[0].wareLocNo // 仓库编码
          formData.value.sapVendorNo = selections[0].sapVendorNo // 供应商编码
          selections.forEach((item) => {
            let detail = Object.assign({}, items)
            detail.pdtName = item.pdtName
            detail.pdtNameE = item.pdtNameE
            detail.pdtVndNo = item.pdtNo
            detail.specification = item.spec
            detail.uom = item.uom
            detail.pdtId = item.pdtId
            detail.amountPs = item.amountPs
            detail.inQnttyPiece = item.canMaxQty
            detail.atr = item.atr
            detail.orderNo = item.orderNo
            detail.orderMid = item.orderMid
            detail.orderSid = item.docentry
            detail.sapUnit = item.sapUnit
            detail.unitCost = item.unitPrice // 含税成本
            detail.labelTypeC = item.labelTypeC // 采购类型
            detail.labelTypeE = item.labelTypeE // 物料组
            // 一组对应关系  无税成本价 = 含税单据 * 100 / ( 100 + 增值税率 )
            detail.unitCostNT = Number(
              (detail.unitCost * 100) / (100 + detail.atr)
            ).toFixed(2) // 无税单价
            // 二组对应关系 含税金额 =  含税成本价 * 应入数量
            detail.amntRMBIn = Number(
              detail.unitCost * detail.inQnttyPiece
            ).toFixed(2)
            // 三组对应关系 无税金额 = 无税单价 * 应入数量
            detail.amntRMBNtIn = Number(
              detail.unitCostNT * detail.inQnttyPiece
            ).toFixed(2)
            detail.sapUnitRate = item.sapUnitRate
            detail.sapPrice = Number(item.unitPrice * item.sapUnitRate).toFixed(
              2
            )

            detail.sapQty = Number(item.canMaxQty / item.sapUnitRate).toFixed(2)
            formData.value.m1Items.push(detail)
          })
          procurementContractSelectRef.value.hide()
        })
        .catch((err) => {
          console.log(err)
        })
    } else {
      formData.value.purchaseNo = selections[0].orderNo // 采购合同号
      formData.value.poType = selections[0].poType // 采购合同号
      formData.value.employeeName = selections[0].employeeName // 业务员
      formData.value.employeeNo = selections[0].employeeNo // 业务员编码
      formData.value.orgName = selections[0].orgName // 业务部门
      formData.value.orgNo = selections[0].orgNo // 业务部门编码
      formData.value.vendorNo = selections[0].vendorNo // 供应商编码
      formData.value.vendorName = selections[0].vendorName // 供应商名称
      formData.value.wareLoc = selections[0].wareLocName // 仓库名称
      formData.value.wareLocNo = selections[0].wareLocNo // 仓库编码
      formData.value.sapVendorNo = selections[0].sapVendorNo // 供应商编码
      selections.forEach((item) => {
        let detail = Object.assign({}, items)
        detail.pdtName = item.pdtName
        detail.pdtNameE = item.pdtNameE
        detail.pdtVndNo = item.pdtNo
        detail.specification = item.spec
        detail.uom = item.uom
        detail.pdtId = item.pdtId
        detail.amountPs = item.amountPs
        detail.inQnttyPiece = item.canMaxQty
        detail.atr = item.atr
        detail.orderNo = item.orderNo
        detail.orderMid = item.orderMid
        detail.orderSid = item.docentry
        detail.sapUnit = item.sapUnit
        detail.unitCost = item.unitPrice // 含税成本价
        detail.labelTypeC = item.labelTypeC // 采购类型
        detail.labelTypeE = item.labelTypeE // 物料组
        // 一组对应关系  无税成本价 = 含税单据 * 100 / ( 100 + 增值税率 )
        detail.unitCostNT = (detail.unitCost * 100) / (100 + detail.atr) // 无税单价
        // 二组对应关系 含税金额 =  含税成本价 * 应入数量
        detail.amntRMBIn = detail.unitCost * detail.inQnttyPiece
        // 三组对应关系 无税金额 = 无税单价 * 应入数量
        detail.amntRMBNtIn = detail.unitCostNT * detail.inQnttyPiece

        detail.sapUnitRate = item.sapUnitRate
        detail.sapPrice = item.unitPrice * item.sapUnitRate

        detail.sapQty = item.canMaxQty / item.sapUnitRate

        formData.value.m1Items.push(detail)
      })
      procurementContractSelectRef.value.hide()
    }
  }
  // 商品计算
  // const handleComputedGoods = () => {
  //   formData.value.items.forEach((item) => {
  //     // 有【采购数量】和【采购单价】时计算【采购金额】，采购金额 = 采购数量 * 采购单价
  //     if (item.quantity !== null && item.quantity !== '' && item.quantity !== 0 &&
  //     item.unitStdCost !== null && item.unitStdCost !== '' && item.unitStdCost !== 0) {
  //       item.subSumValue = item.quantity * item.unitStdCost
  //     }

  //     // 有【采购数量】和【采购金额】时计算【采购单价】，采购单价 = 采购金额 / 采购数量(分母不能为0)
  //     if (item.quantity !== null && item.quantity !== '' && item.quantity !== 0 &&
  //     item.subSumValue !== null && item.subSumValue !== '' && item.subSumValue !== 0) {
  //       item.unitStdCost = item.subSumValue / item.quantity
  //     }

  //     // 有【采购金额】和【采购单价】时计算【采购数量】，采购数量 =  采购金额 / 采购单价(分母不能为0)
  //     if (item.subSumValue !== null && item.subSumValue !== '' && item.subSumValue !== 0 &&
  //     item.unitStdCost !== null && item.unitStdCost !== '' && item.unitStdCost !== 0) {
  //       item.quantity = item.subSumValue / item.unitStdCost
  //     }
  //   })
  // }
  const setTitle = computed(() => (item, index) => {
    return (
      index +
      1 +
      '.' +
      (item.labelTypeE ? item.labelTypeE : '') +
      (item.orderNo ? '-' + item.orderNo : '')
    )
  })
  const setLotNoRefMap = (el, item) => {
    if (el && item) {
      lotNoRefs[item] = el
    }
  }
  const setOtherRateRefMap = (el, item) => {
    if (el && item) {
      otherRateRefs[item] = el
    }
  }
  const setSpecificationRefMap = (el, item) => {
    if (el && item) {
      specificationRefs[item] = el
    }
  }
  const setInQnttyPieceRefMap = (el, item) => {
    if (el && item) {
      inQnttyPieceRefs[item] = el
    }
  }
  const setAtrRefMap = (el, item) => {
    if (el && item) {
      atrRefs[item] = el
    }
  }

  //计算金额
  const formula = (item, field, index) => {
    let {
      unitCost = null, // 含税成本价
      inQnttyPiece = null, // 应入数量
      unitCostNT = null, // 无税成本价
      sapUnitRate = null, // SAP转换比
    } = item
    if (field === 'inQnttyPiece') {
      // 二组对应关系 含税金额 =  含税成本价 * 应入数量
      formData.value.m1Items[index].amntRMBIn = Number(
        unitCost * inQnttyPiece
      ).toFixed(2)
      // 三组对应关系 无税金额 = 无税成本价 * 应入数量
      formData.value.m1Items[index].amntRMBNtIn = Number(
        unitCostNT * inQnttyPiece
      ).toFixed(2)
      formData.value.m1Items[index].sapQty = Number(
        inQnttyPiece / sapUnitRate
      ).toFixed(2)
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
          formData.value.m1Items[index].wareHsMid1 ||
          formData.value.m1Items[index].wareHsMid1 == 0
        ) {
          formData.value.filterM1Items.push(formData.value.m1Items[index])
        }
        formData.value.m1Items.splice(index, 1)
      })
      .catch((err) => {
        console.log(err)
      })
  }
  const changePdtItemNum = (index, changeField) => {
    if (changeField === 'sapUnitRate') {
      formData.value.items[index].sapUnitRate = numberFormat(
        formData.value.items[index].sapUnitRate,
        0
      )
    }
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
